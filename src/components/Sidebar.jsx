import {
  LayoutGrid,
  RotateCcwClock,
  RefreshCwOff,
  HandCoins,
} from "lucide-react";
import { footerYear } from "../utils/footerYear";

export default function Sidebar({ tab, setTab, saveDays, onReset }) {
  return (
    <aside className="hidden md:flex flex-col p-4 shadow-2xl">
      <div>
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
            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 cursor-pointer hover:bg-primary/20 hover:text-primary transition-all duration-300 ease-in ${tab === "overview" ? "bg-primary/20 text-primary" : ""}`}
          >
            <LayoutGrid size={18} />
            Overview
          </button>
          <button
            type="button"
            onClick={() => setTab("history")}
            className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 cursor-pointer hover:bg-primary/20 hover:text-primary transition-all duration-300 ease-in ${tab === "history" ? "bg-primary/20 text-primary" : ""}`}
          >
            <RotateCcwClock size={18} />
            History
          </button>
          <button
            disabled={saveDays.length === 0}
            onClick={onReset}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 cursor-pointer text-error hover:bg-error/20 disabled:cursor-not-allowed disabled:bg-gray-400 disabled:text-white transition-all duration-300"
          >
            <RefreshCwOff size={18} />
            Reset all
          </button>
        </nav>
        <div className="mt-5 border-t-2 border-black/20">
          <p className="mt-5 text-black/70 text-sm">
            Your progress is saved on this device.
          </p>
        </div>
      </div>

      <div className="mt-auto">
        <div className="rounded-lg bg-[#F5F7F0] p-4">
          <h3 className="text-sm font-bold">A gentle reminder</h3>
          <p className="text-xs text-black/60 mt-2">
            Small steps add up. Stay consistent, not perfect.
          </p>
        </div>
        <p className="mt-3 text-xs font-bold text-black/60">
          SAVE BLOOM • {footerYear()}
        </p>
      </div>
    </aside>
  );
}
