import { useState } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [tab, setTab] = useState("overview");
  return (
    <>
      <Layout tab={tab} setTab={setTab}>
        {tab === "overview" ? <Dashboard /> : <p>History tab coming soon</p>}
      </Layout>
    </>
  );
}
