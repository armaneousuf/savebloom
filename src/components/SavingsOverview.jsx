import { Target, Check, TrendingUp } from "lucide-react";
import { getGreeting } from "../utils/greeting";
export default function SavingOverview({ totalTK, saveDays, avgTK }) {
  const progressBar = (saveDays.length / 365) * 100;
  const stats = [
    {
      Icon: Target,
      title: "Challenge target",
      value: "৳ 66,795",
      note: "Total possible savings",
    },
    {
      Icon: Check,
      title: "Days completed",
      value: `${saveDays.length} / 365`,
      note: `${365 - saveDays.length} days to go`,
    },
    {
      Icon: TrendingUp,
      title: "Average per day",
      value: `৳ ${avgTK.toFixed(2)}`,
      note: "Across completed days",
    },
  ];
  return (
    <>
      <div className="flex justify-between items-center">
        <span className="text-sm text-black/85 rotate-2">
          {getGreeting()}, User
        </span>
        <p className="circle size-10 bg-hero-badge/30 font-semibold text-primary">
          Y
        </p>
      </div>
      <div>
        <p className="text-2xl md:text-3xl font-bold my-2">
          Your savings journey
        </p>
        <p className="text-sm text-black/85">
          One day at a time. Every taka brings you closer.
        </p>
      </div>
      <div className="mt-5 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-4 rounded-2xl bg-primary p-5 text-white sm:gap-x-6 sm:p-6">
        <div>
          <p className="text-xs font-bold uppercase">Total saved so far</p>
          <p className="mt-1 text-3xl font-bold sm:text-4xl">
            ৳ {totalTK.toLocaleString()}
          </p>
        </div>

        <div className="flex flex-col items-center sm:row-span-2">
          <div className="circle size-16 bg-hero-badge/85 sm:size-28">
            <div className="text-center">
              <p className="text-xl font-bold sm:text-2xl">{saveDays.length}</p>
              <p className="text-xs font-bold uppercase">Days</p>
            </div>
          </div>
          <p className="mt-2 hidden text-xs sm:block">Keep growing</p>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <p className="text-xs">
            You've completed {saveDays.length} out of 365 days
          </p>

          <div className="mt-3 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-surface transition-all duration-300"
                style={{ width: `${progressBar}%` }}
              />
            </div>
            <span className="text-xs">{progressBar.toFixed(1)}%</span>
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3 mt-5">
        {stats.map(({ Icon, title, value, note }) => (
          <div key={title} className="rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <Icon className="size-10 shrink-0 rounded-full bg-primary/20 p-2 text-primary" />
              <p className="text-sm font-semibold uppercase text-black/70">
                {title}
              </p>
            </div>
            <p className="mt-3 text-2xl font-bold">{value}</p>
            <p className="mt-1 text-xs text-black/60">{note}</p>
          </div>
        ))}
      </div>
    </>
  );
}
