import { useEffect, useState } from "react";
import KanbanBoard from "./components/KanbanBoard";
import ListView from "./components/ListView";
import Timeline from "./components/Timeline";
import TaskModal from "./components/TaskModal";
import { TaskProvider, useTasks } from "./context/TaskContext";
import  type{ Task } from "./context/TaskContext";
import { generateTasks } from "./utils/dataGenerator";

/* =========================
   MAIN APP (INSIDE PROVIDER)
========================= */
function MainApp() {
  const [view, setView] = useState<"kanban" | "list" | "timeline">("kanban");
  const { state, dispatch } = useTasks();

  const [open, setOpen] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);

  /* 🔥 LOAD DATA (FIXED) */
  useEffect(() => {
    if (state.tasks.length === 0) {
      dispatch({
        type: "SET_TASKS",
        payload: generateTasks(),
      });
    }
  }, [state.tasks.length, dispatch]);

  /* 🔥 HANDLE ADD / UPDATE */
  const handleSubmit = (task: Task) => {
    if (editTask) {
      dispatch({ type: "UPDATE_TASK", payload: task });
    } else {
      dispatch({ type: "ADD_TASK", payload: task });
    }
    setEditTask(null);
  };

  return (
    <div className="h-screen flex flex-col">
      {/* TOP BAR */}
      <div className="p-4 flex justify-between items-center">
        {/* NAV BUTTONS */}
        <div className="inline-flex bg-gray-100 rounded-lg p-1 shadow-sm">
          <button
            onClick={() => setView("kanban")}
            className={`px-4 py-2 rounded-md ${
              view === "kanban"
                ? "bg-white shadow text-blue-600"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            Kanban
          </button>

          <button
            onClick={() => setView("list")}
            className={`px-4 py-2 rounded-md ${
              view === "list"
                ? "bg-white shadow text-blue-600"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            List
          </button>

          <button
            onClick={() => setView("timeline")}
            className={`px-4 py-2 rounded-md ${
              view === "timeline"
                ? "bg-white shadow text-blue-600"
                : "text-gray-600 hover:bg-gray-200"
            }`}
          >
            Timeline
          </button>
        </div>

        {/* ➕ ADD TASK BUTTON */}
        <button
          onClick={() => setOpen(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          + Add Task
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 overflow-hidden">
        {view === "kanban" && (
          <KanbanBoard setEditTask={setEditTask} setOpen={setOpen} />
        )}
        {view === "list" && (
          <ListView setEditTask={setEditTask} setOpen={setOpen} />
        )}
        {view === "timeline" && <Timeline />}
      </div>

      {/* MODAL */}
      <TaskModal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setEditTask(null);
        }}
        onSubmit={handleSubmit}
        existingTask={editTask}
      />
    </div>
  );
}

/* =========================
   ROOT EXPORT (IMPORTANT)
========================= */
export default function App() {
  return (
    <TaskProvider>
      <MainApp />
    </TaskProvider>
  );
}