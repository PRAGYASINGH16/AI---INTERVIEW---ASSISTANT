import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#09090f]">
      <Sidebar />
      <main className="min-h-screen pl-0 md:pl-64">
        <Topbar />
        <div className="p-5 sm:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
