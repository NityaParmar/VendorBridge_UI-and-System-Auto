import { Router } from 'express';
import { protect ,restrictTo } from '../middleware/authMiddleware'; 
import { createRfq ,getAllRfqs } from '../controller/rfqcontroller'; 

const router:Router = Router();

// Create a new RFQ (Only Procurement Officers have authorization)
router.post(
  '/', 
  protect, 
  restrictTo('PROCUREMENT_OFFICER'), 
  createRfq
);

// Fetch RFQ records (Context-aware: Vendors see assigned items, staff see all)
router.get(
  '/', 
  protect, 
  getAllRfqs
);

export default router;