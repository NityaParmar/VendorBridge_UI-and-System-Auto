import { Response } from 'express';
import { clients } from '@repo/db/clients';
import { AuthenticatedRequest } from '../middleware/authMiddleware'; 



// ADMIN: Get all registered vendors
export const getVendorsList = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const vendors = await clients.vendor.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    });
    res.status(200).json({ status: 'success', data: { vendors } });
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve vendor directory.' });
  }
};

// ADMIN: Approve or Blacklist a vendor
export const updateVendorStatus = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const vendorId = Array.isArray(req.params.vendorId) ? req.params.vendorId[0] : req.params.vendorId;
    const { status } = req.body; // Expecting plain strings: 'ACTIVE', 'BLACKLISTED', or 'PENDING_REVIEW'

    if (!vendorId) {
      res.status(400).json({ message: 'Vendor ID is required.' });
      return;
    }

    const updated = await clients.vendor.update({
      where: { id: vendorId },
      data: { status },
    });

    // Optional: Log this action to your activity logs
    await clients.activityLog.create({
      data: {
        userId: req.user?.id || '',
        actionType: 'VENDOR_STATUS_UPDATE',
        description: `Vendor profile ${updated.companyName} status modified to ${status}.`,
      },
    });

    res.status(200).json({ status: 'success', data: { vendor: updated } });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update vendor operational status.' });
  }
};