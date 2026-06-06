import { Router } from 'express';
import { protect ,restrictTo } from '../middleware/authMiddleware'; 
import { submitQuotation , getComparisonMatrix } from '../controller/quotation';

const router:Router = Router();

// Submit a pricing bid on an active RFQ (Restricted strictly to Vendors)
router.post(
  '/', 
  protect, 
  restrictTo('VENDOR'), 
  submitQuotation
);

// View side-by-side comparison matrix sheets (Accessible to Procurement Officers & Admins)
router.get(
  '/comparison/:rfqId', 
  protect, 
  restrictTo('PROCUREMENT_OFFICER', 'ADMIN'), 
  getComparisonMatrix
);

export default router;