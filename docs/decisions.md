# Product decisions

- Approved operating model: private external technician network with dispatcher oversight.
- Phase 1 uses fictional textile data and local persistence. Demo roles show the intended navigation and remain open within the preview.
- Toolchain: Next.js App Router, React, TypeScript, Tailwind CSS, Node SQLite.
- Reports use a single open incident per machine. A future dispatch lifecycle will distinguish repair completion from production restart.
- Research context: a pilot cluster is still to be selected and field research has yet to be conducted.

## Phase 1 verification

- Next.js production build and TypeScript check passed on Node.js 24.22.3.
- Chromium checks passed for desktop navigation, all four routes at 390px, report validation, persistence after reload, Admin visibility, and duplicate prevention.
- The browser write checks used a separate database. SQLite confirmed that one report changed the machine state and produced exactly one incident.
- The workspace preview runs with its own synthetic seed database on port 3000. The Company page returned HTTP 200 and loaded in the workspace browser.
