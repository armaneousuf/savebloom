import { ArrowDownUp, ArrowUpDown, Check } from "lucide-react";
import { getGreeting } from "../utils/greeting";
import { useState } from "react";
export default function History({ handleRemoveDay, saveDays, setTab }) {
  const [newestFirst, setNewestFirst] = useState(true);
  const totalTk = saveDays.reduce((acc, curr) => acc + curr, 0);
  const displayDays = newestFirst ? [...saveDays].reverse() : saveDays;
  return (
    <div className="m-5">
      <div className="flex justify-between items-center">
        <span className="text-sm text-black/85 rotate-2">
          {getGreeting()}, User
        </span>
        <p className="circle size-10 bg-hero-badge/30 font-semibold text-primary">
          Y
        </p>
      </div>
      <div className="py-3">
        <h2 className="font-bold text-4xl">Savings history</h2>
        <p className="text-sm text-black/60 mt-2">
          {saveDays.length} days completed • ৳ {totalTk.toLocaleString()} saved
          so far
        </p>
      </div>
      <div className="p-3 mt-5 rounded bg-white shadow">
        <div className="flex justify-between items-center">
          <div>
            <p className="uppercase text-black/60 text-sm">Savings history</p>
            <p className="font-bold text-xl">Completed saving days</p>
          </div>
          <div>
            <button
              onClick={() => setNewestFirst((prev) => !prev)}
              type="button"
              className="flex items-center gap-1 p-1.5 rounded-xl cursor-pointer text-sm font-bold bg-primary/10 text-primary"
            >
              {newestFirst ? (
                <ArrowUpDown size={14} />
              ) : (
                <ArrowDownUp size={14} />
              )}
              {newestFirst ? "Newest First" : "Oldest First"}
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
              className="flex justify-between items-center gap-4 mt-5 border-b border-black/5 last:border-0"
            >
              <div className="circle size-8 bg-primary/10 text-primary">
                <Check size={16} />
              </div>
              <p className="flex-1 font-semibold">Day {day}</p>
              <p className="font-semibold text-primary">৳ {day}</p>
              <button
                type="button"
                className="cursor-pointer text-sm font-bold text-black/60"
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
          className="py-3 text-sm cursor-pointer text-primary underline hover:text-primary/80"
        >
          Back to overview
        </button>
      </footer>
    </div>
  );
}
