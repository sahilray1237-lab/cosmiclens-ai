"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";

export default function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setSending(false);
    setSent(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-24 px-6" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-cosmic-red text-sm tracking-widest uppercase font-semibold">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4">
            Contact <span className="gradient-text">Us</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-white/50 max-w-xl mx-auto">
            Have a project in mind? Let&apos;s create something extraordinary together.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-sm text-white/50 mb-2 block">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Your name"
                    className="w-full px-5 py-3.5 glass rounded-xl bg-transparent text-white placeholder:text-white/20 focus:outline-none focus:border-cosmic-red/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm text-white/50 mb-2 block">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="your@email.com"
                    className="w-full px-5 py-3.5 glass rounded-xl bg-transparent text-white placeholder:text-white/20 focus:outline-none focus:border-cosmic-red/50 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-sm text-white/50 mb-2 block">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                  placeholder="Project subject"
                  className="w-full px-5 py-3.5 glass rounded-xl bg-transparent text-white placeholder:text-white/20 focus:outline-none focus:border-cosmic-red/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-sm text-white/50 mb-2 block">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  placeholder="Tell us about your project..."
                  className="w-full px-5 py-3.5 glass rounded-xl bg-transparent text-white placeholder:text-white/20 focus:outline-none focus:border-cosmic-red/50 transition-colors resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(255,0,60,0.3)" }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={sending}
                className="w-full py-4 bg-cosmic-red text-white font-semibold rounded-xl hover:bg-red-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {sending ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : sent ? (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Message Sent!
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            {/* Info cards */}
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                ),
                title: "Email Us",
                info: "hello@cosmiclens.ai",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                ),
                title: "Location",
                info: "San Francisco, CA",
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                ),
                title: "Working Hours",
                info: "Mon - Fri, 9AM - 6PM PST",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 5 }}
                className="glass p-5 rounded-xl flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-cosmic-red/10 border border-cosmic-red/20 flex items-center justify-center text-cosmic-red group-hover:bg-cosmic-red/20 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm text-white/40">{item.title}</p>
                  <p className="font-medium">{item.info}</p>
                </div>
              </motion.div>
            ))}

            {/* Social links */}
            <div className="glass-strong p-6 rounded-2xl">
              <h4 className="font-semibold mb-4">Connect With Us</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { name: "Instagram", handle: "@cosmiclens", color: "from-pink-500 to-purple-600" },
                  { name: "YouTube", handle: "CosmicLens AI", color: "from-red-600 to-red-700" },
                  { name: "GitHub", handle: "cosmiclens", color: "from-gray-600 to-gray-800" },
                  { name: "LinkedIn", handle: "CosmicLens", color: "from-blue-600 to-blue-800" },
                ].map((social) => (
                  <motion.a
                    key={social.name}
                    href="#"
                    whileHover={{ scale: 1.03 }}
                    className="glass p-4 rounded-xl hover:border-cosmic-red/30 transition-all group"
                  >
                    <p className="font-medium text-sm group-hover:text-cosmic-red transition-colors">
                      {social.name}
                    </p>
                    <p className="text-xs text-white/30">{social.handle}</p>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
