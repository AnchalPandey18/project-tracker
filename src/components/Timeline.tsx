
import { useTasks } from "../context/TaskContext";
import type { Task } from "../context/TaskContext";

export default function Timeline() {
  const { state } = useTasks();

  const today = new Date();

  return (
    <div className="h-[calc(100vh-100px)] overflow-y-auto">
      <div className="overflow-x-auto p-6">
        <div className="min-w-[1400px] relative">

          {/* 🔵 TODAY LINE */}
          <div
            className="absolute top-0 bottom-0 w-[3px] bg-blue-500 z-10"
            style={{ left: "180px" }}
          />

          {state.tasks.map((task: Task) => {
            const due = new Date(task.dueDate);

            // ✅ FIXED: correct day difference
            const diffDays = Math.floor(
              (due.getTime() - today.getTime()) /
                (1000 * 60 * 60 * 24)
            );

            // ✅ Position & size
            const offset = Math.max(diffDays * 20, 0);
            const width = Math.max(Math.abs(diffDays) * 25, 80);

            return (
              <div
                key={task.id}
                className="mb-6 flex items-center gap-6"
              >
                {/* LEFT TITLE */}
                <div className="w-[180px] text-sm font-medium">
                  {task.title}
                </div>

                {/* TIMELINE BAR CONTAINER */}
                <div className="flex-1 bg-gray-200 h-6 rounded relative">

                  {/* COLORED BAR */}
                  <div
                    className={`absolute h-6 rounded transition-all duration-500 ${
                      task.priority === "high"
                        ? "bg-red-500"
                        : task.priority === "medium"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                    }`}
                    style={{
                      width: `${width}px`,
                      left: `${offset}px`,
                    }}
                  ></div>
                </div>

                {/* DATE */}
                <div className="w-[200px] text-xs text-gray-500">
                  {task.dueDate}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}