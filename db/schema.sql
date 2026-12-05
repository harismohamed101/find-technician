CREATE TABLE IF NOT EXISTS machines (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, family TEXT NOT NULL,
  model TEXT NOT NULL, location TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('Operational', 'Breakdown', 'Maintenance'))
) STRICT;
CREATE TABLE IF NOT EXISTS technicians (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL, specialty TEXT NOT NULL,
  availability TEXT NOT NULL CHECK (availability IN ('Available', 'On assignment', 'Off shift'))
) STRICT;
CREATE TABLE IF NOT EXISTS breakdowns (
  id INTEGER PRIMARY KEY, machine_id TEXT NOT NULL REFERENCES machines(id),
  summary TEXT NOT NULL CHECK (length(summary) BETWEEN 5 AND 280),
  priority TEXT NOT NULL CHECK (priority IN ('Critical', 'High', 'Normal')),
  status TEXT NOT NULL DEFAULT 'Awaiting dispatch'
    CHECK (status IN ('Awaiting dispatch', 'Technician en route', 'Resolved')),
  reported_at TEXT NOT NULL
) STRICT;
CREATE UNIQUE INDEX IF NOT EXISTS one_active_breakdown
ON breakdowns(machine_id) WHERE status <> 'Resolved';
