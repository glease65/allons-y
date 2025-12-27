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
    const fragment = document.createDocumentFragment();

    getActivities()
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .forEach(({ id, timestamp, text }) => {
        const li = document.createElement('li');

        const timeSpan = document.createElement('span');
        timeSpan.className = 'time';
        timeSpan.textContent = new Date(timestamp).toLocaleTimeString();
        li.appendChild(timeSpan);

        li.appendChild(document.createTextNode(' '));

        const textSpan = document.createElement('span');
        textSpan.className = 'text';
        textSpan.textContent = text;
        li.appendChild(textSpan);

        li.appendChild(document.createTextNode(' '));

        const btn = document.createElement('button');
        btn.className = 'delete-btn';
        btn.dataset.id = id;
        btn.textContent = 'Delete';
        btn.setAttribute('aria-label', `Delete activity: ${text}`);
        btn.addEventListener('click', () => {
          if (confirm('Are you sure you want to delete this activity?')) {
            deleteActivity(id);
            renderTimeline(container);
          }
        });
        li.appendChild(btn);

        fragment.appendChild(li);
      });

    container.appendChild(fragment);
  }
