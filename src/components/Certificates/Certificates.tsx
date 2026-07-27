import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, CheckCircle, ShieldCheck, Sparkles, BookOpen } from 'lucide-react';
import { ScrollReveal } from '../ScrollAnimation/ScrollReveal';
import { CERTIFICATIONS } from '../../data/portfolioData';
import { CertificateItem } from '../../types';
import { Modal } from '../ui/Modal';

export const Certificates: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const getIssuerBadgeColor = (issuer: string) => {
    switch (issuer) {
      case 'NPTEL':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'HP':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      case 'Coursera':
        return 'bg-indigo-50 text-indigo-800 border-indigo-200';
      case 'Udemy':
        return 'bg-purple-50 text-purple-800 border-purple-200';
      default:
        return 'bg-slate-50 text-slate-800 border-slate-200';
    }
  };

  return (
    <section id="certificates" className="py-24 relative bg-white overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-widest">
            <Award className="w-3.5 h-3.5" /> Professional Credentials
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Verified <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Continuous learning across change management, social entrepreneurship, sales, and commercialization.
          </p>
        </ScrollReveal>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {CERTIFICATIONS.map((cert, index) => (
            <ScrollReveal key={cert.id} delay={index * 0.15}>
              <div
                onClick={() => setSelectedCert(cert)}
                className="group cursor-pointer glass-card glass-card-hover p-6 rounded-3xl border border-slate-200/80 shadow-lg flex flex-col justify-between h-full space-y-6 transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Top Issuer Badge */}
                  <div className="flex items-center justify-between">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full border ${getIssuerBadgeColor(cert.issuer)}`}>
                      {cert.issuer} Certification
                    </span>
                    <ShieldCheck className="w-5 h-5 text-blue-600" />
                  </div>

                  {/* Title & Platform */}
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Issued by {cert.platform}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                    {cert.description}
                  </p>
                </div>

                {/* Skill Chips & Trigger CTA */}
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.slice(0, 3).map((skill) => (
                      <span key={skill} className="px-2 py-0.5 text-[10px] font-medium bg-slate-100 text-slate-700 rounded-md">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs font-bold text-blue-600 pt-1 group-hover:translate-x-1 transition-transform">
                    <span>View Credential Details</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Certificate Modal View */}
      {selectedCert && (
        <Modal
          isOpen={!!selectedCert}
          onClose={() => setSelectedCert(null)}
          title={selectedCert.title}
          maxWidth="max-w-2xl"
        >
          <div className="space-y-6">
            <div className="p-6 bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white">
                  {selectedCert.issuer} Certified
                </span>
                <ShieldCheck className="w-6 h-6 text-blue-200" />
              </div>
              <h3 className="font-display text-2xl font-bold">{selectedCert.title}</h3>
              <p className="text-xs text-blue-100">{selectedCert.platform}</p>
            </div>

            <div className="space-y-3">
              <h4 className="font-display font-bold text-slate-900 text-sm">Course Overview & Learning Outcomes:</h4>
              <p className="text-slate-700 text-sm leading-relaxed">
                {selectedCert.description}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-display font-bold text-slate-900 text-xs uppercase tracking-wider">Key Skills Certified:</h4>
              <div className="flex flex-wrap gap-2">
                {selectedCert.skills.map((skill) => (
                  <div key={skill} className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-800 text-xs font-semibold rounded-xl border border-blue-100">
                    <CheckCircle className="w-3.5 h-3.5 text-blue-600" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
