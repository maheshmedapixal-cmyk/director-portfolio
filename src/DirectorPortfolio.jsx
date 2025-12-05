import React from "react";
import { motion } from "framer-motion";
import { Film, Play, Award, Camera, Menu } from "lucide-react";

export default function DirectorPortfolio() {
  const iconAnim = {
    rest: { scale: 1, rotate: 0 },
    hover: {
      scale: 1.12,
      rotate: 6,
      transition: { type: "spring", stiffness: 300 },
    },
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center text-white font-bold text-lg"
            >
              MM
            </motion.div>
            <div>
              <div className="text-sm font-semibold">Meda Mahesh</div>
              <div className="text-xs text-gray-500">
                Director · Storyteller · Filmmaker
              </div>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            <a href="#work" className="hover:underline">
              Work
            </a>
            <a href="#about" className="hover:underline">
              About
            </a>
            <a
              href="#contact"
              className="rounded-full px-4 py-2 border border-gray-800/10 hover:shadow"
            >
              Contact
            </a>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="ml-4 p-2 rounded-lg bg-black text-white flex items-center gap-2"
            >
              <Play size={16} />{" "}
              <span className="text-sm font-semibold">Showreel</span>
            </motion.button>
          </nav>

          <div className="md:hidden">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-md bg-gray-100"
            >
              <Menu size={20} />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Brilliant storytelling. <br />
            Relentless craft.
          </h1>
          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            I direct character-first action dramas with cinematic scale and
            emotional depth. From the poker table to the rooftop chase — every
            frame must mean something.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#showreel"
              className="inline-flex items-center gap-3 bg-black text-white rounded-full px-6 py-3 font-semibold shadow-lg"
            >
              <Play size={18} /> Watch Showreel
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-3 border border-gray-300 rounded-full px-5 py-3 text-sm"
            >
              See Selected Work
            </a>
          </div>
        </div>

        <div className="relative">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="rounded-3xl overflow-hidden shadow-2xl transform transition-all"
          >
            <img
              src="https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=1600&auto=format&fit=crop"
              alt="Director on set"
              className="w-full h-[360px] object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Highlights with animated icons */}
      <section className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="relative flex items-center gap-4 group">
            <motion.div
              initial={{ scale: 0.95, rotate: -4 }}
              whileHover={{ scale: 1.08, rotate: 0 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white shadow-md"
            >
              <Film size={22} />
            </motion.div>
            <div>
              <div className="text-sm text-gray-500">Cinematic Tone</div>
              <div className="text-lg font-semibold">
                Action · Drama · Suspense
              </div>
            </div>
          </div>

          <div className="relative flex items-center gap-4 group">
            <motion.div
              variants={iconAnim}
              initial="rest"
              whileHover="hover"
              className="w-12 h-12 rounded-xl bg-gray-900 flex items-center justify-center text-white shadow-md"
            >
              <Camera size={20} />
            </motion.div>
            <div>
              <div className="text-sm text-gray-500">Signature</div>
              <div className="text-lg font-semibold">
                Long takes, intense close-ups
              </div>
            </div>
          </div>

          <div className="relative flex items-center gap-4 group">
            <motion.div
              variants={iconAnim}
              initial="rest"
              whileHover="hover"
              className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-gray-900 shadow-md"
            >
              <Award size={20} />
            </motion.div>
            <div>
              <div className="text-sm text-gray-500">Crew</div>
              <div className="text-lg font-semibold">
                Trusted stunt & VFX teams
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple footer */}
      <footer
        id="contact"
        className="bg-gray-900 text-white py-10 mt-10 text-center"
      >
        <h2 className="text-xl font-semibold">Book Meda Mahesh</h2>
        <p className="mt-3 text-gray-300">
          For feature films, commercials or creative collaborations — reach out
          to discuss projects, availability and rates.
        </p>
        <p className="mt-4 text-sm text-gray-400">hello@medamahesh.com</p>
      </footer>
    </div>
  );
}
