const input = document.getElementById('task-input');
const addBtn = document.getElementById('add-task');
const taskList = document.getElementById('task-list');
const taskStats = document.getElementById('task-stats');

// Load tasks from localStorage
window.addEventListener('load', () => {
  const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  savedTasks.forEach(task => {
    createTask(task.text, task.completed);
  });
  updateStats();
});

// Save all tasks to localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll('#task-list li').forEach(li => {
    tasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Update task counter
function updateStats() {
  const total = document.querySelectorAll('#task-list li').length;
  const completed = document.querySelectorAll('#task-list li.completed').length;
  taskStats.textContent = `Total: ${total} | Completed: ${completed}`;
}

// Create a new task
function createTask(text, completed = false) {
  const li = document.createElement('li');
  li.textContent = text;

  if (completed) {
    li.classList.add('completed');
  }

  // Toggle complete
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
    updateStats();
    saveTasks();
  });

  // Remove button
  const removeBtn = document.createElement('button');
  removeBtn.innerHTML = '🗑️';
  removeBtn.className = 'remove-btn';
  removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.remove();
    updateStats();
    saveTasks();
  });

  li.appendChild(removeBtn);
  taskList.appendChild(li);
  updateStats();
  saveTasks();
}

// Add task (via button or Enter key)
function addTask() {
  const taskText = input.value.trim();
  if (taskText === "") return;

  createTask(taskText);
  input.value = "";
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    addTask();
  }
});
// Dark/Light theme toggle
document.getElementById('toggle-theme').addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
  