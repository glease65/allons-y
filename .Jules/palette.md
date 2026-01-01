## 2024-05-22 - Destructive Actions & List Accessibility
**Learning:** Destructive actions (like deleting items) require both confirmation (to prevent accidents) and unique accessible names (to provide context for screen readers).
**Action:** Always wrap delete handlers in `confirm()` and ensure buttons in lists have `aria-label="Delete [Item Name]"`.
