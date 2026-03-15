'use strict';

let todo = JSON.parse(localStorage.getItem("todo")) || [];


const inputBox = document.getElementById("task-title");
const addButton = document.getElementById("add-task-button");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const clearButton = document.getElementById("clear-completed-btn");
const categorySelect = document.getElementById("task-category");
const filterButtons = document.querySelectorAll(".filter-btn");
let currentFilter = "all";

addButton.addEventListener("click", addTask);
  clearButton.addEventListener("click", clearCompletedTasks);

  inputBox.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      addTask();
    }
  });

  displayTasks();

  taskList.addEventListener("click", function (event) {
  if (event.target.classList.contains("task-delete-btn")) {
    const index = event.target.dataset.index;
    deleteTask(index);
  }
});

taskList.addEventListener("change", function (event) {
  if (event.target.classList.contains("task-checkbox")) {
    const index = event.target.dataset.index;
    toggleTask(index);
  }
});

filterButtons.forEach(button => {
  button.addEventListener("click", function () {
    filterButtons.forEach(btn => btn.classList.remove("active"));
    this.classList.add("active");

    currentFilter = this.dataset.filter; // store current filter
    displayTasks(currentFilter);
  });
});

function addTask()  {
    const newTask = inputBox.value.trim();
    const category = categorySelect.value;
    if (newTask !== "") {
        todo.push({
            title: newTask,
            completed: false,
            category: category
        });
        saveToLocalStorage();
        inputBox.value = "";
        displayTasks(currentFilter);
    }

}

function clearCompletedTasks() {
  todo = todo.filter(task => !task.completed);
  saveToLocalStorage();
  displayTasks();
}

function displayTasks(filter = "all") {
  taskList.innerHTML = "";
  let hasTasks = false;

  todo.forEach((task, index) => {
    if (
      filter === "all" ||
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed)
    ) {
      hasTasks = true; 

    
      const li = document.createElement("li");
      li.className = `task-item ${task.completed ? "completed" : ""}`;

      li.innerHTML = `
        <label class="task-checkbox-wrapper">
          <input
            type="checkbox"
            class="task-checkbox"
            ${task.completed ? "checked" : ""}
            data-index="${index}"
          />
          <span class="custom-checkbox"></span>
        </label>

        <div class="task-content">
          <p class="task-title">${task.title}</p>
          <div class="task-meta">
            ${
              task.category && task.category !== "No category"
                ? `<span class="task-category-pill">${task.category}</span>`
                : ""
            }
          </div>
        </div>

        <button
          class="task-delete-btn"
          data-index="${index}"
          aria-label="Delete task"
        >
          ✕
        </button>
      `;
      taskList.appendChild(li);
    }
  });
  emptyState.style.display = hasTasks ? "none" : "block";
  updateTaskCounter() 
}



function saveToLocalStorage() {
    localStorage.setItem('todo', JSON.stringify(todo));
}

function deleteTask(index) {
  todo.splice(index, 1);
  saveToLocalStorage();
  displayTasks(currentFilter);
}

function toggleTask(index) {
  if (todo[index].completed === true) {
    todo[index].completed = false;
  } else {
    todo[index].completed = true;
  }

  saveToLocalStorage();
  displayTasks(currentFilter);
}

function updateTaskCounter() {
  const activeTasks = todo.filter(task => !task.completed).length;

  const counter = document.getElementById("task-count");

  if (activeTasks === 1) {
    counter.textContent = "1 task left";
  } else {
    counter.textContent = `${activeTasks} tasks left`;
  }
}