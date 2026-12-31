const STORAGE_KEY = 'focusboard.tasks.v1';
const form = document.querySelector('#taskForm');
const input = document.querySelector('#taskInput');
const priorityInput = document.querySelector('#priorityInput');
const list = document.querySelector('#taskList');
const emptyState = document.querySelector('#emptyState');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
let tasks = loadTasks();
let currentFilter = 'all';

document.querySelector('#todayLabel').textContent = new Intl.DateTimeFormat(undefined, {weekday:'long', month:'short', day:'numeric'}).format(new Date());

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved.filter(task => task && typeof task.id === 'string' && typeof task.title === 'string') : [];
  } catch {
    return [];
  }
}
function saveTasks() { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
function makeId() { return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`; }
function updateStats() {
  const completed = tasks.filter(task => task.completed).length;
  document.querySelector('#totalCount').textContent = tasks.length;
  document.querySelector('#todoCount').textContent = tasks.length - completed;
  document.querySelector('#doneCount').textContent = completed;
}
function render() {
  list.replaceChildren();
  const visible = tasks.filter(task => currentFilter === 'all' || (currentFilter === 'done' ? task.completed : !task.completed));
  emptyState.hidden = visible.length > 0;
  visible.forEach(task => {
    const item = document.createElement('li');
    item.className = `task-item${task.completed ? ' completed' : ''}`;
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox'; checkbox.className = 'task-check'; checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', `Mark ${task.title} ${task.completed ? 'to do' : 'completed'}`);
    checkbox.addEventListener('change', () => { task.completed = checkbox.checked; saveTasks(); render(); });
    const main = document.createElement('div'); main.className = 'task-main';
    const title = document.createElement('span'); title.className = 'task-title'; title.textContent = task.title;
    const priority = document.createElement('span'); priority.className = `priority ${task.priority}`;
    priority.textContent = `${task.priority[0].toUpperCase()}${task.priority.slice(1)} priority`;
    main.append(title, priority);
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'delete-button';
    remove.textContent = '×'; remove.setAttribute('aria-label', `Delete ${task.title}`);
    remove.addEventListener('click', () => { tasks = tasks.filter(entry => entry.id !== task.id); saveTasks(); render(); });
    item.append(checkbox, main, remove); list.append(item);
  });
  updateStats();
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  tasks.unshift({id: makeId(), title, priority: priorityInput.value, completed: false, createdAt: new Date().toISOString()});
  saveTasks(); input.value = ''; priorityInput.value = 'normal'; currentFilter = 'all';
  filterButtons.forEach(button => button.classList.toggle('active', button.dataset.filter === 'all'));
  render(); input.focus();
});
filterButtons.forEach(button => button.addEventListener('click', () => {
  currentFilter = button.dataset.filter;
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  render();
}));
document.querySelector('#clearDone').addEventListener('click', () => {
  tasks = tasks.filter(task => !task.completed); saveTasks(); render();
});
render();
