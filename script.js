// ================================
// HTML ELEMENTS
// ================================

const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const searchTask = document.getElementById("searchTask");

const counter = document.getElementById("counter");


// ================================
// LOAD DATA
// ================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


// ================================
// BUTTON EVENTS
// ================================

addTaskBtn.addEventListener("click", addTask);

document.getElementById("allBtn").addEventListener("click", () => {

    currentFilter = "all";

    renderTasks();

});

document.getElementById("completedBtn").addEventListener("click", () => {

    currentFilter = "completed";

    renderTasks();

});

document.getElementById("pendingBtn").addEventListener("click", () => {

    currentFilter = "pending";

    renderTasks();

});


// ================================
// ADD TASK
// ================================

function addTask(){

    const title = taskInput.value.trim();

    const date = dueDate.value;

    if(title===""){

        alert("Please enter a task.");

        return;

    }

    const task={

        id:Date.now(),

        title:title,

        dueDate:date,

        completed:false

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value="";

    dueDate.value="";

}


// ================================
// DISPLAY TASKS
// ================================

function renderTasks(){

    taskList.innerHTML="";

    let filteredTasks=[...tasks];

    if(currentFilter==="completed"){

        filteredTasks=tasks.filter(task=>task.completed);

    }

    else if(currentFilter==="pending"){

        filteredTasks=tasks.filter(task=>!task.completed);

    }

    filteredTasks.forEach(task=>{

        const li=document.createElement("li");

        li.innerHTML=`

        <input
        type="checkbox"
        ${task.completed?"checked":""}
        onchange="toggleTask(${task.id})">

        <span class="${task.completed?"completed":""}">

            ${task.title}

            ${
                task.dueDate
                ?
                `<small class="task-date">
                Due: ${task.dueDate}
                </small>`
                :
                ""
            }

        </span>

        <button
        class="edit-btn"
        onclick="editTask(${task.id})">

        Edit

        </button>

        <button
        class="delete-btn"
        onclick="deleteTask(${task.id})">

        Delete

        </button>

        `;

        taskList.appendChild(li);

    });

    updateCounter();

}


// ================================
// SEARCH
// ================================

searchTask.addEventListener("keyup",function(){

    const value=this.value.toLowerCase();

    const items=document.querySelectorAll("#taskList li");

    items.forEach(item=>{

        const text=item.innerText.toLowerCase();

        if(text.includes(value)){

            item.style.display="flex";

        }

        else{

            item.style.display="none";

        }

    });

});


// ================================
// SAVE TASKS
// ================================

function saveTasks(){

    localStorage.setItem(

        "tasks",

        JSON.stringify(tasks)

    );

}


// ================================
// TASK COUNTER
// ================================

function updateCounter(){

    counter.textContent=

    `Total Tasks: ${tasks.length}`;

}


// ================================
// INITIAL LOAD
// ================================

renderTasks();
// ================================
// DELETE TASK
// ================================

function deleteTask(id){

    if(confirm("Are you sure you want to delete this task?")){

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();

        renderTasks();

    }

}



// ================================
// EDIT TASK
// ================================

function editTask(id){

    const task = tasks.find(task => task.id === id);

    const newTitle = prompt("Edit Task", task.title);

    if(newTitle === null) return;

    if(newTitle.trim() === ""){

        alert("Task cannot be empty.");

        return;

    }

    task.title = newTitle.trim();

    saveTasks();

    renderTasks();

}



// ================================
// TOGGLE COMPLETE
// ================================

function toggleTask(id){

    const task = tasks.find(task => task.id === id);

    if(task){

        task.completed = !task.completed;

        saveTasks();

        renderTasks();

    }

}



// ================================
// CLEAR ALL TASKS
// ================================

const clearAllBtn = document.getElementById("clearAllBtn");

clearAllBtn.addEventListener("click", function(){

    if(tasks.length === 0){

        alert("No tasks to clear.");

        return;

    }

    if(confirm("Delete all tasks?")){

        tasks = [];

        saveTasks();

        renderTasks();

    }

});



// ================================
// DARK MODE
// ================================

const darkModeBtn = document.getElementById("darkModeBtn");

if(localStorage.getItem("darkMode") === "enabled"){

    document.body.classList.add("dark");

    darkModeBtn.innerHTML = "☀️ Light Mode";

}

darkModeBtn.addEventListener("click", function(){

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("darkMode","enabled");

        darkModeBtn.innerHTML = "☀️ Light Mode";

    }

    else{

        localStorage.setItem("darkMode","disabled");

        darkModeBtn.innerHTML = "🌙 Dark Mode";

    }

});



// ================================
// ADD TASK WITH ENTER KEY
// ================================

taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        addTask();

    }

});



// ================================
// SEARCH ON PAGE LOAD
// ================================

searchTask.value = "";



// ================================
// UPDATE COUNTER ON LOAD
// ================================

updateCounter();