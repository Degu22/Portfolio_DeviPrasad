'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Globe, CheckCircle } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function EducationCertifications() {
  return (
    <section id="education" className="py-24 relative bg-[#050816] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Education Section */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs sm:text-sm font-medium"
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Academic Foundation</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight"
            >
              Education & Engineering Degrees
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-base sm:text-lg font-sans"
            >
              Academic background in Telecommunication Systems and Electronics Engineering.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="p-8 rounded-3xl bg-[#0B1120] border border-slate-800 hover:border-purple-500/50 transition-all duration-300 shadow-xl group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <span className="flex items-center gap-1 text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                      <Globe className="w-3 h-3 text-sky-400" />
                      {edu.location}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white group-hover:text-purple-400 transition-colors">
                    {edu.degree} in {edu.field}
                  </h3>
                  <p className="text-base font-semibold text-slate-300 mt-1 mb-4">
                    {edu.institution}
                  </p>

                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {edu.description}
                  </p>
                </div>

                {edu.highlights && (
                  <div className="pt-4 border-t border-slate-800/80 space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                      Core Areas of Study
                    </span>
                    <div className="space-y-1.5">
                      {edu.highlights.map((hl, hIdx) => (
                        <div key={hIdx} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
