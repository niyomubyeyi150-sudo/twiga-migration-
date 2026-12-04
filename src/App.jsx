
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Clock3,
  LayoutDashboard,
  LogOut,
  Moon,
  Plus,
  Search,
  Sun,
  Target,
  Trash2,
  Play,
  Pause,
  X,
} from "lucide-react";
import { toggleTheme } from "./context/uiSlice";
import { taskAdded, taskToggled, taskDeleted, selectCompletedCount } from "./context/tasksSlice";
import { subjectAdded, selectAllSubjects } from "./context/subjectsSlice";
import { timerStarted, timerStopped } from "./context/timerSlice";
import { selectAllSessions, selectMinutesPerSubjectThisWeek } from "./context/sessionsSlice";
import { loggedIn, loggedOut } from "./context/authSlice";

function TimerDisplay() {
  const dispatch = useDispatch();
  const timer = useSelector((state) => state.timer);
  const subjects = useSelector(selectAllSubjects);
  const [selectedSubject, setSelectedSubject] = useState(
    subjects[0]?.id ?? ""
  );
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!timer.running || !timer.startedAt) {
      setElapsed(0);
      return;
    }

    const update = () => {
      setElapsed(Math.floor((Date.now() - timer.startedAt) / 1000));
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [timer.running, timer.startedAt]);

  const minutes = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const seconds = String(elapsed % 60).padStart(2, "0");

  function start() {
    dispatch(timerStarted(Number(selectedSubject)));
  }

  function stop() {
    dispatch(
      timerStopped({
        startedAt: timer.startedAt,
        subjectId: timer.subjectId,
      })
    );
  }

  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-800">
      <div className="mb-4 flex items-center gap-2">
        <Clock3 className="text-emerald-700" />
        <h2 className="font-bold">Focus timer</h2>
      </div>
      <p className="mb-5 text-center text-5xl font-bold tracking-wider text-[#173F35] dark:text-white">
        {minutes}:{seconds}
      </p>
      <select
        value={timer.running ? timer.subjectId : selectedSubject}
        disabled={timer.running}
        onChange={(event) => setSelectedSubject(event.target.value)}
        className="mb-4 w-full rounded-xl border border-slate-200 bg-transparent p-3 dark:border-slate-600"
      >
        {subjects.map((subject) => (
          <option key={subject.id} value={subject.id}>
            {subject.name}
          </option>
        ))}
      </select>
      <button
        onClick={timer.running ? stop : start}
        disabled={!timer.running && !selectedSubject}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173F35] p-3 font-semibold text-white disabled:opacity-50"
      >
        {timer.running ? <Pause size={18} /> : <Play size={18} />}
        {timer.running ? "Finish session" : "Start focusing"}
      </button>
      <p className="mt-3 text-center text-xs text-slate-500">
        Your timer updates locally without updating the Redux store every second.
      </p>
    </section>
  );
}

export default function App() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);
  const tasks = useSelector((state) => state.tasks);
  const subjects = useSelector(selectAllSubjects);
  const user = useSelector((state) => state.auth.user);
  const completedCount = useSelector(selectCompletedCount);
  const sessions = useSelector(selectAllSessions);
  const weeklyMinutes = useSelector(selectMinutesPerSubjectThisWeek);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState(
    () => new URLSearchParams(window.location.search).get("filter") || "all"
  );
  const [taskTitle, setTaskTitle] = useState("");
  const [taskSubject, setTaskSubject] = useState(subjects[0]?.id ?? "");
  const [taskDate, setTaskDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [subjectName, setSubjectName] = useState("");
  const [showSubjectForm, setShowSubjectForm] = useState(false);
  const [loginName, setLoginName] = useState("Alex Morgan");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (filter === "all") params.delete("filter");
    else params.set("filter", filter);

    const query = params.toString();
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}${query ? `?${query}` : ""}`
    );
  }, [filter]);

  useEffect(() => {
    const handleBack = () => {
      setFilter(
        new URLSearchParams(window.location.search).get("filter") || "all"
      );
    };
    window.addEventListener("popstate", handleBack);
    return () => window.removeEventListener("popstate", handleBack);
  }, []);

  const visibleTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesFilter =
        filter === "all" ||
        (filter === "done" && task.done) ||
        (filter === "pending" && !task.done);
      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const progress = tasks.length
    ? Math.round((completedCount / tasks.length) * 100)
    : 0;

  const totalWeeklyMinutes = Object.values(weeklyMinutes).reduce(
    (total, value) => total + value,
    0
  );

  function addTask(event) {
    event.preventDefault();
    if (!taskTitle.trim() || !taskSubject) return;

    dispatch(
      taskAdded({
        title: taskTitle.trim(),
        subjectId: Number(taskSubject),
        dueDate: taskDate,
      })
    );
    setTaskTitle("");
  }

  function addSubject(event) {
    event.preventDefault();
    if (!subjectName.trim()) return;

    dispatch(
      subjectAdded({
        id: Date.now(),
        name: subjectName.trim(),
        color: "#4D9475",
      })
    );
    setSubjectName("");
    setShowSubjectForm(false);
  }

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
        <form onSubmit={login} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl dark:bg-slate-800">
          <h1 className="mb-2 text-3xl font-black text-[#173F35] dark:text-white">TWIGA</h1>
          <p className="mb-6 text-slate-500">Welcome back. Let's get learning.</p>
          <input value={loginName} onChange={(e) => setLoginName(e.target.value)} placeholder="Your name" className="mb-4 w-full rounded-xl border p-3 dark:border-slate-600 dark:bg-slate-700" />
          <button className="w-full rounded-xl bg-[#173F35] p-3 font-bold text-white">Sign in</button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F7F6F1] text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-[#173F35] dark:text-emerald-400">TWIGA<span className="text-[#D6A756]">.</span></h1>
            <p className="text-xs text-slate-500">Let's learn. Let's grow.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium sm:block">Hello, {user.name}</span>
            <button onClick={() => dispatch(toggleTheme())} className="rounded-xl border p-2 dark:border-slate-700" aria-label="Toggle theme">
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button onClick={() => dispatch(loggedOut())} className="rounded-xl border p-2 text-slate-500 dark:border-slate-700" aria-label="Log out">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B7791F]">Your learning space</p>
          <h2 className="text-3xl font-bold sm:text-4xl">Good day, {user.name.split(" ")[0]}!</h2>
          <p className="mt-2 text-slate-500">Make today count. One task at a time.</p>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total tasks", value: tasks.length, icon: <BookOpen /> },
            { label: "Completed", value: completedCount, icon: <CheckCircle2 /> },
            { label: "Your progress", value: `${progress}%`, icon: <Target /> },
            { label: "Study this week", value: `${totalWeeklyMinutes} min`, icon: <Clock3 /> },
          ].map((item) => (
            <div key={item.label} className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-800">
              <div className="mb-4 flex items-center justify-between text-slate-500">
                <span className="text-sm">{item.label}</span>
                {item.icon}
              </div>
              <p className="text-3xl font-bold">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          <section className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-800 sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">My tasks</h2>
                <p className="text-sm text-slate-500">Organize your learning goals</p>
              </div>
              <button onClick={() => setShowSubjectForm(!showSubjectForm)} className="rounded-xl border px-3 py-2 text-sm font-semibold dark:border-slate-600">
                {showSubjectForm ? "Close" : "+ Subject"}
              </button>
            </div>

            {showSubjectForm && (
              <form onSubmit={addSubject} className="mb-4 flex gap-2">
                <input value={subjectName} onChange={(e) => setSubjectName(e.target.value)} placeholder="New subject name" className="min-w-0 flex-1 rounded-xl border p-3 dark:border-slate-600 dark:bg-slate-700" />
                <button className="rounded-xl bg-[#173F35] px-4 text-white"><Plus size={18} /></button>
              </form>
            )}

            <form onSubmit={addTask} className="mb-5 grid gap-2 sm:grid-cols-2">
              <input value={taskTitle} onChange={(e) => setTaskTitle(e.target.value)} placeholder="What do you need to study?" className="rounded-xl border p-3 sm:col-span-2 dark:border-slate-600 dark:bg-slate-700" />
              <select value={taskSubject} onChange={(e) => setTaskSubject(e.target.value)} className="rounded-xl border p-3 dark:border-slate-600 dark:bg-slate-700">
                {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
              </select>
              <input type="date" value={taskDate} onChange={(e) => setTaskDate(e.target.value)} className="rounded-xl border p-3 dark:border-slate-600 dark:bg-slate-700" />
              <button className="flex items-center justify-center gap-2 rounded-xl bg-[#173F35] p-3 font-semibold text-white sm:col-span-2">
                <Plus size={18} /> Add task
              </button>
            </form>

            <div className="mb-4 flex flex-col gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-3 text-slate-400" size={18} />
                <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search your tasks..." className="w-full rounded-xl border py-3 pl-10 pr-3 dark:border-slate-600 dark:bg-slate-700" />
              </div>
              <div className="flex flex-wrap gap-2">
                {["all", "pending", "done"].map((value) => (
                  <button key={value} onClick={() => setFilter(value)} className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${filter === value ? "bg-[#173F35] text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"}`}>
                    {value === "done" ? "Completed" : value}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {visibleTasks.map((task) => {
                const subject = subjects.find((item) => item.id === task.subjectId);
                return (
                  <div key={task.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-700">
                    <button onClick={() => dispatch(taskToggled(task.id))} aria-label="Toggle task">
                      {task.done ? <CheckCircle2 className="text-emerald-600" /> : <Circle className="text-slate-400" />}
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className={`truncate font-semibold ${task.done ? "text-slate-400 line-through" : ""}`}>{task.title}</p>
                      <p className="mt-1 text-xs text-slate-500">{subject?.name || "General"} · Due {task.dueDate}</p>
                    </div>
                    <button onClick={() => dispatch(taskDeleted(task.id))} aria-label="Delete task" className="p-2 text-slate-400 hover:text-red-500">
                      <Trash2 size={17} />
                    </button>
                  </div>
                );
              })}
              {visibleTasks.length === 0 && <p className="py-8 text-center text-sm text-slate-500">No tasks found. Add a task to get started.</p>}
            </div>
          </section>

          <div className="space-y-6">
            <TimerDisplay />

            <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-800">
              <div className="mb-4 flex items-center gap-2">
                <LayoutDashboard className="text-emerald-700" />
                <h2 className="font-bold">My subjects</h2>
              </div>
              <div className="space-y-3">
                {subjects.map((subject) => (
                  <div key={subject.id} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-700">
                    <div className="flex items-center gap-3">
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: subject.color }} />
                      <span className="text-sm font-semibold">{subject.name}</span>
                    </div>
                    <span className="text-xs text-slate-500">{tasks.filter((task) => task.subjectId === subject.id).length} tasks</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-800">
              <h2 className="mb-4 font-bold">Weekly study summary</h2>
              {subjects.map((subject) => (
                <div key={subject.id} className="mb-3">
                  <div className="mb-1 flex justify-between text-sm">
                    <span>{subject.name}</span>
                    <span className="text-slate-500">{weeklyMinutes[subject.id] || 0} min</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                    <div className="h-full rounded-full bg-[#4D9475]" style={{ width: `${Math.min(100, ((weeklyMinutes[subject.id] || 0) / Math.max(totalWeeklyMinutes, 1)) * 100)}%` }} />
                  </div>
                </div>
              ))}
              <p className="mt-4 text-xs text-slate-500">{sessions.length} completed study sessions recorded</p>
            </section>
          </div>
        </div>
        <footer className="py-8 text-center text-xs text-slate-400">TWIGA · Your space. Your focus. Your progress.</footer>
      </div>
    </main>
  );
}
