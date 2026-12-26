import { LayoutGrid, RotateCcwClock, RefreshCwOff } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="p-4 shadow-2xl">
      <div className="mb-6">
        <h1 className="text-xl font-bold uppercase">Savebloom</h1>
        <p className="text-xs font-medium uppercase">365 day challenge</p>
      </div>

      <p className="mb-2 text-xs font-semibold uppercase">Workspace</p>
      <nav className="flex flex-col gap-3">
        <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2">
          <LayoutGrid size={18} />
          Overview
        </button>
        <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2">
          <RotateCcwClock size={18} />
          History
        </button>
        <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2">
          <RefreshCwOff size={18} />
          Reset all
        </button>
      </nav>
    </aside>
  );
}
