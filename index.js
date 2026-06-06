/**
 * ============================================================================
 * VendorBridge ERP — Entry Point
 * ============================================================================
 *
 * This module bootstraps the system automation layer:
 *
 *   1. Verifies that the PostgreSQL connection is reachable via Prisma.
 *   2. Imports and re-exports the core automation functions so that API
 *      routes (or any other consumer) only need to import from this file.
 *   3. Logs a startup banner confirming successful initialisation.
 *
 * Usage from an API route:
 *   const { processBidApproval, getBidStatus } = require('./index');
 * ============================================================================
 */

const prisma = require('./config/prismaClient');
const { processBidApproval, approveBid, getBidStatus } = require('./services/automationService');

/* ────────────────────────────────────────────────────────────────────────── */
/*  Re-export automation functions for convenient consumption                */
/* ────────────────────────────────────────────────────────────────────────── */

module.exports = { processBidApproval, approveBid, getBidStatus };

/* ────────────────────────────────────────────────────────────────────────── */
/*  Self-executing startup routine                                           */
/* ────────────────────────────────────────────────────────────────────────── */

/**
 * Immediately-invoked async function that runs once when this module is
 * first imported.  It performs a lightweight health-check against the
 * database via Prisma and prints a startup banner.
 *
 * If the database is unreachable the error is logged but the process is
 * NOT terminated — the caller may still want to register routes and retry
 * connectivity later (e.g. when running behind a load-balancer that
 * handles health probes).
 */
(async () => {
  try {
    // ── Verify database connectivity via Prisma ──
    // Execute the simplest possible query to confirm Prisma can
    // acquire a connection and talk to PostgreSQL.
    const result = await prisma.$queryRaw`SELECT NOW() AS server_time`;
    const serverTime = result[0].server_time;

    console.log('──────────────────────────────────────────────────');
    console.log('  VendorBridge ERP - System Automation Module initialized');
    console.log('──────────────────────────────────────────────────');
    console.log(`  Database connected   : ✓  (via Prisma ORM)`);
    console.log(`  Server time          : ${serverTime}`);
    console.log(`  Automation functions  : processBidApproval, getBidStatus`);
    console.log('──────────────────────────────────────────────────');
  } catch (err) {
    // Log the error but do NOT crash — the database may come online later.
    console.error('──────────────────────────────────────────────────');
    console.error('  VendorBridge ERP - System Automation Module');
    console.error('  ⚠  Database connection failed at startup');
    console.error(`  Error: ${err.message}`);
    console.error('──────────────────────────────────────────────────');
  }
})();
