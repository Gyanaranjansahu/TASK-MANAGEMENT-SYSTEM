import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-black/20 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide text-white md:text-3xl"
        >
          Task<span className="text-cyan-400">Flow</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 text-white lg:flex">
          <Link to="/" className="hover:text-cyan-400 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-cyan-400 transition">
            About
          </Link>
          <Link to="/features" className="hover:text-cyan-400 transition">
            Features
          </Link>
          <Link to="/contact" className="hover:text-cyan-400 transition">
            Contact
          </Link>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            to="/signup"
            className="rounded-lg border border-cyan-400 px-5 py-2 text-white transition hover:bg-cyan-500"
          >
            Sign Up
          </Link>

          <Link
            to="/login"
            className="rounded-lg bg-cyan-500 px-5 py-2 font-semibold text-white transition hover:bg-cyan-400"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-white lg:hidden"
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="bg-slate-900/95 backdrop-blur-lg lg:hidden">
          <div className="flex flex-col items-center gap-6 py-8 text-white">
            <Link onClick={() => setOpen(false)} to="/">
              Home
            </Link>

            <Link onClick={() => setOpen(false)} to="/about">
              About
            </Link>

            <Link onClick={() => setOpen(false)} to="/features">
              Features
            </Link>

            <Link onClick={() => setOpen(false)} to="/contact">
              Contact
            </Link>

            <Link
              onClick={() => setOpen(false)}
              to="/signup"
              className="w-44 rounded-lg border border-cyan-400 py-2 text-center"
            >
              Sign Up
            </Link>

            <Link
              onClick={() => setOpen(false)}
              to="/login"
              className="w-44 rounded-lg bg-cyan-500 py-2 text-center"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}