// ===============================
// State
// ===============================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

// ===============================
// DOM Elements
// ===============================
const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const dueDateInput = document.getElementById("dueDate");
const prioritySelect = document.getElementById("priority");
const categorySelect = document.getElementById("category");
const searchInput = document.getElementById("search");
const themeToggle = document.getElementById("themeToggle");

// ===============================
// Local Storage
// ===============================
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===============================
// Render Tasks
// ===============================
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (filter === "completed") return task.completed;
        if (filter === "pending") return !task.completed;
        return true;
    });

    const searchText = searchInput.value.toLowerCase();
    filteredTasks = filteredTasks.filter(task =>
        task.text.toLowerCase().includes(searchText)
    );

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.draggable = true;

        li.innerHTML = `
      <span class="${task.completed ? "completed" : ""}">
        <strong>${task.text}</strong><br>
        <small>
          ${task.category} | Due: ${task.dueDate || "N/A"} |
          <span class="priority-${task.priority}">
            ${task.priority}
          </span>
        </small>
      </span>

      <div>
        <button title="Complete">✔</button>
        <button title="Delete">❌</button>
      </div>
    `;

        // Toggle complete
        li.querySelector("button:nth-child(1)").onclick = () =>
            toggleTask(index);

        // Delete
        li.querySelector("button:nth-child(2)").onclick = () =>
            deleteTask(index);

        // Drag & Drop
        li.addEventListener("dragstart", e => {
            e.dataTransfer.setData("index", index);
        });

        li.addEventListener("dragover", e => e.preventDefault());

        li.addEventListener("drop", e => {
            const fromIndex = e.dataTransfer.getData("index");
            const toIndex = index;

            const movedTask = tasks.splice(fromIndex, 1)[0];
            tasks.splice(toIndex, 0, movedTask);

            saveTasks();
            renderTasks();
        });

        taskList.appendChild(li);
    });
}

// ===============================
// Add Task
// ===============================
function addTask() {
    const text = taskInput.value.trim();
    if (!text) {
        alert("Please enter a task");
        return;
    }

    const newTask = {
        text: text,
        completed: false,
        dueDate: dueDateInput.value,
        priority: prioritySelect.value,
        category: categorySelect.value
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();

    taskInput.value = "";
    dueDateInput.value = "";
}

// ===============================
// Toggle Complete
// ===============================
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// ===============================
// Delete Task
// ===============================
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// ===============================
// Filters
// ===============================
document.querySelectorAll(".filters button").forEach(button => {
    button.addEventListener("click", () => {
        filter = button.dataset.filter;
        renderTasks();
    });
});

// ===============================
// Search
// ===============================
searchInput.addEventListener("input", renderTasks);

// ===============================
// Theme Toggle
// ===============================
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    themeToggle.textContent =
        document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// ===============================
// Add Task Button
// ===============================
document.getElementById("addTask").addEventListener("click", addTask);

// ===============================
// Initial Render
// ===============================
renderTasks();
