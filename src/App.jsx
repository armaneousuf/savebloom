import { useState, useEffect } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import { Toaster, toast } from "sonner";

const now = new Date();
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const weekdays = days[now.getDay()];
const time = now.toTimeString().slice(0, 8);

const loadFromLS = () => {
  const saved = localStorage.getItem("savebloom");
  return saved ? JSON.parse(saved) : [];
};

export default function App() {
  const [saveDays, setSaveDays] = useState(loadFromLS);
  const [tab, setTab] = useState("overview");

  useEffect(() => {
    localStorage.setItem("savebloom", JSON.stringify(saveDays));
  }, [saveDays]);

  const handleRemoveDay = (dayToRemove) => {
    setSaveDays((prev) => prev.filter((day) => dayToRemove !== day));
  };

  const handleDays = (day) => {
    setSaveDays((prevDays) => [...prevDays, day]);

    toast.success(`Day: ${day} saved: ৳ ${day}`, {
      action: {
        label: "Undo",
        onClick: () =>
          setSaveDays((prevDays) => prevDays.filter((d) => d !== day)),
      },
      description: `Created on ${weekdays}, at ${time}`,
    });
  };

  const undo = () => {
    setSaveDays((prev) => prev.slice(0, -1));
  };
  return (
    <>
      <Layout
        tab={tab}
        setTab={setTab}
        setSaveDays={setSaveDays}
        saveDays={saveDays}
      >
        {tab === "overview" ? (
          <Dashboard handleDays={handleDays} undo={undo} saveDays={saveDays} />
        ) : (
          <History
            handleRemoveDay={handleRemoveDay}
            saveDays={saveDays}
            setTab={setTab}
            undo={undo}
          />
        )}
      </Layout>
      <Toaster position="top-center" richColors />
    </>
  );
}
