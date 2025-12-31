
from playwright.sync_api import sync_playwright
import time

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context()
        page = context.new_page()

        # Use localhost
        page.goto('http://localhost:8000/index.html')

        # Wait a bit for JS to init
        time.sleep(1)

        # Add a test activity via console
        page.evaluate('''
            const text = 'Test Activity for Deletion';
            if (window._addActivity) {
                window._addActivity(text);
                window._renderTimeline(document.getElementById('timeline'));
            } else {
                console.error('window._addActivity not found');
            }
        ''')

        # Locate the delete button
        delete_btn = page.locator('button.delete-btn').first

        if delete_btn.count() == 0:
             print('FAIL: No delete button found (Activity addition failed?)')
             browser.close()
             return

        # Verify ARIA label
        aria_label = delete_btn.get_attribute('aria-label')
        print(f'ARIA Label: {aria_label}')
        if aria_label != 'Delete activity: Test Activity for Deletion':
            print('FAIL: ARIA label incorrect')
        else:
            print('PASS: ARIA label correct')

        # Screenshot before click
        page.screenshot(path='verification/before_delete.png')

        # Setup dialog handler
        def handle_dialog(dialog):
            print(f'Dialog message: {dialog.message}')
            if 'Are you sure you want to delete' in dialog.message:
                print('PASS: Confirmation dialog appeared')
                dialog.accept()
            else:
                print('FAIL: Dialog message incorrect')
                dialog.dismiss()

        page.on('dialog', handle_dialog)

        # Click delete
        delete_btn.click()

        # Verify item is gone
        time.sleep(0.5) # allow render
        if page.locator('li').count() == 0:
            print('PASS: Item deleted after confirmation')
        else:
            print('FAIL: Item not deleted')

        page.screenshot(path='verification/after_delete.png')

        browser.close()

if __name__ == '__main__':
    run()
