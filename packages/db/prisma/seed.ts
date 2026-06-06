import { Role, VendorStatus, RfqStatus, QuotationStatus, ApprovalAction, PoStatus, InvoiceStatus } from '@prisma/client';
import bcrypt from 'bcrypt';
import { clients as prisma } from '../src/db';

async function main() {
  console.log('Clearing existing data...');
  await prisma.activityLog.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.purchaseOrder.deleteMany();
  await prisma.approvalWorkflow.deleteMany();
  await prisma.quotationItem.deleteMany();
  await prisma.quotation.deleteMany();
  await prisma.rfqVendorAssignment.deleteMany();
  await prisma.rfqItem.deleteMany();
  await prisma.rfq.deleteMany();
  await prisma.vendor.deleteMany();
  await prisma.user.deleteMany();

  console.log('Seeding Users...');
  const passwordHash = await bcrypt.hash('password123', 10);

  // Admin
  const admin = await prisma.user.create({
    data: {
      name: 'Nitya Parmar',
      email: 'admin@vendorbridge.com',
      passwordHash,
      role: Role.ADMIN,
    },
  });

  // Manager
  const manager = await prisma.user.create({
    data: {
      name: 'Procurement Manager',
      email: 'manager@vendorbridge.com',
      passwordHash,
      role: Role.MANAGER,
    },
  });

  // Procurement Officer
  const officer = await prisma.user.create({
    data: {
      name: 'John Officer',
      email: 'officer@vendorbridge.com',
      passwordHash,
      role: Role.PROCUREMENT_OFFICER,
    },
  });

  // Vendors
  const vendorUser1 = await prisma.user.create({
    data: { name: 'TechCorp Vendor', email: 'vendor1@techcorp.com', passwordHash, role: Role.VENDOR },
  });
  const vendorUser2 = await prisma.user.create({
    data: { name: 'OfficeSupplies Inc', email: 'vendor2@office.com', passwordHash, role: Role.VENDOR },
  });
  const vendorUser3 = await prisma.user.create({
    data: { name: 'Global Logistics', email: 'vendor3@logistics.com', passwordHash, role: Role.VENDOR },
  });

  console.log('Seeding Vendor Profiles...');
  const v1 = await prisma.vendor.create({
    data: {
      userId: vendorUser1.id,
      companyName: 'TechCorp Solutions',
      gstNumber: 'GSTIN1234567890',
      contactPhone: '+1-555-0101',
      category: 'IT Hardware',
      status: VendorStatus.ACTIVE,
      rating: 4.8,
    },
  });
  const v2 = await prisma.vendor.create({
    data: {
      userId: vendorUser2.id,
      companyName: 'OfficeSupplies Inc.',
      gstNumber: 'GSTIN0987654321',
      contactPhone: '+1-555-0202',
      category: 'Stationery',
      status: VendorStatus.ACTIVE,
      rating: 4.5,
    },
  });
  const v3 = await prisma.vendor.create({
    data: {
      userId: vendorUser3.id,
      companyName: 'Global Logistics',
      gstNumber: 'GSTIN1122334455',
      contactPhone: '+1-555-0303',
      category: 'Shipping',
      status: VendorStatus.PENDING_REVIEW,
      rating: 0.0,
    },
  });

  console.log('Seeding RFQs...');
  const rfq1 = await prisma.rfq.create({
    data: {
      createdBy: admin.id,
      title: 'Supply of Laptops for Engineering Team',
      description: 'We need 50 high-performance laptops for the new engineering hires.',
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      status: RfqStatus.ACTIVE,
      items: {
        create: [
          { productName: 'MacBook Pro 16" M3 Max', quantity: 30 },
          { productName: 'Dell XPS 15', quantity: 20 },
        ],
      },
      invitedVendors: {
        create: [
          { vendorId: v1.id },
          { vendorId: v2.id }, // Accidentally invited a stationery vendor
        ],
      },
    },
    include: { items: true },
  });

  const rfq2 = await prisma.rfq.create({
    data: {
      createdBy: officer.id,
      title: 'Quarterly Office Stationery',
      description: 'Standard office supplies for Q3.',
      deadline: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // Ended 2 days ago
      status: RfqStatus.CLOSED,
      items: {
        create: [
          { productName: 'A4 Paper Rims', quantity: 100 },
          { productName: 'Ergonomic Chairs', quantity: 10 },
        ],
      },
      invitedVendors: {
        create: [
          { vendorId: v2.id },
        ],
      },
    },
    include: { items: true },
  });

  console.log('Seeding Quotations...');
  const q1 = await prisma.quotation.create({
    data: {
      rfqId: rfq1.id,
      vendorId: v1.id,
      deliveryTimelineDays: 14,
      notes: 'We can deliver the MacBooks in 7 days, Dells in 14 days.',
      status: QuotationStatus.SUBMITTED,
      items: {
        create: [
          { rfqItemId: rfq1.items[0].id, unitPrice: 3500 },
          { rfqItemId: rfq1.items[1].id, unitPrice: 2000 },
        ],
      },
    },
    include: { items: true },
  });

  const q2 = await prisma.quotation.create({
    data: {
      rfqId: rfq2.id,
      vendorId: v2.id,
      deliveryTimelineDays: 5,
      notes: 'Available in stock.',
      status: QuotationStatus.SELECTED,
      items: {
        create: [
          { rfqItemId: rfq2.items[0].id, unitPrice: 5 },
          { rfqItemId: rfq2.items[1].id, unitPrice: 150 },
        ],
      },
    },
    include: { items: true },
  });

  console.log('Seeding Approvals...');
  const approval1 = await prisma.approvalWorkflow.create({
    data: {
      rfqId: rfq2.id,
      selectedQuotationId: q2.id,
      reviewedBy: manager.id,
      action: ApprovalAction.APPROVED,
      remarks: 'Looks good. Pricing is within budget.',
    },
  });

  console.log('Seeding Purchase Orders & Invoices...');
  const po1 = await prisma.purchaseOrder.create({
    data: {
      poNumber: 'PO-' + Date.now(),
      rfqId: rfq2.id,
      quotationId: q2.id,
      status: PoStatus.ISSUED,
    },
  });

  // Calculate totals
  const subtotal = 100 * 5 + 10 * 150; // 500 + 1500 = 2000
  const tax = subtotal * 0.1; // 200
  const total = subtotal + tax; // 2200

  const inv1 = await prisma.invoice.create({
    data: {
      purchaseOrderId: po1.id,
      subtotal: subtotal,
      taxAmount: tax,
      totalAmount: total,
      status: InvoiceStatus.UNPAID,
    },
  });

  console.log('Seeding Activity Logs...');
  await prisma.activityLog.createMany({
    data: [
      { userId: admin.id, actionType: 'RFQ_CREATED', description: 'Created RFQ: Supply of Laptops for Engineering Team' },
      { userId: vendorUser1.id, actionType: 'QUOTATION_SUBMITTED', description: 'TechCorp Solutions submitted a quotation for RFQ: Supply of Laptops for Engineering Team' },
      { userId: officer.id, actionType: 'RFQ_CREATED', description: 'Created RFQ: Quarterly Office Stationery' },
      { userId: vendorUser2.id, actionType: 'QUOTATION_SUBMITTED', description: 'OfficeSupplies Inc. submitted a quotation for RFQ: Quarterly Office Stationery' },
      { userId: manager.id, actionType: 'QUOTATION_APPROVED', description: 'Approved quotation from OfficeSupplies Inc.' },
      { userId: officer.id, actionType: 'PO_GENERATED', description: `Generated Purchase Order ${po1.poNumber}` },
      { userId: officer.id, actionType: 'INVOICE_GENERATED', description: 'Generated Invoice for PO ' + po1.poNumber },
    ],
  });

  console.log('Seed completed successfully!');
  console.log(`Test Admin Login: admin@vendorbridge.com / password123`);
  console.log(`Test Vendor Login: vendor1@techcorp.com / password123`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
