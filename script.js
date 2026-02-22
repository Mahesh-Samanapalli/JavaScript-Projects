document.addEventListener('DOMContentLoaded', () => {
    const newTaskInput = document.getElementById('new-task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const tasksRemainingSpan = document.getElementById('tasks-remaining');
        const tasksCompletedSpan = document.getElementById('tasks-completed');

    let tasks = [];

    function deleteTask(index) {
        tasks.splice(index, 1);
        renderTasks();
    }

    function renderTasks() {
        taskList.innerHTML = '';
        tasks.forEach((task, index) => {
            const listItem = document.createElement('li');
            listItem.classList.add('task-item');
            if (task.completed) {
                listItem.classList.add('completed');
            }

            listItem.innerHTML = `
                <input type="checkbox" id="task-${index}" ${task.completed ? 'checked' : ''}>
                <label for="task-${index}">${task.text}</label>
                <i class="fas fa-trash delete-task-icon" data-index="${index}"></i>
            `;

            listItem.querySelector('input[type="checkbox"]').addEventListener('change', () => {
                tasks[index].completed = !tasks[index].completed;
                updateCounts();
                renderTasks();
            });

            listItem.querySelector('.delete-task-icon').addEventListener('click', (event) => {
                const taskIndex = event.target.dataset.index;
                deleteTask(taskIndex);
            });
            taskList.appendChild(listItem);
        });
        updateCounts();
    }

    function addTask() {
        const taskText = newTaskInput.value.trim();
        if (taskText !== '') {
            tasks.push({ text: taskText, completed: false });
            newTaskInput.value = '';
            renderTasks();
        }
    }

    function updateCounts() {
        const remaining = tasks.filter(task => !task.completed).length;
        const completed = tasks.filter(task => task.completed).length;
        tasksRemainingSpan.textContent = `${remaining} tasks remaining`;
        tasksCompletedSpan.textContent = `${completed} completed`;
    }

    addTaskBtn.addEventListener('click', addTask);

    newTaskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    renderTasks();
});