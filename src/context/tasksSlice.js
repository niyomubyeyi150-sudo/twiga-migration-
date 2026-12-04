import { createSlice, createSelector, nanoid } from "@reduxjs/toolkit";

const initialState = {
  tasks: [],
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    taskAdded: {
      reducer(state, action) {
        state.tasks.push(action.payload);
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
      const task = state.tasks.find(
        (item) => item.id === action.payload
      );
      if (task) task.done = !task.done;
    },

    taskDeleted(state, action) {
      state.tasks = state.tasks.filter(
        (task) => task.id !== action.payload
      );
    },
  },
});

export const { taskAdded, taskToggled, taskDeleted } =
  tasksSlice.actions;

export const selectAllTasks = (state) => state.tasks.tasks;

export const selectCompletedCount = createSelector(
  [selectAllTasks],
  (tasks) => tasks.filter((task) => task.done).length
);

export const selectTasksBySubject = (subjectId) =>
  createSelector(
    [selectAllTasks],
    (tasks) => tasks.filter((task) => task.subjectId === subjectId)
  );

export const selectOverdueTasks = createSelector(
  [selectAllTasks],
  (tasks) =>
    tasks.filter(
      (task) =>
        !task.done &&
        task.dueDate < new Date().toISOString().slice(0, 10)
    )
);

export default tasksSlice.reducer;