// Task State
let tasks = [];

// DOM Elements
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const pendingCount = document.getElementById('pendingCount');
const completedCount = document.getElementById('completedCount');
const emptyState = document.getElementById('emptyState');

// Initialize
function init() {
    // Load tasks from localStorage if available
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
    renderTasks();
}

// Render Tasks
function renderTasks() {
    // Clear current list
    taskList.innerHTML = '';

    // Sort tasks: pending first, then completed (by completion status, then by index)
    const sortedTasks = [...tasks].sort((a, b) => a.completed - b.completed);

    if (sortedTasks.length === 0) {
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
    }

    sortedTasks.forEach((task, index) => {
        // Find original index in tasks array for actions
        const originalIndex = tasks.indexOf(task);

        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="toggleTask(${originalIndex})">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <span class="task-text">${escapeHtml(task.description)}</span>
            <button class="delete-btn" onclick="deleteTask(${originalIndex})">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
            </button>
        `;

        taskList.appendChild(li);
    });

    updateStats();
    saveTasks();
}

// Add Task
function addTask() {
    const description = taskInput.value.trim();
    if (description) {
        tasks.push({
            description: description,
            completed: false,
            timestamp: Date.now()
        });
        taskInput.value = '';
        renderTasks();
    }
}

// Toggle Task
window.toggleTask = function (index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
};

// Delete Task
window.deleteTask = function (index) {
    tasks.splice(index, 1);
    renderTasks();
};

// Update Stats
function updateStats() {
    const pending = tasks.filter(t => !t.completed).length;
    const completed = tasks.length - pending;

    pendingCount.textContent = `${pending} Pending`;
    completedCount.textContent = `${completed} Completed`;
}

// Local Storage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Utility: Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Event Listeners
addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

// Run Init
init();
