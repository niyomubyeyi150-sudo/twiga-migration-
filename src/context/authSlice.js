import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../data/initialState";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: initialState.user,
    isAuthenticated: Boolean(initialState.user),
  },
  reducers: {
    loggedIn(state, action) {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    loggedOut(state) {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { loggedIn, loggedOut } = authSlice.actions;
export default authSlice.reducer;