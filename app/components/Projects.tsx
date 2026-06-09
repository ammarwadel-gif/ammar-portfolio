"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    {
      id: 1,
      title: "MoodMate",
      subtitle: "رفيقتك في رحلة الصحة النفسية",
      description: "تطبيق لمتابعة الصحة النفسية يساعد المستخدمين على تتبع مزاجهم، متابعة الدورة الشهرية وتأثيرها، مع تحليلات ورسوم بيانية وموارد تعليمية.",
      features: ["سجلي مزاجك", "تتبع الدورة الشهرية", "تحليلات ورسوم بيانية", "موارد (مقاطع فيديو ومقالات)"],
      tech: ["React.js", "Next.js", "Tailwind CSS", "Chart.js"],
      image: "/images/projects/moodmate.jpg",
      link: "https://moodmate-zhye.vercel.app/",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 2,
      title: "CarbonMirror",
      subtitle: "See the planet reacting to you",
      description: "منصة تفاعلية لمراقبة البصمة الكربونية باستخدام خرائط ثلاثية الأبعاد وتقنيات الذكاء الاصطناعي لتقديم توقعات فورية وتأثيرات بيئية.",
      features: ["3D Interactive Earth", "Real-time Instant Feedback", "AI Predictions", "Free Forever", "Share & Compete"],
      tech: ["Next.js", "Three.js", "AI APIs", "Vercel"],
      image: "/images/projects/carbonmirror.jpg",
      link: "https://carbon-mirror.vercel.app/",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: 3,
      title: "Medisyncra",
      subtitle: "دورة الرعاية الصحية الذكية",
      description: "منصة ذكية لإدارة الرعاية الصحية، تهدف إلى تحسين تجربة المرضى ومقدمي الخدمات الصحية من خلال حلول متكاملة.",
      features: ["متابعة المرضى", "مواعيد ذكية", "سجلات طبية رقمية", "تحليلات صحية"],
      tech: ["Next.js", "TypeScript", "MongoDB", "Tailwind CSS"],
      image: "/images/projects/medisyncra.jpg",
      link: "#",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 4,
      title: "AI Disease Prediction System",
      subtitle: "تشخيص الأمراض بالذكاء الاصطناعي",
      description: "نظام ذكاء اصطناعي للتنبؤ بالأمراض بناءً على الأعراض والبيانات الطبية، بدقة تصل إلى 89%.",
      features: ["تحليل الأعراض", "تقييم المخاطر", "توصيات شخصية", "تقارير طبية"],
      tech: ["Python", "TensorFlow", "Scikit-learn", "Flask"],
      image: "/images/projects/ai-disease.jpg",
      link: "#",
      color: "from-red-500 to-orange-500",
    },
    {
      id: 5,
      title: "AI Safety Platform",
      subtitle: "منصة الأمان الرقمي",
      description: "نظام لتصفية المحتوى باستخدام معالجة اللغة الطبيعية للكشف عن التنمر والكلام الضار.",
      features: ["تصفية المحتوى", "كشف التحرش", "تحليل المشاعر", "تقرير أسبوعي"],
      tech: ["Next.js", "Python", "Hugging Face", "MongoDB"],
      image: "/images/projects/ai-safety.jpg",
      link: "#",
      color: "from-yellow-500 to-orange-500",
    },
    {
      id: 6,
      title: "Technology Development Group",
      subtitle: "Dr. Ahmed Zewail School",
      description: "مجموعة تطوير التكنولوجيا في مدرسة الدكتور أحمد زويل، بقيادة الأستاذة ياسمين خليل فرغلي، تهدف إلى الابتكار والتحول الرقمي.",
      features: ["تطوير برمجيات", "مسابقات تكنولوجية", "مشاريع بحثية", "تدريب طلابي"],
      tech: ["Leadership", "Innovation", "Digital Transformation", "Team Management"],
      image: "/images/projects/tdg.jpg",
      link: "#",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">Projects</h2>
          <div className="w-16 h-0.5 bg-linear-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4">Innovative solutions for real-world challenges</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedProject(project)}
              className="bg-gray-800/50 rounded-xl overflow-hidden border border-gray-700 hover:border-cyan-500/50 transition-all cursor-pointer"
            >
              <div className={`h-2 bg-linear-to-r ${project.color}`} />
              
              {/* Project Image */}
              <div className="relative h-48 bg-gray-900 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x300/1a1a2e/22d3ee?text=" + project.title;
                  }}
                />
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{project.title}</h3>
                    <p className="text-cyan-400 text-sm">{project.subtitle}</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 3).map((tech, i) => (
                    <span key={i} className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-300">
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-400">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-xs">اضغط للمزيد</span>
                  <span className="text-cyan-400 text-lg">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for project details */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div className="max-w-2xl w-full bg-gray-900 rounded-xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className={`h-2 bg-linear-to-r ${selectedProject.color}`} />
            
            {/* Project Image in Modal */}
            <div className="relative h-64 bg-gray-900">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://via.placeholder.com/800x400/1a1a2e/22d3ee?text=" + selectedProject.title;
                }}
              />
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">{selectedProject.title}</h2>
                  <p className="text-cyan-400">{selectedProject.subtitle}</p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>
              
              <p className="text-gray-300 mb-4">{selectedProject.description}</p>
              
              <div className="mb-4">
                <h4 className="text-cyan-400 font-semibold mb-2">المميزات:</h4>
                <ul className="grid grid-cols-2 gap-2">
                  {selectedProject.features?.map((feature: string, i: number) => (
                    <li key={i} className="text-gray-400 text-sm flex items-center gap-2">
                      <span className="text-cyan-400">✓</span> {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mb-4">
                <h4 className="text-cyan-400 font-semibold mb-2">التقنيات المستخدمة:</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech: string, i: number) => (
                    <span key={i} className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              {selectedProject.link && selectedProject.link !== "#" && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-5 py-2 bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg text-sm font-semibold hover:scale-105 transition-transform"
                >
                  🔗 عرض المشروع
                </a>
              )}
              
              <button
                onClick={() => setSelectedProject(null)}
                className="mt-4 px-5 py-2 border border-gray-600 rounded-lg text-sm ml-3"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;