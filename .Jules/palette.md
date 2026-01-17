## 2024-05-23 - Safe DOM Rendering & Confirmation
**Learning:** Rendering user input via `innerHTML` is a persistent security risk (XSS) that often slips into simple "vanilla JS" implementations. Replacing it with `textContent` not only secures the app but often makes code cleaner when combined with `createElement`.
**Action:** Always prefer `document.createElement` and `textContent` over template strings for dynamic content, even in small projects.

**Learning:** Destructive actions (delete) in a list feel abrupt and unsafe without confirmation.
**Action:** Always implement a confirmation step (even a simple `confirm()`) for deletions to prevent data loss and increase user confidence.

**Learning:** "Delete" buttons in a list are inaccessible without context.
**Action:** Always append the item's name/context to the `aria-label` (e.g., "Delete activity: [Name]") so screen reader users know exactly what they are deleting.
