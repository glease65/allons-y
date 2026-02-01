## 2026-02-01 - Improving Timeline Interaction
**Learning:** Replacing `innerHTML` string injection with `document.createElement` not only prevents XSS but makes it significantly easier to attach specific event listeners and dynamic ARIA attributes (like `aria-label` with item context) without query selectors.
**Action:** Prefer `createElement` for list items that require interaction or context-specific accessibility attributes.
