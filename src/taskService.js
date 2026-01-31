// Importing repository
//what should happen when create or add task
const { loadTasks, saveTasks } = require("./taskRepository");

const ALLOWED_PRIORITIES = ["low", "medium", "high"];

// Normalize priority
function normalizePriority(priority) {
    const p = String(priority || "medium").toLowerCase();
    if (!ALLOWED_PRIORITIES.includes(p)) {
        throw new Error('Invalid priority. Use: "low", "medium", "high".');
    }
    return p;
}

// ID generator
function getNextId(tasks) {
    if (tasks.length === 0) return 1;
    return Math.max(...tasks.map(t => t.id)) + 1;
}

// Add task
async function addTask(title, priority) {
    const tasks = await loadTasks();

    const newTask = {
        id: getNextId(tasks),
        title,
        completed: false,
        priority: normalizePriority(priority),
        createdAt: new Date().toISOString(),
    };

    const updated = [...tasks, newTask];
    await saveTasks(updated);

    return newTask;
}

// List tasks with optional filters
async function listTasks(filter = {}) {
    let tasks = await loadTasks();

    if (filter.status === "completed") {
        tasks = tasks.filter(t => t.completed);
    }

    if (filter.status === "pending") {
        tasks = tasks.filter(t => !t.completed);
    }

    if (filter.priority) {
        tasks = tasks.filter(t => t.priority === filter.priority);
    }

    return tasks.sort((a, b) => a.id - b.id);
}

// Mark task done
async function markDone(id) {
    const tasks = await loadTasks();
    let found = null;

    const updated = tasks.map(t => {
        if (t.id === id) {
            found = { ...t, completed: true };
            return found;
        }
        return t;
    });

    if (!found) throw new Error("Task not found");

    await saveTasks(updated);
    return found;
}

// Delete task
async function deleteTask(id) {
    const tasks = await loadTasks();
    const removed = tasks.find(t => t.id === id);

    if (!removed) throw new Error("Task not found");

    const updated = tasks.filter(t => t.id !== id);
    await saveTasks(updated);

    return removed;
}

// Export everything
module.exports = {
    normalizePriority,
    getNextId,
    addTask,
    listTasks,
    markDone,
    deleteTask
};

[]
