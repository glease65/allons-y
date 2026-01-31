## 2026-01-31 - Safe and Accessible Dynamic Lists
**Learning:** The app used `innerHTML` for rendering lists, which prevented attaching event listeners directly and made adding dynamic `aria-label` attributes difficult. It also lacked confirmation for destructive actions.
**Action:** Use `document.createElement` for dynamic content to enable direct event binding (like `confirm()` dialogs) and accessible attribute injection (like `aria-label`).
