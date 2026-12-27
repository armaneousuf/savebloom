import { ArrowDownUp, ArrowUpDown, Check } from "lucide-react";
import { getGreeting } from "../utils/greeting";
import { useState } from "react";
export default function History({ handleRemoveDay, saveDays, setTab }) {
  const [newestFirst, setNewestFirst] = useState(true);
  const totalTk = saveDays.reduce((acc, curr) => acc + curr, 0);
  const displayDays = newestFirst ? [...saveDays].reverse() : saveDays;
  return (
    <div className="m-0 md:m-5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-black/85 rotate-2">
          {getGreeting()}, User
        </span>
        <p className="circle size-10 bg-hero-badge/30 font-semibold text-primary">
          Y
        </p>
      </div>
      <div className="py-3">
        <h2 className="font-bold text-2xl md:text-4xl">Savings history</h2>
        <p className="text-sm text-black/60 mt-2">
          {saveDays.length} days completed • ৳ {totalTk.toLocaleString()} saved
          so far
        </p>
      </div>
      <div className="p-3 mt-5 rounded bg-white shadow">
        <div className="flex justify-between items-center gap-2">
          <div>
            <p className="uppercase text-black/60 text-sm">Savings history</p>
            <p className="font-bold md:text-xl">Completed saving days</p>
          </div>
          <div>
            <button
              onClick={() => setNewestFirst((prev) => !prev)}
              type="button"
              className="flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg bg-primary/10 px-2 py-1 text-xs font-bold text-primary md:rounded-xl md:p-1.5 md:text-sm"
            >
              {newestFirst ? (
                <ArrowUpDown size={14} />
              ) : (
                <ArrowDownUp size={14} />
              )}
              <span>
                {newestFirst ? "Newest" : "Oldest"}
                <span className="hidden md:inline"> first</span>
              </span>
            </button>
          </div>
        </div>
        <div className="mt-5 border-t border-black/5">
          {displayDays.length === 0 && (
            <p className="py-10 text-center text-black/50">
              Nothing saved here
            </p>
          )}

          {displayDays.map((day) => (
            <div
              key={day}
              className="flex justify-between items-center gap-4 py-3 border-b border-black/5 last:border-0"
            >
              <div className="circle size-8 bg-primary/10 text-primary">
                <Check size={16} />
              </div>
              <p className="flex-1 font-semibold">Day {day}</p>
              <p className="font-semibold text-primary">৳ {day}</p>
              <button
                type="button"
                className="cursor-pointer text-sm font-bold text-black/60 px-2 py-1 hover:bg-primary/20 transition-all duration-300 rounded"
                onClick={() => handleRemoveDay(day)}
              >
                Undo
              </button>
            </div>
          ))}
        </div>
      </div>
      <footer>
        <button
          type="button"
          onClick={() => setTab("overview")}
          className="py-3 pb-24 md:pb-6 text-sm cursor-pointer text-primary underline hover:text-primary/80"
        >
          Back to overview
        </button>
      </footer>
    </div>
  );
}
