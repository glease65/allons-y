// js/timeline.test.js
import { describe, it, expect, beforeEach, vi } from "vitest";
/**
 * @vitest-environment jsdom
 */
import {
  addActivity,
  deleteActivity,
  getActivities,
  renderTimeline,
} from "./timeline.js";

describe("timeline.js", () => {
  beforeEach(() => {
    localStorage.clear();
    // Mock crypto.randomUUID if not present in jsdom env (it usually is in modern node but good to be safe)
    if (!global.crypto) {
      global.crypto = {
        randomUUID: () => "test-uuid-" + Math.random(),
      };
    } else if (!global.crypto.randomUUID) {
      global.crypto.randomUUID = () => "test-uuid-" + Math.random();
    }

    // Mock confirm
    global.confirm = vi.fn(() => true);
  });

  it("should add an activity", () => {
    addActivity("Test Activity");
    const activities = getActivities();
    expect(activities).toHaveLength(1);
    expect(activities[0].text).toBe("Test Activity");
  });

  it("should delete an activity", () => {
    const entry = addActivity("To be deleted");
    deleteActivity(entry.id);
    expect(getActivities()).toHaveLength(0);
  });

  it("should render activities securely (no XSS)", () => {
    const container = document.createElement("ul");
    addActivity("<img src=x onerror=alert(1)>");
    renderTimeline(container);

    const textSpan = container.querySelector(".text");
    expect(textSpan.textContent).toBe("<img src=x onerror=alert(1)>");
    // Ensure the HTML was not interpreted
    expect(textSpan.innerHTML).not.toContain("<img");
  });

  it("should ask for confirmation before deleting", () => {
    const container = document.createElement("ul");
    const entry = addActivity("Delete me");
    renderTimeline(container);

    const btn = container.querySelector(".delete-btn");

    // First try: confirm returns false
    global.confirm.mockReturnValueOnce(false);
    btn.click();
    expect(getActivities()).toHaveLength(1);

    // Second try: confirm returns true
    global.confirm.mockReturnValueOnce(true);
    btn.click();
    expect(getActivities()).toHaveLength(0);
  });
});
