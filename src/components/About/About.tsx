import React from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import {
  Target,
  Eye,
  Compass,
  Sparkles,
  CheckCircle,
  Award,
  Building2,
  TrendingUp,
} from 'lucide-react';
import { ScrollReveal } from '../ScrollAnimation/ScrollReveal';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative bg-white overflow-hidden">
      {/* Background Subtle Ambient Meshes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/80 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-50/80 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-widest">
            <Compass className="w-3.5 h-3.5" /> Professional Profile
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Driven by Innovation & <span className="gradient-text">Ecosystem Impact</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Empowering early-stage founders, assessing business viability, and orchestrating incubation operations.
          </p>
        </ScrollReveal>

        {/* Bio & Cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Column: Executive Competency Feature Card */}
          <ScrollReveal direction="right" className="lg:col-span-5">
            <div className="glass-card rounded-[2.5rem] p-8 border border-slate-200/80 shadow-2xl bg-gradient-to-b from-white to-blue-50/30 space-y-6">
              
              {/* Initials Branding Header */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-display font-extrabold text-2xl shadow-xl shadow-blue-500/25">
                  VS
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">VAANMAATHI S</h3>
                  <p className="text-xs text-blue-600 font-semibold">MBA in Innovation & Venture Development</p>
                </div>
              </div>

              {/* Verified Pill */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-blue-50/80 rounded-2xl border border-blue-100 text-xs font-semibold text-blue-900">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-blue-600" /> Incubation Operations Specialist
                </span>
                <span className="text-[10px] bg-blue-600 text-white px-2.5 py-0.5 rounded-full font-bold">
                  Verified
                </span>
              </div>

              {/* Executive Feature Highlights */}
              <div className="space-y-3 pt-2">
                <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Education</p>
                  <p className="text-xs font-bold text-slate-800">Knowledge Institute of Technology (CGPA 8.8)</p>
                  <p className="text-[11px] text-slate-500">MBA in Innovation, Entrepreneurship & Venture Development</p>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Core Exposure</p>
                  <p className="text-xs font-bold text-slate-800">StartupTN Incubation Center</p>
                  <p className="text-[11px] text-slate-500">Feasibility Evaluation, Mentor Coordination & DPIIT Guidance</p>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Analytics Capabilities</p>
                  <p className="text-xs font-bold text-slate-800">Power BI & Business Intelligence</p>
                  <p className="text-[11px] text-slate-500">Market Research, Competitor Benchmarking & Data Transformation</p>
                </div>
              </div>

            </div>
          </ScrollReveal>

          {/* Right Column: Bio Paragraph & Core Values */}
          <ScrollReveal direction="left" className="lg:col-span-7 space-y-8">
            {/* Bio Paragraph */}
            <div className="glass-card p-8 rounded-3xl border border-slate-200/80 shadow-lg space-y-4">
              <h3 className="font-display text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" /> Executive Bio
              </h3>
              <p className="text-slate-700 text-base leading-relaxed">
                {PERSONAL_INFO.shortBio}
              </p>
              <p className="text-slate-600 text-sm leading-relaxed pt-2 border-t border-slate-100">
                Through my hands-on incubation tenure at <strong>StartupTN</strong>, recruitment operations at <strong>Quess Corp</strong>, and healthcare administration at <strong>Gopi Hospital</strong>, I have cultivated a structured approach to problem solving, feasibility evaluation, and cross-functional coordination.
              </p>
            </div>

            {/* Mission, Vision, Objective Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Mission */}
              <div className="glass-card p-6 rounded-3xl border border-slate-200/80 shadow-md hover:border-blue-300 transition-all space-y-3">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl w-fit">
                  <Target className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-slate-900 text-base">Mission</h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {PERSONAL_INFO.mission}
                </p>
              </div>

              {/* Vision */}
              <div className="glass-card p-6 rounded-3xl border border-slate-200/80 shadow-md hover:border-indigo-300 transition-all space-y-3">
                <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl w-fit">
                  <Eye className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-slate-900 text-base">Vision</h4>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {PERSONAL_INFO.vision}
                </p>
              </div>

              {/* Career Objective */}
              <div className="glass-card p-6 rounded-3xl border border-slate-200/80 shadow-md hover:border-emerald-300 transition-all space-y-3">
                <div className="p-3 bg-emerald-100 text-emerald-600 rounded-2xl w-fit">
                  <Compass className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-slate-900 text-base">Career Goal</h4>
                <p className="text-slate-600 text-xs leading-relaxed line-clamp-4">
                  {PERSONAL_INFO.careerObjective}
                </p>
              </div>

            </div>
          </ScrollReveal>

        </div>

        {/* Animated Statistics Banner - HIGH CONTRAST DARK ROYAL BLUE GRADIENT */}
        <ScrollReveal className="rounded-3xl p-8 border border-blue-900/40 shadow-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 text-white relative overflow-hidden">
          {/* Subtle Glow Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.25)_0%,_transparent_70%)] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-2 md:grid-cols-5 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            
            <div className="space-y-1.5 pt-4 md:pt-0">
              <p className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
                <CountUp end={PERSONAL_INFO.stats.yearsLearning} duration={2.5} enableScrollSpy scrollSpyOnce />+
              </p>
              <p className="text-xs uppercase tracking-widest font-extrabold text-blue-400">Years Learning</p>
            </div>

            <div className="space-y-1.5 pt-4 md:pt-0">
              <p className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
                <CountUp end={PERSONAL_INFO.stats.projectsCompleted} duration={2.5} enableScrollSpy scrollSpyOnce />+
              </p>
              <p className="text-xs uppercase tracking-widest font-extrabold text-blue-400">Projects</p>
            </div>

            <div className="space-y-1.5 pt-4 md:pt-0">
              <p className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
                <CountUp end={PERSONAL_INFO.stats.certificationsCount} duration={2.5} enableScrollSpy scrollSpyOnce />
              </p>
              <p className="text-xs uppercase tracking-widest font-extrabold text-blue-400">Certifications</p>
            </div>

            <div className="space-y-1.5 pt-4 md:pt-0">
              <p className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
                <CountUp end={PERSONAL_INFO.stats.internshipsCount} duration={2.5} enableScrollSpy scrollSpyOnce />
              </p>
              <p className="text-xs uppercase tracking-widest font-extrabold text-blue-400">Internships</p>
            </div>

            <div className="space-y-1.5 pt-4 md:pt-0 col-span-2 md:col-span-1">
              <p className="font-display text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md">
                <CountUp end={PERSONAL_INFO.stats.startupsMentored} duration={2.5} enableScrollSpy scrollSpyOnce />+
              </p>
              <p className="text-xs uppercase tracking-widest font-extrabold text-blue-400">Founders Supported</p>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
