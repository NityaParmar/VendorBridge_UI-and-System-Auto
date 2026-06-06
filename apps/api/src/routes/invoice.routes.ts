import { Router } from 'express';
import { protect } from '../middleware/authMiddleware';
import { downloadInvoicePdf, getAllInvoices, sendInvoiceEmail } from '../controller/invoice.controller';

const router:Router = Router();

router.get('/', protect, getAllInvoices);
router.get('/:invoiceId/download', protect, downloadInvoicePdf);
router.post('/:invoiceId/email', protect, sendInvoiceEmail);

export default router;