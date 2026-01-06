## 2025-01-06 - XSS Prevention and Accessibility in Dynamic Lists
**Learning:** Using `innerHTML` to render user-provided text in list items creates XSS vulnerabilities and makes it harder to attach event listeners efficiently. Building elements with `document.createElement` and `textContent` is safer and cleaner.
**Action:** Always use `textContent` for user input and attach event listeners during element creation to avoid re-querying the DOM. Always include `aria-label` for icon-only or repetitive buttons like "Delete".
