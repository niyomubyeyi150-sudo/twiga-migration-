import { createSlice, createSelector } from "@reduxjs/toolkit";
import { timerStopped } from "./timerSlice";

const sessionsSlice = createSlice({
  name: "sessions",
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(timerStopped, (state, action) => {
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
    });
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