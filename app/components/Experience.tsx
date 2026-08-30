"use client";
import { motion } from "framer-motion";
import { FaBriefcase, FaCode, FaBuilding, FaLaptopCode, FaRocket, FaDatabase, FaChartBar, FaPenFancy, FaUsers, FaChalkboardTeacher } from "react-icons/fa";

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: "Backend-Full Stack Developer",
      organization: "Freelancer",
      location: "Remote",
      period: "2023 - 2025",
      type: "Freelance",
      icon: FaLaptopCode,
      description: "Working as a Full Stack Developer, building and developing integrated web applications for various clients.",
      achievements: [
        "Developing full-stack web applications",
        "Building integrated frontend and backend systems",
        "Working with various databases",
        "Delivering diverse technical solutions"
      ],
      color: "from-cyan-500 to-blue-500",
    },
    {
      id: 2,
      title: "Full Stack Developer",
      organization: "Netlink Company",
      location: "El Tagamoa El Khames, Cairo",
      period: "2025 - 2026 (3 Months)",
      type: "Full-Time",
      icon: FaBuilding,
      description: "Worked at Netlink Company in El Tagamoa El Khames, developing integrated web systems.",
      achievements: [
        "Developing web systems using modern technologies",
        "Participating in building major projects",
        "Working within a professional development team",
        "Delivering effective software solutions"
      ],
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 3,
      title: "Full Stack Developer",
      organization: "4U Company",
      location: "Maadi, Cairo",
      period: "2025 - 2026",
      type: "Full-Time",
      icon: FaCode,
      description: "Worked at 4U Company in Maadi, developing and designing advanced web applications.",
      achievements: [
        "Designing and developing professional user interfaces",
        "Building robust backend systems",
        "Optimizing application performance",
        "Handling complex databases"
      ],
      color: "from-green-500 to-emerald-500",
    },
    {
      id: 4,
      title: "Full Stack Developer",
      organization: "Korteck",
      location: "Abbassia, Cairo",
      period: "2026",
      type: "Full-Time",
      icon: FaBuilding,
      description: "Worked at Korteck in Abbassia, contributing to developing advanced software systems.",
      achievements: [
        "Developing advanced software systems",
        "Participating in major technical projects",
        "Improving user experience",
        "Integrating innovative technical solutions"
      ],
      color: "from-yellow-500 to-orange-500",
    },
    {
      id: 5,
      title: "Data Entry & Data Science Specialist",
      organization: "Freelance / Various Projects",
      location: "Remote",
      period: "2022 - 2024",
      type: "Freelance",
      icon: FaDatabase,
      description: "Worked as a Data Entry, Data Science, and Data Analysis specialist for various clients.",
      achievements: [
        "Data entry and management",
        "Data science and analysis projects",
        "Article writing in English and German",
        "Microsoft Office proficiency (Excel, Word, PowerPoint)"
      ],
      color: "from-blue-500 to-indigo-500",
    },
    {
      id: 6,
      title: "Session Leader & Soft Skills Instructor",
      organization: "Various Programs & Initiatives",
      location: "Egypt",
      period: "2023 - Present",
      type: "Leadership",
      icon: FaChalkboardTeacher,
      description: "Leading and instructing leadership, negotiation, self-confidence, and other soft skills sessions.",
      achievements: [
        "Leading leadership development sessions",
        "Teaching negotiation and communication skills",
        "Building self-confidence in participants",
        "Delivering comprehensive soft skills training",
        "Mentoring and coaching individuals"
      ],
      color: "from-rose-500 to-red-500",
    },
    {
      id: 7,
      title: "Full Stack Developer",
      organization: "Rocket Slice",
      location: "Remote / Egypt",
      period: "2026 - Present",
      type: "Current Job",
      icon: FaRocket,
      description: "Currently working at Rocket Slice as a Full Stack Developer, building and designing integrated and innovative web applications.",
      achievements: [
        "Developing advanced web applications",
        "Designing integrated systems",
        "Working in a dynamic and innovative environment",
        "Delivering high-quality technical solutions"
      ],
      color: "from-red-500 to-rose-500",
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-gray-900/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">
            Experience & Career
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4">
            My professional journey in software development, data science, and leadership
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-3 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-cyan-500 to-blue-500 opacity-30" />

          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className={`relative flex flex-col md:flex-row items-start mb-12 ${
                idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-3 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-cyan-500 border-4 border-black z-10" />

              {/* Content */}
              <div className={`ml-10 md:ml-0 w-full md:w-5/12 ${
                idx % 2 === 0 ? "md:pr-8" : "md:pl-8"
              }`}>
                <div className={`bg-gray-800/50 rounded-xl p-6 border border-gray-700 hover:border-cyan-500/50 transition-all hover:scale-105 ${
                  exp.type === "Current Job" ? "border-cyan-500/50 shadow-lg shadow-cyan-500/10" : ""
                }`}>
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-3">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${exp.color} bg-opacity-10`}>
                      <exp.icon className="text-2xl text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{exp.title}</h3>
                      <p className="text-cyan-400 text-sm">{exp.organization}</p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex flex-wrap gap-3 mb-3 text-xs">
                    <span className="text-gray-400">{exp.location}</span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-400">{exp.period}</span>
                    <span className="text-gray-500">•</span>
                    <span className={`px-2 py-1 rounded-full ${
                      exp.type === "Current Job" 
                        ? "bg-green-500/20 text-green-400" 
                        : "bg-cyan-500/10 text-cyan-400"
                    }`}>
                      {exp.type === "Current Job" ? "🟢 Current" : exp.type}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 text-sm mb-3">{exp.description}</p>

                  {/* Achievements */}
                  {exp.achievements && (
                    <div className="space-y-1">
                      {exp.achievements.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-gray-400">
                          <span className="text-cyan-400">▸</span>
                          {item}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Empty spacer for alignment */}
              <div className="hidden md:block w-5/12" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;