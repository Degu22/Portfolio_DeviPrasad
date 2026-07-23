'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Cloud,
  Box,
  GitBranch,
  FileCode,
  Activity,
  Code2,
  Network,
  Terminal,
  Sparkles,
} from 'lucide-react';
import { SKILL_CATEGORIES, SkillCategory } from '../data/portfolioData';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { name: 'All Categories', key: 'all' },
    ...SKILL_CATEGORIES.map((c) => ({ name: c.title, key: c.key })),
  ];

  const filteredCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.key === activeCategory);

  const getCategoryIcon = (key: string) => {
    switch (key) {
      case 'cloud':
        return Cloud;
      case 'containers':
        return Box;
      case 'cicd':
        return GitBranch;
      case 'iac':
        return FileCode;
      case 'monitoring':
        return Activity;
      case 'programming':
        return Code2;
      case 'networking':
        return Network;
      default:
        return Terminal;
    }
  };

  const getLevelBadgeClass = (tag: 'Core' | 'Experienced' | 'Familiar') => {
    switch (tag) {
      case 'Core':
        return 'bg-sky-500/10 text-sky-400 border-sky-500/30 font-semibold';
      case 'Experienced':
        return 'bg-purple-500/10 text-purple-300 border-purple-500/30 font-medium';
      case 'Familiar':
        return 'bg-slate-800/80 text-slate-400 border-slate-700/80 font-normal';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <section id="skills" className="py-24 relative bg-[#050816] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs sm:text-sm font-medium"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight"
          >
            DevOps & Cloud Tech Stack
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg font-sans"
          >
            Core tools, platforms, and technologies applied across cloud automation, CI/CD, and monitoring.
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.key
                  ? 'bg-gradient-to-r from-sky-500 to-purple-600 text-white shadow-lg shadow-sky-500/25 scale-105'
                  : 'bg-[#0B1120] text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category) => {
              const IconComp = getCategoryIcon(category.key);
              return (
                <motion.div
                  key={category.key}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="p-6 rounded-2xl bg-[#0B1120]/90 border border-slate-800/90 backdrop-blur-xl hover:border-sky-500/40 hover:shadow-glow-multi transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    {/* Card Header */}
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800/80">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500/20 to-purple-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-heading font-bold text-white group-hover:text-sky-400 transition-colors">
                        {category.title}
                      </h3>
                    </div>

                    {/* Skill List with Clean Representation Tags */}
                    <div className="space-y-3">
                      {category.skills.map((skill, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 transition-colors"
                        >
                          <span className="text-xs sm:text-sm font-medium text-slate-200 flex items-center gap-1.5">
                            {skill.name}
                            {skill.popular && (
                              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                            )}
                          </span>

                          <span
                            className={`text-[11px] px-2.5 py-0.5 rounded-md border font-sans ${getLevelBadgeClass(
                              skill.levelTag
                            )}`}
                          >
                            {skill.levelTag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
