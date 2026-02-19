const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const congratsMessage = document.getElementById('congratsMessage');

loadTasks();

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    createTaskElement(task);
    saveTasks();
    checkAllTasksCompleted();
    taskInput.value = '';
}

function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.dataset.id = task.id;

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    if (task.completed) {
        span.classList.add('completed');
    }

    span.addEventListener('click', function() {
        span.classList.toggle('completed');
        saveTasks();
        checkAllTasksCompleted();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';

    deleteBtn.addEventListener('click', function() {
        li.remove();
        saveTasks();
        checkAllTasksCompleted();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function saveTasks() {
    const tasks = [];
    const taskItems = document.querySelectorAll('.task-item');

    taskItems.forEach(item => {
        tasks.push({
            id: item.dataset.id,
            text: item.querySelector('.task-text').textContent,
            completed: item.querySelector('.task-text').classList.contains('completed')
        });
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.forEach(task => createTaskElement(task));
    checkAllTasksCompleted();
}

function checkAllTasksCompleted() {
    const taskItems = document.querySelectorAll('.task-item');

    if (taskItems.length === 0) {
        congratsMessage.style.display = "none";
        return;
    }

    const allCompleted = [...taskItems].every(item =>
        item.querySelector('.task-text').classList.contains('completed')
    );

    congratsMessage.style.display = allCompleted ? "block" : "none";
}
