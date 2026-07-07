/* ======================================
   COQUETTE CPA PLANNER
   SCRIPT.JS
   PART 1/3
====================================== */

// ---------- LOADING ----------

window.addEventListener("load",()=>{

setTimeout(()=>{

document.getElementById("loadingScreen").style.display="none";

document.getElementById("app").style.display="block";

},1200);

});

// ---------- DATE ----------

const todayDate=document.getElementById("todayDate");

const now=new Date();

todayDate.innerHTML=now.toDateString();

// ---------- PAGE NAVIGATION ----------

const pages=document.querySelectorAll(".page");

const navButtons=document.querySelectorAll(".navBtn");

function showPage(page){

pages.forEach(p=>{

p.classList.remove("activePage");

});

document.getElementById(page).classList.add("activePage");

navButtons.forEach(btn=>{

btn.classList.remove("active");

});

event.currentTarget.classList.add("active");

}

// ---------- TODAY'S CLASSES ----------

const schedules={

0:["🌸 Sunday • Rest Day"],

1:[
"💡 Entrepreneurial Mind (7:00 AM - 9:00 AM)",
"🌍 The Contemporary World (9:00 AM - 11:00 AM)",
"💻 IT Application Tools (1:00 PM - 3:00 PM)"
],

2:[
"📘 Integrated Accounting Fundamentals (7:00 AM - 1:00 PM)",
"📈 Economic Development (7:00 AM - 9:00 AM)"
],

3:["🎀 Wednesday • No Classes"],

4:[
"💡 Entrepreneurial Mind (7:00 AM - 9:00 AM)",
"🌍 The Contemporary World (9:00 AM - 11:00 AM)",
"💻 IT Application Tools (1:00 PM - 3:00 PM)"
],

5:[
"📘 Integrated Accounting Fundamentals (7:00 AM - 1:00 PM)",
"📈 Economic Development (7:00 AM - 9:00 AM)"
],

6:["💕 Saturday • Rest Day"]

};

const todayClasses=document.getElementById("todayClasses");

todayClasses.innerHTML="";

schedules[now.getDay()].forEach(subject=>{

todayClasses.innerHTML+=`<p>${subject}</p>`;

});

// ---------- SEMESTER PROGRESS ----------

// ===== TRIMESTER SETTINGS =====

let trimester = JSON.parse(localStorage.getItem("trimester")) || {
    totalWeeks: 15,
    currentWeek: 1
};

let currentWeek = trimester.currentWeek;
let totalWeeks = trimester.totalWeeks;

document.getElementById("weekNumber").textContent = currentWeek;
document.getElementById("progressFill").style.width =
(currentWeek / totalWeeks * 100) + "%";

document.getElementById("weekNumber").textContent=currentWeek;

document.getElementById("progressFill").style.width=

(currentWeek/totalWeeks*100)+"%";

// ---------- LOCAL STORAGE ----------

let tasks=JSON.parse(localStorage.getItem("plannerTasks"))||[];

let notes=JSON.parse(localStorage.getItem("plannerNotes"))||[];

let grades=JSON.parse(localStorage.getItem("plannerGrades"))||{};

function saveData(){

localStorage.setItem(

"plannerTasks",

JSON.stringify(tasks)

);

localStorage.setItem(

"plannerNotes",

JSON.stringify(notes)

);

localStorage.setItem(

"plannerGrades",

JSON.stringify(grades)

);

}

// ---------- TASK POPUP ----------

const popup=document.getElementById("taskPopup");

document.getElementById("openTaskPopup").onclick=()=>{

popup.style.display="flex";

};

document.getElementById("closePopup").onclick=()=>{

popup.style.display="none";

};

// ---------- SNACKBAR ----------

function snackbar(){

const bar=document.getElementById("snackbar");

bar.classList.add("show");

setTimeout(()=>{

bar.classList.remove("show");

},2000);

}
/* ======================================
   SCRIPT.JS
   PART 2/3
====================================== */

// ---------- RENDER TASKS ----------

function renderTasks(){

const list=document.getElementById("taskList");

list.innerHTML="";

if(tasks.length===0){

list.innerHTML="<li class='empty'>No Tasks Yet 🎀</li>";

document.getElementById("nextDeadline").innerHTML="No deadlines yet 🎀";

return;

}

tasks.sort((a,b)=>new Date(a.date)-new Date(b.date));

tasks.forEach((task,index)=>{

const li=document.createElement("li");

li.innerHTML=`

<h3>${task.title}</h3>

<p>📚 ${task.subject}</p>

<p>📝 ${task.category}</p>

<p>📅 ${task.date}</p>

<p>${task.priority}</p>

<div class="taskButtons">

<button onclick="toggleTask(${index})">

${task.completed ? "✅ Completed" : "☑ Complete"}

</button>

<button onclick="deleteTask(${index})">

🗑 Delete

</button>

</div>

`;

if(task.completed){

li.style.opacity=".6";

li.style.textDecoration="line-through";

}

list.appendChild(li);

});

const upcoming=tasks.find(t=>!t.completed);

if(upcoming){

document.getElementById("nextDeadline").innerHTML=`
<b>${upcoming.title}</b><br>
${upcoming.subject}<br>
📅 ${upcoming.date}
`;

}else{

document.getElementById("nextDeadline").innerHTML="🎉 No Pending Tasks";

}

saveData();

}

renderTasks();

// ---------- ADD TASK ----------

document.getElementById("saveTask").onclick=()=>{

const title=document.getElementById("taskTitle").value.trim();

const subject=document.getElementById("taskSubject").value;

const category=document.getElementById("taskCategory").value;

const date=document.getElementById("taskDate").value;

const priority=document.getElementById("taskPriority").value;

if(title===""){

alert("Please enter a task.");

return;

}

tasks.push({

title,

subject,

category,

date,

priority,

completed:false

});

document.getElementById("taskTitle").value="";

document.getElementById("taskDate").value="";

popup.style.display="none";

renderTasks();

snackbar();

};

// ---------- COMPLETE TASK ----------

function toggleTask(index){

tasks[index].completed=!tasks[index].completed;

renderTasks();

}

// ---------- DELETE TASK ----------

function deleteTask(index){

if(confirm("Delete this task?")){

tasks.splice(index,1);

renderTasks();

}

}

// ---------- SEARCH ----------

document.getElementById("searchTask").addEventListener("input",function(){

const keyword=this.value.toLowerCase();

document.querySelectorAll("#taskList li").forEach(card=>{

card.style.display=

card.innerText.toLowerCase().includes(keyword)

? "block"

: "none";

});

});

// ---------- FILTER ----------

document.getElementById("filterCategory").addEventListener("change",function(){

const filter=this.value;

document.querySelectorAll("#taskList li").forEach(card=>{

if(filter==="All"){

card.style.display="block";

}else{

card.style.display=

card.innerText.includes(filter)

? "block"

: "none";

}

});

});
/* ======================================
   SCRIPT.JS
   PART 3/3
====================================== */

// ---------- SUBJECTS ----------

const subjects=[
"Integrated Accounting Fundamentals",
"Economic Development",
"IT Application Tools",
"The Contemporary World",
"The Entrepreneurial Mind"
];

// ---------- GRADE TRACKER ----------

function renderGrades(){

const container=document.getElementById("gradeContainer");

if(!container) return;

container.innerHTML="";

let overall=0;
let highest=-1;
let lowest=101;
let highestSubject="--";
let lowestSubject="--";

subjects.forEach(subject=>{

if(!grades[subject]){

grades[subject]={

quiz:"",
written:"",
project:"",
midterm:"",
finals:""

};

}

const g=grades[subject];

const card=document.createElement("div");
card.className="gradeCard";

card.innerHTML=`

<h3>📚 ${subject}</h3>

<input type="number" placeholder="Quiz"
value="${g.quiz}"
oninput="updateGrade('${subject}','quiz',this.value)">

<input type="number" placeholder="Written Works"
value="${g.written}"
oninput="updateGrade('${subject}','written',this.value)">

<input type="number" placeholder="Project"
value="${g.project}"
oninput="updateGrade('${subject}','project',this.value)">

<input type="number" placeholder="Midterm"
value="${g.midterm}"
oninput="updateGrade('${subject}','midterm',this.value)">

<input type="number" placeholder="Finals"
value="${g.finals}"
oninput="updateGrade('${subject}','finals',this.value)">

<div class="gradeAverage">

Average:
<b>${computeAverage(g).toFixed(2)}</b>

</div>

`;

const avg=computeAverage(g);

overall+=avg;

if(avg>highest){

highest=avg;
highestSubject=subject;

}

if(avg<lowest){

lowest=avg;
lowestSubject=subject;

}

container.appendChild(card);

});

document.getElementById("overallAverage").textContent=

(overall/subjects.length).toFixed(2);

document.getElementById("highestSubject").textContent=

highestSubject;

document.getElementById("lowestSubject").textContent=

lowestSubject;

saveData();

}

function computeAverage(g){

let values=[

Number(g.quiz)||0,
Number(g.written)||0,
Number(g.project)||0,
Number(g.midterm)||0,
Number(g.finals)||0

];

let total=values.reduce((a,b)=>a+b,0);

return total/5;

}

function updateGrade(subject,key,value){

grades[subject][key]=value;

renderGrades();

}

// ---------- NOTES ----------

function renderNotes(){

const container=document.getElementById("notesContainer");

if(!container) return;

container.innerHTML="";

if(notes.length===0){

container.innerHTML="<p class='empty'>No notes yet 🎀</p>";

return;

}

notes.forEach((note,index)=>{

container.innerHTML+=`

<div class="card">

<h3>${note.title}</h3>

<p>${note.content}</p>

<button onclick="deleteNote(${index})">

🗑 Delete

</button>

</div>

`;

});

saveData();

}

document.getElementById("addNoteButton")?.addEventListener("click",()=>{

document.getElementById("notePopup").style.display="flex";

});

document.getElementById("closeNotePopup")?.addEventListener("click",()=>{

document.getElementById("notePopup").style.display="none";

});

document.getElementById("saveNote")?.addEventListener("click",()=>{

const title=document.getElementById("noteTitle").value.trim();

const content=document.getElementById("noteContent").value.trim();

if(title==="") return;

notes.push({title,content});

document.getElementById("noteTitle").value="";
document.getElementById("noteContent").value="";
document.getElementById("notePopup").style.display="none";

renderNotes();

snackbar();

});

function deleteNote(index){

notes.splice(index,1);

renderNotes();

}

// ---------- DARK MODE ----------

document.getElementById("darkMode")?.addEventListener("change",function(){

document.body.classList.toggle("dark",this.checked);

localStorage.setItem("darkMode",this.checked);

});

if(localStorage.getItem("darkMode")==="true"){

document.body.classList.add("dark");

const toggle=document.getElementById("darkMode");

if(toggle) toggle.checked=true;

}

// ---------- INITIALIZE ----------

renderTasks();
renderGrades();
renderNotes();
saveData();
function updateWeek(week) {
    trimester.currentWeek = week;
    localStorage.setItem("trimester", JSON.stringify(trimester));

    document.getElementById("weekNumber").textContent = week;
    document.getElementById("progressFill").style.width =
    (week / trimester.totalWeeks * 100) + "%";
}

function nextWeek() {
    if (trimester.currentWeek < trimester.totalWeeks) {
        updateWeek(trimester.currentWeek + 1);
    }
}