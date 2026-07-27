import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, CheckCircle2, BookOpen } from 'lucide-react';
import { ScrollReveal } from '../ScrollAnimation/ScrollReveal';
import { EDUCATION } from '../../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative bg-slate-50/60 overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5" /> Academic Qualifications
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Educational <span className="gradient-text">Background</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Solid foundations in commerce, corporate accounting, and specialized venture management.
          </p>
        </ScrollReveal>

        {/* Education Grid Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {EDUCATION.map((edu, index) => (
            <ScrollReveal key={edu.id} delay={index * 0.2}>
              <div className="glass-card glass-card-hover p-8 rounded-3xl border border-slate-200/80 shadow-xl space-y-6 flex flex-col justify-between h-full relative overflow-hidden">
                
                {/* Decorative Background Icon */}
                <GraduationCap className="absolute -right-6 -bottom-6 w-40 h-40 text-blue-500/5 pointer-events-none" />

                <div className="space-y-4">
                  {/* Top Badge & Score */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3.5 py-1 bg-blue-50 text-blue-700 font-bold text-xs rounded-full border border-blue-200">
                      {edu.period}
                    </span>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 font-extrabold text-xs rounded-full border border-emerald-200">
                      <Award className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{edu.scoreLabel}: {edu.score}</span>
                    </div>
                  </div>

                  {/* Degree & Institution */}
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-bold text-slate-900 leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-semibold text-blue-600">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" /> {edu.location}
                    </p>
                  </div>

                  {edu.specialization && (
                    <p className="text-xs font-medium text-slate-600 bg-slate-100/80 p-2.5 rounded-xl">
                      <strong>Focus:</strong> {edu.specialization}
                    </p>
                  )}
                </div>

                {/* Highlights List */}
                <div className="space-y-2.5 pt-4 border-t border-slate-100">
                  <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">Academic Highlights:</p>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {edu.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
};
