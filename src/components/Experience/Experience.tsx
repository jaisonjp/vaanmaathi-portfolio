import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight, Sparkles, Building2 } from 'lucide-react';
import { ScrollReveal } from '../ScrollAnimation/ScrollReveal';
import { EXPERIENCES } from '../../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative bg-slate-50/50 overflow-hidden">
      {/* Ambient Decorative Lighting */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-widest">
            <Briefcase className="w-3.5 h-3.5" /> Career Journey
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Proven track record in venture incubation, recruitment operations, and executive administration.
          </p>
        </ScrollReveal>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Central Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-indigo-400 to-slate-200 -translate-x-1/2 hidden sm:block" />
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-indigo-400 to-slate-200 sm:hidden" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <ScrollReveal
                  key={exp.id}
                  direction={isEven ? 'right' : 'left'}
                  delay={index * 0.15}
                  className="relative flex flex-col sm:flex-row items-start"
                >
                  {/* Timeline Pulse Node */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 top-6 w-10 h-10 rounded-full bg-white border-4 border-blue-600 shadow-lg shadow-blue-500/30 flex items-center justify-center z-20">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping" />
                  </div>

                  {/* Experience Card */}
                  <div
                    className={`w-full sm:w-[calc(50%-2.5rem)] ml-14 sm:ml-0 ${
                      isEven ? 'sm:mr-auto sm:text-left' : 'sm:ml-auto sm:text-left'
                    }`}
                  >
                    <div className="glass-card glass-card-hover p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-xl space-y-4">
                      
                      {/* Top Badge & Company */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-display font-bold text-sm flex items-center justify-center shadow-md">
                            {exp.logoText}
                          </div>
                          <div>
                            <h3 className="font-display text-xl font-bold text-slate-900">
                              {exp.company}
                            </h3>
                            <p className="text-xs text-slate-500 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-slate-400" /> {exp.location}
                            </p>
                          </div>
                        </div>

                        <span className={`px-3 py-1 text-[11px] font-bold rounded-full border ${exp.badgeColor}`}>
                          {exp.type}
                        </span>
                      </div>

                      {/* Role & Period */}
                      <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display font-semibold text-blue-600 text-base">
                          {exp.role}
                        </h4>
                        <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium">
                          <Calendar className="w-3.5 h-3.5 text-blue-500" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Key Responsibilities List */}
                      <ul className="space-y-2.5 pt-2 text-slate-700 text-xs sm:text-sm">
                        {exp.description.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skill Tags */}
                      <div className="pt-4 flex flex-wrap gap-1.5 border-t border-slate-100">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 text-[10px] font-semibold bg-slate-100 text-slate-700 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors"
                          >
                            #{skill}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>

                </ScrollReveal>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
