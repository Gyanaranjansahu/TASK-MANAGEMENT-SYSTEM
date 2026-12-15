
import React, { useContext, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  Settings,
  LogOut,
  ChevronDown,
  UserCircle,
  Menu,
} from "lucide-react";

import { AuthContext } from "../context/authcontext.jsx";
import useLogic from "../utility/costume.js";

const DashboardNavbar = ({ onMenuClick }) => {
  const [open, setOpen] = useState(false);
  const profileRef = useRef(null);

  const { user, setUser } = useContext(AuthContext);
  const { Handle_Logout } = useLogic();
  const navigate = useNavigate();

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  // Logout
  const handleLogout = async () => {
    const result = await Handle_Logout();

    if (result) {
      setUser(null);
      setOpen(false);
      navigate("/login");
    }
  };

  const profileImage =
    typeof user?.profile === "string"
      ? user.profile
      : user?.profile?.url || user?.profile?.secure_url || user?.avatar;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white">
      <div className="flex h-[68px] items-center justify-between gap-3 px-3 sm:h-[76px] sm:px-5 lg:px-8">

        {/* Left */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={onMenuClick}
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 lg:hidden"
            aria-label="Open sidebar"
          >
            <Menu size={22} />
          </button>

          <div>
            <h2 className="text-base font-bold text-slate-900 sm:text-xl">
              Dashboard
            </h2>
            <p className="mt-0.5 hidden text-xs text-slate-400 sm:block">
              Manage your tasks efficiently
            </p>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Notifications */}
          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-indigo-600 ring-2 ring-white" />
          </button>

          <div className="hidden h-8 w-px bg-slate-200 sm:block" />

          {/* Profile */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              className={`flex items-center gap-2 rounded-xl p-1.5 ${
                open ? "bg-indigo-50" : "hover:bg-slate-50"
              }`}
              aria-expanded={open}
            >
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Profile"
                  className="h-9 w-9 rounded-full border-2 border-indigo-100 object-cover sm:h-10 sm:w-10"
                />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 sm:h-10 sm:w-10">
                  <UserCircle size={25} />
                </div>
              )}

              <div className="hidden text-left sm:block">
                <p className="max-w-28 truncate text-sm font-bold text-slate-800">
                  {user?.name || "User"}
                </p>
                <p className="max-w-28 truncate text-[11px] text-slate-400">
                  {user?.email || "My Account"}
                </p>
              </div>

              <ChevronDown
                size={16}
                className={`hidden text-slate-400 transition sm:block ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown */}
            {open && (
              <div className="absolute right-0 top-[calc(100%+12px)] z-50 w-[min(280px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xl">

                <div className="flex items-center gap-3 bg-indigo-50/60 px-4 py-5">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="h-12 w-12 rounded-full border-2 border-white object-cover"
                    />
                  ) : (
                    <UserCircle size={42} className="text-indigo-600" />
                  )}

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900">
                      {user?.name || "User"}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {user?.email || ""}
                    </p>
                  </div>
                </div>

                <div className="p-2">
                  <Link
                    to="/dashboard/setting"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-600"
                  >
                    <Settings size={19} />
                    Settings
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 hover:bg-red-50"
                  >
                    <LogOut size={19} />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;
