import { createSlice, createSelector } from "@reduxjs/toolkit";
import { timerStopped } from "./timerSlice";
import { loggedOut } from "./authSlice";
import { initialState } from "../data/initialState";

const sessionsSlice = createSlice({
  name: "sessions",
  initialState: initialState.sessions,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(timerStopped, (state, action) => {
        const { startedAt, subjectId, stoppedAt } = action.payload;

        if (startedAt == null || subjectId == null) return;

        const duration = Math.floor(
          (stoppedAt - startedAt) / 60000
        );

        if (duration > 0) {
          state.push({
            id: String(startedAt),
            subjectId,
            startedAt,
            stoppedAt,
            duration,
          });
        }
      })
      .addCase(loggedOut, () => initialState.sessions);
  },
});

export const selectAllSessions = (state) => state.sessions;

export const selectMinutesPerSubjectThisWeek = createSelector(
  [selectAllSessions],
  (sessions) => {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    return sessions
      .filter((session) => session.startedAt >= startOfWeek.getTime())
      .reduce((totals, session) => {
        totals[session.subjectId] =
          (totals[session.subjectId] || 0) + session.duration;
        return totals;
      }, {});
  }
);

export default sessionsSlice.reducer;