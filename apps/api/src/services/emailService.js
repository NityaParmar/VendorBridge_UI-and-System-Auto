/**
 * ============================================================================
 * VendorBridge ERP — Email Notification Service
 * ============================================================================
 *
 * Uses `nodemailer` to send transactional emails over SMTP.  The SMTP
 * connection parameters are pulled from the centralised environment config
 * so they can be changed in one place across the entire application.
 *
 * Exported API:
 *   sendPurchaseOrderEmail(vendorEmail, vendorName, poNumber, pdfBuffer)
 *   verifyConnection()
 * ============================================================================
 */

const nodemailer = require('nodemailer');
const environment = require('../config/environment');

/* ────────────────────────────────────────────────────────────────────────── */
/*  SMTP Transporter Setup                                                   */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * Create a reusable nodemailer transporter.
 *
 * `secure` is set to true only when the port is 465 (implicit TLS).
 * For port 587 the transporter will automatically upgrade via STARTTLS.
 */
const transporter = nodemailer.createTransport({
  host: environment.email.host,
  port: environment.email.port,
  secure: environment.email.port === 465, // true for 465, false for other ports
  auth: {
    user: environment.email.user,
    pass: environment.email.pass,
  },
});

/* ────────────────────────────────────────────────────────────────────────── */
/*  HTML email template builder                                              */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * Build the full HTML body for the Purchase-Order notification email.
 *
 * The email uses inline styles (required for maximum email-client
 * compatibility) and keeps the markup intentionally simple — no external
 * CSS, no images — so it renders correctly in Outlook, Gmail, Apple Mail,
 * and most web-based clients.
 *
 * @param {string} vendorName - The vendor's display name.
 * @param {string} poNumber   - The generated PO number.
 * @returns {string}            Complete HTML string.
 */
function buildEmailHTML(vendorName, poNumber) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Purchase Order Notification</title>
</head>
<body style="margin:0; padding:0; background-color:#f4f4f8; font-family:Arial, Helvetica, sans-serif;">

  <!-- ============================================================ -->
  <!-- Outer wrapper — centres the content on wide screens           -->
  <!-- ============================================================ -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f8;">
    <tr>
      <td align="center" style="padding:30px 15px;">

        <!-- ======================================================== -->
        <!-- Main card                                                 -->
        <!-- ======================================================== -->
        <table role="presentation" width="600" cellpadding="0" cellspacing="0"
               style="background-color:#ffffff; border-radius:8px; overflow:hidden;
                      box-shadow:0 2px 8px rgba(0,0,0,0.08);">

          <!-- ── Branded header bar ── -->
          <tr>
            <td style="background-color:#1a1a2e; padding:25px 30px; text-align:center;">
              <h1 style="margin:0; color:#ffffff; font-size:22px; font-weight:700; letter-spacing:1px;">
                VendorBridge ERP
              </h1>
              <p style="margin:6px 0 0; color:#a0a0c0; font-size:13px;">
                Procurement Management System
              </p>
            </td>
          </tr>

          <!-- ── Body content ── -->
          <tr>
            <td style="padding:30px 35px;">

              <!-- Greeting -->
              <p style="margin:0 0 15px; font-size:16px; color:#333333;">
                Dear <strong>${vendorName}</strong>,
              </p>

              <!-- Main message -->
              <p style="margin:0 0 20px; font-size:14px; color:#555555; line-height:1.6;">
                We are pleased to inform you that your bid has been
                <strong style="color:#28a745;">approved</strong>.
                A Purchase Order has been generated and is attached to this
                email as a PDF document for your records.
              </p>

              <!-- Prominent PO number display -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
                     style="margin-bottom:25px;">
                <tr>
                  <td style="background-color:#f0f0f5; border-left:4px solid #1a1a2e;
                             padding:15px 20px; border-radius:4px;">
                    <p style="margin:0; font-size:13px; color:#666666;">Purchase Order Number</p>
                    <p style="margin:5px 0 0; font-size:20px; font-weight:700; color:#1a1a2e;">
                      ${poNumber}
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Next-steps info box -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
                     style="margin-bottom:25px; border:1px solid #e0e0e0; border-radius:6px;">
                <tr>
                  <td style="padding:18px 22px;">
                    <p style="margin:0 0 12px; font-size:14px; font-weight:700; color:#1a1a2e;">
                      Next Steps
                    </p>
                    <ol style="margin:0; padding-left:20px; color:#555555; font-size:13px; line-height:1.8;">
                      <li>Review the attached Purchase Order carefully.</li>
                      <li>Confirm the delivery timeline with our procurement team.</li>
                      <li>Contact our procurement department if you have any questions or require amendments.</li>
                    </ol>
                  </td>
                </tr>
              </table>

              <p style="margin:0; font-size:13px; color:#888888; line-height:1.5;">
                If you have any questions, please do not hesitate to reach out to our
                procurement team.
              </p>
            </td>
          </tr>

          <!-- ── Footer ── -->
          <tr>
            <td style="background-color:#f8f8fc; padding:18px 35px; border-top:1px solid #ececec;
                       text-align:center;">
              <p style="margin:0 0 4px; font-size:12px; color:#999999;">
                &copy; ${new Date().getFullYear()} VendorBridge ERP &mdash; All rights reserved.
              </p>
              <p style="margin:0; font-size:11px; color:#bbbbbb;">
                This is an automated notification. Please do not reply directly to this email.
              </p>
            </td>
          </tr>

        </table><!-- /main card -->

      </td>
    </tr>
  </table><!-- /outer wrapper -->

</body>
</html>`;
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Public API                                                               */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * Send a Purchase-Order notification email to a vendor.
 *
 * The email contains a professionally styled HTML body and attaches the
 * generated PDF invoice as `PO_{poNumber}.pdf`.
 *
 * @param {string} vendorEmail - Recipient email address.
 * @param {string} vendorName  - Vendor's display name (used in the greeting).
 * @param {string} poNumber    - The generated PO number.
 * @param {Buffer} pdfBuffer   - The PDF invoice as a Buffer.
 * @returns {Promise<object>}    Nodemailer send result (contains messageId, etc.).
 */
async function sendPurchaseOrderEmail(vendorEmail, vendorName, poNumber, pdfBuffer) {
  try {
    // ── Compose the mail options ──
    const mailOptions = {
      from: `"${environment.email.fromName || 'VendorBridge ERP'}" <${environment.email.fromEmail || environment.email.user}>`,
      to: vendorEmail,
      subject: `Purchase Order ${poNumber} — Bid Approved`,
      html: buildEmailHTML(vendorName, poNumber),
      attachments: [
        {
          filename: `PO_${poNumber}.pdf`,
          content: pdfBuffer,
          contentType: 'application/pdf',
        },
      ],
    };

    // ── Send the email via the SMTP transporter ──
    const result = await transporter.sendMail(mailOptions);

    console.log(`[EmailService] ✓ Email sent to ${vendorEmail} (messageId: ${result.messageId})`);

    return result;
  } catch (err) {
    // Provide a descriptive error so the caller knows exactly what went wrong.
    throw new Error(
      `Failed to send PO email to ${vendorEmail}: ${err.message}`
    );
  }
}

/**
 * Verify that the SMTP connection is working.
 *
 * Useful at application startup to fail-fast if the mail server is
 * unreachable rather than discovering the problem when the first email
 * needs to be sent.
 *
 * @returns {Promise<true>} Resolves to `true` if the connection succeeds.
 */
async function verifyConnection() {
  try {
    await transporter.verify();
    console.log('[EmailService] ✓ SMTP connection verified successfully.');
    return true;
  } catch (err) {
    throw new Error(
      `SMTP connection verification failed: ${err.message}`
    );
  }
}

// =============================================================================
// Module Exports
// =============================================================================
module.exports = { sendPurchaseOrderEmail, verifyConnection };
