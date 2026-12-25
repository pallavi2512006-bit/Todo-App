let taskInput = document.getElementById("task");
let list = document.getElementById("list");

function addTask() {

    let task = taskInput.value.trim();

    if(task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = task;
    span.classList.add("task-text");

    span.onclick = function() {
        span.classList.toggle("done");
        updateStats();
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";

    deleteBtn.onclick = function() {
        li.remove();
        updateStats();
    };

    li.append(span, deleteBtn);

    if(list.querySelector(".empty")) {
        list.innerHTML = "";
    }

    list.appendChild(li);

    taskInput.value = "";

    updateStats();
}

function updateStats() {

    let allTasks = list.querySelectorAll("li:not(.empty)");

    let completed = list.querySelectorAll(".done").length;

    document.getElementById("total").textContent =
    allTasks.length;

    document.getElementById("completed").textContent =
    completed;

    document.getElementById("pending").textContent =
    allTasks.length - completed;

    if(allTasks.length === 0) {
        list.innerHTML =
        '<li class="empty">No tasks yet!</li>';
    }
}

function clearAll() {

    if(confirm("Are you sure you want to delete all tasks?")) {
        list.innerHTML =
        '<li class="empty">No tasks yet!</li>';

        updateStats();
    }
}

taskInput.addEventListener("keydown", function(e) {
    if(e.key === "Enter") {
        addTask();
    }
});