// ==========================================
// todolist-localStorage - Controller
// ==========================================

let tasks = [];

// DOM Elements
const tasksContainer = document.getElementById("tasks-container");
const addBtn = document.getElementById("add-button");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalForm = document.getElementById("tasks-form");
const modalTitleHeader = document.getElementById("modal-title-header");
const modalTaskIdInput = document.getElementById("modal-task-id");
const modalModeInput = document.getElementById("modal-mode");
const modalTitleInput = document.getElementById("modal-title-input");
const modalDateInput = document.getElementById("modal-date-input");

// Load tasks from LocalStorage
function loadTasks() {
  const storedTasks = localStorage.getItem("tasks");
  tasks = storedTasks ? JSON.parse(storedTasks) : [];
}

// Save tasks to LocalStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render tasks list
function renderTasks() {
  if (!tasksContainer) return;
  tasksContainer.innerHTML = "";
  
  loadTasks();

  if (tasks.length === 0) {
    tasksContainer.innerHTML = `
      <div class="empty-state">
        <span class="material-symbols-outlined empty-icon">assignment_late</span>
        <p>لا توجد مهام حالية. أضف مهمة للبدء!</p>
      </div>
    `;
    return;
  }

  tasks.forEach((task) => {
    tasksContainer.appendChild(createTaskElement(task));
  });
}

// Create Task DOM element
function createTaskElement(task) {
  const taskDiv = document.createElement("div");
  taskDiv.className = `task-item ${task.isFinished ? "finished-task" : ""}`;
  
  // Format dates nicely if available
  const displayDate = task.date || "بدون تاريخ";

  taskDiv.innerHTML = `
    <div class="task_content">
      <div class="task-title-text">${task.title}</div>
      <span class="task_date">
        <span class="material-symbols-outlined date-icon">calendar_month</span>
        <span>${displayDate}</span>
      </span>
    </div>
    <div class="task_actions">
      <div class="task_actions_buttons">
        <button class="circular delete_icon" task-id="${task.id}" title="حذف المهمة">
          <span class="material-symbols-outlined"> delete </span>
        </button>
        <button class="circular edit_icon" task-id="${task.id}" title="تعديل المهمة">
          <span class="material-symbols-outlined"> edit </span>
        </button>
        <button class="circular create_icon ${task.isFinished ? "finished" : ""}" task-id="${task.id}" title="${task.isFinished ? "إعادة فتح" : "إتمام"}">
          <span class="material-symbols-outlined"> 
            ${task.isFinished ? "close" : "check"}
          </span>
        </button>
      </div>
    </div>
  `;

  return taskDiv;
}

// Modal open/close actions
function openModal(mode, taskId = null) {
  if (!modalBackdrop) return;
  
  modalModeInput.value = mode;
  modalTaskIdInput.value = taskId || "";
  
  if (mode === "add") {
    modalTitleHeader.textContent = "إضافة مهمة جديدة";
    modalTitleInput.value = "";
    // Pre-fill date input with today's date
    const today = new Date().toISOString().split("T")[0];
    modalDateInput.value = today;
  } else if (mode === "edit" && taskId) {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
      if (task.isFinished) {
        alert("لا يمكنك تعديل مهمة منتهية!");
        return;
      }
      modalTitleHeader.textContent = "تعديل المهمة";
      modalTitleInput.value = task.title;
      modalDateInput.value = task.date;
    }
  }
  
  modalBackdrop.classList.remove("hidden");
}

function closeModal() {
  if (modalBackdrop) {
    modalBackdrop.classList.add("hidden");
  }
}

// Delete, edit, completion click delegation
document.addEventListener("click", function (e) {
  const button = e.target.closest("button");
  if (!button) return;

  const taskId = Number(button.getAttribute("task-id"));
  if (!taskId) return;

  if (button.classList.contains("delete_icon")) {
    deleteTask(taskId);
  } else if (button.classList.contains("edit_icon")) {
    openModal("edit", taskId);
  } else if (button.classList.contains("create_icon")) {
    toggleFinishTask(taskId);
  }
});

// Delete task
function deleteTask(taskId) {
  if (confirm("هل أنت متأكد من حذف هذه المهمة؟")) {
    tasks = tasks.filter((task) => task.id !== taskId);
    saveTasks();
    renderTasks();
  }
}

// Toggle task completion
function toggleFinishTask(taskId) {
  const task = tasks.find((t) => t.id === taskId);
  if (!task) return;
  
  task.isFinished = !task.isFinished;
  saveTasks();
  renderTasks();
}

// Submit Modal Form (Add or Edit)
if (modalForm) {
  modalForm.addEventListener("submit", function (e) {
    e.preventDefault();
    
    const title = modalTitleInput.value.trim();
    const date = modalDateInput.value;
    const mode = modalModeInput.value;
    const taskId = Number(modalTaskIdInput.value);

    if (title === "" || date === "") {
      alert("الرجاء تعبئة كافة الحقول المطلوبة!");
      return;
    }

    if (mode === "add") {
      const newTask = {
        id: Date.now(),
        title: title,
        date: date,
        isFinished: false
      };
      tasks.push(newTask);
    } else if (mode === "edit" && taskId) {
      const task = tasks.find((t) => t.id === taskId);
      if (task) {
        task.title = title;
        task.date = date;
      }
    }

    saveTasks();
    renderTasks();
    closeModal();
  });
}

// Setup Event Listeners
if (addBtn) {
  addBtn.addEventListener("click", () => openModal("add"));
}

if (modalCloseBtn) {
  modalCloseBtn.addEventListener("click", closeModal);
}

// Close modal when clicking on backdrop shadow
if (modalBackdrop) {
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) {
      closeModal();
    }
  });
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  renderTasks();
});
