// import video from "../assets/background.mp4"
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import { Link } from "react-router-dom";
export default function Home() {
  return (
   
    <section className="relative h-screen w-full ">
         <Navbar/>
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="https://res.cloudinary.com/xe0gnpw8/video/upload/v1797334344/background.mp3_1_1_q61taq.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <div className="max-w-3xl text-center text-white">
          <span className="rounded-full border border-cyan-400 px-4 py-1 text-sm font-semibold uppercase tracking-widest text-cyan-300">
            Organize • Focus • Achieve
          </span>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight md:text-7xl">
            Stay Organized.
            <br />
            <span className="text-cyan-400">Get Things Done.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300 md:text-xl">
            Manage your daily tasks effortlessly. Create, update, organize,
            and complete your to-do list in one place so you can stay focused
            on what matters most.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            <button className="rounded-lg bg-cyan-500 px-8 py-3 font-semibold transition hover:bg-cyan-400">
             
            <Link to ="/dashboard"> Get Started</Link>
            </button>

            <Link to="/dashboard"  className="rounded-lg border border-white px-8 py-3 font-semibold transition hover:bg-white hover:text-black"  >
              View Tasks
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap justify-center gap-10 text-gray-300">
            <div>
              <h3 className="text-3xl font-bold text-cyan-400">✓</h3>
              <p>Create Tasks</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-400">⏰</h3>
              <p>Stay Productive</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-400">🎯</h3>
              <p>Reach Goals</p>
            </div>
          </div>
        </div>
      </div>
       <Footer/>
    </section>
   
  );
}