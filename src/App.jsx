import { useState, useEffect } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";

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

  // const handleReset = () => {
  //   if (window.confirm("Are you sure to reset all your progress?")) {
  //     setSaveDays([]);
  //   }
  // };

  const handleDays = (day) => {
    setSaveDays((prevDays) => [...prevDays, day]);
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
    </>
  );
}
