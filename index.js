// index.js (CLI)  →  taskService.js (logic)
// taskService.js →  taskRepository.js (storage)
// taskRepository.js → tasks.json (file)


//#!/usr/bin/env node  << only for linux??

// call correct function/logic
const {
    addTask,
    listTasks,
    markDone,
    deleteTask
} = require("./src/taskService");

//read arguments
const args = process.argv.slice(2);
const command = args[0];

function getOption(name) {
    const index = args.indexOf(`--${name}`);
    if (index === -1) return null;
    return args[index + 1];
}
(async () => {
    try {
        if (command === "add") {
            const title = args[1];
            const priority = getOption("priority");

            if (!title) {
                throw new Error("Task title is required");
            }

            const task = await addTask(title, priority);
            console.log("Task added:", task);
        }

        else if (command === "list") {
            const status = getOption("status");
            const priority = getOption("priority");

            const tasks = await listTasks({ status, priority });
            console.log(tasks);
        }

        else if (command === "done") {
            const id = Number(args[1]);
            if (!id) throw new Error("Task ID is required");

            const task = await markDone(id);
            console.log("Task marked as done:", task);
        }

        else if (command === "delete") {
            const id = Number(args[1]);
            if (!id) throw new Error("Task ID is required");

            const task = await deleteTask(id);
            console.log("Task deleted:", task);
        }

        else {
            console.log("Unknown command");
        }
    }
    catch (err) {
        console.error("Error:", err.message);
    }
})();

