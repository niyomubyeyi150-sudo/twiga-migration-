import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../data/initialState";

const subjectsSlice = createSlice({
  name: "subjects",
  initialState: initialState.subjects,
  reducers: {
    subjectAdded(state, action) {
      state.push(action.payload);
    },
  },
});

export const { subjectAdded } = subjectsSlice.actions;

export const selectAllSubjects = (state) => state.subjects;

export default subjectsSlice.reducer;