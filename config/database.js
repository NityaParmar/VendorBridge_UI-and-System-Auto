// =============================================================================
// VendorBridge ERP — Database Connection Pool Configuration
// =============================================================================
// This module creates and exports a PostgreSQL connection pool using the `pg`
// package. It is configured for Supabase-hosted databases with SSL enabled.
//
// The pool manages a set of reusable database connections, preventing the
// overhead of opening/closing connections on every query. All modules in the
// application import this single shared pool instance.
// =============================================================================

// -----------------------------------------------------------------------------
// Load environment variables from the .env file into process.env
// This MUST be called before accessing any process.env.SUPABASE_* variables
// -----------------------------------------------------------------------------
const dotenv = require('dotenv');
dotenv.config();

// -----------------------------------------------------------------------------
// Import the Pool class from the pg (node-postgres) package
// Pool manages a collection of clients and handles connection lifecycle
// -----------------------------------------------------------------------------
const { Pool } = require('pg');

// =============================================================================
// Create the connection pool
// =============================================================================
// Configuration is pulled entirely from environment variables so that
// credentials are never hard-coded. Defaults are provided where sensible.
// =============================================================================
const pool = new Pool({
    // ----- Connection Parameters -----

    // Database server hostname (Supabase provides this in project settings)
    host: process.env.SUPABASE_DB_HOST,

    // PostgreSQL port — Supabase default is 5432
    port: parseInt(process.env.SUPABASE_DB_PORT, 10) || 5432,

    // Name of the database to connect to
    database: process.env.SUPABASE_DB_NAME,

    // Database user (typically 'postgres' for Supabase)
    user: process.env.SUPABASE_DB_USER,

    // Database password — keep this secret and never commit it to version control
    password: process.env.SUPABASE_DB_PASSWORD,

    // ----- Pool Tuning Parameters -----

    // Maximum number of clients the pool can hold at once
    // 20 is a good balance between throughput and resource usage
    max: 20,

    // How long (ms) a client can sit idle in the pool before being closed
    // 30 seconds prevents stale connections from accumulating
    idleTimeoutMillis: 30000,

    // How long (ms) to wait when requesting a new client from the pool
    // 5 seconds prevents the app from hanging if the DB is unreachable
    connectionTimeoutMillis: 5000,

    // ----- SSL Configuration -----
    // Supabase requires SSL connections. We disable strict certificate
    // validation (rejectUnauthorized: false) because Supabase uses
    // self-signed or internally-managed certificates.
    // In a production environment with custom certs, set this to true
    // and provide the CA certificate.
    ssl: {
        rejectUnauthorized: false,
    },
});

// =============================================================================
// Event Listener: 'error'
// =============================================================================
// Catches unexpected errors on idle clients sitting in the pool.
// Without this handler, such errors would crash the Node.js process.
// Common causes: network interruptions, DB server restarts, timeouts.
// =============================================================================
pool.on('error', (err, client) => {
    console.error('❌ [Database Pool] Unexpected error on idle client:', err.message);
    console.error('   Stack:', err.stack);
});

// =============================================================================
// Event Listener: 'connect'
// =============================================================================
// Fires every time a new client is successfully created and connected.
// Useful for debugging connection issues and confirming pool health.
// In production, you may want to reduce this to avoid log noise.
// =============================================================================
pool.on('connect', (client) => {
    console.log('✅ [Database Pool] New client connected to PostgreSQL');
});

// =============================================================================
// Export the pool instance
// =============================================================================
// Other modules import this pool and use pool.query() or pool.connect()
// to execute SQL statements against the database.
//
// Usage example:
//   const pool = require('./config/database');
//   const result = await pool.query('SELECT * FROM vendors WHERE id = $1', [id]);
// =============================================================================
module.exports = pool;
