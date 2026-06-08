// ==========================================
// todoApp - Smart Task Manager Controller
// ==========================================

let tasks = loadTasks();

// DOM Elements
const taskInputElement = document.querySelector("#task-input");
const welcomeMsgElement = document.querySelector("#welcome-msg");
const loaderElement = document.querySelector("#loader");
const taskListElement = document.querySelector("#task-list");
const clearBtn = document.querySelector("#clear-btn");
const addBtn = document.querySelector("#add-btn");
const fetchTasksBtn = document.querySelector("#fetch-btn");
const searchInput = document.querySelector("#search-input");

// Update welcome message on load
function updateWelcomeMessage() {
  if (welcomeMsgElement) {
    const activeCount = tasks.filter(t => !t.completed).length;
    welcomeMsgElement.textContent = `تم تحميل المهام بنجاح! لديك (${activeCount}) مهام معلقة.`;
  }
}

// Add a new task
function addTask() {
  if (!taskInputElement) return;
  const newTaskTitle = taskInputElement.value.trim();
  if (newTaskTitle === "") return;

  const taskObj = {
    id: Date.now(), // Unique identifier
    title: newTaskTitle,
    completed: false
  };

  tasks.push(taskObj);
  saveTasks();
  renderTasks();
  taskInputElement.value = "";
}

// Render task list
function renderTasks(tasksToRender = tasks) {
  if (!taskListElement) return;
  taskListElement.innerHTML = "";

  tasksToRender.forEach((task) => {
    const taskElement = document.createElement("li");
    taskElement.className = task.completed ? "task-completed" : "";

    // Task details container (checkbox + text)
    const detailsContainer = document.createElement("div");
    detailsContainer.className = "task-details";

    // Completed status Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.className = "task-checkbox";
    checkbox.addEventListener("change", () => toggleCompleteState(task.id));

    // Task Title
    const titleSpan = document.createElement("span");
    titleSpan.className = "task-title";
    titleSpan.innerText = task.title;

    detailsContainer.appendChild(checkbox);
    detailsContainer.appendChild(titleSpan);

    // Delete Button
    const deleteTaskBtn = document.createElement("button");
    deleteTaskBtn.innerText = "❌";
    deleteTaskBtn.className = "delete-btn";
    deleteTaskBtn.onclick = () => deleteTask(task.id); // Deletes using unique ID!

    taskElement.appendChild(detailsContainer);
    taskElement.appendChild(deleteTaskBtn);
    taskListElement.appendChild(taskElement);
  });

  updateWelcomeMessage();
}

// Delete task by unique ID
function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  saveTasks();
  renderTasks();
}

// Toggle task completion
async function toggleCompleteState(taskId) {
  const task = tasks.find((t) => t.id === taskId);
  if (!task) return;

  task.completed = !task.completed;
  saveTasks();
  renderTasks();

  // Async API patch request demonstration
  try {
    await toggleCompleteAPI(taskId, task.completed);
  } catch (error) {
    console.error("API update failed:", error);
  }
}

// API Call to patch completed state
async function toggleCompleteAPI(id, status) {
  // Use a try-catch wrapped fetch for patch requests
  try {
    await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: "PATCH",
      body: JSON.stringify({
        completed: status
      }),
      headers: { "Content-type": "application/json" }
    });
    console.log(`API Synced: Task #${id} marked as completed: ${status}`);
  } catch (e) {
    console.warn("Could not sync complete status with server API (offline/mock id).");
  }
}

// Save tasks to LocalStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from LocalStorage
function loadTasks() {
  const data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
}

// Clear all tasks
function clearTasks() {
  localStorage.removeItem("tasks");
  tasks = [];
  renderTasks();
}

// Fetch tasks from JSONPlaceholder API
let fetchController;
async function fetchTasks() {
  if (fetchController) {
    fetchController.abort();
  }
  fetchController = new AbortController();
  const signal = fetchController.signal;

  if (loaderElement) {
    loaderElement.classList.remove("hidden");
  }

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=5",
      { signal }
    );
    const data = await response.json();

    // Convert API objects into local Task objects
    const serverTasks = data.map((todo) => ({
      id: todo.id + Date.now(), // Combine server ID with timestamp to guarantee uniqueness
      title: todo.title,
      completed: todo.completed
    }));

    tasks = [...tasks, ...serverTasks];
    saveTasks();
    renderTasks();
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("Fetch request aborted (new request started).");
    } else {
      console.error("Failed to fetch tasks from server:", error);
    }
  } finally {
    if (loaderElement) {
      loaderElement.classList.add("hidden");
    }
  }
}

// Search tasks using debounce/timeout
let searchTimeout;
function searchTasks(word) {
  clearTimeout(searchTimeout);

  searchTimeout = setTimeout(() => {
    const filteredTasks = tasks.filter((task) =>
      task.title.toLowerCase().includes(word.toLowerCase())
    );
    renderTasks(filteredTasks);
  }, 300);
}

// Event Listeners
if (addBtn) {
  addBtn.addEventListener("click", addTask);
}

if (taskInputElement) {
  taskInputElement.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  });
}

if (clearBtn) {
  clearBtn.addEventListener("click", clearTasks);
}

if (fetchTasksBtn) {
  fetchTasksBtn.addEventListener("click", fetchTasks);
}

if (searchInput) {
  searchInput.addEventListener("input", ({ target: { value } }) => {
    searchTasks(value);
  });
}

// Initialize rendering on load
document.addEventListener("DOMContentLoaded", () => {
  renderTasks();
});