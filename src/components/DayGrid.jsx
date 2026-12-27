export default function DayGrid({ handleDays, saveDays, undo }) {
  const boxes = Array.from({ length: 365 }, (_, i) => i + 1);
  const todayDay = boxes.find((box) => !saveDays.includes(box));
  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold">Choose your saving day</h2>
          <p className="text-black/60">
            Tap a number to mark that amount as saved.
          </p>
        </div>

        <div className="flex gap-5 text-sm text-black/60">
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
      <div className="rounded-2xl bg-white p-3">
        <div className="border-b-2 border-black/10 pb-2 flex justify-between items-center">
          <div>
            <p className="uppercase font-bold text-[12px] text-black/40">
              your 365 days
            </p>
            <p className="font-bold text-sm">
              Select any day — save that amount
            </p>
          </div>
          <div>
            <button
              onClick={undo}
              className="border-none bg-primary/10 text-primary cursor-pointer p-1 rounded"
            >
              Undo
            </button>
          </div>
        </div>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))]  gap-2 mt-5">
          {boxes.map((box) => {
            return (
              <button
                disabled={saveDays.includes(box)}
                onClick={() => handleDays(box)}
                key={box}
                className={`cursor-pointer rounded p-2 disabled:bg-primary disabled:text-white disabled:cursor-not-allowed ${box === todayDay ? "bg-today" : "bg-surface"}`}
              >
                {box}
              </button>
            );
          })}
        </div>
        <div>
          <p className="mt-5 text-black/80 text-sm">
            365 days • 365 small wins
          </p>
        </div>
      </div>
    </div>
  );
}
