## 2024-05-22 - Timeline Accessibility and Safety
**Learning:** Rendering user input via `innerHTML` is a common pattern for speed but introduces XSS risks and makes granular accessibility (like unique ARIA labels per item) difficult. Refactoring to `createElement` allows for safer `textContent` usage and easier attachment of specific attributes and event listeners.
**Action:** Always prefer `document.createElement` over `innerHTML` for rendering lists of user-generated content to enable better accessibility controls and security.
