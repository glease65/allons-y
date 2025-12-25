## 2024-05-23 - Destructive Action Confirmation

**Learning:** Even in simple personal tools, immediate deletion without confirmation causes anxiety and accidental data loss.
**Action:** Always wrap `deleteActivity` calls in a `confirm()` block, even if it feels "slower" to the power user, or provide an "Undo" toast (though confirmation is simpler for this tech stack).
