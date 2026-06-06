import { Response } from 'express';
import { clients } from '@repo/db/clients';
import { AuthenticatedRequest } from '../middleware/authMiddleware'; 

const TAX_RATE = 0.18; // 18% GST

export const processApprovalWorkflow = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { rfqId, selectedQuotationId, action, remarks } = req.body; // action can be 'APPROVED' or 'REJECTED'
    const managerId = req.user?.id;

    if (!managerId) {
      res.status(401).json({ message: 'Invalid manager profile.' });
      return;
    }

    // Handle Rejection using plain string 'REJECTED'
    if (action === 'REJECTED') {
      await clients.$transaction(async (tx) => {
        await tx.approvalWorkflow.create({
          data: { rfqId, selectedQuotationId, reviewedBy: managerId, action: 'REJECTED', remarks },
        });
        await tx.quotation.update({ where: { id: selectedQuotationId }, data: { status: 'REJECTED' } });
      });
      res.status(200).json({ message: 'Quotation rejected successfully.' });
      return;
    }

    // Handle Approval Process using plain strings ('APPROVED', 'SELECTED', 'ISSUED', 'UNPAID')
    const executionResults = await clients.$transaction(async (tx) => {
      const workflowLog = await tx.approvalWorkflow.create({
        data: { rfqId, selectedQuotationId, reviewedBy: managerId, action: 'APPROVED', remarks },
      });

      await tx.rfq.update({ where: { id: rfqId }, data: { status: 'APPROVED' } });
      await tx.quotation.update({ where: { id: selectedQuotationId }, data: { status: 'SELECTED' } });

      const poReference = `PO-${Date.now().toString().slice(-6)}-VB`;

      const purchaseOrder = await tx.purchaseOrder.create({
        data: {
          poNumber: poReference,
          rfqId,
          quotationId: selectedQuotationId,
          status: 'ISSUED',
        },
      });

      const quotationDetails = await tx.quotation.findUnique({
        where: { id: selectedQuotationId },
        include: { items: { include: { rfqItem: true } } },
      });

      if (!quotationDetails) throw new Error('Selected quotation items not found.');

      const subtotal = quotationDetails.items.reduce((sum, item) => {
        return sum + Number(item.unitPrice) * item.rfqItem.quantity;
      }, 0);

      const taxAmount = subtotal * TAX_RATE;
      const totalAmount = subtotal + taxAmount;

      const invoice = await tx.invoice.create({
        data: {
          purchaseOrderId: purchaseOrder.id,
          subtotal,
          taxAmount,
          totalAmount,
          status: 'UNPAID',
        },
      });

      await tx.activityLog.create({
        data: {
          userId: managerId,
          actionType: 'PROCUREMENT_APPROVED',
          description: `Contract assigned to PO ${poReference}. Total: ₹${totalAmount.toFixed(2)}.`,
        },
      });

      return { purchaseOrder, invoice };
    });

    res.status(201).json({
      status: 'success',
      message: 'Workflow approved. Documents generated.',
      data: executionResults,
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Error processing financial ERP step.' });
  }
};