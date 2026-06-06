import { Response } from 'express';
import { clients } from '@repo/db/clients';
import { AuthenticatedRequest } from '../middleware/authMiddleware'; 



// CREATE A NEW RFQ WITH ITEMS & VENDOR ASSIGNMENTS
export const createRfq = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { title, description, deadline, attachmentUrl, items, vendorIds } = req.body;
    const officerId = req.user?.id;

    if (!officerId) {
      res.status(401).json({ message: 'Unauthorized profile execution context.' });
      return;
    }

    const newRfq = await clients.$transaction(async (tx) => {
      // We pass the string 'ACTIVE' directly to the status field
      const rfq = await tx.rfq.create({
        data: {
          title,
          description,
          deadline: new Date(deadline),
          attachmentUrl,
          createdBy: officerId,
          status: 'ACTIVE', 
        },
      });

      if (items && items.length > 0) {
        await tx.rfqItem.createMany({
          data: items.map((item: { productName: string; quantity: number }) => ({
            rfqId: rfq.id,
            productName: item.productName,
            quantity: item.quantity,
          })),
        });
      }

      if (vendorIds && vendorIds.length > 0) {
        await tx.rfqVendorAssignment.createMany({
          data: vendorIds.map((vId: string) => ({
            rfqId: rfq.id,
            vendorId: vId,
          })),
        });
      }

      await tx.activityLog.create({
        data: {
          userId: officerId,
          actionType: 'RFQ_CREATION',
          description: `RFQ '${title}' initialized and sent to ${vendorIds?.length || 0} suppliers.`,
        },
      });

      return rfq;
    });

    res.status(201).json({ status: 'success', data: { rfq: newRfq } });
  } catch (error: any) {
    res.status(500).json({ message: error.message || 'Failed to process RFQ creation.' });
  }
};

// GET ALL RFQS (Context-aware: Vendors see assignments, staff see all)
export const getAllRfqs = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.id;
    const role = req.user?.role;

    if (role === 'VENDOR') {
      const vendor = await clients.vendor.findFirst({ where: { userId } });
      if (!vendor) {
        res.status(404).json({ message: 'Vendor profile mapping missing.' });
        return;
      }

      const assignedRfqs = await clients.rfq.findMany({
        where: { invitedVendors: { some: { vendorId: vendor.id } } },
        include: { items: true },
      });
      res.status(200).json({ status: 'success', data: { rfqs: assignedRfqs } });
      return;
    }

    const allRfqs = await clients.rfq.findMany({ 
      include: { items: true, creator: { select: { name: true } } } 
    });
    res.status(200).json({ status: 'success', data: { rfqs: allRfqs } });
  } catch (error) {
    res.status(500).json({ message: 'Exception triggered retrieving RFQ directory.' });
  }
};