## 2026-01-18 - Repeated Action Accessibility
**Learning:** List-based delete actions without context (just "Delete") create confusion for screen reader users and lack safety against accidental clicks.
**Action:** Always pair `aria-label="Delete [Item Name]"` with a confirmation step for destructive list actions.
