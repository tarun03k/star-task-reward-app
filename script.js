const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");
const starCount = document.getElementById("starCount");

let tasks = [];
let stars = 0;

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item";

    if (task.completed) {
      li.classList.add("completed");
    }

    const taskText = document.createElement("span");
    taskText.textContent = task.name;

    const buttonGroup = document.createElement("div");
    buttonGroup.className = "task-buttons";

    const completeButton = document.createElement("button");
    completeButton.textContent = "Done";
    completeButton.className = "complete-btn";
    completeButton.onclick = () => completeTask(index);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.onclick = () => deleteTask(index);

    buttonGroup.appendChild(completeButton);
    buttonGroup.appendChild(deleteButton);

    li.appendChild(taskText);
    li.appendChild(buttonGroup);

    taskList.appendChild(li);
  });

  starCount.textContent = stars;
}

function addTask() {
  const taskName = taskInput.value.trim();

  if (taskName === "") {
    alert("Please enter a task first!");
    return;
  }

  tasks.push({
    name: taskName,
    completed: false
  });

  taskInput.value = "";
  renderTasks();
}

function completeTask(index) {
  if (!tasks[index].completed) {
    tasks[index].completed = true;
    stars++;
    renderTasks();
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

addTaskButton.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

renderTasks();