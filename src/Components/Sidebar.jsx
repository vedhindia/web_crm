import { LayoutDashboard, Users, FileText } from "lucide-react";

const Sidebar = () => {
  return (
    <div className="w-64 bg-slate-900 text-white h-screen p-5">
      
      <h1 className="text-2xl font-bold mb-10">
        DESIGN FACTORY
      </h1>

      <ul className="space-y-4">

        <li className="flex items-center gap-3">
          <LayoutDashboard size={20} />
          Dashboard
        </li>

        <li className="flex items-center gap-3">
          <Users size={20} />
          Clients
        </li>

        <li className="flex items-center gap-3">
          <FileText size={20} />
          Quotations
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;