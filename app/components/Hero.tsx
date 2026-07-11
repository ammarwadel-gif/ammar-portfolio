"use client";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { useEffect, useRef } from "react";
import Typed from 'typed.js';

interface HeroProps {
  onDownloadCV: () => void;
}

const Hero = ({ onDownloadCV }: HeroProps) => {
  const typedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (typedRef.current) {
      const typed = new Typed(typedRef.current, {
        strings: [
          'AI & Medical Technology Enthusiast',
          'Software Developer',
          'Biotechnology Researcher',
          'Innovation Seeker'
        ],
        typeSpeed: 60,
        backSpeed: 40,
        loop: true,
      });

      return () => {
        typed.destroy();
      };
    }

    return undefined;
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const stats = [
    { number: 32, label: "Certifications" },
    { number: 6, label: "Projects" },
    { number: 5, label: "Languages" },
    { number: 3, label: "Achievements" },
  ];

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-cyan-900/20 via-black to-black" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black_70%,transparent_100%)]" />

      <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500 rounded-full filter blur-[100px] opacity-20 animate-pulse" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-600 rounded-full filter blur-[120px] opacity-20 animate-pulse delay-1000" />
      
      <div className="text-center z-10 max-w-4xl px-4">
        {/* Profile Image - Professional Style */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.5 }}
          className="mb-8 relative"
        >
          {/* Glowing Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-2xl opacity-20 animate-pulse" />
          
          {/* Image Container */}
          <div className="relative w-36 h-36 md:w-40 md:h-40 mx-auto">
            {/* Border Ring */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 animate-spin-slow">
              <div className="w-full h-full rounded-full bg-black p-1">
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <img
                    src="/images/profile.jpg"
                    alt="Ammar Ahmed Adel"
                    className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://ui-avatars.com/api/?name=Ammar+Ahmed+Adel&background=06b6d4&color=fff&size=200&bold=true";
                    }}
                  />
                </div>
              </div>
            </div>
            
            {/* Online Status Badge */}
            <div className="absolute bottom-1 right-1 md:bottom-2 md:right-2">
              <div className="relative">
                <div className="w-4 h-4 md:w-5 md:h-5 bg-green-500 rounded-full border-2 border-black animate-pulse" />
                <div className="absolute inset-0 w-4 h-4 md:w-5 md:h-5 bg-green-500 rounded-full animate-ping opacity-75" />
              </div>
            </div>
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
          <span ref={typedRef} className="text-gray-300" />
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-gray-400 max-w-2xl mx-auto mb-6 text-sm sm:text-base md:text-lg leading-relaxed"
        >
          A highly motivated student passionate about Artificial Intelligence, Biotechnology,
          Medical Innovation, and Software Development. Building technology-driven
          solutions for healthcare and real-world challenges.
        </motion.p>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex justify-center gap-6 mb-8"
        >
          <a
            href="https://github.com/ammarwadel-gif"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-2xl hover:scale-110"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/ammarahmed-d/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-2xl hover:scale-110"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:ammarwadel@gmail.com"
            className="text-gray-400 hover:text-cyan-400 transition-all duration-300 text-2xl hover:scale-110"
          >
            <FaEnvelope />
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center gap-8 mb-10"
        >
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-cyan-400">{stat.number}+</div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <button
            onClick={() => scrollTo("projects")}
            className="group px-5 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-500/25 flex items-center gap-2"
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