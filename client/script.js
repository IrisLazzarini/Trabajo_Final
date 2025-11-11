const API = 'http://localhost:4000/tasks';

// Elements
const form = document.getElementById('task-form');
const titleInput = document.getElementById('title');
const descInput = document.getElementById('description');
const pendingList = document.getElementById('pending-list');
const completedList = document.getElementById('completed-list');
const searchInput = document.getElementById('search');
const statusFilter = document.getElementById('status-filter');

async function fetchTasks() {
  const q = new URLSearchParams({
    search: searchInput.value || '',
    status: statusFilter.value || 'all'
  });
  const res = await fetch(`${API}?${q.toString()}`);
  return res.json();
}

function createTaskElement(task) {
  const li = document.createElement('li');
  li.className = 'task-item';

  const left = document.createElement('div');
  left.className = 'task-left';

  const title = document.createElement('div');
  title.innerHTML = `<div class="task-title">${escapeHtml(task.title)}</div><div class="task-desc">${escapeHtml(task.description || '')}</div>`;

  left.appendChild(title);

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const toggleBtn = document.createElement('button');
  toggleBtn.textContent = task.completed ? 'Desmarcar' : 'Completar';
  toggleBtn.className = task.completed ? 'ok' : '';
  toggleBtn.onclick = async () => {
    await fetch(`${API}/${task._id}/toggle`, { method: 'PATCH' });
    await refresh();
  };

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Editar';
  editBtn.onclick = async () => {
    const newTitle = prompt('Editar título', task.title);
    if (newTitle === null) return;
    if (!newTitle.trim()) return alert('El título no puede estar vacío');
    const newDesc = prompt('Editar descripción', task.description || '') || '';
    await fetch(`${API}/${task._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle.trim(), description: newDesc })
    });
    await refresh();
  };

  const delBtn = document.createElement('button');
  delBtn.textContent = 'Eliminar';
  delBtn.onclick = async () => {
    if (!confirm('¿Eliminar esta tarea?')) return;
    await fetch(`${API}/${task._id}`, { method: 'DELETE' });
    await refresh();
  };

  actions.appendChild(toggleBtn);
  actions.appendChild(editBtn);
  actions.appendChild(delBtn);

  li.appendChild(left);
  li.appendChild(actions);
  return li;
}

function escapeHtml(str){
  return String(str || '').replace(/[&<>"]/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[s]));
}

async function refresh() {
  const tasks = await fetchTasks();
  pendingList.innerHTML = '';
  completedList.innerHTML = '';
  tasks.forEach(t => {
    const el = createTaskElement(t);
    if (t.completed) completedList.appendChild(el);
    else pendingList.appendChild(el);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const description = descInput.value.trim();
  if (!title) return alert('El título es obligatorio');
  await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, description }) });
  titleInput.value = '';
  descInput.value = '';
  await refresh();
});

searchInput.addEventListener('input', () => debounce(refresh, 300)());
statusFilter.addEventListener('change', refresh);

// Simple debounce
function debounce(fn, wait){
  let t;
  return () => { clearTimeout(t); t = setTimeout(fn, wait); };
}

// Init
refresh().catch(err => console.error('Error iniciando app', err));
