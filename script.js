
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = [];
let currentFilter = "all";

// Load saved tasks
try {
  const savedTasks = JSON.parse(
    localStorage.getItem("aiTasks") || "[]"
  );

  tasks = Array.isArray(savedTasks) ? savedTasks : [];
} catch {
  tasks = [];
}

// Get filter buttons
const filterButtons = document.querySelectorAll(".filter");

// Activate filter
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    renderTasks();
  });
});

// Save tasks
function saveTasks() {
  localStorage.setItem("aiTasks", JSON.stringify(tasks));
}

// Update statistics
function updateStats() {
  totalTasks.textContent = tasks.length;

  completedTasks.textContent =
    tasks.filter(task => task.completed).length;
}

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === "active") {
      return task.completed === false;
    }

    if (currentFilter === "completed") {
      return task.completed === true;
    }

    return true;
  });

  emptyMessage.style.display =
    filteredTasks.length === 0 ? "block" : "none";

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item";

    if (task.completed) {
      li.classList.add("completed");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Hapus";
    deleteButton.className = "delete-button";

    deleteButton.addEventListener("click", () => {
      tasks = tasks.filter(item => item.id !== task.id);
      saveTasks();
      renderTasks();
    });

    li.append(checkbox, text, deleteButton);
    taskList.appendChild(li);
  });

  updateStats();
}

// Add task
function addTask() {
  const text = taskInput.value.trim();

  if (!text) {
    alert("Silakan masukkan nama tugas!");
    return;
  }

  tasks.push({
    id: Date.now().toString() + Math.random(),
    text: text,
    completed: false
  });

  taskInput.value = "";

  saveTasks();
  renderTasks();
  taskInput.focus();
}

// Add button event
addButton.addEventListener("click", addTask);

// Enter key event
taskInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    addTask();
  }
});

// Initial display
renderTasks();
