import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Send, Copy, Check, Sparkles, MapPin, MessageSquare } from 'lucide-react';
import { ScrollReveal } from '../ScrollAnimation/ScrollReveal';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { Toast } from '../ui/Toast';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const validate = () => {
    const newErrors: { name?: string; email?: string; message?: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address format';
    }
    if (!formData.message.trim()) newErrors.message = 'Please provide a message details';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setToastMessage('Thank you! Your message has been sent successfully. Vaanmaathi will respond shortly.');
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    }, 1200);
  };

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setToastMessage(`Copied ${fieldName} to clipboard!`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="contact" className="py-24 relative bg-white overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-50/70 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-50/70 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-widest">
            <MessageSquare className="w-3.5 h-3.5" /> Direct Communication
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Interested in collaboration, venture evaluation, or incubation management? Let's connect.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Direct Contact Information Card */}
          <ScrollReveal direction="right" className="lg:col-span-5 space-y-6">
            
            <div className="glass-card p-8 rounded-3xl border border-slate-200/80 shadow-xl space-y-8 bg-gradient-to-b from-white to-blue-50/30">
              
              <div className="space-y-2">
                <span className="px-3 py-1 bg-blue-600 text-white text-[11px] font-bold uppercase tracking-widest rounded-full">
                  Contact Details
                </span>
                <h3 className="font-display text-2xl font-bold text-slate-900 pt-2">
                  VAANMAATHI S
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Coimbatore / Salem, Tamil Nadu, India
                </p>
              </div>

              <div className="space-y-4">
                
                {/* Phone Chip */}
                <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between group hover:border-blue-300 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Phone</p>
                      <a href={`tel:${PERSONAL_INFO.phone}`} className="font-semibold text-slate-900 text-sm hover:text-blue-600">
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'Phone Number')}
                    className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    title="Copy Phone Number"
                  >
                    {copiedField === 'Phone Number' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Email Chip */}
                <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between group hover:border-blue-300 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Email</p>
                      <a href={`mailto:${PERSONAL_INFO.email}`} className="font-semibold text-slate-900 text-xs sm:text-sm hover:text-blue-600">
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'Email')}
                    className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    title="Copy Email"
                  >
                    {copiedField === 'Email' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* LinkedIn Chip */}
                <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between group hover:border-blue-300 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">LinkedIn</p>
                      <a
                        href={PERSONAL_INFO.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-slate-900 text-sm hover:text-blue-600"
                      >
                        {PERSONAL_INFO.linkedinHandle}
                      </a>
                    </div>
                  </div>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </a>
                </div>

              </div>

              <div className="p-4 bg-blue-600/5 rounded-2xl border border-blue-200/60 text-xs text-blue-900 space-y-1">
                <p className="font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Professional Availability
                </p>
                <p className="text-slate-600">
                  Open for full-time startup incubation manager roles, venture analyst positions, and strategic innovation consulting.
                </p>
              </div>

            </div>

          </ScrollReveal>

          {/* Right Column: Interactive Form */}
          <ScrollReveal direction="left" className="lg:col-span-7">
            
            <form
              onSubmit={handleSubmit}
              className="glass-card p-8 rounded-3xl border border-slate-200/80 shadow-xl space-y-6 bg-white"
            >
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-bold text-slate-900">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-slate-500">
                  Fill out the form below to initiate an executive inquiry.
                </p>
              </div>

              {/* Name Input */}
              <div className="space-y-1.5">
                <label htmlFor="name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Rahul Sharma"
                  className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.name
                      ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/20'
                      : 'border-slate-200 focus:border-blue-600 focus:ring-blue-100'
                  }`}
                />
                {errors.name && <p className="text-xs text-rose-600 font-medium">{errors.name}</p>}
              </div>

              {/* Email Input */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. rahul@example.com"
                  className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.email
                      ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/20'
                      : 'border-slate-200 focus:border-blue-600 focus:ring-blue-100'
                  }`}
                />
                {errors.email && <p className="text-xs text-rose-600 font-medium">{errors.email}</p>}
              </div>

              {/* Message Input */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Message <span className="text-rose-500">*</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details regarding incubation, venture development, or mentorship inquiry..."
                  className={`w-full px-4 py-3 bg-slate-50 border rounded-2xl text-slate-900 text-sm focus:outline-none focus:ring-2 transition-all resize-none ${
                    errors.message
                      ? 'border-rose-400 focus:ring-rose-200 bg-rose-50/20'
                      : 'border-slate-200 focus:border-blue-600 focus:ring-blue-100'
                  }`}
                />
                {errors.message && <p className="text-xs text-rose-600 font-medium">{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white font-bold text-sm rounded-2xl shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <span className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>

          </ScrollReveal>

        </div>

      </div>

      <Toast
        isVisible={!!toastMessage}
        message={toastMessage || ''}
        onClose={() => setToastMessage(null)}
      />
    </section>
  );
};
