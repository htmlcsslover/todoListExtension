let savedTasks = JSON.parse(localStorage.getItem("myTasks"));
let taskList = savedTasks || [];

let inputEl = document.getElementById("input-el");
const addBtn = document.getElementById("add-el");
const clearBtn = document.getElementById("clear-el");
let todoList = document.getElementById("todolist-el");

inputEl.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

addBtn.addEventListener("click", function () {
  if (inputEl.value.trim() !== "") { 
    taskList.push(inputEl.value);
    renderTask();
    inputEl.value = "";
  }
});

function renderTask() {
  let tasks = "";
  for (let i = 0; i < taskList.length; i++) {
    // FIX: Removed onclick and added data-index
    tasks += `
      <li class="task-item">
        <span>${taskList[i]}</span>
        <button 
          data-index="${i}" 
          class="btn-delete"
        >
          ✕
        </button>
      </li>`;
  }
  todoList.innerHTML = tasks;
  localStorage.setItem("myTasks", JSON.stringify(taskList));
}

clearBtn.addEventListener("click", function () {
  taskList = [];
  renderTask();
});

// FIX: Event Delegation. We listen to the whole list, 
// then check if the clicked element was a delete button.
todoList.addEventListener("click", function(e) {
  if (e.target.classList.contains("btn-delete")) {
    const itemIndex = e.target.getAttribute("data-index");
    deleteItem(itemIndex);
  }
});

// FIX: This no longer needs to be attached to the global 'window' object
function deleteItem(index) {
  taskList.splice(index, 1);
  renderTask();
}

if (taskList.length > 0) {
  renderTask();
}