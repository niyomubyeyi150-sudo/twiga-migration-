import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../data/initialState";
import { loggedOut } from "./authSlice";

const subjectsSlice = createSlice({
  name: "subjects",
  initialState: initialState.subjects,
  reducers: {
    subjectAdded(state, action) {
      state.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loggedOut, () => initialState.subjects);
  },
});

export const { subjectAdded } = subjectsSlice.actions;

export const selectAllSubjects = (state) => state.subjects;

export default subjectsSlice.reducer;