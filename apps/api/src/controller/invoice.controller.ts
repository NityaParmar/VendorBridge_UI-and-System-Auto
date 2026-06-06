import { Response } from 'express';
import { clients } from '@repo/db/clients';
import { AuthenticatedRequest } from '../middleware/authMiddleware'; 
import nodemailer from 'nodemailer';

import PDFDocument from 'pdfkit';
// import PDFDocument from 'pdfkit'; // Install via npm if needed



export const sendInvoiceEmail = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const invoiceIdParam = req.params.invoiceId;
    const invoiceId = Array.isArray(invoiceIdParam) ? invoiceIdParam[0] : invoiceIdParam;

    const invoice = await clients.invoice.findUnique({
      where: { id: invoiceId },
      include: {
        purchaseOrder: {
          include: {
            quotation: { include: { vendor: { include: { user: true } } } }
          }
        }
      }
    });

    if (!invoice) {
      res.status(404).json({ message: 'Invoice not found.' });
      return;
    }

    const vendorEmail = invoice.purchaseOrder.quotation.vendor.user.email;

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      // DEMO MODE: If no SMTP credentials, just simulate the delay and return success
      console.log(`[DEMO MODE] Simulating email send to ${vendorEmail} for Invoice ${invoiceId}`);
      await new Promise(resolve => setTimeout(resolve, 1500));
      res.status(200).json({ status: 'success', message: 'Invoice successfully transmitted to vendor email (Demo Mode).' });
      return;
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.mailtrap.io',
      port: 2525,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: '"Procurement Team" <no-reply@vendorbridge.com>',
      to: vendorEmail,
      subject: `Official Purchase Order & Invoice: ${invoice.purchaseOrder.poNumber}`,
      text: `Hello, your quotation has been approved. Please find your invoice total of ₹${Number(invoice.totalAmount).toFixed(2)} attached.`,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ status: 'success', message: 'Invoice document successfully transmitted to vendor email.' });
  } catch (error) {
    console.error("Email send error:", error);
    res.status(500).json({ message: 'Failed to execute document distribution transmission.' });
  }
}



export const downloadInvoicePdf = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const invoiceIdParam = req.params.invoiceId;
    const invoiceId = Array.isArray(invoiceIdParam) ? invoiceIdParam[0] : invoiceIdParam;

    if (!invoiceId) {
      res.status(400).json({ message: 'Invoice ID is required.' });
      return;
    }

    // Fetch deep financial data including vendor company details and specific quote pricing lines
    const invoice = await clients.invoice.findUnique({
      where: { id: invoiceId },
      include: {
        purchaseOrder: {
          include: {
            rfq: true,
            quotation: {
              include: {
                vendor: true,
                items: { include: { rfqItem: true } }
              }
            }
          }
        }
      }
    });

    if (!invoice) {
      res.status(404).json({ message: 'Invoice document not found.' });
      return;
    }

    const po = invoice.purchaseOrder;
    const vendor = po.quotation.vendor;

    // Initialize a blank PDF canvas document layout configuration
    const doc = new PDFDocument({ margin: 50, size: 'A4' });

    // Set appropriate HTTP headers so the client browser knows to handle it as a download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=Invoice-${po.poNumber}.pdf`);

    // Pipe the document rendering stream directly out to the Express HTTP response
    doc.pipe(res);

    // --- PDF LAYOUT HEADING BLOCK ---
    doc.fillColor('#1e3a8a').fontSize(24).text('VENDORBRIDGE ERP', { align: 'left' });
    doc.fillColor('#4b5563').fontSize(10).text('Automated Procurement Document', { align: 'left' });
    doc.moveDown(2);

    // --- TWO-COLUMN INFORMATION ROW ---
    const topPosition = doc.y;
    
    // Column 1: Invoice metadata identifiers
    doc.text(`Invoice ID: ${invoice.id}`, 50, topPosition);
    doc.text(`PO Reference: ${po.poNumber}`, 50, topPosition + 15);
    doc.text(`Date Compiled: ${new Date(invoice.createdAt).toLocaleDateString()}`, 50, topPosition + 30);

    // Column 2: Selected Supplier Profile details
    doc.font('Helvetica-Bold').text('Issued To (Vendor):', 350, topPosition);
    doc.font('Helvetica').text(`Company: ${vendor.companyName}`, 350, topPosition + 15);
    doc.text(`GSTIN: ${vendor.gstNumber}`, 350, topPosition + 30);
    doc.text(`Contact: ${vendor.contactPhone}`, 350, topPosition + 45);

    doc.moveDown(4);
    doc.text('________________________________________________________________________________', 50);
    doc.moveDown(2);

    // --- COMPONENT LINE ITEMS GRID TABLE ---
    doc.fillColor('#111827').fontSize(12).text('Procured Line Breakdown', { underline: true });
    doc.moveDown(1);

    let tableTop = doc.y;
    doc.fontSize(10).fillColor('#4b5563');
    doc.text('Product Requirement', 50, tableTop);
    doc.text('Quantity', 250, tableTop, { align: 'right', width: 50 });
    doc.text('Quoted Rate', 350, tableTop, { align: 'right', width: 70 });
    doc.text('Total Amount', 480, tableTop, { align: 'right', width: 70 });
    
    doc.text('------------------------------------------------------------------------------------------------------------------------', 50, tableTop + 12);
    
    tableTop += 25;

    // Iterate through items to draw product lines inside the document
    po.quotation.items.forEach((item) => {
      const qty = item.rfqItem.quantity;
      const price = Number(item.unitPrice);
      const rowTotal = qty * price;

      doc.fillColor('#1f2937');
      doc.text(item.rfqItem.productName, 50, tableTop);
      doc.text(qty.toString(), 250, tableTop, { align: 'right', width: 50 });
      doc.text(`₹${price.toFixed(2)}`, 350, tableTop, { align: 'right', width: 70 });
      doc.text(`₹${rowTotal.toFixed(2)}`, 480, tableTop, { align: 'right', width: 70 });

      tableTop += 20;
    });

    doc.text('------------------------------------------------------------------------------------------------------------------------', 50, tableTop);
    tableTop += 15;

    // --- BOTTOM TRAILING FINANCIAL TOTALS BOX ---
    doc.fontSize(10).fillColor('#4b5563');
    doc.text('Subtotal Ledger Balance:', 320, tableTop);
    doc.fillColor('#1f2937').text(`₹${Number(invoice.subtotal).toFixed(2)}`, 480, tableTop, { align: 'right', width: 70 });

    tableTop += 15;
    doc.fillColor('#4b5563').text('Integrated Tax Levy (18% GST):', 320, tableTop);
    doc.fillColor('#1f2937').text(`₹${Number(invoice.taxAmount).toFixed(2)}`, 480, tableTop, { align: 'right', width: 70 });

    tableTop += 20;
    doc.font('Helvetica-Bold').fontSize(12).fillColor('#1e3a8a').text('Gross Total Payable Volume:', 300, tableTop);
    doc.text(`₹${Number(invoice.totalAmount).toFixed(2)}`, 480, tableTop, { align: 'right', width: 70 });

    // Close and finalize compilation stream execution
    doc.end();

  } catch (error) {
    if (!res.headersSent) {
      res.status(500).json({ message: 'Error compiling legal document printable stream.' });
    }
  }
};

export const getAllInvoices = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const invoices = await clients.invoice.findMany({
      include: {
        purchaseOrder: {
          include: {
            quotation: {
              include: {
                vendor: true
              }
            }
          }
        }
      }
    });
    res.status(200).json({ status: 'success', data: { invoices } });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch invoices.' });
  }
};