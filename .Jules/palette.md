## 2024-05-22 - [Refactoring unsafe DOM generation]
**Learning:** Found existing pattern of `innerHTML` usage for user-generated content. Refactoring to `createElement`/`textContent` not only fixed XSS risk but made adding a11y attributes (like dynamic `aria-label`) cleaner and more readable.
**Action:** When asked to add attributes to elements generated via template strings, prefer refactoring to DOM API for safety and clarity rather than string manipulation.
