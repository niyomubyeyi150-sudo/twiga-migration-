import { initialState } from "../data/initialState";

export function appReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, done: !task.done }
            : task
        ),
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    case "ADD_SUBJECT":
      return {
        ...state,
        subjects: [...state.subjects, action.payload],
      };

    case "SET_FILTER":
      return { ...state, filter: action.payload };

    case "SET_SEARCH":
      return { ...state, search: action.payload };

    case "START_TIMER":
      return {
        ...state,
        timer: { ...state.timer, running: true },
      };

    case "STOP_TIMER":
      return {
        ...state,
        timer: { running: false },
      };

    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "light" ? "dark" : "light",
      };

    case "LOGIN":
      return { ...state, user: action.payload };

    case "LOGOUT":
      return initialState;

    default:
      return state;
  }
}