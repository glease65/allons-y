## 2026-01-05 - Safe Rendering & Confirmation Patterns
**Learning:** Using `innerHTML` for list items with user content creates XSS vulnerabilities and makes it harder to attach event listeners cleanly. Using `createElement` enables safer `textContent` usage and allows direct event listener attachment, which simplifies logic (no need to re-query elements).
**Action:** Always prefer `document.createElement` + `textContent` for user-generated content, and attach event listeners during element creation.

## 2026-01-05 - Destructive Action Confirmation
**Learning:** Users can accidentally delete data in list views if buttons are prominent. A simple native `confirm()` dialog is a high-value, low-code safeguard.
**Action:** Add confirmation checks for all deletion events.
