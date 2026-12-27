import SavingOverview from "../components/SavingsOverview";
import DayGrid from "../components/DayGrid";
import { useEffect, useState } from "react";

const loadFromLS = () => {
  const saved = localStorage.getItem("savebloom");
  return saved ? JSON.parse(saved) : [];
};

export default function Dashboard() {
  const [saveDays, setSaveDays] = useState(loadFromLS);

  useEffect(() => {
    localStorage.setItem("savebloom", JSON.stringify(saveDays));
  }, [saveDays]);

  const handleDays = (day) => {
    setSaveDays((prevDays) => [...prevDays, day]);
  };

  const undo = () => {
    setSaveDays((prev) => prev.slice(0, -1));
  };

  const totalTK = saveDays.reduce((acc, curr) => acc + curr, 0);
  const avgTK = saveDays.length ? totalTK / saveDays.length : 0;
  return (
    <div>
      <SavingOverview totalTK={totalTK} saveDays={saveDays} avgTK={avgTK} />
      <DayGrid handleDays={handleDays} saveDays={saveDays} undo={undo} />
    </div>
  );
}
