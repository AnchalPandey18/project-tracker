import type { Task } from "../context/TaskContext";
import React from "react";
import { useTasks} from "../context/TaskContext";

type Props = {
  setEditTask: (task: Task) => void;
  setOpen: (open: boolean) => void;
};

export default function KanbanBoard({ setEditTask, setOpen }: Props) {
  const { state, dispatch } = useTasks();

  const columns: Task["status"][] = [
    "todo",
    "inprogress",
    "review",
    "done",
  ];

  // 🔹 FILTER TASKS
  const getTasks = (status: Task["status"]) =>
  state.tasks.filter((task) => {
    // column filter
    if (task.status !== status) return false;

    // 🔥 APPLY FILTERS
    if (state.filter.status && task.status !== state.filter.status)
      return false;

    if (state.filter.priority && task.priority !== state.filter.priority)
      return false;

    return true;
  });

  // 🔹 DRAG START
  const handleDragStart = (e: React.DragEvent, id: string) => {
    e.dataTransfer.setData("taskId", id);

    // card follows cursor
    const target = e.currentTarget as HTMLElement;
    e.dataTransfer.setDragImage(target, 20, 20);
  };

  // 🔹 DROP
  const handleDrop = (e: React.DragEvent, status: Task["status"]) => {
    const id = e.dataTransfer.getData("taskId");

    dispatch({
      type: "MOVE_TASK",
      payload: { id, status },
    });
  };

  // 🔹 ALLOW DROP
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // 🔹 COLOR
  const getColor = (priority: Task["priority"]) => {
    if (priority === "high") return "bg-red-500";
    if (priority === "medium") return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className="flex gap-4 p-4 overflow-x-auto w-full h-full">
      {columns.map((col) => (
        <div
          key={col}
          onDrop={(e) => handleDrop(e, col)}
          onDragOver={handleDragOver}
          className="bg-gray-100 rounded-lg p-3 min-w-[280px] flex-1 flex flex-col h-[80vh]"
        >
          {/* 🔥 HEADER */}
          <div className="flex justify-between items-center mb-2">
            <h2 className="font-semibold capitalize">
              {col} ({getTasks(col).length})
            </h2>

            {/* ADD BUTTON */}
            <button
              onClick={() => {
                setEditTask({
                  id: "",
                  title: "",
                  status: col,
                  priority: "medium",
                  dueDate: "",
                });
                setOpen(true);
              }}
              className="text-blue-500 text-sm cursor-pointer"
            >
              + Add
            </button>
          </div>

          {/* 🔥 TASK LIST */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {getTasks(col).length ===0 && (
              <div className="text-center text-gray-400 py-6 border border-dashed rounded bg-gray-50">No tasks here</div>
            )}
            {getTasks(col).map((task) => (
              <div
                key={task.id}
                draggable
                onDragStart={(e) => handleDragStart(e, task.id)}
                className="bg-white p-3 rounded shadow cursor-grab active:cursor-grabbing"
              >
                <h3 className="font-medium">{task.title}</h3>

                {/* PRIORITY */}
                <span
                  className={`text-xs px-2 py-1 rounded text-white ${getColor(
                    task.priority
                  )}`}
                >
                  {task.priority}
                </span>

                {/* DATE */}
                <p className="text-xs text-gray-500 mt-1">
                  {task.dueDate}
                </p>

                {/* ACTIONS */}
                <div className="flex justify-between mt-2 text-sm">
                  <button
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={() => {
                      setEditTask(task);
                      setOpen(true);
                    }}
                    className="text-blue-500 cursor-pointer"
                  >
                    Edit
                  </button>

                  <button
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={() =>
                      dispatch({
                        type: "DELETE_TASK",
                        payload: task.id,
                      })
                    }
                    className="text-red-500 cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {/* EMPTY STATE */}
            {getTasks(col).length === 0 && (
              <p className="text-gray-400 text-sm text-center">
                No tasks
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}