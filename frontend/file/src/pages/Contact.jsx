import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-slate-950 pt-24 pb-16 px-6">

        <div className="max-w-3xl mx-auto">

          <h1 className="text-center text-5xl font-bold text-white">
            Contact Us
          </h1>

          <p className="text-center text-gray-400 mt-4">
            We'd love to hear from you.
          </p>

          <form className="mt-12 space-y-6">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-white focus:border-cyan-400 outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-white focus:border-cyan-400 outline-none"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-4 py-3 text-white focus:border-cyan-400 outline-none resize-none"
            ></textarea>

            <button
              className="w-full rounded-lg bg-cyan-500 py-3 font-semibold text-white hover:bg-cyan-400 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </main>

      <Footer />
    </>
  );
}