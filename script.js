const tasks = [];
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const hide = document.getElementById('empty-hidden');
const taskCount = document.getElementById('taskCount');
const clearCompletedButton = document.getElementById('clearCompletedButton');
let filter = 'all';
const active = document.getElementById('active');
const completed = document.getElementById('completed');
const all = document.getElementById('all');
const mnarkAllCompleteButton = document.getElementById('markAllCompleteButton');

class TaskObject {
  constructor(taskName, taskStatus) {
    this.taskName = taskName;
    this.taskStatus = taskStatus;
  }
}

function addTask() {
    const taskText = taskInput.value.trim();
    console.log('Adding task:', taskText);
    if(taskText === '') {
        alert('Please enter a task');
        return;
    }

    const newTask = new TaskObject(taskText, false);
    console.log('New task object created:', newTask);
    tasks.push(newTask);
console.log('Task added:', taskText);

    taskInput.value = '';
    showTasks();
}

function showTasks() {
    taskList.innerHTML = '';
    const count = tasks.length;
    taskCount.textContent = `Total Tasks: ${count}`;

    if (count > 0) {
        tasks.forEach((task, index) => {
         if (filter === "active" && task.taskStatus) {
        return;
    }

    if (filter === "completed" && !task.taskStatus) {
        return;
    }
            const li = document.createElement('li');

            const tick = document.createElement('input');
            tick.type = 'checkbox';
            tick.style.backgroundColor = 'green';
            tick.checked = task.taskStatus;

            if(task.taskStatus) {
                li.style.textDecoration = 'line-through';
                li.style.color = 'red';
            }

            const taskText = document.createTextNode(task.taskName);

            const icon = document.createElement('i');
            icon.className = 'fas fa-trash';

            li.appendChild(tick);
            li.appendChild(taskText);
            li.appendChild(icon);

            taskList.appendChild(li);
tick.addEventListener('change', function() {

    task.taskStatus = this.checked;
    showTasks();
    if (this.checked) {
        this.parentElement.style.textDecoration = 'line-through';
        this.parentElement.style.color = 'red';
    } else {
        this.parentElement.style.textDecoration = 'none';
        this.parentElement.style.color = 'black';
    }
});

            icon.addEventListener('click', function () {
                tasks.splice(index, 1);
                showTasks();
            });
        });

        hide.style.display = "none";
    } else {
        hide.style.display = "block";
    }
    
}


addTaskButton.addEventListener('click', function() {
    addTask();
});

taskInput.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

all.addEventListener("click", () => {
    filter = "all";
    showTasks();
});

active.addEventListener("click", () => {
    filter = "active";
    showTasks();
});

completed.addEventListener("click", () => {
    filter = "completed";
    showTasks();
});

markAllCompleteButton.addEventListener('click', function() {
    tasks.forEach(task => {
        task.taskStatus = true;
    });
    showTasks();
});

clearCompletedButton.addEventListener('click', function() {
    for (let i = tasks.length - 1; i >= 0; i--) {
        if (tasks[i].taskStatus) {
            tasks.splice(i, 1);
        }
    }
    showTasks();
});

document.addEventListener('keydown',function(event){
    if(event.key === 'd'){
        for (let i = tasks.length - 1; i >= 0; i--) {
            if (tasks[i].taskStatus) {
            tasks.splice(i, 1);
            }
        }
    }
    showTasks();
}); 


showTasks();


    