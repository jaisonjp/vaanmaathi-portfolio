import React from 'react';
import { Modal } from './Modal';
import { Download, ExternalLink, FileText, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Official Curriculum Vitae" maxWidth="max-w-4xl">
      <div className="space-y-6">
        {/* Top Control Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 text-sm">Vaanmathi Srinivasan - Resume.pdf</h4>
              <p className="text-xs text-slate-500">ATS-Optimized | Incubation & Venture Specialist Format</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={PERSONAL_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-300 text-slate-700 text-xs font-semibold rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
            >
              <ExternalLink className="w-4 h-4" /> Open New Tab
            </a>
            <a
              href={PERSONAL_INFO.resumePath}
              download="Vaanmathi_Srinivasan_Resume.pdf"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-xs font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20"
            >
              <Download className="w-4 h-4" /> Download PDF
            </a>
          </div>
        </div>

        {/* Highlight Chips */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="flex items-center gap-2 p-3 bg-blue-50/60 rounded-xl text-xs font-medium text-blue-900 border border-blue-100">
            <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <span>MBA CGPA 8.8 / 10</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-indigo-50/60 rounded-xl text-xs font-medium text-indigo-900 border border-indigo-100">
            <CheckCircle className="w-4 h-4 text-indigo-600 flex-shrink-0" />
            <span>StartupTN Incubation Experience</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-emerald-50/60 rounded-xl text-xs font-medium text-emerald-900 border border-emerald-100">
            <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Power BI & Feasibility Analytics</span>
          </div>
        </div>

        {/* Embedded PDF iframe */}
        <div className="w-full h-[60vh] bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-inner">
          <iframe
            src={`${PERSONAL_INFO.resumePath}#toolbar=0`}
            title="VAANMAATHI S Resume"
            className="w-full h-full border-none"
          />
        </div>
      </div>
    </Modal>
  );
};
