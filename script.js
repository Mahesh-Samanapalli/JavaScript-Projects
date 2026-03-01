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
                <input type="checkbox" id="task-${index}" ${task.completed ? 'checked' : ''} class="task-checkbox">
                <label for="task-${index}">${task.text}</label>
                <i class="fas fa-trash delete-task-icon" data-index="${index}"></i>
            `;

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

    // --- Event Delegation for dynamically created elements ---
    taskList.addEventListener('change', (event) => {
        if (event.target.classList.contains('task-checkbox')) {
            const index = Array.from(taskList.children).indexOf(event.target.closest('.task-item'));
            if (index > -1) {
                tasks[index].completed = event.target.checked; // Update state based on checkbox checked status
                updateCounts(); // Update footer counts
                renderTasks(); // Re-render to apply 'completed' class for styling
            }
        }
    });

    taskList.addEventListener('click', (event) => {
        if (event.target.classList.contains('delete-task-icon')) {
            const index = event.target.dataset.index;
            if (index !== undefined) {
                deleteTask(index); // Call existing deleteTask function
            }
        }
    });

    addTaskBtn.addEventListener('click', addTask);

    newTaskInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    renderTasks();
});