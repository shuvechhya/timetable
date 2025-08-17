// ---- Guard: detect duplicates or missing IDs (will alert you) ----
document.addEventListener('DOMContentLoaded', () => {
  ['satInput','satList','sunInput','sunList','monInput','monList'].forEach(id => {
    const count = document.querySelectorAll('#' + id).length;
    if (count !== 1) {
      alert('Issue with "' + id + '": found ' + count + ' elements. Each ID must be unique and present exactly once.');
    }
  });
});

// ---- Storage helpers ----
function getKey(day){ return 'plans:' + day; }

// ---- Rendering ----
function renderList(day) {
  const list = document.getElementById(day + 'List');
  if (!list) return;
  const items = JSON.parse(localStorage.getItem(getKey(day)) || '[]');
  list.innerHTML = '';
  items.forEach((text, index) => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = text;

    const edit = document.createElement('button');
    edit.textContent = 'Edit';
    edit.className = 'btn';
    edit.style.marginLeft = '10px';
    edit.onclick = () => {
      const updated = prompt('Edit your plan:', text);
      if (updated && updated.trim()) {
        const arr = JSON.parse(localStorage.getItem(getKey(day)) || '[]');
        arr[index] = updated.trim();
        localStorage.setItem(getKey(day), JSON.stringify(arr));
        renderList(day);
      }
    };

    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.className = 'btn-delete';
    del.style.marginLeft = '5px';
    del.onclick = () => {
      const arr = JSON.parse(localStorage.getItem(getKey(day)) || '[]');
      arr.splice(index, 1);
      localStorage.setItem(getKey(day), JSON.stringify(arr));
      renderList(day);
    };

    li.append(span, edit, del);
    list.appendChild(li);
  });
}

// ---- Actions ----
function addPlan(day) {
  const input = document.getElementById(day + 'Input');
  if (!input) return;
  const value = input.value.trim();
  if (!value) return;
  const arr = JSON.parse(localStorage.getItem(getKey(day)) || '[]');
  arr.push(value);
  localStorage.setItem(getKey(day), JSON.stringify(arr));
  input.value = '';
  renderList(day);
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  // Load saved items
  ['sat','sun','mon'].forEach(renderList);

  // Click handlers
  document.getElementById('satAddBtn').addEventListener('click', () => addPlan('sat'));
  document.getElementById('sunAddBtn').addEventListener('click', () => addPlan('sun'));
  document.getElementById('monAddBtn').addEventListener('click', () => addPlan('mon'));

  // Enter-to-add
  document.getElementById('satInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') addPlan('sat');
  });
  document.getElementById('sunInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') addPlan('sun');
  });
  document.getElementById('monInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') addPlan('mon');
  });
});
