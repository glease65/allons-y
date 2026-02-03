## 2026-02-03 - Accessible and Safe Deletion
**Learning:** Icon-only delete buttons in lists lack context for screen readers, and immediate deletion without confirmation is a common source of user error and anxiety.
**Action:** Always add unique `aria-label`s incorporating item context (e.g., "Delete activity: [Name]") and require confirmation for destructive actions.
