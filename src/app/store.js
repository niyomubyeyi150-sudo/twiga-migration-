import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "../context/uiSlice";
import tasksReducer from "../context/tasksSlice";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    tasks: tasksReducer,
  },
});