"use client";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-4 text-gradient"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-4 text-gray-300"
        >
          <p>
            I'm a high school student passionate about <span className="text-cyan-400">AI, Biotechnology, and Medical Technology</span>.
          </p>
          <p>
            I build technology-driven solutions for healthcare and actively seek research opportunities.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;