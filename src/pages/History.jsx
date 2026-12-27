import { ArrowDownUp, ArrowUpDown, Check } from "lucide-react";
import { getGreeting } from "../utils/greeting";
import { useState } from "react";
export default function History({ handleRemoveDay, saveDays, setTab }) {
  const [newestFirst, setNewestFirst] = useState(true);
  const totalTk = saveDays.reduce((acc, curr) => acc + curr, 0);
  const displayDays = newestFirst ? [...saveDays].reverse() : saveDays;
  return (
    <div className="m-0 md:m-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-black/85">
          {getGreeting()}, User
        </span>
        <div className="hidden md:block">
          <p className="circle size-10 bg-hero-badge/30 font-semibold text-primary">
            Y
          </p>
        </div>
      </div>
      <div className="py-3">
        <h2 className="text-2xl font-bold sm:text-3xl md:text-4xl">
          Savings history
        </h2>
        <p className="mt-1.5 text-sm text-black/60 sm:mt-2">
          {saveDays.length} days completed • ৳ {totalTk.toLocaleString()} saved
          so far
        </p>
      </div>
      <div className="mt-3 rounded-2xl bg-white p-4 shadow sm:mt-5 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] uppercase text-black/60 sm:text-sm">
              Savings history
            </p>
            <p className="font-bold sm:text-xl">Completed saving days</p>
          </div>
          <div>
            <button
              onClick={() => setNewestFirst((prev) => !prev)}
              type="button"
              className="flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-primary/10 px-3 py-2 text-xs font-bold text-primary transition active:scale-95 sm:rounded-xl sm:px-3.5 sm:text-sm"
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
        <div className="mt-4 border-t border-black/5 sm:mt-5">
          {displayDays.length === 0 && (
            <p className="py-10 text-center text-sm text-black/50">
              Nothing saved here
            </p>
          )}

          {displayDays.map((day) => (
            <div
              key={day}
              className="flex items-center gap-2 border-b border-black/5 py-2 last:border-0 sm:gap-4 sm:py-3"
            >
              <div className="circle size-8 bg-primary/10 text-primary">
                <Check size={16} />
              </div>
              <p className="flex-1 text-sm font-semibold sm:text-base">
                Day {day}
              </p>
              <p className="text-sm font-semibold text-primary sm:text-base">
                ৳ {day}
              </p>
              <button
                type="button"
                className="cursor-pointer rounded-lg px-2.5 py-2 text-xs font-bold text-black/60 transition-all duration-300 hover:bg-primary/20 active:scale-95 sm:px-3 sm:text-sm"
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
          className="inline-flex cursor-pointer items-center py-3 text-sm text-primary underline transition hover:text-primary/80"
        >
          Back to overview
        </button>
      </footer>
    </div>
  );
}
