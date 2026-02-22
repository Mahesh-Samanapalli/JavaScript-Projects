document.addEventListener('DOMContentLoaded', () => {
    // Get references to the HTML elements
    const newTaskInput = document.getElementById('new-task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    // Function to add a single task
    function addSingleTask() {
        const taskText = newTaskInput.value.trim();

        if (taskText !== '') {
            // Create a new list item (<li>)
            const listItem = document.createElement('li');
            listItem.textContent = taskText; // Set its text content

            // Append the new list item to the task list (<ul>)
            taskList.appendChild(listItem);

            newTaskInput.value = ''; // Clear the input field
            console.log(`Added: ${taskText}`);
        }
    }

    // Attach the event listener to the Add Task button
    addTaskBtn.addEventListener('click', addSingleTask);
});