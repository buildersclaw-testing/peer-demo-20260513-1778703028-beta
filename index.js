export const tasks = [];

export function addTask(title) {
  const task = { id: tasks.length + 1, title: String(title || "Untitled"), done: false };
  tasks.push(task);
  return task;
}

export function listTasks() {
  return tasks;
}
