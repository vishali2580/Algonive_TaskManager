const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const filterTasks = document.getElementById("filterTasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks to local storage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  const filter = filterTasks.value;

  tasks.forEach((task, index) => {
    if (filter === "complete" && !task.completed) return;
    if (filter === "incomplete" && task.completed) return;

    const li = document.createElement("li");

    const title = document.createElement("h3");
    title.textContent = task.title;
    if (task.completed) title.classList.add("completed");

    const desc = document.createElement("p");
    desc.textContent = task.description;

    const due = document.createElement("p");
    due.textContent = "Due: " + task.dueDate;

    // Reminder feature
    const today = new Date().toISOString().split("T")[0];
    if (task.dueDate === today && !task.completed) {
      due.classList.add("reminder");
      due.textContent += " ⚠️ Due Today!";
    }

    const actions = document.createElement("div");
    actions.classList.add("task-actions");

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = task.completed ? "Mark Incomplete" : "Mark Complete";
    toggleBtn.onclick = () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
      const newTitle = prompt("Edit Title", task.title);
      const newDesc = prompt("Edit Description", task.description);
      const newDate = prompt("Edit Due Date (YYYY-MM-DD)", task.dueDate);
      if (newTitle && newDate) {
        task.title = newTitle;
        task.description = newDesc;
        task.dueDate = newDate;
        saveTasks();
        renderTasks();
      }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    };

    actions.append(toggleBtn, editBtn, deleteBtn);
    li.append(title, desc, due, actions);
    taskList.appendChild(li);
  });
}

// Add new task
taskForm.onsubmit = (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const dueDate = document.getElementById("dueDate").value;

  tasks.push({ title, description, dueDate, completed: false });
  saveTasks();
  renderTasks();
  taskForm.reset();
};

filterTasks.onchange = renderTasks;

// Initial render
renderTasks();
