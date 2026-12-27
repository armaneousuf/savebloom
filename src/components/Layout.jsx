import Sidebar from "./Sidebar";

export default function Layout({
  children,
  tab,
  setTab,
  handleReset,
  saveDays,
}) {
  return (
    <div className="md:grid md:grid-cols-[250px_minmax(0,1fr)] min-h-dvh">
      <Sidebar
        tab={tab}
        setTab={setTab}
        handleReset={handleReset}
        saveDays={saveDays}
      />
      <main className="p-4 md:p-6 bg-surface/20">{children}</main>
    </div>
  );
}
