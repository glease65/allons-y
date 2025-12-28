## 2024-05-24 - Security and Safety in Timeline
**Learning:** Destructive actions (like deleting items) require confirmation to prevent accidental data loss. Also, rendering user input via `innerHTML` is an XSS risk; `textContent` or `document.createElement` is safer and cleaner.
**Action:** Always wrap delete actions in a confirmation dialog (e.g., `confirm()`) and prefer DOM creation methods over template strings for user-generated content.
