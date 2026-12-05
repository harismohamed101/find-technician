# Find Technician product requirements

Textile factories need to identify the right technician quickly during a breakdown. This product serves knitting and rotary screen printing with a private external technician network overseen by a dispatcher.

## Phase 1

- Provide a public-facing-style landing screen within the private preview, with Company, Technician, and Admin demo entry points.
- Show Company machine states, active incidents, technician availability, and a report action at desktop and mobile sizes.
- Persist synthetic incidents and update the corresponding machine status. Reject missing machines, invalid reports, and duplicate open incidents.
- Provide Technician roster and Admin incident queue views. Label fictional data throughout.

## Future scope

Matching by machine family, model, skill, and authorization. Simulated offers, response deadlines, escalation, assignment, arrival, repair completion, and production restart tracking. Pilot release depends on credential verification, tenant access controls, confirmed coverage, and authorized communications.

## Assumptions and metrics

Discovery and recruitment are pending. In a future pilot, measure median and p90 request-to-acceptance time, eligible request acceptance rate, arrival delay, and breakdown-to-restart time. Report missing timestamps separately and compare with a measured baseline before estimating savings.
