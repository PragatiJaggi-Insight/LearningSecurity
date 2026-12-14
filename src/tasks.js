// Minimal in-memory task store for the Day 4 security lab repo.
const tasks = [];
let nextId = 1;

function addTask(title) {
  const task = { id: nextId++, title, done: false };
  tasks.push(task);
  return task;
}

function listTasks(done) {
  if (done === undefined) return tasks;
  return tasks.filter((t) => t.done === done);
}

function completeTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.done = true;
  return task;
}

module.exports = { addTask, listTasks, completeTask };
