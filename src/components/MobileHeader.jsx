export default function MobileHeader() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-black/5 bg-surface/90 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-2.5">
        <span className="grid size-9 place-items-center rounded-xl bg-primary text-base font-bold text-white">
          S
        </span>
        <div className="leading-tight">
          <h1 className="text-sm font-bold uppercase tracking-wide">
            Savebloom
          </h1>
          <p className="text-[10px] font-medium uppercase tracking-wider text-black/60">
            365 day challenge
          </p>
        </div>
      </div>
      <p className="circle size-9 bg-hero-badge/30 text-sm font-semibold text-primary">
        Y
      </p>
    </header>
  );
}
