
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-screen w-full flex-col overflow-hidden bg-gray-950">

        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source
            src="https://res.cloudinary.com/xe0gnpw8/video/upload/v1797334344/background.mp3_1_1_q61taq.mp4"
            type="video/mp4"
          />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />

        {/* Navbar */}
        <div className="relative z-20 w-full">
          <Navbar />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-16 sm:px-6 sm:py-20">

          <div className="w-full max-w-4xl text-center text-white">

            {/* Badge */}
            <span className="inline-block rounded-full border border-cyan-400/70 px-3 py-2 text-[10px] font-semibold uppercase tracking-[2px] text-cyan-300 sm:px-5 sm:text-xs sm:tracking-[3px]">
              Organize • Focus • Achieve
            </span>

            {/* Heading */}
            <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Stay Organized.
              <br />
              <span className="text-cyan-400">
                Get Things Done.
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-200 sm:mt-6 sm:text-base md:text-lg md:leading-8">
              Manage your daily tasks effortlessly. Create, update,
              organize, and complete your to-do list in one place
              so you can stay focused on what matters most.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-5">

              <Link
                to="/dashboard"
                className="w-full rounded-lg bg-cyan-500 px-8 py-3 text-center text-sm font-semibold text-white transition hover:bg-cyan-400 sm:w-auto sm:text-base"
              >
                Get Started
              </Link>

              <Link
                to="/dashboard"
                className="w-full rounded-lg border border-white/80 px-8 py-3 text-center text-sm font-semibold text-white transition hover:bg-white hover:text-black sm:w-auto sm:text-base"
              >
                View Tasks
              </Link>

            </div>

            {/* Features */}
            <div className="mx-auto mt-12 grid max-w-xl grid-cols-1 gap-7 text-gray-200 sm:mt-16 sm:grid-cols-3 sm:gap-5">

              <div className="flex flex-col items-center gap-2">
                <span className="text-3xl text-cyan-400">✓</span>
                <p className="text-sm font-medium sm:text-base">
                  Create Tasks
                </p>
              </div>

              <div className="flex flex-col items-center gap-2">
                <span className="text-3xl text-cyan-400">⏰</span>
                <p className="text-sm font-medium sm:text-base">
                  Stay Productive
                </p>
              </div>

              <div className="flex flex-col items-center gap-2">
                <span className="text-3xl text-cyan-400">🎯</span>
                <p className="text-sm font-medium sm:text-base">
                  Reach Goals
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}
