## 2026-01-25 - Context-Aware Delete Actions
**Learning:** Generic "Delete" buttons in lists are a major accessibility barrier and safety risk. Screen reader users can't distinguish them, and users can accidentally trigger them.
**Action:** Always bind `aria-label` with item context (e.g., "Delete activity: [Name]") and enforce confirmation dialogs for destructive list actions.
