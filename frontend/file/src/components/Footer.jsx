import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-300">
      <div className="mx-auto max-w-7xl px-8 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h2 className="text-3xl font-bold text-white">
              Task<span className="text-cyan-400">Flow</span>
            </h2>

            <p className="mt-4 leading-7 text-gray-400">
              Organize your daily tasks, improve productivity, and accomplish
              your goals with an easy-to-use task management application.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-xl font-semibold text-white">
              Quick Links
            </h3>

            <div className="space-y-3">
              <Link
                to="/"
                className="block transition hover:text-cyan-400"
              >
                Home
              </Link>

              <Link
                to="/about"
                className="block transition hover:text-cyan-400"
              >
                About
              </Link>

              <Link
                to="/features"
                className="block transition hover:text-cyan-400"
              >
                Features
              </Link>

              <Link
                to="/contact"
                className="block transition hover:text-cyan-400"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* CTA */}
          <div>
            <h3 className="mb-5 text-xl font-semibold text-white">
              Start Today
            </h3>

            <p className="mb-6 text-gray-400">
              Join thousands of users staying organized every day.
            </p>

            <Link
              to="/signup"
              className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-400"
            >
              Create Account
            </Link>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-700 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} TaskFlow. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}