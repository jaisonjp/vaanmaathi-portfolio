import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, ArrowUpRight, Check, Sparkles, Calendar, Tag, ExternalLink } from 'lucide-react';
import { ScrollReveal } from '../ScrollAnimation/ScrollReveal';
import { PROJECTS } from '../../data/portfolioData';
import { ProjectItem } from '../../types';
import { Modal } from '../ui/Modal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-24 relative bg-white overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-widest">
            <Layers className="w-3.5 h-3.5" /> Capstone & Action Learning
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Strategic business consulting & innovative platform conceptualization.
          </p>
        </ScrollReveal>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PROJECTS.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 0.2}>
              <div
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer glass-card glass-card-hover rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden flex flex-col h-full transition-all duration-500"
              >
                {/* Image Container with Hover Zoom */}
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-blue-700 text-xs font-bold rounded-full shadow-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Top Right Action Button */}
                  <div className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-md rounded-full text-slate-800 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-md">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>

                  {/* Title overlay on image */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs text-blue-300 font-semibold">{project.type}</p>
                    <h3 className="font-display text-2xl font-bold">{project.title}</h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  
                  <div className="space-y-4">
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features List Highlights */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">Key Deliverables:</p>
                      {project.features.slice(0, 3).map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-blue-600 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies Tags */}
                  <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[11px] font-semibold bg-blue-50 text-blue-700 rounded-lg border border-blue-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Details Trigger Link */}
                  <div className="pt-2 text-xs font-bold text-blue-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>View Project Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>

                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Project Case Study Lightbox Modal */}
      {selectedProject && (
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject.title}
          maxWidth="max-w-3xl"
        >
          <div className="space-y-6">
            {/* Modal Hero Banner */}
            <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full mb-2 inline-block">
                  {selectedProject.category}
                </span>
                <h3 className="font-display text-2xl font-bold">{selectedProject.title}</h3>
                <p className="text-xs text-slate-200">{selectedProject.role} • {selectedProject.period}</p>
              </div>
            </div>

            {/* Comprehensive Description */}
            <div className="space-y-3">
              <h4 className="font-display font-bold text-slate-900 text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" /> Executive Overview
              </h4>
              <p className="text-slate-700 text-sm leading-relaxed">
                {selectedProject.fullDescription}
              </p>
            </div>

            {/* Features & Methodologies */}
            <div className="space-y-3">
              <h4 className="font-display font-bold text-slate-900 text-base">Key Execution Highlights:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedProject.features.map((feat, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 rounded-xl border border-slate-200/70 flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                    <Check className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Outcomes */}
            {selectedProject.outcomes && (
              <div className="p-4 bg-blue-50/70 rounded-2xl border border-blue-100 space-y-2">
                <h4 className="font-display font-bold text-blue-900 text-xs uppercase tracking-wider">Quantifiable Outcomes & Impact:</h4>
                <ul className="space-y-1.5 text-xs text-blue-950 font-medium">
                  {selectedProject.outcomes.map((out, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech Stack Chips */}
            <div className="pt-2">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Frameworks & Methodologies Applied:</p>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span key={tech} className="px-3 py-1 bg-slate-100 text-slate-800 text-xs font-semibold rounded-lg">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
