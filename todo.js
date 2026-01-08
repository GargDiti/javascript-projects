/* ========= GET HTML ELEMENTS ========= */
// const → element reference never changes

const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");


/* ========= TASK ARRAY ========= */
// let → value can change (we add/delete tasks)

let tasks = JSON.parse(localStorage.getItem("todo_list"));

if (tasks === null) {
    tasks = [];
}


/* ========= UPDATE UI ========= */
function updateUI() {

    taskList.innerHTML = "";

    const now = new Date();

    // Simple for loop using i
    for (let i = 0; i < tasks.length; i++) {

        const task = tasks[i];

        let taskDate = null;
        if (task.date !== "") {
            taskDate = new Date(task.date);
        }

        let isOverdue = false;
        if (taskDate !== null && taskDate < now && task.completed === false) {
            isOverdue = true;
        }

        let displayDate = "No deadline";
        if (taskDate !== null) {
            displayDate = taskDate.toLocaleString();
        }

        const li = document.createElement("li");

        if (task.completed === true) {
            li.className = "task-item completed";
        } else if (isOverdue === true) {
            li.className = "task-item overdue";
        } else {
            li.className = "task-item";
        }

        li.innerHTML =
            '<input type="checkbox" ' +
            (task.completed ? "checked" : "") +
            ' onclick="toggleTask(' + i + ')">' +

            '<span class="task-text">' + task.text + '</span>' +
            '<span class="task-date">' +
            (isOverdue ? "⚠️ Overdue: " : "") + displayDate +
            '</span>' +

            '<span class="delete-btn" onclick="deleteTask(' + i + ')">✕</span>';

        taskList.appendChild(li);
    }

    saveAndProgress();
}


/* ========= ADD TASK ========= */
addBtn.onclick = function () {

    if (taskInput.value !== "") {

        const newTask = {
            text: taskInput.value,
            date: dateInput.value,
            completed: false
        };

        tasks.push(newTask);

        taskInput.value = "";
        dateInput.value = "";

        updateUI();
    }
};


/* ========= TOGGLE TASK ========= */
function toggleTask(i) {
    tasks[i].completed = !tasks[i].completed;
    updateUI();
}


/* ========= DELETE TASK ========= */
function deleteTask(i) {
    tasks.splice(i, 1);
    updateUI();
}


/* ========= SAVE + PROGRESS ========= */
function saveAndProgress() {

    localStorage.setItem("todo_list", JSON.stringify(tasks));

    let completedCount = 0;

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed === true) {
            completedCount++;
        }
    }

    const total = tasks.length;
    let percent = 0;

    if (total > 0) {
        percent = Math.round((completedCount / total) * 100);
    }

    progressFill.style.width = percent + "%";
    progressText.innerText = percent + "% completed";
}


/* ========= INITIAL LOAD ========= */
document.getElementById("date-display").innerText =
    new Date().toDateString();

updateUI();
