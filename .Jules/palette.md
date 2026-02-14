## 2025-02-17 - Destructive Action Confirmation
**Learning:** Users can accidentally delete items in a single click if no confirmation is present. Native `confirm()` is a low-cost, accessible safeguard for destructive actions in vanilla JS apps.
**Action:** Always wrap delete handlers in a confirmation check.

## 2025-02-17 - Dynamic Content Accessibility
**Learning:** Generating list items with `innerHTML` makes it hard to add dynamic accessibility attributes like specific `aria-label`s (e.g., "Delete activity: [text]").
**Action:** Use `document.createElement` to build complex list items, allowing easier attribute injection.
