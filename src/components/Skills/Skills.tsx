import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import {
  Brain,
  BarChart3,
  FileSpreadsheet,
  MessageSquare,
  Lightbulb,
  Compass,
  CheckCircle2,
  Cpu,
  Sparkles,
  Zap,
} from 'lucide-react';
import { ScrollReveal } from '../ScrollAnimation/ScrollReveal';
import { SKILLS } from '../../data/portfolioData';
import { SkillItem } from '../../types';

export const Skills: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'technical' | 'professional'>('all');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5 text-blue-600" />;
      case 'FileSpreadsheet':
        return <FileSpreadsheet className="w-5 h-5 text-emerald-600" />;
      case 'Brain':
        return <Brain className="w-5 h-5 text-indigo-600" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5 text-purple-600" />;
      case 'Lightbulb':
        return <Lightbulb className="w-5 h-5 text-amber-500" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-rose-500" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-blue-600" />;
    }
  };

  const filteredSkills = SKILLS.filter(
    (skill) => activeTab === 'all' || skill.category === activeTab
  );

  return (
    <section id="skills" className="py-24 relative bg-slate-50/60 overflow-hidden">
      {/* Subtle Mesh Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-widest">
            <Cpu className="w-3.5 h-3.5" /> Capabilities & Competencies
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Skills & <span className="gradient-text">Proficiency</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Technical data analytics tools combined with high-impact soft skills for venture acceleration.
          </p>
        </ScrollReveal>

        {/* Filter Tabs */}
        <ScrollReveal className="flex justify-center mb-16">
          <div className="inline-flex p-1.5 bg-white border border-slate-200 rounded-2xl shadow-md gap-1">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-5 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'all'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Skills
            </button>
            <button
              onClick={() => setActiveTab('technical')}
              className={`px-5 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'technical'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Technical Analytics
            </button>
            <button
              onClick={() => setActiveTab('professional')}
              className={`px-5 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'professional'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Professional Competencies
            </button>
          </div>
        </ScrollReveal>

        {/* Circular Progress Bars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSkills.map((skill, index) => {
            const strokeDasharray = 2 * Math.PI * 42; // Radius 42
            const strokeDashoffset = strokeDasharray - (strokeDasharray * skill.proficiency) / 100;

            return (
              <ScrollReveal key={skill.name} delay={index * 0.1}>
                <div className="glass-card glass-card-hover p-6 rounded-3xl border border-slate-200/80 shadow-lg flex flex-col items-center text-center space-y-4 relative group">
                  
                  {/* Category Pill */}
                  <span
                    className={`absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      skill.category === 'technical'
                        ? 'bg-blue-50 text-blue-700 border border-blue-100'
                        : 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                    }`}
                  >
                    {skill.category}
                  </span>

                  {/* SVG Circular Ring Container */}
                  <div className="relative w-32 h-32 flex items-center justify-center my-2">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      {/* Background Circle Track */}
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        className="stroke-slate-100"
                        strokeWidth="8"
                        fill="transparent"
                      />
                      {/* Animated Active Stroke Circle */}
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="42"
                        className="stroke-blue-600 drop-shadow-md"
                        strokeWidth="8"
                        strokeDasharray={strokeDasharray}
                        initial={{ strokeDashoffset: strokeDasharray }}
                        whileInView={{ strokeDashoffset }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: 'easeOut', delay: index * 0.1 }}
                        strokeLinecap="round"
                        fill="transparent"
                      />
                    </svg>

                    {/* Center Icon & Percentage Display */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center space-y-0.5">
                      <div className="p-2 bg-slate-50 rounded-xl shadow-inner group-hover:scale-110 transition-transform">
                        {getIcon(skill.iconName)}
                      </div>
                      <span className="font-display font-extrabold text-base text-slate-900">
                        <CountUp end={skill.proficiency} duration={2} enableScrollSpy scrollSpyOnce />%
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1">
                    <h3 className="font-display font-bold text-slate-900 text-base">
                      {skill.name}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {skill.description}
                    </p>
                  </div>

                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
