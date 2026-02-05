## 2025-02-18 - Destructive Action Confirmation & Accessibility
**Learning:** Destructive actions like deleting items were happening instantly without confirmation, and icon-only buttons lacked context for screen readers.
**Action:** Always wrap delete logic in a `confirm()` check (or custom modal) and ensure dynamic buttons have `aria-label` attributes injected at creation time.
