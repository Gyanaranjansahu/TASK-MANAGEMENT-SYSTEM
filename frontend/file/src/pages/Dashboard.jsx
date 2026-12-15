
import React, { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import DashboardNavbar from "./Dashnav.jsx";

export default function Dashboard() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Only one Navbar */}
      <DashboardNavbar
        onMenuClick={() => setOpen(!open)}
      />

      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <div className="flex">

        {/* Sidebar */}
        <aside
          className={`
            fixed left-0 top-[68px] z-50
            h-[calc(100vh-68px)]
            w-64 bg-white border-r border-slate-200
            transition-transform duration-300
            lg:sticky lg:top-[76px]
            lg:h-[calc(100vh-76px)]
            lg:translate-x-0
            ${open ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          <Sidebar onNavigate={() => setOpen(false)} />
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
