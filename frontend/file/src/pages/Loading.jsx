
import { ListTodo } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">

      <div className="flex flex-col items-center animate-[fadeIn_0.7s_ease-out]">

        {/* Animated Logo */}
        <div className="relative flex items-center justify-center">

          {/* Rotating Ring */}
          <div className="absolute h-28 w-28 rounded-full border-[3px] border-indigo-100 border-t-indigo-600 animate-spin" />

          {/* Soft Glow */}
          <div className="absolute h-20 w-20 rounded-full bg-indigo-200/40 blur-xl animate-pulse" />

          {/* Floating Logo */}
          <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 animate-[float_2s_ease-in-out_infinite]">
            <ListTodo size={32} strokeWidth={2} />
          </div>
        </div>

        {/* Brand */}
        <h1 className="mt-10 text-3xl font-bold tracking-tight text-slate-900">
          Task<span className="text-indigo-600">Flow</span>
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Organize your work. Own your time.
        </p>

        {/* Loading Dots */}
        <div className="mt-8 flex items-center gap-2">
          <span className="text-sm font-medium text-slate-600">
            Preparing your workspace
          </span>

          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="h-1.5 w-1.5 rounded-full bg-indigo-600 animate-bounce"
              style={{ animationDelay: `${dot * 0.15}s` }}
            />
          ))}
        </div>

        {/* Animated Progress Bar */}
        <div className="mt-7 h-1.5 w-56 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full w-1/2 rounded-full bg-indigo-600 animate-[progress_1.8s_ease-in-out_infinite]" />
        </div>

        <p className="mt-5 text-xs text-slate-400">
          Please wait a moment...
        </p>

      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes progress {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(200%);
          }
        }
      `}</style>

    </div>
  );
}
