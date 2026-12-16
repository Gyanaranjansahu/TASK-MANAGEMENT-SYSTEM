
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Features", path: "/features" },
    { name: "Contact", path: "/contact" },
  ];

  const linkStyle = ({ isActive }) =>
    `relative text-sm font-medium transition-all duration-200 ${
      isActive
        ? "text-cyan-400"
        : "text-gray-300 hover:text-cyan-400"
    }`;

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-slate-950/85 shadow-lg shadow-black/10 backdrop-blur-xl">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">

        {/* Logo */}
        <Link to="/" onClick={() => setOpen(false)} className="group">
          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Task<span className="text-cyan-400">Flow</span>
            <span className="ml-1 inline-block h-1.5 w-1.5 rounded-full bg-cyan-400 transition-transform group-hover:scale-150" />
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={linkStyle}
            >
              {({ isActive }) => (
                <span className="relative py-2">
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-cyan-400 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/login"
            className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-200 transition hover:text-cyan-400"
          >
            Log In
          </Link>

          <Link
            to="/signup"
            className="group inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-md shadow-cyan-500/20 transition hover:bg-cyan-400 hover:shadow-cyan-400/30"
          >
            Get Started
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white transition hover:border-cyan-400/50 hover:bg-white/10 lg:hidden"
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <div className="border-t border-white/10 bg-slate-950 px-5 pb-6 pt-4 sm:px-8">

            <nav className="flex flex-col gap-1">
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-cyan-400/10 text-cyan-400"
                        : "text-gray-300 hover:bg-white/5 hover:text-cyan-400"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">

              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-white/20 py-3 text-center text-sm font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
              >
                Log In
              </Link>

              <Link
                to="/signup"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-cyan-500 py-3 text-center text-sm font-bold text-slate-950 transition hover:bg-cyan-400"
              >
                Get Started
              </Link>

            </div>
          </div>
        </div>
      </div>

    </header>
  );
}