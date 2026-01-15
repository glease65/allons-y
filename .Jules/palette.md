## 2024-05-22 - [Secure Rendering and Confirmation]
**Learning:** Using `innerHTML` for user-generated content poses XSS risks and makes it harder to attach event listeners or accessible attributes directly. Refactoring to `document.createElement` allows for safer code, cleaner event handling (no second pass needed), and easy addition of ARIA attributes.
**Action:** Always prefer `document.createElement` over `innerHTML` when handling dynamic data. For destructive actions like deletion, always include a `confirm()` dialog to prevent user error.
