// act like a storage or warehouse
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "..", "data", "tasks.json");

async function loadTasks() {
    try {
        const data = await fs.promises.readFile(filePath, "utf-8");
        return JSON.parse(data); //converts text to JS array
    } catch (err) {
        return []; // try/catch for file is missing or broken, return empty array
    }
}

async function saveTasks(tasks) {
    const json = JSON.stringify(tasks, null, 2);
    await fs.promises.writeFile(filePath, json);
}

module.exports = { loadTasks, saveTasks };

//To test
(async () => {
    const tasks = await loadTasks();
    console.log("Tasks loaded:", tasks);

    await savetasksk ([{ id:1, title: "Test task", completed: false }]);
    console.log("Done!");
})