# Development plan

1. Foundation. Verify toolchain, initialize Next.js and SQLite, document decisions, and build responsive demo routes and Company incident intake. Verify persistence, duplicate prevention, route navigation, mobile fit, and a production build.
2. Dispatch prototype. Add explainable capability and authorization matching, simulated offers, deadlines, atomic assignment, timeline events, and dispatcher fallback.
3. Reliability and QA. Exercise concurrency, missed deadlines, expiry, cancellation, authorization, restarts, and downtime calculations.
4. Pilot readiness. Validate operating hours and roster coverage in one cluster, establish baselines, and confirm operating procedures and contact permissions before involving factories.

## Phase 1 acceptance

All four routes render. Fictional machine states and incident counts agree with SQLite. A report appears in Company and Admin, persists after reload, and prevents a duplicate. The app runs locally without service accounts or API keys. Demo navigation and the reporting flow fit and work on a narrow phone viewport.
