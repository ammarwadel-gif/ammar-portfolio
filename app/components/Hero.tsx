"use client";
import { motion } from "framer-motion";
import Image from "next/image";

interface HeroProps {
  onDownloadCV: () => void;
}

const Hero = ({ onDownloadCV }: HeroProps) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-cyan-900/20 via-black to-black" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[50px_50px] mask-[radial-gradient(ellipse_80%_50%_at_50%_50%,black_70%,transparent_100%)]" />

      <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500 rounded-full filter blur-[100px] opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-600 rounded-full filter blur-[120px] opacity-20 animate-pulse delay-1000" />
      
      <div className="text-center z-10 max-w-4xl px-4">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
          className="mb-8"
        >
          <div className="relative w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-cyan-500/50 shadow-lg shadow-cyan-500/25">
            <img
              src="/images/profile.jpg"
              alt="Ammar"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm mb-6 backdrop-blur-sm">
            🚀 Open for Research & Internships
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
        >
          Ammar{" "}
          <span className="text-gradient">Ahmed Adel Tawfeek Ghena</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-gray-300 mb-6"
        >
          AI & Medical Technology Enthusiast
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-gray-400 max-w-2xl mx-auto mb-10 text-sm sm:text-base md:text-lg leading-relaxed"
        >
          A highly motivated student passionate about Artificial Intelligence, Biotechnology,
          Medical Innovation, and Software Development. Building technology-driven
          solutions for healthcare and real-world challenges.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <button
            onClick={() => scrollTo("projects")}
            className="group px-5 sm:px-6 py-2.5 sm:py-3 bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/25 flex items-center gap-2"
          >
            <span>View Projects</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
          
          <button
            onClick={onDownloadCV}
            className="px-5 sm:px-6 py-2.5 sm:py-3 border border-gray-600 rounded-lg font-semibold hover:border-cyan-400 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all duration-300"
          >
            Download CV
          </button>
          
          <button
            onClick={() => scrollTo("contact")}
            className="px-5 sm:px-6 py-2.5 sm:py-3 border border-gray-600 rounded-lg font-semibold hover:border-cyan-400 hover:text-cyan-400 hover:bg-cyan-400/10 transition-all duration-300"
          >
            Contact Me
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-gray-500 text-xs">Scroll to explore</span>
            <div className="w-5 h-8 border-2 border-gray-500 rounded-full flex justify-center">
              <div className="w-1 h-2 bg-cyan-400 rounded-full mt-1 animate-bounce" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;