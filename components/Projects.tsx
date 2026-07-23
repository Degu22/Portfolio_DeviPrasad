'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FolderGit2,
  Github,
  ExternalLink,
  Layers,
  ArrowUpRight,
  Shield,
  Cpu,
  Server,
  Cloud,
  CheckCircle2,
  Target,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-24 relative bg-[#050816] overflow-hidden">
      {/* Background flare */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs sm:text-sm font-medium"
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Engineering Showcase</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight"
          >
            Featured DevOps Projects
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg font-sans"
          >
            Real-world cloud infrastructure blueprints, CI/CD automation pipelines, and monitoring solutions.
          </motion.p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="p-7 rounded-3xl bg-[#0B1120] border border-slate-800/90 hover:border-sky-500/50 transition-all duration-500 group flex flex-col justify-between shadow-xl hover:shadow-glow-cyan relative overflow-hidden"
            >
              {/* Subtle Card Background Glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-sky-500/10 to-purple-500/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

              <div className="relative z-10">
                
                {/* Category & Top Icons */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/30">
                    {project.category}
                  </span>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-sky-500/40 transition-all duration-300"
                      title="GitHub Source Code"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl font-heading font-bold text-white group-hover:text-sky-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-slate-400 mt-1 mb-3 font-mono">
                  {project.subtitle}
                </p>

                {/* Business Purpose One-liner Box */}
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800/80 mb-4 flex items-start gap-2 text-xs text-sky-300 font-sans">
                  <Target className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span><strong>Business Purpose:</strong> {project.businessPurpose}</span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Feature Pills */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.features.map((feat, fIdx) => (
                    <span
                      key={fIdx}
                      className="px-2.5 py-0.5 rounded-lg text-[11px] font-medium bg-slate-900 text-slate-300 border border-slate-800/80 group-hover:border-slate-700 transition-colors"
                    >
                      {feat}
                    </span>
                  ))}
                </div>

              </div>

              {/* Action Buttons Footer */}
              <div className="relative z-10 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors group/btn"
                >
                  <Layers className="w-3.5 h-3.5 text-sky-400 group-hover/btn:rotate-12 transition-transform" />
                  <span>Architecture Blueprint</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white font-medium text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                </a>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Modal Details Component */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
