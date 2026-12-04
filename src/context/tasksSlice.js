import {
  createSlice,
  createSelector,
  nanoid,
} from "@reduxjs/toolkit";
import { initialState } from "../data/initialState";
import { loggedOut } from "./authSlice";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: initialState.tasks,
  reducers: {
    taskAdded: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare(task) {
        return {
          payload: {
            ...task,
            id: nanoid(),
            createdAt: new Date().toISOString(),
            done: false,
          },
        };
      },
    },

    taskToggled(state, action) {
      const task = state.find((item) => item.id === action.payload);
      if (task) task.done = !task.done;
    },

    taskDeleted(state, action) {
      return state.filter((task) => task.id !== action.payload);
    },
  },

  extraReducers: (builder) => {
    builder.addCase(loggedOut, () => initialState.tasks);
  },
});

export const { taskAdded, taskToggled, taskDeleted } = tasksSlice.actions;

export const selectAllTasks = (state) => state.tasks;

export const selectCompletedCount = createSelector(
  [selectAllTasks],
  (tasks) => tasks.filter((task) => task.done).length
);

export const selectTasksBySubject = (subjectId) =>
  createSelector([selectAllTasks], (tasks) =>
    tasks.filter((task) => task.subjectId === subjectId)
  );

export const selectOverdueTasks = createSelector(
  [selectAllTasks],
  (tasks) =>
    tasks.filter(
      (task) => !task.done && new Date(task.dueDate) < new Date()
    )
);

export default tasksSlice.reducer;