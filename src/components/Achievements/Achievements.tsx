import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Globe, Sparkles, Award, MapPin, Calendar } from 'lucide-react';
import { ScrollReveal } from '../ScrollAnimation/ScrollReveal';
import { ACHIEVEMENTS } from '../../data/portfolioData';

export const Achievements: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe':
        return <Globe className="w-6 h-6 text-blue-600" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-amber-500" />;
      case 'Award':
        return <Award className="w-6 h-6 text-indigo-600" />;
      default:
        return <Trophy className="w-6 h-6 text-emerald-600" />;
    }
  };

  return (
    <section id="achievements" className="py-24 relative bg-white overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-indigo-50/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-widest">
            <Trophy className="w-3.5 h-3.5" /> Recognitions & Ecosystem Summits
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Key <span className="gradient-text">Participations</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Active delegate at major regional & national startup conclaves, summits, and policy forums.
          </p>
        </ScrollReveal>

        {/* Achievement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {ACHIEVEMENTS.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 0.15}>
              <div className="glass-card glass-card-hover p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-lg space-y-4 flex flex-col justify-between h-full group">
                
                <div className="space-y-3">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-slate-50 rounded-2xl group-hover:scale-110 transition-transform shadow-inner">
                      {getIcon(item.icon)}
                    </div>
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-bold rounded-full border border-blue-100">
                      {item.tag}
                    </span>
                  </div>

                  {/* Title & Organizer */}
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs font-semibold text-blue-600">
                      {item.organizer}
                    </p>
                    {item.location && (
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-slate-400" /> {item.location}
                      </p>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Footer Date */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> Event Year: {item.date}
                  </span>
                  <span className="text-blue-600 font-bold text-[11px] group-hover:translate-x-1 transition-transform">
                    Official Participant →
                  </span>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
};
