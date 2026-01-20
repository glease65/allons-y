## 2025-02-18 - Safe & Accessible Timeline Rendering
**Learning:** The timeline relied on `innerHTML` injection, which prevented adding event listeners for confirmation dialogs and exposed XSS risks.
**Action:** Refactored to `document.createElement`. This pattern should be standard for all dynamic lists in this app to allow proper `aria-label` context and event handling.
