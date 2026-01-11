// js/timeline.js
export function addActivity(text) {
    const list = JSON.parse(localStorage.getItem('activities') || '[]');
    const entry = {
      id: crypto.randomUUID(),              // unique ID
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

  export function getActivities() {
    return JSON.parse(localStorage.getItem('activities') || '[]');
  }

  export function renderTimeline(container) {
    container.innerHTML = '';
    getActivities()
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .forEach(({ id, timestamp, text }) => {
        const li = document.createElement('li');

        // Time Span
        const timeSpan = document.createElement('span');
        timeSpan.className = 'time';
        timeSpan.textContent = new Date(timestamp).toLocaleTimeString();

        // Text Span
        const textSpan = document.createElement('span');
        textSpan.className = 'text';
        textSpan.textContent = text;

        // Delete Button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.dataset.id = id;
        deleteBtn.textContent = 'Delete';
        deleteBtn.setAttribute('aria-label', `Delete activity: ${text}`);

        deleteBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to delete this activity?')) {
                deleteActivity(id);
                renderTimeline(container);
            }
        });

        li.appendChild(timeSpan);
        li.appendChild(textSpan);
        li.appendChild(deleteBtn);

        container.appendChild(li);
      });
  }
  