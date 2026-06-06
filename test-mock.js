// test-mock.js
// This script mocks the database and external services to test the automationService logic.

const prismaClientPath = require.resolve('./config/prismaClient');
require.cache[prismaClientPath] = {
  id: prismaClientPath,
  filename: prismaClientPath,
  loaded: true,
  exports: {
    $transaction: async (callback) => {
      const tx = {
        quotation: {
          findUnique: async ({ where }) => {
            console.log(`[Mock Prisma] Fetched quotation ${where.id}`);
            return {
              id: where.id,
              vendorId: 'v-123',
              itemDescription: '100x Office Chairs',
              quantity: 100,
              unitPrice: 50,
              totalPrice: 5000,
              status: 'PENDING',
              vendor: {
                id: 'v-123',
                name: 'Jane Doe',
                email: 'jane@example.com',
                companyName: 'Office Supplies Co.'
              }
            };
          },
          update: async ({ where, data }) => {
            console.log(`[Mock Prisma] Updated quotation ${where.id} status to ${data.status}`);
            return {
              id: where.id,
              status: data.status,
              itemDescription: '100x Office Chairs',
              quantity: 100,
              unitPrice: 50,
              totalPrice: 5000,
            };
          }
        },
        purchaseOrder: {
          create: async ({ data }) => {
            console.log(`[Mock Prisma] Created PO ${data.poNumber}`);
            return {
              id: 'po-123',
              ...data,
              issuedAt: new Date()
            };
          }
        },
        auditLog: {
          create: async ({ data }) => {
            console.log(`[Mock Prisma] Created AuditLog for action ${data.action}`);
            return {
              id: 'audit-123',
              ...data,
              createdAt: new Date()
            };
          }
        }
      };
      return callback(tx);
    }
  }
};

const pdfServicePath = require.resolve('./services/pdfService');
require.cache[pdfServicePath] = {
  id: pdfServicePath,
  filename: pdfServicePath,
  loaded: true,
  exports: {
    generateInvoicePDF: async (po, qt, vendor) => {
      console.log(`[Mock PDF Service] Generating PDF for PO ${po.poNumber}`);
      return Buffer.from('fake pdf content');
    }
  }
};

const emailServicePath = require.resolve('./services/emailService');
require.cache[emailServicePath] = {
  id: emailServicePath,
  filename: emailServicePath,
  loaded: true,
  exports: {
    sendPurchaseOrderEmail: async (email, name, poNumber, pdf) => {
      console.log(`[Mock Email Service] Sending email to ${email} with PO ${poNumber}`);
      return true;
    }
  }
};

const { processBidApproval } = require('./services/automationService');

async function run() {
  console.log('--- Starting Test Run ---');
  try {
    const result = await processBidApproval('bid-456', 'mgr-789');
    console.log('\n--- Final Result ---');
    console.log(JSON.stringify(result, null, 2));
  } catch (err) {
    console.error('\n--- Test Failed ---');
    console.error(err);
  }
}

run();
