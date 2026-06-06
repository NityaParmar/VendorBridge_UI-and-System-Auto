import { Router } from 'express';
import { protect, restrictTo } from '../middleware/authMiddleware';
import { getDashboardAnalytics, getFullAuditLogs } from '../controller/analytics.controller';

const router:Router = Router();

// Secure tracking routes for corporate oversight personnel
router.get('/dashboard-summary', protect, restrictTo('ADMIN', 'PROCUREMENT_OFFICER', 'MANAGER'), getDashboardAnalytics);
router.get('/audit-trail', protect, restrictTo('ADMIN'), getFullAuditLogs);

export default router;