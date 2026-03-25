import { createContext, useReducer, useContext, useEffect } from "react";

/* =========================
   1. TASK TYPE
========================= */
export type Task = {
  id: string;
  title: string;
  status: "todo" | "inprogress" | "review" | "done";
  priority: "low" | "medium" | "high";
  dueDate: string;
};

/* =========================
   2. STATE TYPE
========================= */
type Filter = {
  status?:string;
  priority?:string;
}
type State = {
  tasks: Task[];
  filter:Filter;
};

/* =========================
   3. ACTION TYPES
========================= */
type Action =
  | {type:"SET_FILTER";payload:Filter}
  | {type:"CLEAR_FILTER"}
  | { type: "SET_TASKS"; payload: Task[] }
  | { type: "ADD_TASK"; payload: Task }
  | { type: "UPDATE_TASK"; payload: Task }
  | { type: "DELETE_TASK"; payload: string }
  | {
      type: "MOVE_TASK";
      payload: { id: string; status: Task["status"] };
    };

/* =========================
   4. CONTEXT TYPE
========================= */
type TaskContextType = {
  state: State;
  dispatch: React.Dispatch<Action>;
};

/* =========================
   5. CREATE CONTEXT
========================= */
const TaskContext = createContext<TaskContextType | null>(null);

/* =========================
   6. INITIAL STATE (LOCALSTORAGE)
========================= */
const initialState: State = {
  tasks: JSON.parse(localStorage.getItem("tasks") || "[]"),
  filter:{},
};

/* =========================
   7. REDUCER
========================= */
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_FILTER":
      return {
        ...state,
        filter:action.payload,
      };
      case "CLEAR_FILTER":
        return {
          ...state,
          filter:{},
        };
    case "SET_TASKS":
      return { ...state, tasks: action.payload };

    case "ADD_TASK":
      return { ...state, tasks: [...state.tasks, action.payload] };

    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task
        ),
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    case "MOVE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, status: action.payload.status }
            : task
        ),
      };

    default:
      return state;
  }
};

/* =========================
   8. PROVIDER
========================= */
export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // 🔥 SAVE TO LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(state.tasks));
  }, [state.tasks]);

  return (
    <TaskContext.Provider value={{ state, dispatch }}>
      {children}
    </TaskContext.Provider>
  );
};

/* =========================
   9. CUSTOM HOOK
========================= */
export const useTasks = (): TaskContextType => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTasks must be used inside TaskProvider");
  }
  return context;
};