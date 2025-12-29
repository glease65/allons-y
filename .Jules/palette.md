## 2025-02-18 - Safe & Accessible Dynamic Content
**Learning:** Using `innerHTML` for dynamic lists prevented adding context-specific `aria-label`s to interactive elements and exposed XSS risks.
**Action:** Always build dynamic lists using `document.createElement` to safely handle user content and programmatically attach accessibility attributes and event listeners.
