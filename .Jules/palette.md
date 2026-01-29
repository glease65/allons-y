## 2025-02-18 - Safe and Accessible Deletion
**Learning:** Destructive actions in lists need both safety (confirmation) and clarity (contextual labels). A simple native confirmation prevents data loss, while dynamic `aria-label`s (e.g., "Delete activity: [Text]") ensure screen reader users know exactly what they are deleting.
**Action:** When implementing list actions, always verify: 1) Is there a confirmation? 2) Does the button clearly describe *which* item it affects?
