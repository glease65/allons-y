## 2024-10-26 - Secure & Accessible List Rendering
**Learning:** The application's original list rendering used `innerHTML` string interpolation, which made adding dynamic `aria-label`s impossible without regex/parsing and introduced XSS vulnerabilities.
**Action:** When touching list components, refactor to `document.createElement` to enable proper accessibility attributes and direct event listener attachment.
