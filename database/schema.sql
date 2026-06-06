-- =============================================================================
-- VendorBridge ERP — Complete Database Schema
-- =============================================================================
-- This schema defines the core tables for the Procurement ERP system.
-- It covers vendor management, quotation (bid) tracking, purchase order
-- generation, and a comprehensive audit log for accountability.
--
-- Database: PostgreSQL 14+
-- UUID generation requires the pgcrypto or gen_random_uuid() support.
-- =============================================================================


-- =============================================================================
-- EXTENSION: Ensure UUID generation is available
-- =============================================================================
-- gen_random_uuid() is built-in from PostgreSQL 13+, but we enable pgcrypto
-- as a safety net for older versions or Supabase compatibility.
-- =============================================================================
CREATE EXTENSION IF NOT EXISTS "pgcrypto";


-- =============================================================================
-- TABLE: vendors
-- =============================================================================
-- Stores all registered vendor/supplier information.
-- Each vendor is uniquely identified by a UUID and must have a unique email.
-- =============================================================================
CREATE TABLE IF NOT EXISTS vendors (
    -- Unique identifier for the vendor, auto-generated UUID
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Full name of the vendor contact person
    name VARCHAR(255) NOT NULL,

    -- Vendor's email address — must be unique across the system
    email VARCHAR(255) NOT NULL UNIQUE,

    -- The vendor's registered company/business name
    company_name VARCHAR(255),

    -- Contact phone number (international format supported)
    phone VARCHAR(50),

    -- Full postal/physical address of the vendor
    address TEXT,

    -- Timestamp of when this vendor record was created
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- =============================================================================
-- TABLE: quotations (a.k.a. Bids)
-- =============================================================================
-- Stores bid/quotation submissions from vendors.
-- Each quotation references a vendor and includes item details, pricing,
-- and a workflow status (PENDING → APPROVED / REJECTED / CANCELLED).
-- The total_price column is auto-computed as (quantity * unit_price).
-- =============================================================================
CREATE TABLE IF NOT EXISTS quotations (
    -- Unique identifier for the quotation
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Foreign key linking to the vendor who submitted this quotation
    vendor_id UUID NOT NULL REFERENCES vendors(id),

    -- Detailed description of the item/service being quoted
    item_description TEXT NOT NULL,

    -- Number of units being quoted — must be a positive integer
    quantity INTEGER NOT NULL CHECK (quantity > 0),

    -- Price per unit — must be a positive decimal value
    unit_price NUMERIC(12, 2) NOT NULL CHECK (unit_price > 0),

    -- Auto-calculated total price: quantity × unit_price
    -- This is a STORED generated column — PostgreSQL computes & persists it
    total_price NUMERIC(14, 2) GENERATED ALWAYS AS (quantity * unit_price) STORED,

    -- Workflow status of the quotation
    -- Valid transitions: PENDING → APPROVED | REJECTED | CANCELLED
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED')),

    -- Timestamp of when the quotation was first submitted
    submitted_at TIMESTAMPTZ DEFAULT NOW(),

    -- Timestamp of the last update — auto-maintained by a trigger (see below)
    updated_at TIMESTAMPTZ DEFAULT NOW()
);


-- =============================================================================
-- TABLE: purchase_orders
-- =============================================================================
-- Generated when a quotation is approved. Links back to both the quotation
-- and the vendor. Contains full financial breakdown including tax.
-- The po_number is a human-readable, unique identifier (e.g., PO-2026-0001).
-- =============================================================================
CREATE TABLE IF NOT EXISTS purchase_orders (
    -- Unique identifier for the purchase order
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- Human-readable PO number — must be unique (e.g., "PO-2026-0001")
    po_number VARCHAR(50) NOT NULL UNIQUE,

    -- Foreign key to the approved quotation this PO was generated from
    quotation_id UUID NOT NULL REFERENCES quotations(id),

    -- Foreign key to the vendor fulfilling this order
    vendor_id UUID NOT NULL REFERENCES vendors(id),

    -- Net amount before tax
    subtotal NUMERIC(14, 2) NOT NULL,

    -- Applicable tax rate as a percentage (default 18% GST)
    tax_rate NUMERIC(5, 2) NOT NULL DEFAULT 18.00,

    -- Calculated tax amount (subtotal × tax_rate / 100)
    tax_amount NUMERIC(14, 2) NOT NULL,

    -- Grand total payable (subtotal + tax_amount)
    total_amount NUMERIC(14, 2) NOT NULL,

    -- Lifecycle status of the purchase order
    status VARCHAR(20) NOT NULL DEFAULT 'ISSUED',

    -- Timestamp of when this PO was issued
    issued_at TIMESTAMPTZ DEFAULT NOW(),

    -- UUID of the user/admin who approved/issued this PO
    approved_by UUID NOT NULL
);


-- =============================================================================
-- TABLE: audit_logs
-- =============================================================================
-- Immutable log of all significant actions performed in the system.
-- Used for compliance, debugging, and accountability.
-- Every mutation (create, update, delete) on key entities should be logged here.
-- =============================================================================
CREATE TABLE IF NOT EXISTS audit_logs (
    -- Unique identifier for the log entry
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    -- The action that was performed (e.g., 'CREATE_VENDOR', 'APPROVE_QUOTATION')
    action VARCHAR(50) NOT NULL,

    -- The type of entity affected (e.g., 'vendor', 'quotation', 'purchase_order')
    entity_type VARCHAR(50) NOT NULL,

    -- UUID of the specific entity that was affected
    entity_id UUID NOT NULL,

    -- UUID of the user who performed the action
    performed_by UUID NOT NULL,

    -- Additional context/payload stored as JSON (e.g., old values, new values)
    metadata JSONB DEFAULT '{}',

    -- IP address of the client that initiated the action
    ip_address INET,

    -- Timestamp of when the action was performed
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- =============================================================================
-- INDEXES
-- =============================================================================
-- Strategic indexes to speed up the most common query patterns:
--   • Filtering quotations by status (dashboard views, reporting)
--   • Looking up quotations by vendor (vendor portal, vendor detail pages)
--   • Finding purchase orders by their source quotation
--   • Finding purchase orders by vendor
--   • Searching audit logs by action type, entity, or performer
-- =============================================================================

-- Quotation indexes — frequently filtered by status and vendor
CREATE INDEX IF NOT EXISTS idx_quotations_status
    ON quotations(status);

CREATE INDEX IF NOT EXISTS idx_quotations_vendor_id
    ON quotations(vendor_id);

-- Purchase order indexes — lookups by source quotation and vendor
CREATE INDEX IF NOT EXISTS idx_purchase_orders_quotation_id
    ON purchase_orders(quotation_id);

CREATE INDEX IF NOT EXISTS idx_purchase_orders_vendor_id
    ON purchase_orders(vendor_id);

-- Audit log indexes — critical for compliance queries and filtering
CREATE INDEX IF NOT EXISTS idx_audit_logs_action
    ON audit_logs(action);

CREATE INDEX IF NOT EXISTS idx_audit_logs_entity_id
    ON audit_logs(entity_id);

CREATE INDEX IF NOT EXISTS idx_audit_logs_performed_by
    ON audit_logs(performed_by);


-- =============================================================================
-- TRIGGER FUNCTION: auto_update_updated_at()
-- =============================================================================
-- Automatically sets the `updated_at` column to the current timestamp
-- whenever a row in the quotations table is updated.
-- This ensures `updated_at` is always accurate without relying on
-- application-level code to set it manually.
-- =============================================================================
CREATE OR REPLACE FUNCTION auto_update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    -- Set updated_at to the current timestamp on every row update
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;


-- =============================================================================
-- TRIGGER: trg_quotations_updated_at
-- =============================================================================
-- Attaches the auto_update_updated_at() function to the quotations table.
-- Fires BEFORE UPDATE so the new timestamp is written in the same operation.
-- =============================================================================
DROP TRIGGER IF EXISTS trg_quotations_updated_at ON quotations;

CREATE TRIGGER trg_quotations_updated_at
    BEFORE UPDATE ON quotations
    FOR EACH ROW
    EXECUTE FUNCTION auto_update_updated_at();


-- =============================================================================
-- END OF SCHEMA
-- =============================================================================
-- To apply this schema, run:
--   psql -U <user> -d <database> -f database/schema.sql
--
-- Or via Supabase SQL Editor: copy-paste the entire file and execute.
-- =============================================================================
