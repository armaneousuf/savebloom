export default function SavingOverview() {
  return (
    <>
      <div className="flex justify-between items-center">
        <span className="text-sm text-black/85">Good evening</span>
        <p className="grid size-10 shrink-0 place-items-center rounded-full bg-hero-badge/30 font-semibold text-primary">
          Y
        </p>
      </div>
      <div>
        <p className="text-3xl font-bold mb-1">Your savings journey</p>
        <p className="text-sm text-black/85">
          One day at a time. Every taka brings you closer.
        </p>
      </div>
      <div className="flex justify-between items-center mt-5 border p-5 rounded-2xl bg-primary">
        <div className="text-white">
          <p className="uppercase text-xs font-bold">total saved so far</p>
          <p className="text-4xl font-bold p-3">
            ৳ <span>78</span>
          </p>
          <p className="text-xs p-2">You've completed 12 out of 365 days</p>
          <div>
            <div>
              progress bar will be added later <span>3.3%</span>
            </div>
          </div>
        </div>
        <div className="text-white">
          <span className="grid size-32 shrink-0 place-items-center rounded-full bg-hero-badge/85 text-3xl ">
            12 days
          </span>
          <p className="text-xs mt-2">Keep your streak growing</p>
        </div>
      </div>
    </>
  );
}
