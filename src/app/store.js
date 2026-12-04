import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "../context/uiSlice";
import tasksReducer from "../context/tasksSlice";
import subjectsReducer from "../context/subjectsSlice";
import timerReducer from "../context/timerSlice";
import sessionsReducer from "../context/sessionsSlice";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    tasks: tasksReducer,
    subjects: subjectsReducer,
    timer: timerReducer,
    sessions: sessionsReducer,
  },
});