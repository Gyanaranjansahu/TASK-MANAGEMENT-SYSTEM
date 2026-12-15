
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  LockKeyhole,
  ImagePlus,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import useLogic from "../utility/costume.js";

export default function Signup() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    profile: null,
  });

  const [preview, setPreview] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { Handle_signup } = useLogic();
  const navigate = useNavigate();

  // Generate profile image preview
  useEffect(() => {
    if (!user.profile) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(user.profile);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [user.profile]);

  function handleInput(e) {
    const { name, value } = e.target;

    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleImage(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      e.target.value = "";
      alert("Image size must be less than 5MB");
      return;
    }

    setUser((prev) => ({
      ...prev,
      profile: file,
    }));
  }

  async function handle(e) {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const status = await Handle_signup(user);

      if (status) {
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <div className="flex min-h-[calc(100vh-70px)] items-center justify-center px-4 py-10">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/30 lg:grid-cols-2">

          {/* Left Section */}
          <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 p-10 lg:flex">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
            <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full border-[35px] border-white/10" />

            <div className="relative z-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                <CheckCircle2 size={27} />
              </div>

              <h1 className="mt-10 text-4xl font-bold leading-tight">
                Organize your work.
                <br />
                Achieve more.
              </h1>

              <p className="mt-5 max-w-sm leading-7 text-blue-100">
                Manage your daily tasks, track your progress and stay
                focused on what really matters.
              </p>
            </div>

            <div className="relative z-10 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-lg font-semibold">
                Your productivity starts here.
              </p>
              <p className="mt-2 text-sm text-blue-100">
                Create your account and take control of your day.
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="p-6 sm:p-10 lg:p-12">

            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[3px] text-cyan-400">
                Get Started
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Create Account
              </h2>

              <p className="mt-3 text-sm text-slate-400">
                Enter your details to create your account.
              </p>
            </div>

            <form onSubmit={handle} className="space-y-5">

              {/* Profile Image */}
              <div className="flex items-center gap-5">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-slate-600 bg-slate-800">
                  {preview ? (
                    <img
                      src={preview}
                      alt="Profile preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserRound size={32} className="text-slate-500" />
                  )}
                </div>

                <div>
                  <label
                    htmlFor="profile"
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-400"
                  >
                    <ImagePlus size={17} />
                    Upload Photo
                  </label>

                  <input
                    id="profile"
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    className="hidden"
                  />

                  <p className="mt-2 text-xs text-slate-500">
                    JPG, PNG or WEBP. Maximum 5MB.
                  </p>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type="text"
                    name="name"
                    value={user.name}
                    onChange={handleInput}
                    placeholder="Enter your full name"
                    required
                    className="w-full rounded-xl border border-slate-700 bg-slate-800/70 py-3.5 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type="email"
                    name="email"
                    value={user.email}
                    onChange={handleInput}
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-xl border border-slate-700 bg-slate-800/70 py-3.5 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={user.password}
                    onChange={handleInput}
                    placeholder="Create a password"
                    minLength={6}
                    required
                    className="w-full rounded-xl border border-slate-700 bg-slate-800/70 py-3.5 pl-12 pr-12 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-cyan-400"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-500 py-3.5 font-semibold text-slate-950 shadow-lg shadow-cyan-500/10 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating Account..." : "Create Account"}

                {!loading && (
                  <ArrowRight
                    size={19}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>

            </form>

            <div className="mt-8 border-t border-slate-800 pt-6 text-center">
              <p className="text-sm text-slate-400">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  Login
                </Link>
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
