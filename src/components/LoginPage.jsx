
import { useState } from "react";
import { BookOpen, LogIn } from "lucide-react";
import { useDispatch } from "react-redux";
import { loggedIn } from "../context/authSlice";

export default function LoginPage() {
  const dispatch = useDispatch();
  const [loginName, setLoginName] = useState("");

  const handleLogin = (event) => {
    event.preventDefault();

    if (!loginName.trim()) return;

    dispatch(loggedIn({ name: loginName.trim() }));
    setLoginName("");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F6F1] px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-[#E8E9E3] bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#173F35] text-white">
            <BookOpen size={32} />
          </div>

          <h1 className="text-3xl font-extrabold tracking-wide text-[#173F35]">
            TWIGA
          </h1>

          <p className="mt-2 text-sm text-[#84908B]">
            Let’s learn. Let’s grow.
          </p>
        </div>

        <h2 className="text-xl font-bold text-[#263238]">
          Welcome back!
        </h2>

        <p className="mb-6 mt-1 text-sm text-[#84908B]">
          Enter your name to access your study planner.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label
              htmlFor="loginName"
              className="mb-2 block text-sm font-semibold text-[#263238]"
            >
              Your name
            </label>

            <input
              id="loginName"
              type="text"
              value={loginName}
              onChange={(event) => setLoginName(event.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-xl border border-[#E8E9E3] px-4 py-3 text-sm outline-none transition focus:border-[#173F35] focus:ring-2 focus:ring-[#173F35]/10"
              required
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#173F35] px-5 py-3 font-semibold text-white transition hover:bg-[#245747]"
          >
            <LogIn size={18} />
            Access Dashboard
          </button>
        </form>
      </div>
    </main>
  );
}
