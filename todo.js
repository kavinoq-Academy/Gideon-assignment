const todoList = [
{ id: 1, task: 'Buy groceries', completed: false },
{ id: 2, task: 'Finish Week 4 assignment', completed: true }
];
let nextId = 3;

// The functions
function displayTasks() {
    todoList.forEach(task => {
        const status = task.completed ? '[x]' : '[ ]'; // An advanced feature called ternary operator that I went through in my learning yesterday
        console.log(`${status} ${task.task}`);
    });
}

function addTask(taskText) {
    const newTask = {
        id: nextId,
        task: taskText,
        completed: false
    };
    todoList.push(newTask);
    nextId++;
}

function markTaskCompleted(taskId) {
    const taskIndex = todoList.findIndex(task => task.id === taskId);
    if (taskIndex !== -1) {
        todoList[taskIndex].completed = true;
    } else {
        console.log(`Task with id ${taskId} not found`);
    }
}

// The simulation
console.log("--- Initial To-Do List ---");
displayTasks();

console.log("\n--- Adding New Task ---");
addTask("Clear the kitchen");
addTask("Read a chapter of a book");
displayTasks();

console.log("\n--- Completing a Task ---");
markTaskCompleted(1); // Mark "Buy groceries" as complete
displayTasks();

function deleteTask(taskId) {
    const index = todoList.findIndex(task => task.id === taskId);
    if (index !== -1) {
        todoList.splice(index, 1);
        console.log(`Task with id:${taskId} deleted.`);
    } else {
        console.log(`Task with id:${taskId} not found.`);
    }
}


console.log("\n--- Deleting a Task ---");
deleteTask(2);
displayTasks();
