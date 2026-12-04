
export default function Footer() {
  return (
    <footer className="mt-12 border-t border-[#E8E9E3] bg-white px-6 py-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <div>
          <h2 className="text-lg font-bold tracking-wide text-[#173F35]">
            TWIGA
          </h2>
          <p className="text-xs text-[#84908B]">
            Let’s learn. Let’s grow.
          </p>
        </div>

        <p className="text-sm text-[#84908B]">
          © {new Date().getFullYear()} Twiga Study Planner. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
