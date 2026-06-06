/**
 * ============================================================================
 * VendorBridge ERP — Automation Service  (Prisma ORM)
 * ============================================================================
 *
 * This is the CORE BUSINESS LOGIC layer for approving a vendor bid.
 * It uses Prisma ORM with interactive transactions ($transaction) to
 * guarantee full database atomicity.
 *
 * The workflow:
 *   1. Fetch & validate the quotation + vendor      (inside $transaction)
 *   2. Update the quotation status → APPROVED       (inside $transaction)
 *   3. Generate a Purchase Order with GST            (inside $transaction)
 *   4. Insert an immutable audit-log entry           (inside $transaction)
 *   — Prisma auto-commits on success / auto-rolls back on error —
 *   5. Generate the PDF invoice                      (post-commit, best-effort)
 *   6. Send the notification email                   (post-commit, best-effort)
 *
 * Steps 5 & 6 are intentionally performed AFTER the transaction commits
 * so that a transient PDF/email failure does not roll back the valid
 * database records.  Their success/failure is reported back to the caller
 * via boolean flags (pdfGenerated, emailSent).
 *
 * Exported API:
 *   processBidApproval(bidId, managerId)  → Promise<object>
 *   approveBid(bidId, managerId)          → alias for processBidApproval
 *   getBidStatus(bidId)                   → Promise<string|null>
 * ============================================================================
 */

const prisma = require('../config/prismaClient');
const { generateInvoicePDF } = require('./pdfService');
const { sendPurchaseOrderEmail } = require('./emailService');

/* ────────────────────────────────────────────────────────────────────────── */
/*  Helper: PO Number Generator                                              */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * Generate a unique Purchase-Order number using the current Unix timestamp.
 *
 * Format: PO-{unix_timestamp_seconds}
 *   e.g. PO-1717849202
 *
 * The Unix timestamp ensures uniqueness for sequential approvals.  For
 * extremely high-throughput scenarios (multiple approvals within the same
 * second), Prisma's unique constraint on `poNumber` will cause the
 * transaction to fail and can be retried.
 *
 * @returns {string} The generated PO number.
 */
function generatePONumber() {
  const timestamp = Math.floor(Date.now() / 1000);
  return `PO-${timestamp}`;
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Constants                                                                */
/* ────────────────────────────────────────────────────────────────────────── */

/** Fixed GST tax rate — 18% as specified in the requirements. */
const GST_TAX_RATE = 18.00;

/** The fractional multiplier equivalent of the GST rate. */
const GST_MULTIPLIER = GST_TAX_RATE / 100; // 0.18

/* ────────────────────────────────────────────────────────────────────────── */
/*  Main: processBidApproval                                                 */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * Approve a vendor bid and generate all downstream artefacts.
 *
 * This function:
 *   • Runs all mutation queries inside a single Prisma interactive
 *     transaction — if ANY step throws, the entire transaction is
 *     rolled back automatically by Prisma.
 *   • Generates a PDF invoice and sends an email (post-commit, best-effort)
 *
 * @param {string} bidId     - UUID of the quotation/bid to approve.
 * @param {string} managerId - UUID of the manager performing the approval.
 * @returns {Promise<object>}  Result payload containing bid, PO, vendor,
 *                             audit, and notification status.
 * @throws {Error}             If validation fails or the transaction cannot commit.
 */
async function processBidApproval(bidId, managerId) {
  // Track post-commit side-effect outcomes.
  let pdfGenerated = false;
  let emailSent = false;

  // These will be populated during the transaction and used post-commit.
  let purchaseOrder = null;
  let updatedQuotation = null;
  let vendor = null;
  let auditLog = null;

  try {
    /* ================================================================== */
    /*  PRISMA INTERACTIVE TRANSACTION                                     */
    /* ================================================================== */
    /*  All database mutations run inside this callback.  If any step      */
    /*  throws an error, Prisma automatically issues a ROLLBACK.           */
    /*  On successful completion, Prisma issues a COMMIT.                  */
    /* ================================================================== */

    const txResult = await prisma.$transaction(async (tx) => {
      /* ---------------------------------------------------------------- */
      /*  STEP 1 — Fetch & Validate the Quotation                         */
      /* ---------------------------------------------------------------- */
      /*  We fetch the quotation along with its related vendor data in     */
      /*  a single query using Prisma's `include`.  This replaces the      */
      /*  raw SQL JOIN from the previous implementation.                   */
      /* ---------------------------------------------------------------- */

      const quotation = await tx.quotation.findUnique({
        where: { id: bidId },
        include: {
          vendor: true,
        },
      });

      // Guard: quotation must exist.
      if (!quotation) {
        throw new Error(`Bid not found: No quotation exists with ID "${bidId}".`);
      }

      // Guard: quotation must be in PENDING status.
      if (quotation.status !== 'PENDING') {
        throw new Error(
          `Bid is already ${quotation.status}. Only PENDING bids can be approved.`
        );
      }

      /* ---------------------------------------------------------------- */
      /*  STEP 2 — State Transition: PENDING → APPROVED                   */
      /* ---------------------------------------------------------------- */

      const approved = await tx.quotation.update({
        where: { id: bidId },
        data: { status: 'APPROVED' },
      });

      /* ---------------------------------------------------------------- */
      /*  STEP 3 — Purchase Order & Tax Generation                        */
      /* ---------------------------------------------------------------- */
      /*  Calculate 18% GST on the quotation's base price (total_price).  */
      /*  total_price = quantity × unit_price (computed by PostgreSQL).    */
      /*  If total_price is null/undefined, compute it manually.          */
      /* ---------------------------------------------------------------- */

      const poNumber = generatePONumber();

      // Compute subtotal — prefer the DB-computed total_price, fall back
      // to manual calculation if the generated column is unavailable.
      const subtotal = Number(quotation.totalPrice)
        || (Number(quotation.quantity) * Number(quotation.unitPrice));

      // Tax calculations — round to 2 decimal places.
      const taxAmount = Math.round(subtotal * GST_MULTIPLIER * 100) / 100;
      const totalAmount = Math.round((subtotal + taxAmount) * 100) / 100;

      const po = await tx.purchaseOrder.create({
        data: {
          poNumber:    poNumber,
          quotationId: bidId,
          vendorId:    quotation.vendorId,
          subtotal:    subtotal,
          taxRate:     GST_TAX_RATE,
          taxAmount:   taxAmount,
          totalAmount: totalAmount,
          status:      'GENERATED',
          approvedBy:  managerId,
        },
      });

      /* ---------------------------------------------------------------- */
      /*  STEP 4 — Audit Trail                                            */
      /* ---------------------------------------------------------------- */
      /*  Insert an immutable record capturing who approved what, when,   */
      /*  and with what financial outcome.                                 */
      /* ---------------------------------------------------------------- */

      const audit = await tx.auditLog.create({
        data: {
          action:      'BID_APPROVED_BY_MANAGER',
          entityType:  'QUOTATION',
          entityId:    bidId,
          performedBy: managerId,
          metadata: {
            poNumber:    poNumber,
            vendorId:    quotation.vendorId,
            totalAmount: totalAmount,
            approvedAt:  new Date().toISOString(),
          },
        },
      });

      // Return all created/updated records from the transaction.
      return {
        quotation: approved,
        vendor: quotation.vendor,
        purchaseOrder: po,
        auditLog: audit,
      };
    });

    // ── Destructure the committed transaction results ──
    updatedQuotation = txResult.quotation;
    vendor           = txResult.vendor;
    purchaseOrder    = txResult.purchaseOrder;
    auditLog         = txResult.auditLog;

    console.log(
      `[AutomationService] ✓ Transaction committed — PO ${purchaseOrder.poNumber} ` +
      `created for bid ${bidId}`
    );

    /* ================================================================== */
    /*  STEP 5 — Generate PDF Invoice  (post-commit, best-effort)          */
    /* ================================================================== */
    /*  If this fails, we log a CRITICAL warning but do NOT crash the      */
    /*  application or roll back the valid database records.               */
    /* ================================================================== */

    let pdfBuffer = null;

    try {
      pdfBuffer = await generateInvoicePDF(purchaseOrder, updatedQuotation, vendor);
      pdfGenerated = true;
      console.log(`[AutomationService] ✓ PDF generated for PO ${purchaseOrder.poNumber}`);
    } catch (pdfErr) {
      console.error(
        `[AutomationService] ⚠ CRITICAL: PDF generation failed for PO ` +
        `${purchaseOrder.poNumber}: ${pdfErr.message}`
      );
      console.error(`[AutomationService]   Stack: ${pdfErr.stack}`);
    }

    /* ================================================================== */
    /*  STEP 6 — Send Notification Email  (post-commit, best-effort)       */
    /* ================================================================== */
    /*  If this fails, we log a CRITICAL warning but do NOT crash the      */
    /*  application or roll back the valid database records.               */
    /* ================================================================== */

    try {
      if (pdfBuffer) {
        await sendPurchaseOrderEmail(
          vendor.email,
          vendor.name,
          purchaseOrder.poNumber,
          pdfBuffer
        );
        emailSent = true;
        console.log(`[AutomationService] ✓ Email sent to ${vendor.email}`);
      } else {
        // If the PDF failed we skip the email — nothing to attach.
        console.warn(
          `[AutomationService] ⚠ Email skipped — no PDF buffer available ` +
          `(PDF generation failed earlier).`
        );
      }
    } catch (emailErr) {
      console.error(
        `[AutomationService] ⚠ CRITICAL: Email delivery failed for PO ` +
        `${purchaseOrder.poNumber}: ${emailErr.message}`
      );
      console.error(`[AutomationService]   Stack: ${emailErr.stack}`);
    }

    /* ================================================================== */
    /*  Return the comprehensive result payload                            */
    /* ================================================================== */

    return {
      success: true,
      message:
        `Bid ${bidId} approved successfully. Purchase Order ` +
        `${purchaseOrder.poNumber} has been created.`,
      data: {
        bid: {
          id:              updatedQuotation.id,
          status:          updatedQuotation.status,
          itemDescription: updatedQuotation.itemDescription,
          quantity:        updatedQuotation.quantity,
          unitPrice:       updatedQuotation.unitPrice,
          totalPrice:      updatedQuotation.totalPrice,
        },
        purchaseOrder: {
          id:          purchaseOrder.id,
          poNumber:    purchaseOrder.poNumber,
          subtotal:    purchaseOrder.subtotal,
          taxRate:     purchaseOrder.taxRate,
          taxAmount:   purchaseOrder.taxAmount,
          totalAmount: purchaseOrder.totalAmount,
          status:      purchaseOrder.status,
          issuedAt:    purchaseOrder.issuedAt,
        },
        vendor: {
          id:          vendor.id,
          name:        vendor.name,
          email:       vendor.email,
          companyName: vendor.companyName,
        },
        audit: {
          action:    auditLog.action,
          timestamp: auditLog.createdAt,
        },
        notifications: {
          pdfGenerated,
          emailSent,
        },
      },
    };
  } catch (err) {
    /* ================================================================== */
    /*  Error path — transaction auto-rolled back by Prisma               */
    /* ================================================================== */
    /*  If anything inside the $transaction callback threw, Prisma has     */
    /*  already issued a ROLLBACK.  We log the error and re-throw a       */
    /*  descriptive error for the caller / API layer.                      */
    /* ================================================================== */

    console.error(
      `[AutomationService] ✗ Transaction rolled back for bid ${bidId}: ${err.message}`
    );
    console.error(`[AutomationService]   Stack: ${err.stack}`);

    throw new Error(`Bid approval failed: ${err.message}`);
  }
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Helper: getBidStatus                                                     */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * Retrieve the current status of a bid / quotation.
 *
 * Useful as a lightweight pre-check before calling `processBidApproval()`
 * — for example, the API layer can return a 409 Conflict immediately if
 * the bid is not in PENDING status, without acquiring a transaction.
 *
 * @param {string} bidId - UUID of the quotation.
 * @returns {Promise<string|null>} The status string, or null if not found.
 */
async function getBidStatus(bidId) {
  try {
    const quotation = await prisma.quotation.findUnique({
      where: { id: bidId },
      select: { status: true },
    });

    // Return null when the bid does not exist.
    if (!quotation) {
      return null;
    }

    return quotation.status;
  } catch (err) {
    console.error(`[AutomationService] ✗ Failed to fetch bid status: ${err.message}`);
    throw new Error(`Failed to fetch bid status: ${err.message}`);
  }
}

// =============================================================================
// Module Exports
// =============================================================================
// processBidApproval — primary export name per requirements
// approveBid         — backward-compatible alias for existing consumers
// =============================================================================
module.exports = {
  processBidApproval,
  approveBid: processBidApproval,
  getBidStatus,
};
