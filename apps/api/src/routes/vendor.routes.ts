import { Router } from 'express';
import { protect, restrictTo } from '../middleware/authMiddleware';
import { getVendorsList, updateVendorStatus } from '../controller/vendor.controller';

const router:Router = Router();

// Secure both endpoints so only ADMIN users can touch them
router.get('/', protect, restrictTo('ADMIN'), getVendorsList);
router.patch('/:vendorId/status', protect, restrictTo('ADMIN'), updateVendorStatus);

export default router;