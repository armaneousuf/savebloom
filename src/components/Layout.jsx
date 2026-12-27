import { useRef } from "react";
import MobileHeader from "./MobileHeader";
import MobileNav from "./MobileNav";
import Sidebar from "./Sidebar";

export default function Layout({
  children,
  tab,
  setTab,
  saveDays,
  setSaveDays,
}) {
  const dialogRef = useRef(null);
  const openReset = () => dialogRef.current.showModal();
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[250px_minmax(0,1fr)]">
      <Sidebar
        tab={tab}
        setTab={setTab}
        saveDays={saveDays}
        setSaveDays={setSaveDays}
        onReset={openReset}
      />
      <MobileHeader />
      <dialog
        ref={dialogRef}
        className="m-auto w-[min(90vw,22rem)] rounded-2xl p-6 shadow-xl backdrop:bg-black/40"
      >
        <h2 className="text-lg font-bold">Reset all progress?</h2>
        <p className="mt-1 text-sm text-black/60">This can't be undone.</p>

        <form method="dialog" className="mt-5 flex justify-end gap-2">
          <button className="cursor-pointer rounded-lg px-4 py-2 hover:bg-black/20 transition-all duration-300">
            Cancel
          </button>
          <button
            onClick={() => setSaveDays([])}
            className="cursor-pointer rounded-lg bg-error px-4 py-2 text-white hover:bg-error/85 transition-all duration-300"
          >
            Reset
          </button>
        </form>
      </dialog>
      <main className="min-w-0 bg-surface/20 px-4 pt-5 pb-[calc(7.5rem+env(safe-area-inset-bottom))] md:p-6">
        {children}
        <p className="mt-8 text-center text-xs text-black/50 md:hidden">
          Your progress is saved on this device.
        </p>
      </main>
      <MobileNav
        tab={tab}
        setTab={setTab}
        saveDays={saveDays}
        onReset={openReset}
      />
    </div>
  );
}
