"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState<any>(null);

  const certificates = [
    {
      id: 1,
      name: "Digital Egypt Cubs Initiative - Nanodegree",
      issuer: "MCIT Egypt & Udacity",
      year: "2025",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.44.09.jpeg",
    },
    {
      id: 2,
      name: "Cisco - Introduction to Modern AI",
      issuer: "Cisco Academy",
      year: "2025",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.44.07 (4).jpeg",
    },
    {
      id: 3,
      name: "Cisco - IT Customer Support Basics",
      issuer: "Cisco Academy",
      year: "2025",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.44.07 (3).jpeg",
    },
    {
      id: 4,
      name: "ISEF - Cairo Science & Engineering Fair",
      issuer: "Future Education Administration",
      year: "2026",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.46.34.jpeg",
    },
    {
      id: 5,
      name: "ISEF - South Sector Certificate",
      issuer: "Cairo Education Directorate",
      year: "2026",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.46.33.jpeg",
    },
    {
      id: 6,
      name: "Advanced Employment Course - Innovative Leadership",
      issuer: "Vital",
      year: "2025",
      score: "92.78%",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.46.35.jpeg",
    },
    {
      id: 7,
      name: "Full Force - Awake Level #9",
      issuer: "Vital",
      year: "2023",
      score: "100%",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.46.37.jpeg",
    },
    {
      id: 8,
      name: "Hunt - Awake Level #8",
      issuer: "Vital",
      year: "2023",
      score: "100%",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.44.07 (2).jpeg",
    },
    {
      id: 9,
      name: "Winning Tactics - Awake Level #7",
      issuer: "Vital",
      year: "2023",
      score: "100%",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.44.07 (1).jpeg",
    },
    {
      id: 10,
      name: "Dig Deeper - Awake Level #6",
      issuer: "Vital",
      year: "2023",
      score: "100%",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.44.08 (2).jpeg",
    },
    {
      id: 11,
      name: "Back Stage - Awake Level #5",
      issuer: "Vital",
      year: "2023",
      score: "80%",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.44.07.jpeg",
    },
    {
      id: 12,
      name: "Success Mix - Awake Level #4",
      issuer: "Vital",
      year: "2023",
      score: "100%",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.44.08 (1).jpeg",
    },
    {
      id: 13,
      name: "Boss Mode - Awake Level #3",
      issuer: "Vital",
      year: "2023",
      score: "80%",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.44.08.jpeg",
    },
    {
      id: 14,
      name: "Another Look - Awake Level #2",
      issuer: "Vital",
      year: "2023",
      score: "100%",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.46.33 (1).jpeg",
    },
    {
      id: 15,
      name: "Game Start - Awake Level #1",
      issuer: "Vital",
      year: "2023",
      score: "75%",
      image: "/images/certificates/WhatsApp Image 2026-06-08 at 22.46.36.jpeg",
    },
  ];

  return (
    <section id="certifications" className="py-20 px-4 bg-gray-900/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">
            Certifications
          </h2>
          <div className="w-16 h-0.5 bg-linear-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
          <p className="text-gray-400 mt-4">
            Professional certifications and training programs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.03 }}
              viewport={{ once: true }}
              onClick={() => setSelectedCert(cert)}
              className="bg-gray-800/50 rounded-xl overflow-hidden border border-gray-700 hover:border-cyan-500/50 transition-all cursor-pointer hover:scale-105"
            >
              <div className="relative h-40 bg-gray-900">
                <img
                  src={cert.image}
                  alt={cert.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x300/1a1a2e/22d3ee?text=Certificate";
                  }}
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-white text-sm mb-1 line-clamp-2">
                  {cert.name}
                </h3>
                <p className="text-cyan-400 text-xs">{cert.issuer}</p>
                {cert.score && (
                  <p className="text-green-400 text-xs mt-1">Score: {cert.score}</p>
                )}
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-500 text-xs">{cert.year}</span>
                  <button className="text-cyan-400 text-xs hover:underline">
                    View →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for viewing certificate */}
      {selectedCert && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div className="max-w-2xl w-full bg-gray-900 rounded-xl overflow-hidden">
            <div className="p-4 flex justify-between items-center border-b border-gray-800">
              <h3 className="text-white font-semibold">{selectedCert.name}</h3>
              <button
                onClick={() => setSelectedCert(null)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>
            <div className="p-4">
              <img
                src={selectedCert.image}
                alt={selectedCert.name}
                className="w-full rounded-lg"
              />
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => setSelectedCert(null)}
                  className="px-4 py-2 bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;