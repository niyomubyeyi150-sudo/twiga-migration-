
import { LogOut, Moon, Sun } from "lucide-react";

export default function Header({ user, theme, onToggleTheme, onLogout }) {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-[#173F35] dark:text-emerald-400">
            TWIGA<span className="text-[#D6A756]">.</span>
          </h1>
          <p className="text-xs text-slate-500">Let's learn. Let's grow.</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm font-medium sm:block">
            Hello, {user.name}
          </span>
          <button
            onClick={onToggleTheme}
            className="rounded-xl border p-2 dark:border-slate-700"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            onClick={onLogout}
            className="rounded-xl border p-2 text-slate-500 dark:border-slate-700"
            aria-label="Log out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
