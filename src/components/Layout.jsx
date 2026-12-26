import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <div className="grid grid-cols-[250px_minmax(0, 1fr)] border border-red-500">
      <Sidebar />
      <main className="p-6">
        <div className="max-w-300 mx-auto">
            
        </div>
      </main>
    </div>
  );
}
