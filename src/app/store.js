import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "../context/uiSlice";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
  },
});