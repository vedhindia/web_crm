import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 crmLayout">
      <div
        className={`crmLayout__overlay${isSidebarOpen ? " crmLayout__overlay--open" : ""}`}
        onClick={() => setIsSidebarOpen(false)}
      />

      <div className={`crmLayout__sidebar${isSidebarOpen ? " crmLayout__sidebar--open" : ""}`}>
        <Sidebar onNavigate={() => setIsSidebarOpen(false)} />
      </div>

      <div className="flex-1 flex flex-col">
        <Topbar onToggleSidebar={() => setIsSidebarOpen((v) => !v)} />
        
        <main className="p-6 overflow-y-auto">
          {children ?? <Outlet />}
        </main>

      </div>
    </div>
  );
};

export default MainLayout;
