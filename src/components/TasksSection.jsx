
import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { CheckCircle2, Circle, Plus, Search, Trash2 } from "lucide-react";
import {
  taskAdded,
  taskToggled,
  taskDeleted,
} from "../context/tasksSlice";
import { subjectAdded } from "../context/subjectsSlice";

export default function TasksSection({ tasks, subjects }) {
  const dispatch = useDispatch();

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

  useEffect(() => {
    if (!subjects.some((subject) => String(subject.id) === String(taskSubject))) {
      setTaskSubject(subjects[0]?.id ?? "");
    }
  }, [subjects, taskSubject]);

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

  return (
    <section className="rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-800 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">My tasks</h2>
          <p className="text-sm text-slate-500">
            Organize your learning goals
          </p>
        </div>

        <button
          onClick={() => setShowSubjectForm(!showSubjectForm)}
          className="rounded-xl border px-3 py-2 text-sm font-semibold dark:border-slate-600"
        >
          {showSubjectForm ? "Close" : "+ Subject"}
        </button>
      </div>

      {showSubjectForm && (
        <form onSubmit={addSubject} className="mb-4 flex gap-2">
          <input
            value={subjectName}
            onChange={(event) => setSubjectName(event.target.value)}
            placeholder="New subject name"
            className="min-w-0 flex-1 rounded-xl border p-3 dark:border-slate-600 dark:bg-slate-700"
          />
          <button className="rounded-xl bg-[#173F35] px-4 text-white">
            <Plus size={18} />
          </button>
        </form>
      )}

      <form onSubmit={addTask} className="mb-5 grid gap-2 sm:grid-cols-2">
        <input
          value={taskTitle}
          onChange={(event) => setTaskTitle(event.target.value)}
          placeholder="What do you need to study?"
          className="rounded-xl border p-3 sm:col-span-2 dark:border-slate-600 dark:bg-slate-700"
        />

        <select
          value={taskSubject}
          onChange={(event) => setTaskSubject(event.target.value)}
          className="rounded-xl border p-3 dark:border-slate-600 dark:bg-slate-700"
        >
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={taskDate}
          onChange={(event) => setTaskDate(event.target.value)}
          className="rounded-xl border p-3 dark:border-slate-600 dark:bg-slate-700"
        />

        <button className="flex items-center justify-center gap-2 rounded-xl bg-[#173F35] p-3 font-semibold text-white sm:col-span-2">
          <Plus size={18} /> Add task
        </button>
      </form>

      <div className="mb-4 flex flex-col gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-slate-400" size={18} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search your tasks..."
            className="w-full rounded-xl border py-3 pl-10 pr-3 dark:border-slate-600 dark:bg-slate-700"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {["all", "pending", "done"].map((value) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${
                filter === value
                  ? "bg-[#173F35] text-white"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
              }`}
            >
              {value === "done" ? "Completed" : value}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {visibleTasks.map((task) => {
          const subject = subjects.find(
            (item) => item.id === task.subjectId
          );

          return (
            <div
              key={task.id}
              className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-700"
            >
              <button
                onClick={() => dispatch(taskToggled(task.id))}
                aria-label="Toggle task"
              >
                {task.done ? (
                  <CheckCircle2 className="text-emerald-600" />
                ) : (
                  <Circle className="text-slate-400" />
                )}
              </button>

              <div className="min-w-0 flex-1">
                <p
                  className={`truncate font-semibold ${
                    task.done ? "text-slate-400 line-through" : ""
                  }`}
                >
                  {task.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {subject?.name || "General"} · Due {task.dueDate}
                </p>
              </div>

              <button
                onClick={() => dispatch(taskDeleted(task.id))}
                aria-label="Delete task"
                className="p-2 text-slate-400 hover:text-red-500"
              >
                <Trash2 size={17} />
              </button>
            </div>
          );
        })}

        {visibleTasks.length === 0 && (
          <p className="py-8 text-center text-sm text-slate-500">
            No tasks found. Add a task to get started.
          </p>
        )}
      </div>
    </section>
  );
}
