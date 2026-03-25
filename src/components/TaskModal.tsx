import { useState } from "react";
import type { Task } from "../context/TaskContext";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (task: Task) => void;
  existingTask?: Task | null;
};

export default function TaskModal({
  isOpen,
  onClose,
  onSubmit,
  existingTask,
}: Props) {
 

  const [task, setTask] = useState<Task>(() => ({
  id: existingTask?.id || "",
  title: existingTask?.title || "",
  status: existingTask?.status || "todo",
  priority: existingTask?.priority || "medium",
  dueDate: existingTask?.dueDate || "",
}));

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!task.title) return;

    onSubmit({
      ...task,
      id: task.id || Date.now().toString(),
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-[400px] space-y-4 shadow-lg">
        <h2 className="text-lg font-semibold">
          {existingTask ? "Edit Task" : "Add Task"}
        </h2>

        <input
          className="w-full border p-2 rounded"
          placeholder="Title"
          value={task.title}
          onChange={(e) => setTask({ ...task, title: e.target.value })}
        />

        <select
          className="w-full border p-2 rounded"
          value={task.status}
          onChange={(e) =>
            setTask({ ...task, status: e.target.value as Task["status"] })
          }
        >
          <option value="todo">Todo</option>
          <option value="inprogress">In Progress</option>
          <option value="review">Review</option>
          <option value="done">Done</option>
        </select>

        <select
          className="w-full border p-2 rounded"
          value={task.priority}
          onChange={(e) =>
            setTask({ ...task, priority: e.target.value as Task["priority"] })
          }
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <input
          type="date"
          className="w-full border p-2 rounded"
          value={task.dueDate}
          onChange={(e) => setTask({ ...task, dueDate: e.target.value })}
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1 bg-gray-200 rounded">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}