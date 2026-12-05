# Application architecture

Next.js App Router renders the landing page and three demo workspaces. React and TypeScript define the pages and shared components. Tailwind CSS and component rules share a visual system. The app targets Node.js 24+ to use its built-in SQLite binding.

- `app/` contains routes, the shared layout, and the Company server action.
- `components/` contains workspace navigation, tables, and incident and roster views.
- `lib/db.ts` owns connection lifecycle, setup, reads, and transactional writes. `db/` contains schema and fictional seed data.
- The app creates `data/demo.sqlite` on first use. Set `FIND_TECHNICIAN_DB` to an absolute path for an isolated demo or test database.
- Schema and seed initialization run inside a transaction. A partial unique index prevents two active reports for one machine. Bound SQL parameters and server-side input checks guard writes. Report creation and machine status update commit together.
- Current workspaces are synthetic views. Real pilot use requires identity, access policy, audited dispatcher actions, site and tenant identifiers, and rate limits. Local SQLite is suitable for a single persistent app instance. Revisit database and worker placement when pilot requirements are known.
