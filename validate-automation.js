/**
 * ============================================================================
 * VendorBridge ERP — Comprehensive Automation Validation Script
 * ============================================================================
 *
 * A standalone, zero-dependency test harness that connects to the LIVE
 * PostgreSQL database via Prisma, seeds test data, exercises every path
 * through the processBidApproval workflow, and validates database state
 * before/after each operation.
 *
 * Run:
 *   node validate-automation.js
 *
 * Prerequisites:
 *   1. A valid DATABASE_URL in your .env file
 *   2. Prisma client generated (npx prisma generate)
 *   3. Database schema applied (npx prisma db push / migrate)
 *
 * What it tests:
 *   TEST 1 — Happy Path:       Full approval workflow end-to-end
 *   TEST 2 — Double-Approval:  Rejects re-approval of an APPROVED bid
 *   TEST 3 — Rejected Bid:     Rejects approval of a REJECTED bid
 *   TEST 4 — Non-Existent Bid: Rejects approval of a fake UUID
 *   TEST 5 — Rollback Verify:  Confirms Prisma rolls back on mid-tx error
 *   TEST 6 — GST Math Audit:   Validates the 18% tax calculation precision
 *
 * Cleanup:
 *   All test data is automatically removed after tests complete
 *   (even if tests fail) via the finally block.
 * ============================================================================
 */

require('dotenv').config();
const prisma = require('./config/prismaClient');

/* ────────────────────────────────────────────────────────────────────────── */
/*  Test utilities                                                           */
/* ────────────────────────────────────────────────────────────────────────── */

/** Counters for the final summary. */
let passed = 0;
let failed = 0;
const failures = [];

/**
 * Assert a condition and log the result.
 *
 * @param {string} label   - Human-readable description of the assertion.
 * @param {boolean} condition - The boolean condition to assert.
 */
function assert(label, condition) {
  if (condition) {
    passed++;
    console.log(`    ✅ PASS: ${label}`);
  } else {
    failed++;
    failures.push(label);
    console.log(`    ❌ FAIL: ${label}`);
  }
}

/**
 * Print a bold section header.
 * @param {string} title
 */
function header(title) {
  console.log(`\n${'═'.repeat(70)}`);
  console.log(`  ${title}`);
  console.log(`${'═'.repeat(70)}`);
}

/**
 * Print a sub-section divider.
 * @param {string} title
 */
function subheader(title) {
  console.log(`\n  ── ${title} ${'─'.repeat(Math.max(0, 60 - title.length))}`);
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Test Data Constants                                                      */
/* ────────────────────────────────────────────────────────────────────────── */

/** A fake manager UUID used across all tests. */
const TEST_MANAGER_ID = '00000000-0000-4000-a000-000000000001';

/** Prefix used to identify and clean up test vendors. */
const TEST_EMAIL_PREFIX = 'vb-test-validator';

/* ────────────────────────────────────────────────────────────────────────── */
/*  Seed helpers                                                             */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * Create a test vendor and a quotation with the given status.
 *
 * @param {string} status     - The initial status for the quotation.
 * @param {number} quantity   - Item quantity.
 * @param {number} unitPrice  - Price per unit.
 * @param {string} [suffix]   - Optional email suffix for uniqueness.
 * @returns {Promise<{ vendor: object, quotation: object }>}
 */
async function seedTestData(status, quantity, unitPrice, suffix = '') {
  const uniqueTag = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${suffix}`;

  const vendor = await prisma.vendor.create({
    data: {
      name: `Test Vendor ${uniqueTag}`,
      email: `${TEST_EMAIL_PREFIX}-${uniqueTag}@example.com`,
      companyName: 'VB Validation Corp',
      phone: '+1-555-0100',
      address: '123 Test Street, Validation City',
    },
  });

  const quotation = await prisma.quotation.create({
    data: {
      vendorId: vendor.id,
      itemDescription: `Test Item — validation run ${uniqueTag}`,
      quantity: quantity,
      unitPrice: unitPrice,
      totalPrice: quantity * unitPrice,
      status: status,
    },
  });

  return { vendor, quotation };
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Cleanup helper                                                           */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * Remove ALL test data created by this script.
 * Deletes in reverse-dependency order to avoid FK violations.
 */
async function cleanupTestData() {
  subheader('Cleanup: Removing all test data');

  // Find all test vendor IDs.
  const testVendors = await prisma.vendor.findMany({
    where: { email: { startsWith: TEST_EMAIL_PREFIX } },
    select: { id: true },
  });

  const vendorIds = testVendors.map((v) => v.id);

  if (vendorIds.length === 0) {
    console.log('    No test data to clean up.');
    return;
  }

  // Delete in FK-safe order: audit_logs → purchase_orders → quotations → vendors.
  // Audit logs reference entity_id which could be a quotation ID.
  const quotations = await prisma.quotation.findMany({
    where: { vendorId: { in: vendorIds } },
    select: { id: true },
  });
  const quotationIds = quotations.map((q) => q.id);

  if (quotationIds.length > 0) {
    const auditDeleted = await prisma.auditLog.deleteMany({
      where: { entityId: { in: quotationIds } },
    });
    console.log(`    Deleted ${auditDeleted.count} audit log(s).`);

    const poDeleted = await prisma.purchaseOrder.deleteMany({
      where: { quotationId: { in: quotationIds } },
    });
    console.log(`    Deleted ${poDeleted.count} purchase order(s).`);

    const quotDeleted = await prisma.quotation.deleteMany({
      where: { id: { in: quotationIds } },
    });
    console.log(`    Deleted ${quotDeleted.count} quotation(s).`);
  }

  const vendorDeleted = await prisma.vendor.deleteMany({
    where: { id: { in: vendorIds } },
  });
  console.log(`    Deleted ${vendorDeleted.count} vendor(s).`);
  console.log('    ✓ Cleanup complete.');
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Import the service under test                                            */
/*  We require it AFTER dotenv so DATABASE_URL is available.                  */
/* ────────────────────────────────────────────────────────────────────────── */

const { processBidApproval, getBidStatus } = require('./services/automationService');

/* ══════════════════════════════════════════════════════════════════════════ */
/*  TEST SUITE                                                               */
/* ══════════════════════════════════════════════════════════════════════════ */

async function runTests() {
  header('VendorBridge ERP — Automation Validation Suite');
  console.log(`  Timestamp : ${new Date().toISOString()}`);
  console.log(`  Database  : ${process.env.DATABASE_URL ? '✓ DATABASE_URL is set' : '✗ DATABASE_URL is MISSING'}`);

  // ── Verify database connectivity ──
  subheader('Database Connectivity Check');
  try {
    const result = await prisma.$queryRaw`SELECT NOW() AS server_time`;
    console.log(`    ✓ Connected to PostgreSQL — Server time: ${result[0].server_time}`);
  } catch (err) {
    console.error(`    ✗ Cannot connect to database: ${err.message}`);
    console.error('    Aborting tests. Fix your DATABASE_URL in .env and try again.');
    process.exit(1);
  }

  /* ================================================================== */
  /*  TEST 1 — Happy Path: Full Approval Workflow                        */
  /* ================================================================== */

  header('TEST 1 — Happy Path: Full Bid Approval Workflow');

  const test1 = await seedTestData('PENDING', 50, 200.00, '-t1');
  console.log(`    Seeded vendor:    ${test1.vendor.id}`);
  console.log(`    Seeded quotation: ${test1.quotation.id} (status: ${test1.quotation.status})`);

  subheader('Pre-Execution State');
  const preStatus = await getBidStatus(test1.quotation.id);
  console.log(`    Quotation status BEFORE approval: ${preStatus}`);
  assert('Pre-status is PENDING', preStatus === 'PENDING');

  const prePOCount = await prisma.purchaseOrder.count({
    where: { quotationId: test1.quotation.id },
  });
  console.log(`    Purchase orders for this bid BEFORE: ${prePOCount}`);
  assert('No POs exist before approval', prePOCount === 0);

  subheader('Executing processBidApproval()');
  let result1;
  try {
    result1 = await processBidApproval(test1.quotation.id, TEST_MANAGER_ID);
    console.log(`    ✓ processBidApproval returned successfully.`);
    assert('Function returned success: true', result1.success === true);
  } catch (err) {
    console.error(`    ✗ processBidApproval threw: ${err.message}`);
    assert('Function should not throw on valid PENDING bid', false);
  }

  subheader('Post-Execution Database State');

  // Verify quotation status changed.
  const postStatus = await getBidStatus(test1.quotation.id);
  console.log(`    Quotation status AFTER approval: ${postStatus}`);
  assert('Post-status is APPROVED', postStatus === 'APPROVED');

  // Verify PO was created.
  const createdPOs = await prisma.purchaseOrder.findMany({
    where: { quotationId: test1.quotation.id },
  });
  console.log(`    Purchase orders created: ${createdPOs.length}`);
  assert('Exactly 1 PO was created', createdPOs.length === 1);

  if (createdPOs.length === 1) {
    const po = createdPOs[0];
    console.log(`    PO Number    : ${po.poNumber}`);
    console.log(`    Subtotal     : ${po.subtotal}`);
    console.log(`    Tax Rate     : ${po.taxRate}%`);
    console.log(`    Tax Amount   : ${po.taxAmount}`);
    console.log(`    Total Amount : ${po.totalAmount}`);
    console.log(`    Status       : ${po.status}`);
    console.log(`    Approved By  : ${po.approvedBy}`);

    assert('PO number starts with "PO-"', po.poNumber.startsWith('PO-'));
    assert('PO status is GENERATED', po.status === 'GENERATED');
    assert('PO approved_by matches manager ID', po.approvedBy === TEST_MANAGER_ID);

    // GST math validation.
    const expectedSubtotal = 50 * 200;
    const expectedTax = Math.round(expectedSubtotal * 0.18 * 100) / 100;
    const expectedTotal = Math.round((expectedSubtotal + expectedTax) * 100) / 100;

    assert(`Subtotal is ${expectedSubtotal}`, Number(po.subtotal) === expectedSubtotal);
    assert(`Tax amount is ${expectedTax} (18% of ${expectedSubtotal})`, Number(po.taxAmount) === expectedTax);
    assert(`Total amount is ${expectedTotal}`, Number(po.totalAmount) === expectedTotal);
  }

  // Verify audit log was created.
  const auditLogs = await prisma.auditLog.findMany({
    where: {
      entityId: test1.quotation.id,
      action: 'BID_APPROVED_BY_MANAGER',
    },
  });
  console.log(`    Audit log entries: ${auditLogs.length}`);
  assert('Exactly 1 audit log was created', auditLogs.length === 1);

  if (auditLogs.length === 1) {
    const audit = auditLogs[0];
    console.log(`    Audit action     : ${audit.action}`);
    console.log(`    Audit entity     : ${audit.entityType} / ${audit.entityId}`);
    console.log(`    Audit performed  : ${audit.performedBy}`);
    assert('Audit action is BID_APPROVED_BY_MANAGER', audit.action === 'BID_APPROVED_BY_MANAGER');
    assert('Audit entityType is QUOTATION', audit.entityType === 'QUOTATION');
    assert('Audit performedBy matches manager ID', audit.performedBy === TEST_MANAGER_ID);
  }

  // Verify return payload structure.
  if (result1) {
    subheader('Return Payload Validation');
    assert('Payload has data.bid', !!result1.data?.bid);
    assert('Payload has data.purchaseOrder', !!result1.data?.purchaseOrder);
    assert('Payload has data.vendor', !!result1.data?.vendor);
    assert('Payload has data.audit', !!result1.data?.audit);
    assert('Payload has data.notifications', !!result1.data?.notifications);
    assert('Payload bid.status is APPROVED', result1.data?.bid?.status === 'APPROVED');
  }

  /* ================================================================== */
  /*  TEST 2 — Double-Approval Hack: Re-approving an APPROVED bid       */
  /* ================================================================== */

  header('TEST 2 — Double-Approval Hack: Re-approving an APPROVED Bid');

  subheader('Attempting second approval on same bid');
  try {
    await processBidApproval(test1.quotation.id, TEST_MANAGER_ID);
    assert('Should have thrown an error for double-approval', false);
  } catch (err) {
    console.log(`    ✓ Correctly threw: "${err.message}"`);
    assert('Error message mentions "already APPROVED"', err.message.includes('APPROVED'));
  }

  // Verify no duplicate PO was created.
  const postDoubleApprovePOs = await prisma.purchaseOrder.count({
    where: { quotationId: test1.quotation.id },
  });
  console.log(`    PO count after double-approval attempt: ${postDoubleApprovePOs}`);
  assert('Still exactly 1 PO (no duplicate)', postDoubleApprovePOs === 1);

  /* ================================================================== */
  /*  TEST 3 — Approving a REJECTED Bid                                  */
  /* ================================================================== */

  header('TEST 3 — Approving a REJECTED Bid');

  const test3 = await seedTestData('REJECTED', 10, 100.00, '-t3');
  console.log(`    Seeded REJECTED quotation: ${test3.quotation.id}`);

  try {
    await processBidApproval(test3.quotation.id, TEST_MANAGER_ID);
    assert('Should have thrown an error for REJECTED bid', false);
  } catch (err) {
    console.log(`    ✓ Correctly threw: "${err.message}"`);
    assert('Error message mentions "already REJECTED"', err.message.includes('REJECTED'));
  }

  // Verify no PO was created.
  const rejectedPOs = await prisma.purchaseOrder.count({
    where: { quotationId: test3.quotation.id },
  });
  assert('No PO created for REJECTED bid', rejectedPOs === 0);

  /* ================================================================== */
  /*  TEST 4 — Non-Existent Bid ID                                       */
  /* ================================================================== */

  header('TEST 4 — Non-Existent Bid ID');

  const fakeBidId = '00000000-0000-4000-a000-ffffffffffff';
  try {
    await processBidApproval(fakeBidId, TEST_MANAGER_ID);
    assert('Should have thrown for non-existent bid', false);
  } catch (err) {
    console.log(`    ✓ Correctly threw: "${err.message}"`);
    assert('Error mentions "not found"', err.message.toLowerCase().includes('not found'));
  }

  /* ================================================================== */
  /*  TEST 5 — Rollback Verification: Simulated Mid-Transaction Failure  */
  /* ================================================================== */

  header('TEST 5 — Rollback Verification: Simulated Mid-Transaction Failure');

  const test5 = await seedTestData('PENDING', 25, 400.00, '-t5');
  console.log(`    Seeded PENDING quotation: ${test5.quotation.id}`);

  subheader('Simulating mid-transaction crash via Prisma $transaction');

  // We simulate a failure by running a raw $transaction that updates the
  // quotation to APPROVED and then deliberately throws BEFORE creating the PO.
  // After the throw, we verify the quotation status has been rolled back.
  try {
    await prisma.$transaction(async (tx) => {
      // Step 1: Update quotation (this should be rolled back).
      await tx.quotation.update({
        where: { id: test5.quotation.id },
        data: { status: 'APPROVED' },
      });

      // Step 2: Verify it reads as APPROVED inside the transaction.
      const midTxState = await tx.quotation.findUnique({
        where: { id: test5.quotation.id },
        select: { status: true },
      });
      console.log(`    Mid-transaction status (inside tx): ${midTxState.status}`);

      // Step 3: DELIBERATELY THROW to force rollback.
      throw new Error('SIMULATED_FAILURE: Forced crash to test rollback');
    });
    assert('Transaction should have thrown', false);
  } catch (err) {
    console.log(`    ✓ Transaction threw: "${err.message}"`);
    assert('Error is our simulated failure', err.message.includes('SIMULATED_FAILURE'));
  }

  // Verify the quotation status was rolled back to PENDING.
  const rolledBackStatus = await getBidStatus(test5.quotation.id);
  console.log(`    Quotation status AFTER rollback: ${rolledBackStatus}`);
  assert('Status rolled back to PENDING', rolledBackStatus === 'PENDING');

  // Verify no PO was created.
  const rollbackPOs = await prisma.purchaseOrder.count({
    where: { quotationId: test5.quotation.id },
  });
  assert('No PO created after rollback', rollbackPOs === 0);

  // Verify no audit log was created.
  const rollbackAudits = await prisma.auditLog.count({
    where: { entityId: test5.quotation.id },
  });
  assert('No audit log created after rollback', rollbackAudits === 0);

  // Now approve it for real to confirm the bid is still usable.
  subheader('Re-approving the rolled-back bid (should succeed)');
  try {
    const recoveryResult = await processBidApproval(test5.quotation.id, TEST_MANAGER_ID);
    console.log(`    ✓ Recovery approval succeeded — PO: ${recoveryResult.data.purchaseOrder.poNumber}`);
    assert('Recovery approval returned success', recoveryResult.success === true);
  } catch (err) {
    console.error(`    ✗ Recovery approval failed: ${err.message}`);
    assert('Recovery approval should succeed', false);
  }

  /* ================================================================== */
  /*  TEST 6 — GST Math Precision Audit                                  */
  /* ================================================================== */

  header('TEST 6 — GST Math Precision Audit (Edge-Case Decimals)');

  // Use a price that produces tricky decimal arithmetic.
  const test6 = await seedTestData('PENDING', 7, 333.33, '-t6');
  console.log(`    Seeded: 7 × $333.33 = $${7 * 333.33} base price`);

  try {
    const result6 = await processBidApproval(test6.quotation.id, TEST_MANAGER_ID);
    const po6 = result6.data.purchaseOrder;

    const expectedSubtotal6 = 7 * 333.33;
    const expectedTax6 = Math.round(expectedSubtotal6 * 0.18 * 100) / 100;
    const expectedTotal6 = Math.round((expectedSubtotal6 + expectedTax6) * 100) / 100;

    console.log(`    Subtotal : ${po6.subtotal} (expected: ${expectedSubtotal6})`);
    console.log(`    Tax      : ${po6.taxAmount} (expected: ${expectedTax6})`);
    console.log(`    Total    : ${po6.totalAmount} (expected: ${expectedTotal6})`);

    assert(`Subtotal matches: ${Number(po6.subtotal)} === ${expectedSubtotal6}`, Number(po6.subtotal) === expectedSubtotal6);
    assert(`Tax matches: ${Number(po6.taxAmount)} === ${expectedTax6}`, Number(po6.taxAmount) === expectedTax6);
    assert(`Total matches: ${Number(po6.totalAmount)} === ${expectedTotal6}`, Number(po6.totalAmount) === expectedTotal6);
    assert('Tax rate is 18', Number(po6.taxRate) === 18);
  } catch (err) {
    console.error(`    ✗ Test 6 failed: ${err.message}`);
    assert('GST math test should not throw', false);
  }

  /* ================================================================== */
  /*  FINAL SUMMARY                                                      */
  /* ================================================================== */

  header('VALIDATION SUMMARY');
  console.log(`    Total assertions: ${passed + failed}`);
  console.log(`    ✅ Passed: ${passed}`);
  console.log(`    ❌ Failed: ${failed}`);

  if (failures.length > 0) {
    console.log(`\n    Failed assertions:`);
    failures.forEach((f, i) => console.log(`      ${i + 1}. ${f}`));
  }

  console.log(`\n${'═'.repeat(70)}`);
  if (failed === 0) {
    console.log('  🎉 ALL TESTS PASSED — Your automation module is production-ready!');
  } else {
    console.log('  ⚠  SOME TESTS FAILED — Review the failures above before shipping.');
  }
  console.log(`${'═'.repeat(70)}\n`);
}

/* ══════════════════════════════════════════════════════════════════════════ */
/*  Main execution                                                          */
/* ══════════════════════════════════════════════════════════════════════════ */

(async () => {
  try {
    await runTests();
  } catch (err) {
    console.error(`\n  💥 UNHANDLED ERROR: ${err.message}`);
    console.error(`     Stack: ${err.stack}`);
  } finally {
    // Always clean up test data, even if tests crash.
    try {
      await cleanupTestData();
    } catch (cleanupErr) {
      console.error(`  ⚠ Cleanup failed: ${cleanupErr.message}`);
    }

    // Disconnect Prisma to release the connection pool.
    await prisma.$disconnect();
    console.log('  ✓ Prisma disconnected. Validation complete.\n');
  }
})();
