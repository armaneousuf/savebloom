import { LayoutGrid } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="border-r p-4">
      <div className="mb-6">
        <h1 className="text-xl font-bold uppercase">Savebloom</h1>
        <p className="text-xs font-medium uppercase">365 day challenge</p>
      </div>

      <p className="mb-2 text-xs font-semibold uppercase">Workspace</p>
      <nav>
        <button className="flex w-full items-center gap-2 rounded-lg bg-green-100 px-3 py-2">
          <LayoutGrid size={18} />
          Overview
        </button>
      </nav>
    </aside>
  );
}
