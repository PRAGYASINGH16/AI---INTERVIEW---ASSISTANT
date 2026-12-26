import {
  LayoutDashboard,
  Building2,
  FileText,
  BriefcaseBusiness,
  Mic,
  Code2,
  Database,
  Users,
  BookOpen,
  Settings,
  LogOut,
  BrainCircuit
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Company Prep", path: "/company-preparation", icon: Building2 },
  { name: "Resume Analyzer", path: "/resume-analyzer", icon: FileText },
  { name: "Job Analyzer", path: "/job-analyzer", icon: BriefcaseBusiness },
  { name: "Mock Interview", path: "/mock-interview", icon: Mic },
  { name: "Coding Practice", path: "/coding-practice", icon: Code2 },
  { name: "SQL Practice", path: "/sql-practice", icon: Database },
  { name: "HR Preparation", path: "/hr-preparation", icon: Users },
  { name: "Learning Roadmap", path: "/learning-roadmap", icon: BookOpen }
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-white/10 bg-[#101018] p-5">

      <div className="mb-10 flex items-center gap-3">
        <div className="rounded-xl bg-violet-600 p-2">
          <BrainCircuit size={25} />
        </div>

        <div>
          <h1 className="text-lg font-bold text-white">InterviewAI</h1>
          <p className="text-xs text-gray-500">Your career companion</p>
        </div>
      </div>

      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
        Workspace
      </p>

      <nav className="flex-1 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                  isActive
                    ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-6 border-t border-white/10 pt-5">
        <NavLink
          to="/profile"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-400 hover:bg-white/5 hover:text-white"
        >
          <Settings size={19} />
          Profile & Settings
        </NavLink>

        <button className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-400 hover:bg-red-500/10 hover:text-red-400">
          <LogOut size={19} />
          Logout
        </button>
      </div>

    </aside>
  );
}
