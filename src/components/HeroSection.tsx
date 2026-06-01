"use client";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6"
    >
      {/* Floating light orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-cosmic-red/5 rounded-full blur-[100px]"
          animate={{ scale: [1, 1.3, 1], x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cosmic-darkred/10 rounded-full blur-[120px]"
          animate={{ scale: [1.2, 1, 1.2], x: [0, -40, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-48 h-48 bg-cosmic-red/5 rounded-full blur-[80px]"
          animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm text-white/60"
        >
          <span className="w-2 h-2 bg-cosmic-red rounded-full animate-pulse" />
          Powered by Advanced AI
        </motion.div>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
        >
          <span className="block">Transform Photos</span>
          <span className="block">Into <span className="gradient-text neon-text">Masterpieces</span></span>
          <span className="block">With <span className="text-cosmic-red">AI</span></span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Upload, Enhance, Edit and Create Stunning Visuals Using Advanced
          Artificial Intelligence.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#editor"
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255,0,60,0.5)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-cosmic-red text-white font-semibold rounded-full text-lg relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14" />
              </svg>
              Start Editing
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cosmic-darkred to-red-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.a>

          <motion.a
            href="#portfolio"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 glass border border-cosmic-red/20 text-white font-semibold rounded-full text-lg hover:border-cosmic-red/50 transition-colors"
          >
            <span className="flex items-center gap-2">
              Explore Portfolio
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </motion.a>
        </motion.div>

        {/* Animated Camera */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="mt-16 relative inline-block"
        >
          <motion.div
            animate={{ y: [0, -15, 0], rotateY: [0, 5, 0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            {/* Camera SVG */}
            <svg width="200" height="160" viewBox="0 0 200 160" className="drop-shadow-[0_0_40px_rgba(255,0,60,0.3)]">
              {/* Camera body */}
              <rect x="30" y="40" width="140" height="95" rx="12" fill="#1a1a1a" stroke="#ff003c" strokeWidth="1.5" />
              {/* Top bump */}
              <rect x="70" y="25" width="60" height="20" rx="6" fill="#1a1a1a" stroke="#ff003c" strokeWidth="1" />
              {/* Lens outer */}
              <circle cx="100" cy="88" r="35" fill="#0a0a0a" stroke="#ff003c" strokeWidth="1.5" />
              <circle cx="100" cy="88" r="28" fill="#111" stroke="#ff003c" strokeWidth="0.5" opacity="0.5" />
              <circle cx="100" cy="88" r="20" fill="#0a0a0a" stroke="#ff003c" strokeWidth="0.5" opacity="0.3" />
              {/* Lens center with glow */}
              <circle cx="100" cy="88" r="12" fill="url(#lensGlow)" />
              {/* Lens reflection */}
              <ellipse cx="93" cy="80" rx="6" ry="4" fill="rgba(255,255,255,0.1)" />
              {/* Flash */}
              <rect x="138" y="48" width="18" height="10" rx="3" fill="#222" stroke="#ff003c" strokeWidth="0.5" />
              {/* Shutter button */}
              <circle cx="85" cy="32" r="5" fill="#333" stroke="#ff003c" strokeWidth="0.5" />
              {/* Mode dial */}
              <circle cx="145" cy="32" r="7" fill="#222" stroke="#ff003c" strokeWidth="0.5" />
              <defs>
                <radialGradient id="lensGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#ff003c" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#8b0000" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#050505" stopOpacity="0.1" />
                </radialGradient>
              </defs>
            </svg>

            {/* Glowing rings around camera */}
            <motion.div
              className="absolute inset-0 -m-6 rounded-full border border-cosmic-red/20"
              animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-0 -m-12 rounded-full border border-cosmic-red/10"
              animate={{ scale: [1.1, 1, 1.1], opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>

          {/* Red glow beneath */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-16 bg-cosmic-red/10 rounded-full blur-3xl" />
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-white/30 tracking-widest uppercase">Scroll</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
