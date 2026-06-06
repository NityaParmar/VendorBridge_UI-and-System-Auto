import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config({ path: '../../.env' });

import authRouter from './routes/authRoutes';
import rfqRouter from './routes/rfq';
import quotationRouter from './routes/quotation.routes';
import approvalRouter from './routes/approval.routes';
import vendorRouter from './routes/vendor.routes';
import invoiceRouter from './routes/invoice.routes';
import analyticsRouter from './routes/analytics.routes';

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/rfqs', rfqRouter);
app.use('/api/quotations', quotationRouter);
app.use('/api/approvals', approvalRouter);
app.use('/api/approval', approvalRouter); // Alias for God-Level demo prompt
app.use('/api/vendors', vendorRouter);
app.use('/api/invoices', invoiceRouter);
app.use('/api/analytics', analyticsRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'VendorBridge API is running.' });
});

app.listen(3000, () => {
  console.log('VendorBridge API is listening on port 3000');
});