
import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Plus,
  ListTodo,
  CheckCircle,
  Settings,
  Sparkles,
  ChevronRight,
  Layers
} from "lucide-react";

const links = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: "Add Task",
    path: "/dashboard/add",
    icon: Plus,
  },
  {
    name: "All Tasks",
    path: "/dashboard/tasks",
    icon: ListTodo,
  },
  {
    name: "Completed",
    path: "/dashboard/completed",
    icon: CheckCircle,
  },
  {
    name: "Settings",
    path: "/dashboard/setting",
    icon: Settings,
  },
];

export default function Sidebar({ onNavigate }) {
  return (
    <aside className="flex h-full flex-col bg-white border-r border-slate-200">

      {/* Navigation */}
      <nav className="flex-1 px-4 py-7">

        {/* Section Heading */}
        <div className="flex items-center justify-between px-3 mb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Workspace
          </p>
          <Layers size={15} className="text-slate-300" />
        </div>

        {/* Links */}
        <div className="space-y-2">
          {links.map(({ name, path, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `group relative flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-300 ease-out
                ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20 translate-x-1"
                    : "text-slate-500 hover:bg-indigo-50 hover:text-indigo-700 hover:translate-x-1"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3">
                    <Icon
                      size={19}
                      strokeWidth={2}
                      className={`transition-transform duration-300 group-hover:scale-110 ${
                        isActive ? "text-white" : "text-slate-400 group-hover:text-indigo-600"
                      }`}
                    />

                    <span>{name}</span>
                  </div>

                  {isActive && (
                    <ChevronRight
                      size={17}
                      className="animate-[slideIn_0.3s_ease-out]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Upgrade / Productivity Card */}
        <div className="relative mt-12 overflow-hidden rounded-2xl bg-slate-950 p-5 text-white">

          <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-indigo-500/30 blur-2xl" />
          <div className="absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-blue-500/20 blur-2xl" />

          <div className="relative z-10">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
              <Sparkles size={21} />
            </div>

            <h3 className="text-sm font-bold">
              Stay Productive!
            </h3>

            <p className="mt-2 text-xs leading-5 text-slate-400">
              Small steps every day lead to big achievements.
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-indigo-300">
              Keep going
              <ChevronRight size={14} />
            </div>
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-100 px-6 py-5">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          Workspace active
        </div>
      </div>

      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-5px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>

    </aside>
  );
}
