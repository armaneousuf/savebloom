export default function DayGrid() {
  const boxes = Array.from({ length: 365 }, (_, i) => i + 1);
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
            <span className="size-2.5 rounded-full bg-black/10" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-today" />
            <span>Today</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-2 mt-5">
        {boxes.map((box) => (
          <button key={box} className="cursor-pointer">{box}</button>
        ))}
      </div>
    </div>
  );
}
