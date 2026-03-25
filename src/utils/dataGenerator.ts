import type { Task } from "../context/TaskContext";

export const generateTasks = (): Task[] => {
  const statuses = ["todo", "inprogress", "review", "done"] as const;
  const priorities = ["low", "medium", "high"] as const;

  return Array.from({ length: 500 }, (_, i) => ({
    id: String(i),
    title: "Task " + i,
    status: statuses[Math.floor(Math.random() * 4)],
    priority: priorities[Math.floor(Math.random() * 3)],
    dueDate: new Date().toISOString(),
  }));
};