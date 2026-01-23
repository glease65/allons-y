## 2025-02-23 - DOM Security & Accessibility Pattern
**Learning:** The legacy codebase frequently uses `innerHTML` for list rendering, which prevents direct event listener attachment and exposes XSS risks. This also makes it harder to inject dynamic `aria-label` attributes for context (e.g., "Delete [Item Name]").
**Action:** When touching any list rendering code, refactor from `innerHTML` template strings to `document.createElement()` to enable secure text insertion (`textContent`) and direct attribute/listener binding.
