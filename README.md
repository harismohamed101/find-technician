# Find Technician

A textile maintenance demo for knitting and rotary screen printing factories. All machines, technicians, and incidents are fictional.

## Run locally

Use Node.js 24 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Choose Company, Technician, or Admin. In Company, use **Report breakdown** to log a fictional incident. The first visit creates a local SQLite file automatically. No service accounts or keys are needed.

Run `npm run build` and `npm run typecheck` to check the application. Use `FIND_TECHNICIAN_DB` with an absolute path to run with an isolated database.
