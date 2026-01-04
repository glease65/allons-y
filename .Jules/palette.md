## 2024-05-22 - Accessibility in Dynamic Lists
**Learning:** Dynamic lists with repeated interactive elements (like "Delete" buttons) need context. A screen reader user hearing "Delete, Delete, Delete" has no idea which item is being targeted.
**Action:** Always add `aria-label` with the item's content (e.g., "Delete activity: [Item Name]") to repeated actions in a list. Also, avoid `innerHTML` for rendering user content to prevent XSS.
