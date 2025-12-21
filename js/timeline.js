// js/timeline.js
export function addActivity(text) {
  const list = JSON.parse(localStorage.getItem('activities') || '[]');
  const entry = {
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    text: text.trim()
  };
  list.push(entry);
  localStorage.setItem('activities', JSON.stringify(list));
  return entry;
}

export function deleteActivity(id) {
  const filtered = JSON.parse(localStorage.getItem('activities') || '[]')
    .filter(item => item.id !== id);
  localStorage.setItem('activities', JSON.stringify(filtered));
}

export function deleteActivities(ids) {
  const filtered = JSON.parse(localStorage.getItem('activities') || '[]')
    .filter(item => !ids.includes(item.id));
  localStorage.setItem('activities', JSON.stringify(filtered));
}

export function getActivities() {
  return JSON.parse(localStorage.getItem('activities') || '[]');
}

export function renderTimeline(container) {
  container.innerHTML = '';
  const fragment = document.createDocumentFragment();

  getActivities()
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .forEach(({ id, timestamp, text }) => {
      const li = document.createElement('li');
      // Added checkbox for bulk selection
      li.innerHTML = `
        <input type="checkbox" class="activity-checkbox" data-id="${id}">
        <span class="time">${new Date(timestamp).toLocaleTimeString()}</span>
        <span class="text">${text}</span>
        <button class="delete-btn" data-id="${id}">Delete</button>
      `;
      fragment.appendChild(li);
    });

  container.appendChild(fragment);

  // Re-attach single delete listeners (for backward compatibility/individual delete)
  container.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      deleteActivity(btn.dataset.id);
      renderTimeline(container);
    });
  });
}
