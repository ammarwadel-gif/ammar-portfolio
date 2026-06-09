"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: "" });

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: '✅ تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.' });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({ type: 'error', message: data.message || '❌ حدث خطأ، حاول مرة أخرى' });
      }
    } catch (error) {
      setStatus({ type: 'error', message: '❌ حدث خطأ في الاتصال بالخادم' });
    } finally {
      setLoading(false);
      setTimeout(() => setStatus({ type: null, message: "" }), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gradient">Contact Me</h2>
          <div className="w-16 h-0.5 bg-linear-to-r from-cyan-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-cyan-500 text-white"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-cyan-500 text-white"
                required
              />
              <textarea
                placeholder="Your Message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-cyan-500 text-white"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 bg-linear-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "جاري الإرسال..." : "Send Message"}
              </button>
              {status.type === 'success' && (
                <p className="text-green-400 text-center text-sm">{status.message}</p>
              )}
              {status.type === 'error' && (
                <p className="text-red-400 text-center text-sm">{status.message}</p>
              )}
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div>
              <h3 className="text-xl font-bold text-cyan-400 mb-3">Contact Info</h3>
              <p className="text-gray-300">📧 ammarwadel@gmail.com</p>
              <p className="text-gray-300">📞 01130122954 / 01557127735</p>
              <p className="text-gray-300">📍 Cairo, Egypt</p>
            </div>
            <div className="pt-4 border-t border-gray-800">
              <h3 className="text-xl font-bold text-cyan-400 mb-3">Social Links</h3>
              <a href="https://www.linkedin.com/in/ammarahmed-d/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition">
                🔗 linkedin.com/in/ammarahmed-d
              </a>
              <a href="https://github.com/ammarwadel-gif" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-cyan-400 transition">
                🐙 github.com/ammarwadel-gif
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
