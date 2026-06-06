// =============================================================================
// VendorBridge ERP — Prisma Client Singleton
// =============================================================================
// This module exports a single, reusable PrismaClient instance.
//
// Why a singleton?
//   In development with hot-reload (nodemon), every file change re-imports
//   modules, which would create a new PrismaClient and open a new connection
//   pool each time — quickly exhausting database connections.  By caching
//   the instance on `globalThis` we ensure only one client exists per process.
//
// Usage:
//   const prisma = require('./config/prismaClient');
//   const vendors = await prisma.vendor.findMany();
// =============================================================================

const { PrismaClient } = require('@prisma/client');

/**
 * Determine log levels based on the current environment.
 * In development we log queries for debugging; in production we only
 * surface warnings and errors.
 */
const logLevels =
  process.env.APP_ENV === 'production'
    ? ['warn', 'error']
    : ['query', 'info', 'warn', 'error'];

/**
 * Instantiate PrismaClient (or reuse the cached instance in development).
 *
 * @type {PrismaClient}
 */
const prisma =
  globalThis.__prismaClient ??
  new PrismaClient({
    log: logLevels,
  });

// In non-production environments, cache the client to survive hot-reloads.
if (process.env.APP_ENV !== 'production') {
  globalThis.__prismaClient = prisma;
}

module.exports = prisma;
