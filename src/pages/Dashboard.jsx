import SavingOverview from "../components/SavingsOverview";
import DayGrid from "../components/DayGrid";

export default function Dashboard({ handleDays, undo, saveDays }) {
  const totalTK = saveDays.reduce((acc, curr) => acc + curr, 0);
  const avgTK = saveDays.length ? totalTK / saveDays.length : 0;
  return (
    <div>
      <SavingOverview totalTK={totalTK} saveDays={saveDays} avgTK={avgTK} />
      <DayGrid handleDays={handleDays} saveDays={saveDays} undo={undo} />
    </div>
  );
}
