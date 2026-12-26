import { Target, Check, TrendingUp } from "lucide-react";

function getGreetings() {
  const hour = new Date().getHours();

  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good evening";
  if (hour >= 17 && hour < 24) return "Good night";
  return "Good night";
}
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
      note: "353 days to go",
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
        <span className="text-sm text-black/85">{getGreetings()}</span>
        <p className="circle size-10 bg-hero-badge/30 font-semibold text-primary">
          Y
        </p>
      </div>
      <div>
        <p className="text-3xl font-bold mb-1">Your savings journey</p>
        <p className="text-sm text-black/85">
          One day at a time. Every taka brings you closer.
        </p>
      </div>
      <div className="mt-5 flex flex-col gap-6 rounded-2xl bg-primary p-6 text-white sm:flex-row sm:items-center">
        <div className="flex-1">
          <p className="text-xs font-bold uppercase">Total saved so far</p>
          <p className="mt-3 text-4xl font-bold">৳ {totalTK}</p>
          <p className="mt-3 text-xs">
            You've completed {saveDays.length} out of 365 days
          </p>

          <div className="mt-4 flex items-center gap-3">
            <div className="h-1.5 flex-1 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-surface transition-all duration-300"
                style={{ width: `${progressBar}%` }}
              />
            </div>
            <span className="text-xs">{progressBar.toFixed(2)}%</span>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="circle size-28 bg-hero-badge/85">
            <div className="text-center">
              <p className="text-2xl font-bold">{saveDays.length}</p>
              <p className="text-xs font-bold uppercase">Days</p>
            </div>
          </div>
          <p className="mt-2 text-xs">Keep growing</p>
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
