// =============================================================================
// VendorBridge ERP — Centralized Environment Configuration
// =============================================================================
// This module loads all environment variables and exports them as a single,
// well-structured configuration object. By centralizing env var access here,
// the rest of the application never touches process.env directly — making it
// easier to validate, mock, and manage configuration.
//
// Structure:
//   config.db    → Database connection parameters
//   config.email → SMTP / email notification settings
//   config.app   → General application settings
// =============================================================================

// -----------------------------------------------------------------------------
// Load environment variables from the .env file
// This should be called as early as possible in the application lifecycle
// -----------------------------------------------------------------------------
const dotenv = require('dotenv');
dotenv.config();

// =============================================================================
// Configuration Object
// =============================================================================
// Each section groups related environment variables together.
// Defaults are provided for non-sensitive values so the app can run
// in development mode with minimal .env setup.
// =============================================================================
const config = {

    // =========================================================================
    // Database Configuration
    // =========================================================================
    // Connection parameters for the Supabase-hosted PostgreSQL database.
    // These are consumed by config/database.js to create the connection pool.
    // =========================================================================
    db: {
        // Supabase database host (e.g., "db.xxxxxxxxxxxx.supabase.co")
        host: process.env.SUPABASE_DB_HOST,

        // PostgreSQL port — default is 5432 for standard installations
        port: parseInt(process.env.SUPABASE_DB_PORT, 10) || 5432,

        // Name of the PostgreSQL database
        name: process.env.SUPABASE_DB_NAME,

        // Database user — typically "postgres" for Supabase projects
        user: process.env.SUPABASE_DB_USER,

        // Database password — never commit this to version control
        password: process.env.SUPABASE_DB_PASSWORD,
    },

    // =========================================================================
    // Email / SMTP Configuration
    // =========================================================================
    // Settings for outbound email notifications (e.g., PO delivery to vendors,
    // bid confirmation emails). Uses Nodemailer under the hood.
    // =========================================================================
    email: {
        // SMTP server hostname (e.g., "smtp.gmail.com", "smtp.sendgrid.net")
        host: process.env.SMTP_HOST,

        // SMTP server port (587 for TLS, 465 for SSL, 25 for unencrypted)
        port: parseInt(process.env.SMTP_PORT, 10) || 587,

        // SMTP authentication username
        user: process.env.SMTP_USER,

        // SMTP authentication password or app-specific password
        pass: process.env.SMTP_PASS,

        // The "From" email address that appears on outbound emails
        fromEmail: process.env.SMTP_FROM_EMAIL,

        // The display name shown alongside the From email address
        fromName: process.env.SMTP_FROM_NAME,
    },

    // =========================================================================
    // Application Configuration
    // =========================================================================
    // General application-level settings that control naming, behavior,
    // and environment-specific toggles.
    // =========================================================================
    app: {
        // Human-readable application name — used in email subjects, PDF headers, etc.
        name: process.env.APP_NAME || 'VendorBridge ERP',

        // Current environment: 'development', 'staging', or 'production'
        // Controls logging verbosity, error detail exposure, etc.
        env: process.env.APP_ENV || 'development',

        // Default tax rate as a percentage (e.g., 18 = 18% GST)
        // Used when generating purchase orders from approved quotations
        taxRate: parseFloat(process.env.TAX_RATE) || 18,
    },
};

// =============================================================================
// Export the configuration object
// =============================================================================
// Usage:
//   const config = require('./config/environment');
//   console.log(config.db.host);       // → "db.xxxx.supabase.co"
//   console.log(config.app.taxRate);    // → 18
//   console.log(config.email.fromName); // → "VendorBridge ERP"
// =============================================================================
module.exports = config;
