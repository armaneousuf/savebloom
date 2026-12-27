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
      <div className="mt-1">
        <p className="my-2 text-2xl font-bold sm:text-3xl">Your savings journey</p>
        <p className="text-sm text-black/85">
          One day at a time. Every taka brings you closer.
        </p>
      </div>
      <div className="mt-4 grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-4 rounded-2xl bg-primary p-4 text-white sm:mt-5 sm:gap-x-6 sm:p-6">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase sm:text-xs">
            Total saved so far
          </p>
          <p className="mt-1 text-3xl font-bold sm:text-4xl">
            ৳ {totalTK.toLocaleString()}
          </p>
        </div>

        <div className="flex flex-col items-center sm:row-span-2">
          <div className="circle size-16 bg-hero-badge/85 sm:size-28">
            <div className="text-center">
              <p className="text-lg font-bold sm:text-2xl">{saveDays.length}</p>
              <p className="text-[10px] font-bold uppercase sm:text-xs">Days</p>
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

      <div className="mt-4 grid gap-3 sm:mt-5 sm:gap-5 lg:grid-cols-3">
        {stats.map(({ Icon, title, value, note }) => (
          <div
            key={title}
            className="rounded-2xl bg-white p-4 shadow-sm sm:p-5"
          >
            <div className="flex items-center gap-3">
              <Icon className="size-9 shrink-0 rounded-full bg-primary/20 p-2 text-primary sm:size-10" />
              <p className="text-xs font-semibold uppercase text-black/70 sm:text-sm">
                {title}
              </p>
            </div>
            <p className="mt-2.5 text-xl font-bold sm:mt-3 sm:text-2xl">
              {value}
            </p>
            <p className="mt-1 text-xs text-black/60">{note}</p>
          </div>
        ))}
      </div>
    </>
  );
}
