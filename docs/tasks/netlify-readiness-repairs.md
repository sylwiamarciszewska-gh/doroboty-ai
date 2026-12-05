# Netlify readiness repairs

## Intent

Prevent browser tabs from overwriting one another's scenario data and update the audited development dependency tree before a Netlify release.

Move the existing recruiter prototype for Marek Nowak and the audited application safeguards into the linked fork. Preserve the course-only data boundary and the current lockfile fixes.

## Acceptance criteria

- One tab can persist changes for a given origin. A second tab can view and export data while its writes, imports and resets are rejected. Closing the writer and reloading allows the second tab to edit the latest state.
- A writer rejects a save if the stored snapshot changed since it last read or saved it. Existing version-one saves, imports, exports and unavailable-storage recovery are preserved.
- An installation from the updated lockfile passes npm audit and the full repository checks. The readiness report records the results for the tested source.
- The recruiter can open Marek's five tabs, examine the prepared conversation and add a question to a note. The interface labels the recommendation as a demo.
- Diagnostics export bounded event codes and build information. Tests exercise full scenario restore and recovery of the static build on a separate local origin.
