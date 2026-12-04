
export default function WeeklySummary({
  subjects,
  weeklyMinutes,
  totalWeeklyMinutes,
  sessionsCount,
}) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm dark:bg-slate-800">
      <h2 className="mb-4 font-bold">Weekly study summary</h2>

      {subjects.map((subject) => {
        const minutes = weeklyMinutes[subject.id] || 0;
        const percentage =
          (minutes / Math.max(totalWeeklyMinutes, 1)) * 100;

        return (
          <div key={subject.id} className="mb-3">
            <div className="mb-1 flex justify-between text-sm">
              <span>{subject.name}</span>
              <span className="text-slate-500">{minutes} min</span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
              <div
                className="h-full rounded-full bg-[#4D9475]"
                style={{ width: `${Math.min(100, percentage)}%` }}
              />
            </div>
          </div>
        );
      })}

      <p className="mt-4 text-xs text-slate-500">
        {sessionsCount} completed study sessions recorded
      </p>
    </section>
  );
}
