import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CheckCircle, Clock3, ShieldCheck, Smartphone, Bell, ListTodo } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <ListTodo size={40} />,
      title: "Task Management",
      desc: "Create, edit, update and delete tasks easily.",
    },
    {
      icon: <Clock3 size={40} />,
      title: "Stay Organized",
      desc: "Keep your daily work organized in one place.",
    },
    {
      icon: <Bell size={40} />,
      title: "Productivity",
      desc: "Track your work and stay focused.",
    },
    {
      icon: <Smartphone size={40} />,
      title: "Responsive",
      desc: "Works perfectly on desktop, tablet and mobile.",
    },
    {
      icon: <ShieldCheck size={40} />,
      title: "Secure",
      desc: "Your account and tasks remain protected.",
    },
    {
      icon: <CheckCircle size={40} />,
      title: "Easy to Use",
      desc: "Simple interface designed for everyone.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 pt-24 pb-16 px-6">
        <div className="max-w-7xl mx-auto">

          <h1 className="text-5xl font-bold text-center text-white">
            Features
          </h1>

          <p className="text-center text-gray-400 mt-4 max-w-2xl mx-auto">
            Everything you need to organize your tasks and boost productivity.
          </p>

          <div className="grid gap-8 mt-16 md:grid-cols-2 lg:grid-cols-3">
            {features.map((item, index) => (
              <div
                key={index}
                className="rounded-xl bg-slate-900 p-8 border border-slate-800 hover:border-cyan-400 transition"
              >
                <div className="text-cyan-400">{item.icon}</div>

                <h2 className="mt-5 text-2xl font-semibold text-white">
                  {item.title}
                </h2>

                <p className="mt-3 text-gray-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}