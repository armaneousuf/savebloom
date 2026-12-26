import SavingOverview from "../components/SavingsOverview";
import DayGrid from "../components/DayGrid";
import { useState } from "react";

export default function Dashboard() {
  const [saveDays, setSaveDays] = useState([]);

  const handleDays = (day) => {
    setSaveDays((prevDays) => [...prevDays, day]);
  };
  return (
    <div>
      <SavingOverview />
      <DayGrid handleDays={handleDays} saveDays={saveDays} />
    </div>
  );
}
