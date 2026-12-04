
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../context/uiSlice";
import { loggedOut } from "../context/authSlice";
import { selectCompletedCount } from "../context/tasksSlice";
import { selectAllSubjects } from "../context/subjectsSlice";
import {
  selectAllSessions,
  selectMinutesPerSubjectThisWeek,
} from "../context/sessionsSlice";

import Header from "./Header";
import StatsCards from "./StatsCards";
import TimerDisplay from "./TimerDisplay";
import TasksSection from "./TasksSection";
import SubjectsSection from "./SubjectsSection";
import WeeklySummary from "./WeeklySummary";

export default function Dashboard() {
  const dispatch = useDispatch();

  const theme = useSelector((state) => state.ui.theme);
  const tasks = useSelector((state) => state.tasks);
  const subjects = useSelector(selectAllSubjects);
  const sessions = useSelector(selectAllSessions);
  const user = useSelector((state) => state.auth.user);

  const completedCount = useSelector(selectCompletedCount);
  const weeklyMinutes = useSelector(selectMinutesPerSubjectThisWeek);

  const totalTasks = tasks.length;
  const progress = totalTasks
    ? Math.round((completedCount / totalTasks) * 100)
    : 0;

  const totalWeeklyMinutes = Object.values(weeklyMinutes).reduce(
    (total, minutes) => total + minutes,
    0
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F6F1]">
      <Header
        user={user}
        theme={theme}
        onToggleTheme={() => dispatch(toggleTheme())}
        onLogout={() => dispatch(loggedOut())}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <StatsCards
          totalTasks={totalTasks}
          completedCount={completedCount}
          progress={progress}
          totalWeeklyMinutes={totalWeeklyMinutes}
        />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <TimerDisplay />
            <TasksSection tasks={tasks} subjects={subjects} />
          </div>

          <div className="space-y-8">
            <SubjectsSection subjects={subjects} tasks={tasks} />
            <WeeklySummary
              subjects={subjects}
              weeklyMinutes={weeklyMinutes}
              totalWeeklyMinutes={totalWeeklyMinutes}
              sessionsCount={sessions.length}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
