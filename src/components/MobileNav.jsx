export default function MobileNav({ tab, setTab, handleReset, saveDays }) {
  return (
    <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 md:hidden">
      <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white/90 p-1.5 shadow-lg backdrop-blur-md">
        <button
          onClick={() => setTab("overview") || tab === "overview"}
          className="flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition"
        >
          Overview
        </button>
        <button
          onClick={() => setTab("history") || tab === "history"}
          className="flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition"
        >
          History
        </button>
        <button
          onClick={() => handleReset()}
          disabled={saveDays.length === 0}
          className="flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition disabled:opacity-40"
        >
          Reset
        </button>
      </div>
    </nav>
  );
}
