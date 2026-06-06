import { Response } from 'express';
import { clients } from '@repo/db/clients';
import { AuthenticatedRequest } from '../middleware/authMiddleware'; 



export const submitQuotation = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { rfqId, deliveryTimelineDays, notes, itemPrices } = req.body;
    const userId = req.user?.id;

    const vendor = await clients.vendor.findFirst({ where: { userId } });
    if (!vendor) {
      res.status(403).json({ message: 'Only established Vendors can bid.' });
      return;
    }

    const targetRfq = await clients.rfq.findUnique({ where: { id: rfqId } });
    if (!targetRfq || new Date() > new Date(targetRfq.deadline)) {
      res.status(400).json({ message: 'Bidding window closed or invalid RFQ.' });
      return;
    }

    const quotation = await clients.$transaction(async (tx) => {
      // Using string statuses: 'SUBMITTED' and 'UNDER_REVIEW'
      const q = await tx.quotation.create({
        data: {
          rfqId,
          vendorId: vendor.id,
          deliveryTimelineDays,
          notes,
          status: 'SUBMITTED',
        },
      });

      await tx.quotationItem.createMany({
        data: itemPrices.map((item: { rfqItemId: string; unitPrice: number }) => ({
          quotationId: q.id,
          rfqItemId: item.rfqItemId,
          unitPrice: item.unitPrice,
        })),
      });

      await tx.rfq.update({
        where: { id: rfqId },
        data: { status: 'UNDER_REVIEW' },
      });

      return q;
    });

    res.status(201).json({ status: 'success', data: { quotation } });
  } catch (error) {
    res.status(500).json({ message: 'Failed to write pricing transaction row safely.' });
  }
};

// COMPASSION MATRIX FOR PROCUREMENT OFFICERS
export const getComparisonMatrix = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const rfqIdParam = req.params.rfqId;
    const rfqId = Array.isArray(rfqIdParam) ? rfqIdParam[0] : rfqIdParam;

    if (!rfqId) {
      res.status(400).json({ message: 'RFQ ID is required.' });
      return;
    }

    const quotations = await clients.quotation.findMany({
      where: { rfqId },
      include: {
        vendor: { select: { companyName: true, rating: true } },
        items: { include: { rfqItem: true } },
      },
    });

    const comparisonMatrix = quotations.map((q) => {
      const totalCost = q.items.reduce((sum, item) => {
        return sum + Number(item.unitPrice) * item.rfqItem.quantity;
      }, 0);

      return {
        quotationId: q.id,
        vendorName: q.vendor.companyName,
        vendorRating: q.vendor.rating,
        statedTimeline: `${q.deliveryTimelineDays} Days`,
        totalComputedCost: totalCost,
        breakdownLines: q.items.map((i) => ({
          product: i.rfqItem.productName,
          qty: i.rfqItem.quantity,
          quotedUnitCost: i.unitPrice,
        })),
      };
    });

    res.status(200).json({ status: 'success', data: { matrix: comparisonMatrix } });
  } catch (error) {
    res.status(500).json({ message: 'Failed to compile pricing matrix.' });
  }
}; 

