'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, CheckCircle2, ShieldCheck, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATION } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl rounded-3xl bg-[#0B1120] border border-slate-700/80 shadow-2xl overflow-hidden z-10 my-8"
        >
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-white">
                  Curriculum Vitae / Resume Preview
                </h3>
                <p className="text-xs text-slate-400">
                  Devi Prasad Gudipally • DevOps & Cloud Engineer
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 text-white font-medium text-xs sm:text-sm flex items-center gap-1.5 shadow-lg shadow-sky-500/20 hover:scale-105 transition-transform"
              >
                <Download className="w-4 h-4" />
                <span>Open Google Drive Resume</span>
              </a>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Styled Resume Sheet */}
          <div className="p-6 sm:p-10 space-y-8 max-h-[75vh] overflow-y-auto bg-slate-950/60 font-sans">
            
            {/* Header info */}
            <div className="pb-6 border-b border-slate-800 space-y-3">
              <h2 className="text-3xl font-heading font-extrabold text-white">
                Devi Prasad Gudipally
              </h2>
              <p className="text-sm font-semibold text-sky-400 uppercase tracking-wide">
                DevOps Engineer | Cloud & Platform Infrastructure | Kubernetes & Terraform Specialist
              </p>

              <div className="flex flex-wrap gap-4 text-xs text-slate-300 pt-2">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-sky-400" />
                  {PERSONAL_INFO.email}
                </span>
                <span className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-purple-400" />
                  {PERSONAL_INFO.location}
                </span>
                <span className="flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-emerald-400" />
                  LinkedIn: g-devi-prasad
                </span>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 border-b border-sky-500/20 pb-1">
                Executive Summary
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {PERSONAL_INFO.about}
              </p>
            </div>

            {/* Professional Experience */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 border-b border-sky-500/20 pb-1">
                Work Experience & Project Engagements
              </h4>

              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="space-y-2">
                  <div className="flex items-baseline justify-between">
                    <h5 className="text-sm sm:text-base font-bold text-white">
                      {exp.role} — <span className="text-slate-300 font-medium">{exp.company}</span>
                    </h5>
                    <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                  </div>

                  <ul className="space-y-1 pl-4 list-disc text-xs text-slate-300 leading-relaxed">
                    {exp.achievements.map((ach, aIdx) => (
                      <li key={aIdx}>{ach}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Education */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 border-b border-sky-500/20 pb-1">
                Academic Degrees & Education
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {EDUCATION.map((ed, idx) => (
                  <div key={idx} className="text-xs text-slate-300">
                    <p className="font-semibold text-white">{ed.degree} in {ed.field}</p>
                    <p className="text-slate-400">{ed.institution} ({ed.location})</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="p-6 border-t border-slate-800 bg-slate-900/60 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Official Resume Document • Google Drive Hosted
            </span>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 text-white font-medium text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-sky-500/20"
            >
              <Download className="w-4 h-4" />
              <span>Open Resume Link</span>
            </a>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
