import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Filter, Maximize2, Calendar, MapPin, Sparkles, Upload } from 'lucide-react';
import { ScrollReveal } from '../ScrollAnimation/ScrollReveal';
import { GALLERY_ITEMS } from '../../data/portfolioData';
import { GalleryItem } from '../../types';
import { Modal } from '../ui/Modal';

const CATEGORIES = [
  'All',
  'Internship',
  'Events',
  'Startup Meetups',
  'Summits',
  'Certificates',
  'Mentoring Sessions',
] as const;

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="gallery" className="py-24 relative bg-slate-50/50 overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-widest">
            <Camera className="w-3.5 h-3.5" /> Visual Highlights
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Ecosystem <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Snapshots from incubator events, summit delegations, founder mentorship, and field research.
          </p>
        </ScrollReveal>

        {/* Category Filters */}
        <ScrollReveal className="flex justify-center mb-12 overflow-x-auto pb-2">
          <div className="inline-flex p-1.5 bg-white border border-slate-200 rounded-2xl shadow-md gap-1 min-w-max">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Gallery Media Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedImage(item)}
                className="group cursor-pointer glass-card glass-card-hover rounded-3xl border border-slate-200/80 shadow-lg overflow-hidden flex flex-col justify-between"
              >
                {/* Media Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-blue-700 text-xs font-bold rounded-full shadow-md">
                      {item.category}
                    </span>
                  </div>

                  {/* Zoom Icon */}
                  <div className="absolute top-4 right-4 p-2.5 bg-white/90 backdrop-blur-md rounded-full text-slate-800 group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-md">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  {/* Title overlay */}
                  <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                    <p className="text-xs text-blue-300 font-medium">{item.date}</p>
                    <h3 className="font-display text-lg font-bold">{item.title}</h3>
                  </div>
                </div>

                {/* Description */}
                <div className="p-4 bg-white space-y-2">
                  <p className="text-slate-600 text-xs line-clamp-2">
                    {item.description}
                  </p>
                  {item.location && (
                    <p className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" /> {item.location}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Future Media Upload Placeholder Notice */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100/80 rounded-2xl border border-slate-200 text-slate-500 text-xs font-medium">
            <Upload className="w-4 h-4 text-blue-600" />
            <span>Ready for dynamic media uploads & event photo integrations</span>
          </div>
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <Modal
          isOpen={!!selectedImage}
          onClose={() => setSelectedImage(null)}
          title={selectedImage.title}
          maxWidth="max-w-4xl"
        >
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden aspect-[16/9] bg-slate-900 border border-slate-200">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="px-3 py-1 bg-blue-600 text-white font-bold text-xs rounded-full">
                  {selectedImage.category}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {selectedImage.date} {selectedImage.location ? `• ${selectedImage.location}` : ''}
                </span>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};
