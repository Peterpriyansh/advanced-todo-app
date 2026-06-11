const taskInput =
document.getElementById("taskInput");

const priority =
document.getElementById("priority");

const addBtn =
document.getElementById("addBtn");

const taskList =
document.getElementById("taskList");

const total =
document.getElementById("total");

const completed =
document.getElementById("completed");

const remaining =
document.getElementById("remaining");

const filterBtns =
document.querySelectorAll(".filter-btn");

let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

let currentFilter = "all";

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

function updateStats(){

total.textContent =
tasks.length;

completed.textContent =
tasks.filter(
t=>t.completed
).length;

remaining.textContent =
tasks.filter(
t=>!t.completed
).length;

}

function renderTasks(){

taskList.innerHTML="";

let filtered =
tasks.filter(task=>{

if(currentFilter==="active")
return !task.completed;

if(currentFilter==="completed")
return task.completed;

return true;

});

filtered.forEach(task=>{

const li =
document.createElement("li");

li.className =
`task ${task.priority.toLowerCase()}
${task.completed ? "completed" : ""}`;

li.innerHTML=`

<span>
${task.text}
(${task.priority})
</span>

<div class="actions">

<button
class="complete"
data-id="${task.id}">
✓
</button>

<button
class="edit"
data-id="${task.id}">
✏
</button>

<button
class="delete"
data-id="${task.id}">
🗑
</button>

</div>

`;

taskList.appendChild(li);

});

updateStats();

}

addBtn.addEventListener(
"click",
()=>{

const text =
taskInput.value.trim();

if(!text) return;

tasks.push({

id:Date.now(),

text,

priority:
priority.value,

completed:false

});

taskInput.value="";

saveTasks();

renderTasks();

});

taskList.addEventListener(
"click",
(e)=>{

const id =
Number(
e.target.dataset.id
);

if(
e.target.classList.contains(
"delete"
)
){

tasks =
tasks.filter(
t=>t.id!==id
);

}

if(
e.target.classList.contains(
"complete"
)
){

tasks =
tasks.map(task=>{

if(task.id===id){

task.completed =
!task.completed;

}

return task;

});

}

if(
e.target.classList.contains(
"edit"
)
){

const task =
tasks.find(
t=>t.id===id
);

const updated =
prompt(
"Edit Task",
task.text
);

if(updated){

task.text =
updated;

}

}

saveTasks();

renderTasks();

});

filterBtns.forEach(btn=>{

btn.addEventListener(
"click",
()=>{

document
.querySelector(".active")
.classList.remove(
"active"
);

btn.classList.add(
"active"
);

currentFilter =
btn.dataset.filter;

renderTasks();

});

});

renderTasks();