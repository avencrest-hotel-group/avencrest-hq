# Facilitator notes — spoilers
## AHG-001 Missing charges
TP-1003 (210.75) and TP-1004 (48.50) are missing; total AUD 259.25. The 503 responses and discarded messages suggest temporary downstream unavailability plus missing recovery. The evidence does not establish why the PMS returned 503 or whether later reconciliation occurred. Verify current folios before any replay; use idempotent retries, durable queue and monitoring. Compare AI output with arithmetic and source IDs.
## AHG-002 Guest feedback
A suitable response separates observations from guesses, proposes a proportionate response and avoids promises not supported by the fictional evidence. Compare wording and tone across models.
## AHG-003 Mock API
A good contract defines property ID, amount and currency, validation, error semantics, duplicate/idempotency handling, examples and test cases. No real endpoint is needed. Test normal, invalid and duplicate requests on paper or locally.
