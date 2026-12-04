CREATE TABLE IF NOT EXISTS campaigns (
  id text PRIMARY KEY CHECK (id = 'CF-2026-01'),
  server_time timestamptz NOT NULL,
  can_begin boolean NOT NULL,
  next_application_number integer NOT NULL CHECK (next_application_number > 0)
);
