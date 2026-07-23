'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Terminal, ArrowUpRight } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-[#050816] overflow-hidden">
      {/* Radial glow background */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs sm:text-sm font-medium"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career Path</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight"
          >
            Work Experience & Track Record
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg font-sans"
          >
            Proven delivery of high-availability cloud infrastructure and CI/CD pipelines.
          </motion.p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-500 via-blue-500 to-purple-600 -translate-x-1/2 shadow-[0_0_12px_rgba(56,189,248,0.5)]" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.2 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Glowing Node Marker */}
                  <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 z-20 w-8 h-8 rounded-full bg-[#050816] border-2 border-sky-400 flex items-center justify-center shadow-lg shadow-sky-500/50">
                    <div className="w-3 h-3 rounded-full bg-sky-400 animate-pulse" />
                  </div>

                  {/* Content Card */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? 'sm:pr-10' : 'sm:pl-10'}`}>
                    <div className="p-6 sm:p-8 rounded-2xl bg-[#0B1120] border border-slate-800/90 hover:border-sky-500/50 transition-all duration-300 shadow-xl group">
                      
                      {/* Badge & Period */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/30">
                          {exp.type}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-slate-400 font-mono">
                          <Calendar className="w-3.5 h-3.5 text-purple-400" />
                          {exp.period}
                        </span>
                      </div>

                      {/* Job Title */}
                      <h3 className="text-xl sm:text-2xl font-heading font-bold text-white group-hover:text-sky-400 transition-colors">
                        {exp.role}
                      </h3>

                      {/* Company Name on its own line */}
                      <div className="text-base font-semibold text-slate-200 mt-1">
                        {exp.company}
                      </div>

                      {/* Project Name on the next line */}
                      <div className="text-sm font-medium text-slate-400 flex items-center gap-2 mt-0.5 mb-4">
                        {exp.projectSubtitle && (
                          <span className="text-sky-400 font-semibold">{exp.projectSubtitle}</span>
                        )}
                        {exp.location && (
                          <>
                            <span className="w-1 h-1 rounded-full bg-slate-600" />
                            <span className="text-slate-400 flex items-center gap-1 text-xs font-normal">
                              <MapPin className="w-3 h-3 text-slate-400" />
                              {exp.location}
                            </span>
                          </>
                        )}
                      </div>

                      {/* Overview paragraph */}
                      {exp.description.map((desc, dIdx) => (
                        <p key={dIdx} className="text-sm text-slate-300 leading-relaxed mb-4">
                          {desc}
                        </p>
                      ))}

                      {/* Achievements List */}
                      <div className="space-y-2 mb-6">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          Key Deliverables & Impact
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((ach, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{ach}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tools Tag Badges */}
                      <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                        {exp.tools.map((tool, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white transition-colors"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
