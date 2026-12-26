import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  return (
    <div className="grid grid-cols-[250px_minmax(0,1fr)] min-h-dvh">
      <Sidebar />
      <main className="p-6">
        <div className="max-w-300 mx-auto">{children}</div>
      </main>
    </div>
  );
}
