## 2025-10-27 - [Destructive Action Safety]
**Learning:** Users can easily lose data (activities) with accidental clicks. Adding a native `confirm()` dialog is a high-impact, low-effort micro-UX improvement that significantly enhances safety without needing complex UI components.
**Action:** Always add confirmation steps for destructive actions (delete, reset), even if the UI is simple. Native dialogs are acceptable for "micro" improvements when custom modals are overkill or out of scope.
