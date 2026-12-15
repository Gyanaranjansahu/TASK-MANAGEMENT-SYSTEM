import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 pt-24 px-6 pb-20">
        <div className="max-w-5xl mx-auto">

          <h1 className="text-5xl font-bold text-white text-center">
            About TaskFlow
          </h1>

          <p className="mt-8 text-lg text-gray-300 leading-8 text-center">
            TaskFlow is a modern task management application built using the
            MERN Stack. It helps users organize their daily work, increase
            productivity, and achieve goals with a clean and simple interface.
          </p>

          <div className="grid gap-8 mt-16 md:grid-cols-3">

            <div className="rounded-xl bg-slate-900 p-8">
              <h2 className="text-cyan-400 text-4xl font-bold">1000+</h2>
              <p className="mt-2 text-gray-400">Tasks Managed</p>
            </div>

            <div className="rounded-xl bg-slate-900 p-8">
              <h2 className="text-cyan-400 text-4xl font-bold">500+</h2>
              <p className="mt-2 text-gray-400">Happy Users</p>
            </div>

            <div className="rounded-xl bg-slate-900 p-8">
              <h2 className="text-cyan-400 text-4xl font-bold">99%</h2>
              <p className="mt-2 text-gray-400">User Satisfaction</p>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}