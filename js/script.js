// DOM Selectors
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const todoList = document.getElementById("todo-list");
const filterOption = document.getElementById("filter");

// Load from LocalStorage
document.addEventListener("DOMContentLoaded", loadTodos);

// Add Task
todoForm.addEventListener("submit", function(e){
    e.preventDefault();

    const task = todoInput.value.trim();
    const date = dateInput.value;

    if(task === "" || date === ""){
        alert("Input tidak boleh kosong!");
        return;
    }

    addTask(task, date);
    saveToLocal(task, date);

    todoInput.value = "";
    dateInput.value = "";
});

// Fungsi menambah task ke display
function addTask(task, date, status="pending") {
    const li = document.createElement("li");
    li.classList.add("task");
    if(status === "done") li.classList.add("done");

    li.innerHTML = `
        <span>${task} - <small>${date}</small></span>
        <div>
            <button class="delete-btn">X</button>
        </div>
    `;

    // Delete button
    li.querySelector(".delete-btn").addEventListener("click", function(){
        li.remove();
        removeFromLocal(task);
    });

    // Mark as done when clicked
    li.addEventListener("click", function(){
        li.classList.toggle("done");
        updateStatus(task);
    });

    todoList.appendChild(li);
}

// Filter task
filterOption.addEventListener("change", function() {
    const tasks = todoList.childNodes;
    tasks.forEach(function(task){
        switch(filterOption.value){
            case "all":
                task.style.display = "flex";
                break;
            case "done":
                task.classList.contains("done")
                    ? task.style.display = "flex"
                    : task.style.display = "none";
                break;
            case "pending":
                !task.classList.contains("done")
                    ? task.style.display = "flex"
                    : task.style.display = "none";
                break;
        }
    });
});

// LOCAL STORAGE FUNCTIONS
function saveToLocal(task, date){
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.push({task, date, status: "pending"});
    localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos(){
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.forEach(t => addTask(t.task, t.date, t.status));
}

function removeFromLocal(taskName){
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos = todos.filter(t => t.task !== taskName);
    localStorage.setItem("todos", JSON.stringify(todos));
}

function updateStatus(taskName){
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos = todos.map(t => {
        if(t.task === taskName){
            t.status = t.status === "done" ? "pending" : "done";
        }
        return t;
    });
    localStorage.setItem("todos", JSON.stringify(todos));
}