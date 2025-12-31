## 2024-10-26 - Destructive Action Confirmation
**Learning:** Destructive actions (like delete) without confirmation lead to accidental data loss and user frustration.
**Action:** Always implement a confirmation step (native `confirm()` or modal) for destructive actions, and ensure the trigger is accessible with a context-specific `aria-label`.
