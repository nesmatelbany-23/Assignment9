// الوصول الى العناصر
const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const remainingCount = document.getElementById("remaining-count");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clear-completed");


let tasks = [];
let currentFilter = "all";

const renderTasks = () => {
 
  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true; 
  });

 
  taskList.innerHTML = "";

  if (filteredTasks.length === 0) {
    emptyMessage.classList.remove("hidden");
  } else {
    emptyMessage.classList.add("hidden");
  }

  filteredTasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.completed ? "task-item completed" : "task-item";
    li.dataset.id = String(task.id);

    li.innerHTML = `
      <label class="task-left">
        <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""} />
        <span class="task-text"></span>
      </label>
      <button type="button" class="delete-btn" title="حذف المهمة">✕</button>
    `;

    li.querySelector(".task-text").textContent = task.text;
    taskList.appendChild(li);
  });

  const activeCount = tasks.filter((task) => !task.completed).length;
  remainingCount.textContent = String(activeCount);
};

todoForm.addEventListener("submit", (event) => {
  event.preventDefault(); 

  const text = taskInput.value.trim();
  if (text === "") return; 

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false
  };

  tasks = [...tasks, newTask];
  taskInput.value = "";
  taskInput.focus();
  renderTasks();
});

taskList.addEventListener("click", (event) => {
  const taskItem = event.target.closest(".task-item");
  if (!taskItem) return;

  const taskId = Number(taskItem.dataset.id);

  if (event.target.classList.contains("delete-btn")) {
    tasks = tasks.filter((task) => task.id !== taskId);
    renderTasks();
    return;
  }

  if (event.target.classList.contains("task-checkbox")) {
    tasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    renderTasks();
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  renderTasks();
});

renderTasks();