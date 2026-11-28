# Code review

Review only new or worsened code in the change. Do not require unrelated legacy cleanup or ask a PR to clear historical debt. Prioritize security and correctness, then performance and maintainability. A convention exception needs explicit human approval.

## Findings

- **Defect:** a verified correctness, security, or performance problem with a concrete consequence. State impact and urgency from evidence.
- **Convention:** a new violation of an applicable project rule. State the rule and offending code without implying runtime harm unless evidence shows it.
- **Nit:** an optional improvement beyond project rules. Report at most two.

Defect and Convention findings require a fix before merge unless a human explicitly accepts them. Order findings by impact and recoverability.

Each finding needs a short title, precise location, evidence, and a focused fix or next check. Evidence must come from the diff, callers, safeguards, tests, a reproducer, or an execution trace. Compare with the PR base and check evidence that could disprove the finding. Do not report preferences, speculation, duplicates, or mechanical CI failures.

Report every verified Defect and Convention finding. Keep fixes local and avoid redesign without evidence. On re-review, verify fixes and report only newly verified findings. End with unresolved questions and checks actually run. Say when there are no findings, without claiming that this proves safety.
