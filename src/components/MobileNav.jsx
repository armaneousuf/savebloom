import { LayoutGrid, RotateCcwClock, RefreshCwOff } from "lucide-react";

const base =
  "flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2.5 text-xs font-semibold transition active:scale-95 sm:flex-none sm:px-4 sm:text-sm";

export default function MobileNav({ tab, setTab, handleReset, saveDays }) {
  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] md:hidden">
      <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-1 rounded-full border border-black/10 bg-white/90 p-1.5 shadow-lg backdrop-blur-md">
        <button
          type="button"
          onClick={() => setTab("overview")}
          aria-current={tab === "overview" ? "page" : undefined}
          className={`${base} ${
            tab === "overview"
              ? "bg-primary/15 text-primary"
              : "text-black/70 hover:bg-black/5"
          }`}
        >
          <LayoutGrid size={15} />
          Overview
        </button>
        <button
          type="button"
          onClick={() => setTab("history")}
          aria-current={tab === "history" ? "page" : undefined}
          className={`${base} ${
            tab === "history"
              ? "bg-primary/15 text-primary"
              : "text-black/70 hover:bg-black/5"
          }`}
        >
          <RotateCcwClock size={15} />
          History
        </button>
        <button
          type="button"
          onClick={handleReset}
          disabled={saveDays.length === 0}
          className={`${base} text-black/70 hover:bg-error/10 hover:text-error disabled:pointer-events-none disabled:opacity-40`}
        >
          <RefreshCwOff size={15} />
          Reset
        </button>
      </div>
    </nav>
  );
}
