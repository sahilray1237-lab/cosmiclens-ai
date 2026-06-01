"use client";
import { motion } from "framer-motion";

const footerLinks = {
  Product: ["AI Editor", "Photo Enhancement", "Background Removal", "Upscaling"],
  Company: ["About Us", "Careers", "Blog", "Press Kit"],
  Resources: ["Documentation", "API Reference", "Tutorials", "Community"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8 px-6">
      {/* Red glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-cosmic-red/30 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <svg width="32" height="32" viewBox="0 0 40 40">
                <circle cx="20" cy="20" r="18" fill="none" stroke="#ff003c" strokeWidth="2" />
                <circle cx="20" cy="20" r="8" fill="none" stroke="#ff003c" strokeWidth="1.5" />
                <circle cx="20" cy="20" r="3" fill="#ff003c" />
              </svg>
              <span className="text-lg font-bold">
                <span className="gradient-text">Cosmic</span>Lens
                <span className="text-cosmic-red text-xs ml-1">AI</span>
              </span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed mb-4 max-w-sm">
              Transform your photography with cutting-edge AI technology.
              Professional-grade editing tools powered by artificial intelligence.
            </p>
            <div className="flex gap-3">
              {["instagram", "youtube", "github", "linkedin"].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/40 hover:text-cosmic-red transition-colors text-xs uppercase"
                >
                  {social[0].toUpperCase() + social[1]}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold text-sm mb-4 text-white/80">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/30 hover:text-cosmic-red transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            © 2025 CosmicLens AI. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Designed & Built with{" "}
            <span className="text-cosmic-red">♥</span> and AI
          </p>
        </div>
      </div>
    </footer>
  );
}
