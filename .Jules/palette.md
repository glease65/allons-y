## 2024-05-23 - Micro-interactions Matter
**Learning:** Even simple list items need careful consideration. Using `innerHTML` is easy but unsafe and hard to animate/access. Building DOM elements manually allows for better security (XSS prevention) and accessibility (ARIA labels on dynamic content).
**Action:** Always prefer `document.createElement` over `innerHTML` for list rendering, especially when user content is involved. It allows attaching event listeners directly, avoiding re-querying the DOM.
