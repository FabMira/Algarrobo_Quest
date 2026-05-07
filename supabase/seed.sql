-- Seed data — run after 001_initial_schema.sql
-- Safe to re-run (ON CONFLICT DO NOTHING)

INSERT INTO settings (id, family1_name, family2_name, start_date)
VALUES ('settings', 'Family 1', 'Family 2', CURRENT_DATE)
ON CONFLICT (id) DO NOTHING;

INSERT INTO payment_lines (name, target_amount) VALUES
  ('Down Payment Credit', 50000.00),
  ('Mortgage', 100000.00);
