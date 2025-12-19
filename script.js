// Select elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage or initialize empty array
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Add task button click
addTaskBtn.addEventListener("click", addTask);

// Add task function
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  const task = {
    text: taskText,
    completed: false,
    createdAt: new Date().toLocaleString()
  };

  tasks.push(task);
  saveTasks();
  taskInput.value = "";
  renderTasks();
}

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render tasks to UI
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${task.completed ? "checked" : ""}>
        <span class="${task.completed ? "completed" : ""}">
          ${task.text}
        </span>
      </div>
      <button class="delete-btn">Delete</button>
    `;

    // Toggle completion
    li.querySelector("input").addEventListener("change", () => {
      toggleTask(index);
    });

    // Delete task
    li.querySelector(".delete-btn").addEventListener("click", () => {
      deleteTask(index);
    });

    taskList.appendChild(li);
  });
}

// Toggle task completion
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// Delete task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// Initial render on page load
renderTasks();
