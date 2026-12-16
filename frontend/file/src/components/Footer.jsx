
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 text-gray-300">

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">

          {/* Brand */}
          <div>
            <Link to="/" className="inline-block">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Task<span className="text-cyan-400">Flow</span>
              </h2>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400 sm:text-base">
              Organize your daily tasks, improve productivity, and accomplish
              your goals with an easy-to-use task management application.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white sm:text-xl">
              Quick Links
            </h3>

            <div className="grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-1">
              <Link to="/" className="text-sm transition hover:text-cyan-400 sm:text-base">
                Home
              </Link>

              <Link to="/about" className="text-sm transition hover:text-cyan-400 sm:text-base">
                About
              </Link>

              <Link to="/features" className="text-sm transition hover:text-cyan-400 sm:text-base">
                Features
              </Link>

              <Link to="/contact" className="text-sm transition hover:text-cyan-400 sm:text-base">
                Contact
              </Link>
            </div>
          </div>

          {/* CTA */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white sm:text-xl">
              Start Today
            </h3>

            <p className="mb-6 max-w-sm text-sm leading-7 text-gray-400 sm:text-base">
              Join thousands of users staying organized every day.
            </p>

            <Link
              to="/signup"
              className="inline-flex items-center justify-center rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400 sm:text-base"
            >
              Create Account
            </Link>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-slate-800 pt-6 text-center sm:mt-12">
          <p className="text-xs text-gray-500 sm:text-sm">
            © {new Date().getFullYear()} TaskFlow. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
