
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "./context/uiSlice";
import { selectCompletedCount } from "./context/tasksSlice";
import { selectAllSubjects } from "./context/subjectsSlice";
import {
  selectAllSessions,
  selectMinutesPerSubjectThisWeek,
} from "./context/sessionsSlice";
import { loggedIn, loggedOut } from "./context/authSlice";

import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import TasksSection from "./components/TasksSection";
import TimerDisplay from "./components/TimerDisplay";
import SubjectsSection from "./components/SubjectsSection";
import WeeklySummary from "./components/WeeklySummary";

import { useEffect, useState } from "react";

export default function App() {
  const dispatch = useDispatch();

  const theme = useSelector((state) => state.ui.theme);
  const tasks = useSelector((state) => state.tasks);
  const subjects = useSelector(selectAllSubjects);
  const user = useSelector((state) => state.auth.user);
  const completedCount = useSelector(selectCompletedCount);
  const sessions = useSelector(selectAllSessions);
  const weeklyMinutes = useSelector(selectMinutesPerSubjectThisWeek);

  const [loginName, setLoginName] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  const totalWeeklyMinutes = Object.values(weeklyMinutes).reduce(
    (total, value) => total + value,
    0
  );

  function login(event) {
    event.preventDefault();

    dispatch(
      loggedIn({
        id: Date.now(),
        name: loginName.trim() || "Student",
        email: "student@twiga.com",
      })
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F6F1] p-6 dark:bg-slate-950">
        <form
          onSubmit={login}
          className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl dark:bg-slate-800"
        >
          <h1 className="mb-2 text-3xl font-black text-[#173F35] dark:text-white">
            TWIGA
          </h1>
          <p className="mb-6 text-slate-500">
            Welcome back. Let's get learning.
          </p>

          <input
            value={loginName}
            onChange={(event) => setLoginName(event.target.value)}
            placeholder="Your name"
            className="mb-4 w-full rounded-xl border p-3 dark:border-slate-600 dark:bg-slate-700"
          />

          <button className="w-full rounded-xl bg-[#173F35] p-3 font-bold text-white">
            Sign in
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F6F1] text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <Header
        user={user}
        theme={theme}
        onToggleTheme={() => dispatch(toggleTheme())}
        onLogout={() => dispatch(loggedOut())}
      />

      <div className="mx-auto max-w-7xl px-5 py-8">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B7791F]">
            Your learning space
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Good day, {user.name.split(" ")[0]}!
          </h2>
          <p className="mt-2 text-slate-500">
            Make today count. One task at a time.
          </p>
        </div>

        <StatsCards
          totalTasks={tasks.length}
          completedCount={completedCount}
          progress={progress}
          totalWeeklyMinutes={totalWeeklyMinutes}
        />

        <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          <TasksSection tasks={tasks} subjects={subjects} />

          <div className="space-y-6">
            <TimerDisplay />

            <SubjectsSection subjects={subjects} tasks={tasks} />

            <WeeklySummary
              subjects={subjects}
              weeklyMinutes={weeklyMinutes}
              totalWeeklyMinutes={totalWeeklyMinutes}
              sessionsCount={sessions.length}
            />
          </div>
        </div>

        <footer className="py-8 text-center text-xs text-slate-400">
          TWIGA · Your space. Your focus. Your progress.
        </footer>
      </div>
    </main>
  );
}
