"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const Achievements = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const achievements = [
    {
      id: 1,
      title: "زيارة علمية للمركز القومي للبحوث",
      description: "المركز القومي للبحوث - مصر",
      details: "زيارة علمية لشعبة البحوث الفيزيائية والوراثية الجزيئية",
      project: "مشروع: استخدام الطالب الجينومي وتقنية النانو تكنولوجي في علاج مرض التوحد",
      event: "للمشاركة في مسابقة انتيل ISEF",
      date: "الثلاثاء 11 نوفمبر 2025",
      organization: "المركز القومي للبحوث (NRC)",
      image: "/images/achievements/WhatsApp Image 2026-06-09 at 12.22.12.jpeg",
    },
  ];

  return (
    <section id="achievements" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">
            Achievements
          </h2>
          <div className="w-16 h-0.5 bg-linear-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4">
            Scientific research and academic accomplishments
          </p>
        </motion.div>

        <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-6 max-w-4xl mx-auto">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800/50 rounded-xl overflow-hidden border border-gray-700 hover:border-cyan-500/50 transition-all"
            >
              <div 
                className="relative h-96 bg-gray-900 cursor-pointer"
                onClick={() => setSelectedImage(achievement.image)}
              >
                <img
                  src={achievement.image}
                  alt={achievement.title}
                  className="w-full h-full object-contain"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-sm bg-black/70 px-3 py-1 rounded-full">
                    🔍 اضغط للتكبير
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-cyan-400 mb-3">
                  {achievement.title}
                </h3>
                <p className="text-gray-300 text-sm mb-2">
                  📍 {achievement.description}
                </p>
                <p className="text-gray-400 text-sm mb-2">
                  🔬 {achievement.details}
                </p>
                <p className="text-green-400 text-sm mb-2">
                  📝 {achievement.project}
                </p>
                <p className="text-yellow-400 text-sm mb-3">
                  🏆 {achievement.event}
                </p>
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-700">
                  <span className="text-blue-400 text-xs flex items-center gap-1">
                    📅 {achievement.date}
                  </span>
                  <span className="text-cyan-400 text-xs flex items-center gap-1">
                    🏛️ {achievement.organization}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal للتكبير */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="max-w-4xl w-full relative">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-10 right-0 text-white text-3xl hover:text-cyan-400 transition"
            >
              ✕
            </button>
            <img
              src={selectedImage}
              alt="Achievement"
              className="w-full rounded-lg"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievements;