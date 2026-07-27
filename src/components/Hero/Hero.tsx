import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Briefcase,
  Send,
  Linkedin,
  Mail,
  Phone,
  Sparkles,
  Award,
  ChevronDown,
  TrendingUp,
  Building2,
  BarChart3,
  CheckCircle,
  Lightbulb,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect logic
  useEffect(() => {
    const currentRole = PERSONAL_INFO.animatedRoles[roleIndex];
    const updateSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.animatedRoles.length);
        }
      }
    }, updateSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-mesh-gradient"
    >
      {/* Floating Decorative Mesh Shapes */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-blue-500/5 via-indigo-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-blue-200/80 shadow-sm text-blue-700 text-xs font-semibold"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Available for Incubation & Venture Roles</span>
            </motion.div>

            {/* Greeting & Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-2"
            >
              <p className="text-lg font-medium text-slate-600 tracking-wide">
                Hello, I'm
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 leading-none">
                VAANMAATHI <span className="gradient-text">S</span>
              </h1>
            </motion.div>

            {/* Typewriter Animated Role Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-10 flex items-center justify-center lg:justify-start"
            >
              <p className="text-xl sm:text-2xl font-bold text-slate-800 flex items-center gap-1.5 font-display">
                <span className="text-blue-600 font-extrabold">▶</span>
                <span>{displayText}</span>
                <span className="w-0.5 h-6 bg-blue-600 animate-pulse ml-0.5" />
              </p>
            </motion.div>

            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-1"
            >
              <p className="text-lg sm:text-xl font-semibold text-slate-700 leading-snug">
                "Building Innovation. Supporting Entrepreneurs. Creating Startup Impact."
              </p>
              <p className="text-sm text-slate-500 max-w-2xl mx-auto lg:mx-0 font-normal pt-2">
                MBA Scholar specializing in Innovation, Entrepreneurship & Venture Development. 
                Bridging strategic research, incubation operations, and founder mentorship.
              </p>
            </motion.div>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-blue-600 text-white font-bold text-sm rounded-2xl shadow-xl shadow-blue-500/25 hover:bg-blue-700 transition-all hover:-translate-y-0.5"
              >
                <FileText className="w-4 h-4" /> Download Resume
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-slate-800 font-bold text-sm rounded-2xl border border-slate-200 shadow-md hover:bg-slate-50 hover:border-slate-300 transition-all hover:-translate-y-0.5"
              >
                <Briefcase className="w-4 h-4 text-blue-600" /> View Projects
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-slate-900 text-white font-bold text-sm rounded-2xl shadow-md hover:bg-slate-800 transition-all hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4 text-blue-400" /> Contact Me
              </a>
            </motion.div>

            {/* Quick Social & Contact Icons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-3 pt-4 border-t border-slate-200/60"
            >
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-2">
                Connect Direct:
              </span>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white border border-slate-200 rounded-xl text-slate-700 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50/50 shadow-sm transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-3 bg-white border border-slate-200 rounded-xl text-slate-700 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50/50 shadow-sm transition-all"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="p-3 bg-white border border-slate-200 rounded-xl text-slate-700 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50/50 shadow-sm transition-all"
                title="Direct Phone Call"
              >
                <Phone className="w-4 h-4" />
              </a>
            </motion.div>

          </div>

          {/* Right Column: Premium Geometric Glassmorphism Executive Card (NO PHOTO) */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-md"
            >
              {/* Outer Decorative Gradient Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600 via-indigo-500 to-blue-300 rounded-[3rem] opacity-25 blur-2xl animate-pulse-glow" />

              {/* Main Executive Glass Card */}
              <div className="relative glass-card rounded-[2.5rem] p-8 border border-white/80 shadow-2xl bg-gradient-to-b from-white/90 to-blue-50/40 space-y-6 overflow-hidden">
                
                {/* Header Badge */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200/60">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-display font-extrabold text-2xl shadow-lg shadow-blue-500/25">
                      VS
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-slate-900 text-lg">VAANMAATHI S</h3>
                      <p className="text-xs text-blue-600 font-semibold">Incubation & Venture Specialist</p>
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                </div>

                {/* Core Focus Badges */}
                <div className="space-y-3">
                  <div className="p-3 bg-white/80 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Incubation Operations</p>
                      <p className="text-xs font-bold text-slate-800">StartupTN Incubation Intern</p>
                    </div>
                  </div>

                  <div className="p-3 bg-white/80 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Academic Distinction</p>
                      <p className="text-xs font-bold text-slate-800">MBA Scholar • CGPA 8.8 / 10</p>
                    </div>
                  </div>

                  <div className="p-3 bg-white/80 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-3">
                    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
                      <BarChart3 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Analytics & Tools</p>
                      <p className="text-xs font-bold text-slate-800">Power BI & Feasibility Modeling</p>
                    </div>
                  </div>
                </div>

                {/* Key Metric Highlights */}
                <div className="pt-2 grid grid-cols-2 gap-3">
                  <div className="p-3 bg-blue-600 text-white rounded-2xl space-y-0.5 shadow-md shadow-blue-500/20">
                    <p className="text-[10px] font-bold text-blue-100 uppercase tracking-wider">Startups Mentored</p>
                    <p className="font-display font-extrabold text-2xl">25+</p>
                  </div>
                  <div className="p-3 bg-slate-900 text-white rounded-2xl space-y-0.5 shadow-md">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Certifications</p>
                    <p className="font-display font-extrabold text-2xl">5 Verified</p>
                  </div>
                </div>

              </div>

              {/* Floating Accent Pill */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-4 glass-card px-4 py-2.5 rounded-2xl shadow-lg border border-white flex items-center gap-2 text-xs font-bold text-blue-900"
              >
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>DPIIT Recognition & Mentor Connect</span>
              </motion.div>
            </motion.div>
          </div>

        </div>

        {/* Scroll Down Indicator */}
        <div className="pt-16 flex justify-center">
          <a
            href="#about"
            className="flex flex-col items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-blue-600 transition-colors group"
          >
            <span>DISCOVER MORE</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};
