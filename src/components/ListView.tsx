import { useMemo } from "react";
import { useTasks } from "../context/TaskContext";
import type { Task } from "../context/TaskContext";

type Props = {
  setEditTask: (task: Task) => void;
  setOpen: (open: boolean) => void;
};

export default function ListView({ setEditTask, setOpen }: Props) {
  const { state, dispatch } = useTasks();

  const tasks = useMemo(() => state.tasks, [state.tasks]);

  const getColor = (priority: Task["priority"]) => {
    if (priority === "high") return "bg-red-100 text-red-600";
    if (priority === "medium") return "bg-yellow-100 text-yellow-600";
    return "bg-green-100 text-green-600";
  };

  return (
    <div className="p-4 overflow-auto h-full">
      <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="p-3">Title</th>
            <th className="p-3">Priority</th>
            <th className="p-3">Status</th>
            <th className="p-3">Due Date</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} className="border-t">
              <td className="p-3">{task.title}</td>

              <td className="p-3">
                <span className={`px-2 py-1 rounded text-xs ${getColor(task.priority)}`}>
                  {task.priority}
                </span>
              </td>

              <td className="p-3 capitalize">{task.status}</td>

              <td className="p-3 text-sm text-gray-500">{task.dueDate}</td>

              <td className="p-3 space-x-2">
                <button
                  onClick={() => {
                    setEditTask(task);
                    setOpen(true);
                  }}
                  className="text-blue-500 text-sm cursor-pointer hover:underline"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    dispatch({
                      type: "DELETE_TASK",
                      payload: task.id,
                    })
                  }
                  className="text-red-500 text-sm cursor-pointer hover:underline"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}