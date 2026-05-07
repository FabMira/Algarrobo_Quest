-- ============================================================
-- Migration: 001_initial_schema.sql
-- Land Payment Tracker — initial tables, indexes, and RLS
-- ============================================================

-- Settings (single row, id = 'settings')
CREATE TABLE IF NOT EXISTS settings (
  id TEXT PRIMARY KEY DEFAULT 'settings',
  family1_name TEXT NOT NULL DEFAULT 'Family 1',
  family2_name TEXT NOT NULL DEFAULT 'Family 2',
  start_date DATE NOT NULL DEFAULT CURRENT_DATE,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Payment Lines (e.g., Down Payment Credit, Mortgage)
CREATE TABLE IF NOT EXISTS payment_lines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  target_amount NUMERIC(12,2) NOT NULL CHECK (target_amount > 0),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Payments
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_line_id UUID NOT NULL REFERENCES payment_lines(id) ON DELETE CASCADE,
  family_id TEXT NOT NULL CHECK (family_id IN ('1','2')),
  amount NUMERIC(12,2) NOT NULL CHECK (amount > 0),
  payment_date DATE NOT NULL,
  notes TEXT,
  attachment_url TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for query performance
CREATE INDEX IF NOT EXISTS idx_payments_family_id ON payments(family_id);
CREATE INDEX IF NOT EXISTS idx_payments_payment_line_id ON payments(payment_line_id);
CREATE INDEX IF NOT EXISTS idx_payments_payment_date ON payments(payment_date DESC);

-- Enable Row Level Security
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_lines ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- RLS Policies: all authenticated users have full access (2-family app)
CREATE POLICY "Authenticated read settings"
  ON settings FOR SELECT TO authenticated USING (true);

CREATE POLICY "Authenticated update settings"
  ON settings FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated insert settings"
  ON settings FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated all payment_lines"
  ON payment_lines FOR ALL TO authenticated USING (true);

CREATE POLICY "Authenticated all payments"
  ON payments FOR ALL TO authenticated USING (true);
