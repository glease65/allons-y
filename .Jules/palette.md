## 2024-05-22 - Deletion Safety & Accessibility
**Learning:** Rendered lists using `innerHTML` prevented secure event attachment and easy `aria-label` injection.
**Action:** Refactored to `document.createElement` to simultaneously solve XSS risks, add dynamic ARIA labels, and attach confirmation logic to delete buttons.
