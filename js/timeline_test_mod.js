// js/timeline.js
function addActivity(text) {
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

  function deleteActivity(id) {
    const filtered = JSON.parse(localStorage.getItem('activities') || '[]')
      .filter(item => item.id !== id);
    localStorage.setItem('activities', JSON.stringify(filtered));
  }

  function getActivities() {
    return JSON.parse(localStorage.getItem('activities') || '[]');
  }

  function renderTimeline(container) {
    container.innerHTML = '';
    getActivities()
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .forEach(({ id, timestamp, text }) => {
        const li = document.createElement('li');

        const timeSpan = document.createElement('span');
        timeSpan.className = 'time';
        timeSpan.textContent = new Date(timestamp).toLocaleTimeString();

        const textSpan = document.createElement('span');
        textSpan.className = 'text';
        textSpan.textContent = text;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.dataset.id = id;
        deleteBtn.textContent = 'Delete';
        deleteBtn.setAttribute('aria-label', `Delete activity: ${text}`);

        deleteBtn.addEventListener('click', () => {
          if (window.confirm('Are you sure you want to delete this activity?')) {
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

module.exports = { renderTimeline, addActivity, getActivities, deleteActivity };