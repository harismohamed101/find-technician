import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";

export type Machine = { id: string; name: string; family: string; model: string; location: string; status: "Operational" | "Breakdown" | "Maintenance" };
export type Technician = { id: number; name: string; specialty: string; availability: string };
export type Breakdown = { id: number; machine_id: string; machine: string; summary: string; priority: string; status: string; reported_at: string };

const schema = readFileSync(join(process.cwd(), "db/schema.sql"), "utf8");
const seed = readFileSync(join(process.cwd(), "db/seed.sql"), "utf8");

function withDatabase<T>(run: (db: DatabaseSync) => T): T {
  const file = process.env.FIND_TECHNICIAN_DB ?? join(process.cwd(), "data/demo.sqlite");
  mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file, { timeout: 5000 });
  try {
    db.exec("BEGIN IMMEDIATE");
    try {
      db.exec("CREATE TABLE IF NOT EXISTS demo_setup (version INTEGER PRIMARY KEY) STRICT");
      if (!db.prepare("SELECT 1 FROM demo_setup WHERE version = 1").get()) {
        db.exec(schema);
        db.exec(seed);
        db.exec("INSERT INTO demo_setup VALUES (1)");
      }
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
    return run(db);
  } finally {
    db.close();
  }
}

export function getOverview() {
  return withDatabase((db) => ({
    machines: db.prepare("SELECT * FROM machines ORDER BY rowid").all() as Machine[],
    technicians: db.prepare("SELECT * FROM technicians ORDER BY id").all() as Technician[],
    breakdowns: db.prepare(`
      SELECT b.*, m.name AS machine FROM breakdowns b
      JOIN machines m ON m.id = b.machine_id WHERE b.status <> 'Resolved'
      ORDER BY CASE b.priority WHEN 'Critical' THEN 0 WHEN 'High' THEN 1 ELSE 2 END, b.reported_at DESC
    `).all() as Breakdown[],
  }));
}

export function createBreakdown(machineId: string, summary: string, priority: string) {
  return withDatabase((db) => {
    db.exec("BEGIN IMMEDIATE");
    try {
      const machine = db.prepare("SELECT id FROM machines WHERE id = ?").get(machineId);
      const active = db.prepare("SELECT id FROM breakdowns WHERE machine_id = ? AND status <> 'Resolved'").get(machineId);
      if (!machine || active) {
        db.exec("ROLLBACK");
        return machine ? "duplicate" : "missing";
      }
      db.prepare("INSERT INTO breakdowns (machine_id, summary, priority, reported_at) VALUES (?, ?, ?, ?)")
        .run(machineId, summary, priority, new Date().toISOString());
      db.prepare("UPDATE machines SET status = 'Breakdown' WHERE id = ?").run(machineId);
      db.exec("COMMIT");
      return "created";
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  });
}
