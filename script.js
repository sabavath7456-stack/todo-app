// Store all tasks here (our app's data)
let tasks = [];
let editIndex = null; // null = adding new task, number = editing that task

const form = document.querySelector('#todo-form');
const taskInput = document.querySelector('#task-input');
const addBtn = document.querySelector('#add-btn');
const taskList = document.querySelector('#task-list');

// READ: Display all tasks on the page
function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item';

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task; // safe text display

    const actions = document.createElement('div');
    actions.className = 'actions';

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit-btn';
    editBtn.onclick = () => startEditTask(index);

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.onclick = () => deleteTask(index);

    actions.append(editBtn, deleteBtn);
    li.append(span, actions);
    taskList.append(li);
  });
}

// CREATE & UPDATE: Handle form submission
form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop page reload

  const text = taskInput.value.trim();
  if (text === '') return;

  if (editIndex === null) {
    // CREATE: add new task
    tasks.push(text);
  } else {
    // UPDATE: replace existing task
    tasks[editIndex] = text;
    editIndex = null;
    addBtn.textContent = 'Add';
  }

  taskInput.value = '';
  renderTasks();
});

// Helper to start editing a task
function startEditTask(index) {
  taskInput.value = tasks[index];
  taskInput.focus();
  editIndex = index;
  addBtn.textContent = 'Update';
}

// DELETE: Remove a task by its index
function deleteTask(index) {
  tasks.splice(index, 1);

  // Reset edit mode if the user deleted the task they were editing
  if (editIndex === index) {
    editIndex = null;
    taskInput.value = '';
    addBtn.textContent = 'Add';
  }

  renderTasks();
}

// Initial render
renderTasks();