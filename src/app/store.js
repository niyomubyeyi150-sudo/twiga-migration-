
import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "../context/uiSlice";
import tasksReducer from "../context/tasksSlice";
import subjectsReducer from "../context/subjectsSlice";
import timerReducer from "../context/timerSlice";
import sessionsReducer from "../context/sessionsSlice";
import authReducer from "../context/authSlice";

let savedState = {};

try {
  savedState = JSON.parse(localStorage.getItem("twiga") || "{}");
} catch {
  savedState = {};
}

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    tasks: tasksReducer,
    subjects: subjectsReducer,
    timer: timerReducer,
    sessions: sessionsReducer,
    auth: authReducer,
  },
  preloadedState: {
    ui: savedState.ui,
    tasks: savedState.tasks,
    subjects: savedState.subjects,
    sessions: savedState.sessions,
  },
});

let saveTimeout;

store.subscribe(() => {
  clearTimeout(saveTimeout);

  saveTimeout = setTimeout(() => {
    const { tasks, subjects, sessions, ui } = store.getState();

    localStorage.setItem(
      "twiga",
      JSON.stringify({ tasks, subjects, sessions, ui })
    );
  }, 500);
});
