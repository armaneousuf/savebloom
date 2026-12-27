import MobileHeader from "./MobileHeader";
import MobileNav from "./MobileNav";
import Sidebar from "./Sidebar";

export default function Layout({
  children,
  tab,
  setTab,
  handleReset,
  saveDays,
}) {
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[250px_minmax(0,1fr)]">
      <Sidebar
        tab={tab}
        setTab={setTab}
        handleReset={handleReset}
        saveDays={saveDays}
      />
      <MobileHeader />
      <main className="min-w-0 bg-surface/20 px-4 pt-5 pb-[calc(7.5rem+env(safe-area-inset-bottom))] md:p-6">
        {children}
        <p className="mt-8 text-center text-xs text-black/50 md:hidden">
          Your progress is saved on this device.
        </p>
      </main>
      <MobileNav
        tab={tab}
        setTab={setTab}
        handleReset={handleReset}
        saveDays={saveDays}
      />
    </div>
  );
}
