/**
 * ============================================================================
 * VendorBridge ERP — PDF Invoice Service
 * ============================================================================
 *
 * Generates professional Purchase-Order invoices as in-memory PDF buffers
 * using the `pdfkit` library.  The PDF is never written to the filesystem —
 * it is collected in memory via Node.js streams and returned as a Buffer so
 * callers can attach it to emails, store it in object storage, etc.
 *
 * This module is fully compatible with Prisma ORM — all field references
 * use camelCase names matching the Prisma-generated client output.
 *
 * Exported API:
 *   generateInvoicePDF(purchaseOrder, quotation, vendor) → Promise<Buffer>
 * ============================================================================
 */

const PDFDocument = require('pdfkit');

/* ────────────────────────────────────────────────────────────────────────── */
/*  Colour palette & typography constants                                    */
/* ────────────────────────────────────────────────────────────────────────── */

/** Primary dark colour used for the company name / accents. */
const COLOR_PRIMARY = '#1a1a2e';

/** Secondary dark colour used for subtitles and table headers. */
const COLOR_SECONDARY = '#16213e';

/** Light gray used for background boxes / alternating table rows. */
const COLOR_LIGHT_BG = '#f0f0f5';

/** Standard body-text colour. */
const COLOR_TEXT = '#333333';

/** Muted / secondary text colour. */
const COLOR_MUTED = '#666666';

/** White — used for text on dark backgrounds. */
const COLOR_WHITE = '#ffffff';

/* ────────────────────────────────────────────────────────────────────────── */
/*  Utility helpers                                                          */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * Format a number as a US-dollar currency string with 2 decimal places.
 *
 * @param {number} value - The numeric value to format.
 * @returns {string} e.g. "$1,234.56"
 */
function formatCurrency(value) {
  const num = Number(value) || 0;
  return `$${num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

/**
 * Format a Date (or ISO string) into a human-readable string.
 *
 * @param {Date|string} date - Date object or parseable date string.
 * @returns {string} e.g. "June 6, 2026"
 */
function formatDate(date) {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Section-drawing helpers — each draws one logical "block" of the PDF      */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * Draw the top header: company name, separator line, and document subtitle.
 *
 * @param {PDFDocument} doc - The PDFKit document instance.
 */
function drawHeader(doc) {
  // ── Company name ──
  doc
    .font('Helvetica-Bold')
    .fontSize(26)
    .fillColor(COLOR_PRIMARY)
    .text('VendorBridge ERP', 50, 40, { align: 'left' });

  // ── Horizontal separator ──
  doc
    .moveTo(50, 75)
    .lineTo(doc.page.width - 50, 75)
    .strokeColor(COLOR_PRIMARY)
    .lineWidth(2)
    .stroke();

  // ── Document subtitle ──
  doc
    .font('Helvetica-Bold')
    .fontSize(16)
    .fillColor(COLOR_SECONDARY)
    .text('PURCHASE ORDER INVOICE', 50, 85, { align: 'center' });

  // Leave some vertical breathing room after the header.
  doc.moveDown(1.5);
}

/**
 * Draw the PO information box — a rounded rectangle with key PO metadata.
 *
 * Field references use Prisma camelCase: poNumber, issuedAt, status.
 *
 * @param {PDFDocument} doc  - The PDFKit document instance.
 * @param {object} po        - The PurchaseOrder record from Prisma.
 */
function drawPOInfoBox(doc, po) {
  const boxY = doc.y;
  const boxWidth = doc.page.width - 100; // 50 px margin each side
  const boxHeight = 70;

  // ── Light-gray rounded rectangle background ──
  doc
    .roundedRect(50, boxY, boxWidth, boxHeight, 6)
    .fill(COLOR_LIGHT_BG);

  // ── PO Number (Prisma field: poNumber) ──
  doc
    .font('Helvetica-Bold')
    .fontSize(11)
    .fillColor(COLOR_TEXT)
    .text(`PO Number: ${po.poNumber}`, 65, boxY + 12);

  // ── Issue Date (Prisma field: issuedAt) ──
  doc
    .font('Helvetica')
    .fontSize(10)
    .fillColor(COLOR_MUTED)
    .text(`Issue Date: ${formatDate(po.issuedAt || new Date())}`, 65, boxY + 30);

  // ── Status badge (simple text label) ──
  const statusLabel = (po.status || 'GENERATED').toUpperCase();
  doc
    .font('Helvetica-Bold')
    .fontSize(10)
    .fillColor(COLOR_SECONDARY)
    .text(`Status: ${statusLabel}`, 65, boxY + 48);

  // Move the cursor below the box.
  doc.y = boxY + boxHeight + 20;
}

/**
 * Draw the "VENDOR DETAILS" section.
 *
 * Field references use Prisma camelCase: companyName.
 *
 * @param {PDFDocument} doc    - The PDFKit document instance.
 * @param {object}      vendor - The Vendor record from Prisma.
 */
function drawVendorDetails(doc, vendor) {
  // ── Section header ──
  doc
    .font('Helvetica-Bold')
    .fontSize(13)
    .fillColor(COLOR_SECONDARY)
    .text('VENDOR DETAILS', 50);

  // Thin line under section header.
  const lineY = doc.y + 2;
  doc
    .moveTo(50, lineY)
    .lineTo(220, lineY)
    .strokeColor(COLOR_SECONDARY)
    .lineWidth(1)
    .stroke();

  doc.moveDown(0.5);

  // ── Vendor info fields (Prisma camelCase) ──
  const fields = [
    { label: 'Name', value: vendor.name || 'N/A' },
    { label: 'Email', value: vendor.email || 'N/A' },
    { label: 'Company', value: vendor.companyName || 'N/A' },
    { label: 'Phone', value: vendor.phone || 'N/A' },
    { label: 'Address', value: vendor.address || 'N/A' },
  ];

  fields.forEach(({ label, value }) => {
    doc
      .font('Helvetica-Bold')
      .fontSize(10)
      .fillColor(COLOR_TEXT)
      .text(`${label}: `, 60, doc.y, { continued: true })
      .font('Helvetica')
      .fillColor(COLOR_MUTED)
      .text(value);
  });

  doc.moveDown(1);
}

/**
 * Draw the line-items table (header row + data rows with alternating shading).
 *
 * Field references use Prisma camelCase: itemDescription, unitPrice, totalPrice.
 *
 * @param {PDFDocument} doc       - The PDFKit document instance.
 * @param {object}      quotation - The Quotation record from Prisma.
 */
function drawLineItemsTable(doc, quotation) {
  // ── Column layout constants ──
  const tableLeft = 50;
  const tableWidth = doc.page.width - 100;
  const colWidths = {
    description: tableWidth * 0.45,
    qty: tableWidth * 0.15,
    unitPrice: tableWidth * 0.20,
    amount: tableWidth * 0.20,
  };
  const rowHeight = 25;

  // ── Table header row (dark background, white text) ──
  const headerY = doc.y;
  doc
    .rect(tableLeft, headerY, tableWidth, rowHeight)
    .fill(COLOR_SECONDARY);

  const headerTextY = headerY + 7;
  doc
    .font('Helvetica-Bold')
    .fontSize(10)
    .fillColor(COLOR_WHITE);

  let xCursor = tableLeft + 8;
  doc.text('Description', xCursor, headerTextY, { width: colWidths.description - 16 });

  xCursor += colWidths.description;
  doc.text('Qty', xCursor, headerTextY, { width: colWidths.qty - 8, align: 'center' });

  xCursor += colWidths.qty;
  doc.text('Unit Price', xCursor, headerTextY, { width: colWidths.unitPrice - 8, align: 'right' });

  xCursor += colWidths.unitPrice;
  doc.text('Amount', xCursor, headerTextY, { width: colWidths.amount - 16, align: 'right' });

  // ── Data rows ──
  // For this system each quotation is a single line item; we still render it
  // as a table row so the layout is extensible.
  const items = [
    {
      description: quotation.itemDescription || 'N/A',
      qty: Number(quotation.quantity) || 0,
      unitPrice: Number(quotation.unitPrice) || 0,
      amount: Number(quotation.totalPrice) || 0,
    },
  ];

  items.forEach((item, idx) => {
    const rowY = headerY + rowHeight + idx * rowHeight;

    // Alternating row background for readability.
    if (idx % 2 === 0) {
      doc
        .rect(tableLeft, rowY, tableWidth, rowHeight)
        .fill(COLOR_LIGHT_BG);
    }

    const textY = rowY + 7;
    doc.fillColor(COLOR_TEXT).font('Helvetica').fontSize(10);

    let rx = tableLeft + 8;
    doc.text(item.description, rx, textY, { width: colWidths.description - 16 });

    rx += colWidths.description;
    doc.text(String(item.qty), rx, textY, { width: colWidths.qty - 8, align: 'center' });

    rx += colWidths.qty;
    doc.text(formatCurrency(item.unitPrice), rx, textY, { width: colWidths.unitPrice - 8, align: 'right' });

    rx += colWidths.unitPrice;
    doc.text(formatCurrency(item.amount), rx, textY, { width: colWidths.amount - 16, align: 'right' });
  });

  // Move cursor below the last row.
  doc.y = headerY + rowHeight + items.length * rowHeight + 15;
}

/**
 * Draw the totals section (subtotal, tax, grand total) — right-aligned.
 *
 * Field references use Prisma camelCase: taxRate, taxAmount, totalAmount.
 *
 * @param {PDFDocument} doc - The PDFKit document instance.
 * @param {object}      po  - The PurchaseOrder record from Prisma.
 */
function drawTotals(doc, po) {
  const rightEdge = doc.page.width - 50;
  const labelX = rightEdge - 220;
  const valueX = rightEdge - 110;
  const lineStartX = labelX - 10;

  // ── Separator line above totals ──
  doc
    .moveTo(lineStartX, doc.y)
    .lineTo(rightEdge, doc.y)
    .strokeColor(COLOR_MUTED)
    .lineWidth(0.5)
    .stroke();

  doc.moveDown(0.5);

  // ── Subtotal ──
  doc
    .font('Helvetica')
    .fontSize(10)
    .fillColor(COLOR_TEXT)
    .text('Subtotal:', labelX, doc.y, { width: 100, align: 'right' })
    .moveUp()
    .text(formatCurrency(po.subtotal), valueX, doc.y, { width: 110, align: 'right' });

  doc.moveDown(0.3);

  // ── Tax rate (Prisma field: taxRate, taxAmount) ──
  doc
    .text(`Tax Rate (${Number(po.taxRate || 18).toFixed(0)}%):`, labelX, doc.y, { width: 100, align: 'right' })
    .moveUp()
    .text(formatCurrency(po.taxAmount), valueX, doc.y, { width: 110, align: 'right' });

  doc.moveDown(0.3);

  // ── Separator before grand total ──
  const sepY = doc.y;
  doc
    .moveTo(lineStartX, sepY)
    .lineTo(rightEdge, sepY)
    .strokeColor(COLOR_MUTED)
    .lineWidth(0.5)
    .stroke();

  doc.moveDown(0.5);

  // ── Grand Total (bold, slightly larger) — Prisma field: totalAmount ──
  doc
    .font('Helvetica-Bold')
    .fontSize(13)
    .fillColor(COLOR_PRIMARY)
    .text('Total Amount:', labelX, doc.y, { width: 100, align: 'right' })
    .moveUp()
    .text(formatCurrency(po.totalAmount), valueX, doc.y, { width: 110, align: 'right' });

  doc.moveDown(2);
}

/**
 * Draw the footer section: disclaimer, thank-you message, and page number.
 *
 * @param {PDFDocument} doc - The PDFKit document instance.
 */
function drawFooter(doc) {
  // Position the footer near the bottom of the page.
  const footerY = doc.page.height - 100;

  // ── Separator line ──
  doc
    .moveTo(50, footerY)
    .lineTo(doc.page.width - 50, footerY)
    .strokeColor(COLOR_MUTED)
    .lineWidth(0.5)
    .stroke();

  // ── System-generated disclaimer ──
  doc
    .font('Helvetica')
    .fontSize(9)
    .fillColor(COLOR_MUTED)
    .text('This is a system-generated document.', 50, footerY + 10, { align: 'center' });

  // ── Thank-you message ──
  doc
    .font('Helvetica-Bold')
    .fontSize(10)
    .fillColor(COLOR_SECONDARY)
    .text('Thank you for your business!', 50, footerY + 25, { align: 'center' });

  // ── Page number ──
  doc
    .font('Helvetica')
    .fontSize(8)
    .fillColor(COLOR_MUTED)
    .text('Page 1 of 1', 50, footerY + 50, { align: 'center' });
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Public API                                                               */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * Generate a professional Purchase-Order invoice as an in-memory PDF.
 *
 * The PDF is built entirely in memory using Node.js streams. No temporary
 * files are created on the filesystem.
 *
 * @param {object} purchaseOrder - PurchaseOrder record from Prisma.
 * @param {object} quotation     - Quotation record from Prisma.
 * @param {object} vendor        - Vendor record from Prisma.
 * @returns {Promise<Buffer>}      Resolves to the complete PDF as a Buffer.
 */
function generateInvoicePDF(purchaseOrder, quotation, vendor) {
  return new Promise((resolve, reject) => {
    try {
      // ── 1. Create a new PDFDocument (in-memory, no auto-pipe to file) ──
      const doc = new PDFDocument({
        size: 'A4',
        margin: 50,
        bufferPages: true, // enables page buffering for random access
        info: {
          Title: `Purchase Order - ${purchaseOrder.poNumber}`,
          Author: 'VendorBridge ERP',
          Subject: 'Purchase Order Invoice',
          Creator: 'VendorBridge ERP Automation',
        },
      });

      // ── 2. Collect PDF chunks into an array, then concatenate on 'end' ──
      const chunks = [];

      doc.on('data', (chunk) => {
        chunks.push(chunk);
      });

      doc.on('end', () => {
        // Combine all chunks into a single Buffer and resolve the promise.
        const pdfBuffer = Buffer.concat(chunks);
        resolve(pdfBuffer);
      });

      doc.on('error', (err) => {
        reject(new Error(`PDF stream error: ${err.message}`));
      });

      // ── 3. Draw each section of the invoice ──
      drawHeader(doc);
      drawPOInfoBox(doc, purchaseOrder);
      drawVendorDetails(doc, vendor);
      drawLineItemsTable(doc, quotation);
      drawTotals(doc, purchaseOrder);
      drawFooter(doc);

      // ── 4. Finalize the document — triggers the 'end' event ──
      doc.end();
    } catch (err) {
      reject(new Error(`Failed to generate PDF: ${err.message}`));
    }
  });
}

// =============================================================================
// Module Exports
// =============================================================================
module.exports = { generateInvoicePDF };
