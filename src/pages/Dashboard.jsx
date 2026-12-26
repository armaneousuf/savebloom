import SavingOverview from "../components/SavingsOverview";
import DayGrid from "../components/DayGrid";
import { useState } from "react";

export default function Dashboard() {
  const [saveDays, setSaveDays] = useState([]);

  const handleDays = (day) => {
    setSaveDays((prevDays) => [...prevDays, day]);
  };

  const totalTK = saveDays.reduce((acc, curr) => acc + curr, 0);
  return (
    <div>
      <SavingOverview totalTK={totalTK} />
      <DayGrid handleDays={handleDays} saveDays={saveDays} />
    </div>
  );
}
