
import { addActivity, renderTimeline, deleteActivity, getActivities } from '../js/timeline.js';

// Mocks
const localStorageStore = {};
global.localStorage = {
  getItem: (key) => localStorageStore[key] || null,
  setItem: (key, val) => { localStorageStore[key] = val; },
  clear: () => { for(let k in localStorageStore) delete localStorageStore[k]; }
};

// Minimal DOM implementation
class Node {
  constructor(tagName) {
    this.tagName = tagName;
    this.children = [];
    this.attributes = {};
    this.style = {};
    this.dataset = {};
    this.textContent = '';
    this._innerHTML = '';
    this.eventListeners = {};
  }

  set innerHTML(val) {
      this._innerHTML = val;
      if (val === '') {
          this.children = [];
      }
  }
  get innerHTML() { return this._innerHTML; }

  appendChild(node) {
    this.children.push(node);
    node.parentNode = this;
  }

  setAttribute(name, val) {
    this.attributes[name] = val;
  }

  getAttribute(name) {
      return this.attributes[name];
  }

  addEventListener(event, handler) {
    if (!this.eventListeners[event]) this.eventListeners[event] = [];
    this.eventListeners[event].push(handler);
  }

  click() {
    if (this.eventListeners['click']) {
      this.eventListeners['click'].forEach(fn => fn());
    }
  }

  // Helper to find descendants
  querySelectorAll(selector) {
      let results = [];
      if (selector.startsWith('.')) {
          const className = selector.slice(1);
          // Check self (if we supported classList, simplified here)
          if (this.attributes['class'] && this.attributes['class'].split(' ').includes(className)) {
              results.push(this);
          }
          // Check children
          this.children.forEach(child => {
              results = results.concat(child.querySelectorAll(selector));
          });
      }
      return results;
  }
}

global.document = {
  createElement: (tag) => new Node(tag.toUpperCase()),
  createTextNode: (text) => {
      const n = new Node('#TEXT');
      n.textContent = text;
      return n;
  }
};

global.window = global;
let confirmCalled = false;
global.confirm = (msg) => {
    confirmCalled = true;
    console.log(`CONFIRM DIALOG: ${msg}`);
    return true; // Auto-confirm
};

// --- TEST EXECUTION ---

console.log('--- TEST START ---');

// Setup
global.localStorage.clear();
addActivity("Test Activity 123");

const container = new Node('UL');

console.log('Rendering timeline...');
renderTimeline(container);

// Inspect results
const items = container.children;
if (items.length !== 1) {
    console.error(`Expected 1 item, found ${items.length}`);
    process.exit(1);
}

const li = items[0];
console.log('Checking LI structure...');

// Check if we are using the new structure (children) or old (innerHTML)
if (li.children.length === 0 && li.innerHTML.includes('<button')) {
    console.log('⚠️ Detected OLD implementation (innerHTML usage). Test expecting NEW implementation.');
    // Force fail to ensure we know we haven't updated yet, or just log.
    // Since we want to use this script to VERIFY changes, it failing now is correct.
    console.error('FAIL: Implementation has not been updated to use createElement/confirm yet.');
    process.exit(1);
} else {
    // Verify structure
    // We expect: span.time, span.text, button.delete-btn
    const button = li.children.find(c => c.tagName === 'BUTTON');
    if (!button) {
        console.error('No button found in LI children');
        process.exit(1);
    }

    // Verify Aria Label
    const ariaLabel = button.getAttribute('aria-label');
    console.log(`Button aria-label: "${ariaLabel}"`);

    if (!ariaLabel || !ariaLabel.includes('Delete activity') || !ariaLabel.includes('Test Activity 123')) {
        console.error('❌ FAIL: Button missing correct aria-label');
        process.exit(1);
    } else {
        console.log('✅ PASS: Button has correct aria-label');
    }

    // Verify Confirm Dialog
    console.log('Testing delete click...');
    confirmCalled = false;
    button.click();

    if (!confirmCalled) {
         console.error('❌ FAIL: Confirm dialog was NOT called on delete');
         process.exit(1);
    } else {
        console.log('✅ PASS: Confirm dialog called');
    }

    // Verify item removed
    renderTimeline(container);
    if (container.children.length !== 0) {
        console.error('❌ FAIL: Item was not removed after confirmed delete');
        process.exit(1);
    } else {
         console.log('✅ PASS: Item removed');
    }
}

console.log('--- TEST COMPLETE ---');
