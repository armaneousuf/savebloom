import {
  LayoutGrid,
  RotateCcwClock,
  RefreshCwOff,
  HandCoins,
} from "lucide-react";

export default function Sidebar({ tab, setTab }) {
  const handleResetClick = () => {
    window.dispatchEvent(new Event("trigger-reset"));
  };
  return (
    <aside className="p-4 shadow-2xl">
      <div className="flex items-center gap-2 mb-6">
        <HandCoins />
        <div>
          <h1 className="text-xl font-bold uppercase">Savebloom</h1>
          <p className="text-xs font-medium uppercase">365 day challenge</p>
        </div>
      </div>

      <p className="mb-2 text-xs font-semibold uppercase">Workspace</p>
      <nav className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => setTab("overview")}
          className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 cursor-pointer hover:bg-primary/20 hover:text-primary ${tab === "overview" ? "bg-primary/20 text-primary" : ""}`}
        >
          <LayoutGrid size={18} />
          Overview
        </button>
        <button
          type="button"
          onClick={() => setTab("history")}
          className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 cursor-pointer hover:bg-primary/20 hover:text-primary ${tab === "history" ? "bg-primary/20 text-primary" : ""}`}
        >
          <RotateCcwClock size={18} />
          History
        </button>
        <button
          onClick={handleResetClick}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 cursor-pointer text-error hover:bg-error/20 hover:text-error/80"
        >
          <RefreshCwOff size={18} />
          Reset all
        </button>
      </nav>
    </aside>
  );
}
