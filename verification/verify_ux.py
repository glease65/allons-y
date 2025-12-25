from playwright.sync_api import sync_playwright

def verify_delete_confirmation():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to the app
        page.goto("http://localhost:8080")

        # Inject some activities into localStorage for testing
        page.evaluate("""
            localStorage.setItem('activities', JSON.stringify([
                { id: '1', timestamp: new Date().toISOString(), text: 'Test Activity 1' },
                { id: '2', timestamp: new Date().toISOString(), text: 'Test Activity 2' }
            ]));
            // Re-render
            const container = document.getElementById('timeline');
            import('./js/timeline.js').then(mod => mod.renderTimeline(container));
        """)

        page.reload() # Reload to ensure clean state and hydration

        # Wait for timeline to be populated
        page.wait_for_selector("#timeline li")

        # Take a screenshot before interaction
        page.screenshot(path="verification/before_delete.png")

        # Handle dialog
        def handle_dialog(dialog):
            print(f"Dialog message: {dialog.message}")
            dialog.accept() # Click OK

        page.on("dialog", handle_dialog)

        # Click delete on first item
        delete_btns = page.query_selector_all(".delete-btn")
        if len(delete_btns) > 0:
            print("Clicking delete button...")
            delete_btns[0].click()

            # Wait for list to update (1 item removed)
            page.wait_for_function("document.querySelectorAll('#timeline li').length === 1")

            # Screenshot after delete
            page.screenshot(path="verification/after_delete.png")
            print("Delete verification complete.")
        else:
            print("No delete buttons found!")

        browser.close()

if __name__ == "__main__":
    verify_delete_confirmation()
