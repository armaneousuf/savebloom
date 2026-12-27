export default function DayGrid({ handleDays, saveDays, undo }) {
  const boxes = Array.from({ length: 365 }, (_, i) => i + 1);
  const todayDay = boxes.find((box) => !saveDays.includes(box));
  return (
    <div className="mt-4 sm:mt-5">
      <div className="flex flex-wrap items-end justify-between gap-2 sm:gap-3">
        <div>
          <h2 className="text-xl font-bold sm:text-2xl">
            Choose your saving day
          </h2>
          <p className="text-sm text-black/60">
            Tap a number to mark that amount as saved.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-black/60 sm:gap-5 sm:text-sm">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-primary" />
            <span>Saved</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-black/5" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-today" />
            <span>Today</span>
          </div>
        </div>
      </div>
      <div className="mt-3 rounded-2xl bg-white p-3 sm:mt-4 sm:p-4">
        <div className="flex items-center justify-between gap-3 border-b-2 border-black/10 pb-3">
          <div>
            <p className="text-[11px] font-bold uppercase text-black/40 sm:text-xs">
              your 365 days
            </p>
            <p className="text-sm font-bold">
              Select any day — save that amount
            </p>
          </div>
          <button
            type="button"
            onClick={undo}
            disabled={saveDays.length === 0}
            className="shrink-0 cursor-pointer rounded-lg bg-primary/10 px-3 py-2 text-sm font-semibold text-primary transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Undo
          </button>
        </div>
        <div className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(2.25rem,1fr))] gap-1.5 sm:mt-5 sm:gap-2">
          {boxes.map((box) => {
            return (
              <button
                type="button"
                disabled={saveDays.includes(box)}
                onClick={() => handleDays(box)}
                key={box}
                className={`aspect-square cursor-pointer rounded-lg p-0 text-sm font-medium transition-all duration-300 active:scale-90 disabled:cursor-not-allowed disabled:bg-primary disabled:font-semibold disabled:text-white disabled:active:scale-100 ${box === todayDay ? "bg-today" : "bg-surface hover:bg-primary/10"}`}
              >
                {box}
              </button>
            );
          })}
        </div>
        <div>
          <p className="mt-4 text-xs text-black/60 sm:mt-5 sm:text-sm">
            365 days • 365 small wins
          </p>
        </div>
      </div>
    </div>
  );
}
