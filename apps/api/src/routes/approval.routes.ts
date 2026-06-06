import { Router } from 'express';
import { protect ,restrictTo } from '../middleware/authMiddleware'; 
import { processApprovalWorkflow } from '../controller/approval';

const router:Router = Router();

// Process the Manager approval gate to auto-generate POs and Invoices
router.post(
  '/process', 
  protect, 
  restrictTo('MANAGER', 'ADMIN'), 
  processApprovalWorkflow
);

// Alias for the user's specific demo script requirement
router.post(
  '/', 
  protect, 
  restrictTo('MANAGER', 'ADMIN'), 
  processApprovalWorkflow
);

export default router;