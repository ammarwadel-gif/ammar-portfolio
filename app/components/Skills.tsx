"use client";
import { motion } from "framer-motion";

const Skills = () => {
  // Technical Skills
  const technicalSkills = {
    "💻 Programming Languages": ["Python", "JavaScript", "TypeScript", "Java", "HTML", "CSS"],
    "⚛️ Frameworks & Libraries": ["React.js", "Next.js", "Node.js", "Tailwind CSS", "Bootstrap"],
    "🤖 AI & Data Science": ["Machine Learning", "TensorFlow", "Pandas", "NumPy", "Data Analysis"],
    "🔧 Tools & Platforms": ["Git", "GitHub", "VS Code", "Vercel", "Figma", "Adobe XD"],
    "🔒 Cybersecurity": ["Network Security", "Ethical Hacking Basics", "Cryptography Basics"],
    "🗄️ Databases & APIs": ["REST APIs", "MongoDB", "Firebase", "API Integration"],
  };

  // Soft Skills
  const softSkills = [
    { name: "Problem Solving", level: 90 },
    { name: "Creative Thinking", level: 85 },
    { name: "Attention to Detail", level: 88 },
    { name: "Teamwork & Collaboration", level: 85 },
    { name: "Self-Learning / Fast Learner", level: 92 },
    { name: "Research & Scientific Methodology", level: 85 },
    { name: "Communication Skills", level: 80 },
    { name: "Time Management", level: 82 },
  ];

  // Languages
  const languages = [
    { name: "Arabic", level: 100, flag: "🇪🇬" },
    { name: "English", level: 90, flag: "🇬🇧" },
    { name: "German", level: 60, flag: "🇩🇪" },
    { name: "French", level: 55, flag: "🇫🇷" },
    { name: "Italian", level: 50, flag: "🇮🇹" },
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-gray-900/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">Technical Skills</h2>
          <div className="w-16 h-0.5 bg-linear-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4">Technologies and tools I work with</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {Object.entries(technicalSkills).map(([category, items], idx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-cyan-500/50 transition-all"
            >
              <h3 className="text-lg font-bold text-cyan-400 mb-4">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span key={skill} className="px-3 py-1.5 bg-gray-700 rounded-full text-sm text-gray-200">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Soft Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10 mt-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">Soft Skills</h2>
          <div className="w-16 h-0.5 bg-linear-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {softSkills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 rounded-xl p-4 border border-gray-700"
            >
              <div className="flex justify-between mb-2">
                <span className="text-gray-300">{skill.name}</span>
                <span className="text-cyan-400 text-sm">{skill.level}%</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1 }}
                  className="h-full bg-linear-to-r from-cyan-500 to-blue-500 rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Languages Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10 mt-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">Languages</h2>
          <div className="w-16 h-0.5 bg-linear-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {languages.map((lang, idx) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 rounded-xl p-4 border border-gray-700 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{lang.flag}</span>
                <span className="text-gray-300">{lang.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-linear-to-r from-cyan-500 to-blue-500 rounded-full"
                    style={{ width: `${lang.level}%` }}
                  />
                </div>
                <span className="text-cyan-400 text-sm">{lang.level}%</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;