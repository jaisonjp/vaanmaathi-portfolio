import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Heart, Linkedin, Mail, Phone, Sparkles } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-12 relative overflow-hidden">
      {/* Subtle Mesh Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-display font-extrabold text-lg shadow-lg">
                VS
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-white">
                VAANMAATHI S
              </span>
            </div>

            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              MBA in Innovation, Entrepreneurship & Venture Development. Dedicated to building startup impact, supporting founders, and advancing innovation ecosystems.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-800 rounded-xl text-slate-300 hover:text-white hover:bg-blue-600 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2.5 bg-slate-800 rounded-xl text-slate-300 hover:text-white hover:bg-blue-600 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="p-2.5 bg-slate-800 rounded-xl text-slate-300 hover:text-white hover:bg-blue-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-300">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-medium">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-slate-400 hover:text-blue-400 transition-colors py-1 flex items-center gap-1"
                >
                  <span className="text-blue-500 font-bold">›</span> {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Incubation Tagline */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-300">
              Venture Focus
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              "Building Innovation. Supporting Entrepreneurs. Creating Startup Impact."
            </p>
            <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700/60 text-[11px] text-blue-300 font-medium">
              StartupTN Incubation Intern • DPIIT Guidance • Power BI Analyst
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} VAANMAATHI S. All rights reserved.
          </p>

          <p className="flex items-center gap-1 text-slate-400">
            Designed with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> using React + TailwindCSS
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-800 rounded-xl hover:bg-blue-600 hover:text-white transition-colors text-slate-300 font-semibold"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
