
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  ListTodo,
  ShieldCheck,
} from "lucide-react";

import useLogic from "../utility/costume.js";
import { AuthContext } from "../context/authcontext.jsx";
import { toast } from "react-toastify";

export default function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { Handle_Login } = useLogic();
  const { refreshUser } = useContext(AuthContext);

  const { email, password } = user;

  const input_handler = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const form_handler = async (e) => {
    e.preventDefault();

    if (loading) return;

    try {
      setLoading(true);

      await Handle_Login(user);
      const authenticatedUser = await refreshUser();

      if (authenticatedUser) {
        toast.success("Welcome back!");
        navigate("/dashboard");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Login failed",
        { position: "top-center" }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200">

        {/* LEFT SECTION */}
        <div className="hidden md:flex flex-col justify-between bg-slate-950 p-12 text-white relative overflow-hidden">

          <div className="absolute w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl -top-20 -right-20" />
          <div className="absolute w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -bottom-20 -left-20" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-indigo-500 rounded-xl flex items-center justify-center">
                <ListTodo size={25} />
              </div>
              <span className="text-2xl font-bold tracking-tight">
                TaskFlow
              </span>
            </div>

            <div className="mt-24">
              <p className="text-indigo-400 font-semibold text-sm uppercase tracking-widest">
                Stay productive
              </p>

              <h1 className="text-4xl lg:text-5xl font-bold leading-tight mt-4">
                Manage your work.
                <span className="block text-indigo-400">
                  Own your time.
                </span>
              </h1>

              <p className="text-slate-400 mt-6 leading-7 max-w-sm">
                Organize your tasks, track your progress, and
                make every day more productive with TaskFlow.
              </p>
            </div>

            <div className="mt-12 space-y-5">
              {[
                "Keep all your tasks organized",
                "Track your daily progress",
                "Never miss an important deadline",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 size={19} className="text-indigo-400" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-slate-500 text-sm">
            <ShieldCheck size={17} />
            Your productivity starts here.
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-14">

          {/* Mobile Logo */}
          <div className="md:hidden flex items-center justify-center gap-2 mb-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
              <ListTodo size={22} />
            </div>
            <span className="text-2xl font-bold text-slate-900">
              TaskFlow
            </span>
          </div>

          <div>
            <p className="text-sm font-semibold text-indigo-600">
              WELCOME BACK
            </p>

            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3">
              Sign in to your account
            </h2>

            <p className="text-slate-500 mt-3 text-sm leading-6">
              Enter your credentials to access your dashboard.
            </p>
          </div>

          <form onSubmit={form_handler} className="mt-9 space-y-6">

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={input_handler}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 py-3.5 text-slate-800 outline-none transition focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-slate-700">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={input_handler}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-12 py-3.5 text-slate-800 outline-none transition focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 placeholder:text-slate-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-white font-semibold shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 hover:shadow-indigo-600/30 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Signing in..." : "Sign In"}
              {!loading && <ArrowRight size={19} />}
            </button>
          </form>

          {/* SIGNUP */}
          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Create an account
              </Link>
            </p>
          </div>

          <div className="mt-10 border-t border-slate-100 pt-6 text-center">
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} TaskFlow. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
