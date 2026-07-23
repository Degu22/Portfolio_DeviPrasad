'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  FileText,
  Terminal,
  ShieldCheck,
  Cloud,
  Server,
  Layers,
  Sparkles,
} from 'lucide-react';
import ParticleCanvas from './ParticleCanvas';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenResume?: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const roles = PERSONAL_INFO.roles;

  // Typewriter effect logic for cycling roles
  useEffect(() => {
    const currentRole = roles[roleIndex];

    const typeSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentRole.length) {
        setDisplayedText(currentRole.substring(0, displayedText.length + 1));
      } else if (!isDeleting && displayedText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentRole.substring(0, displayedText.length - 1));
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prevIndex) => (prevIndex + 1) % roles.length);
      }
    }, typeSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, roles]);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-[#050816]"
    >
      {/* Interactive Particle Network Canvas */}
      <ParticleCanvas />

      {/* Ambient Radial Gradient Flares */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-hero-glow pointer-events-none rounded-full blur-3xl opacity-60" />
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          
          {/* Top Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B1120]/90 border border-sky-500/30 backdrop-blur-md shadow-lg shadow-sky-500/10"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
            </span>
            <span className="text-xs sm:text-sm font-medium text-slate-300">
              Available for DevOps & Cloud Architecture Roles
            </span>
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          </motion.div>

          {/* Name & Animated Role Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <h2 className="text-lg sm:text-2xl font-medium text-slate-400 tracking-wide font-sans">
              Hi, I'm{' '}
              <span className="text-white font-semibold underline decoration-sky-500/50 underline-offset-8">
                {PERSONAL_INFO.name}
              </span>
            </h2>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300 tracking-tight leading-tight min-h-[1.2em]">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-blue-500 to-purple-500">
                {displayedText}
              </span>
              <span className="text-sky-400 animate-pulse font-normal">|</span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-xl text-slate-300 max-w-3xl leading-relaxed font-sans"
          >
            {PERSONAL_INFO.bio}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-2"
          >
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 text-white font-medium text-sm sm:text-base shadow-xl shadow-sky-500/25 hover:shadow-sky-500/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 flex items-center gap-2 group"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-[#0B1120] hover:bg-slate-800/80 border border-slate-700/80 text-white font-medium text-sm sm:text-base shadow-lg hover:border-sky-500/50 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-sky-400" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          {/* Social Icons Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="pt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-slate-400"
          >
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-sky-500/50 hover:text-sky-400 hover:scale-110 transition-all duration-300 shadow-md group"
              title="LinkedIn Profile"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]" />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-sky-500/50 hover:text-white hover:scale-110 transition-all duration-300 shadow-md group"
              title="GitHub Profile"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-3 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-sky-500/50 hover:text-sky-400 hover:scale-110 transition-all duration-300 shadow-md group"
              title="Send Email"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 group-hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]" />
            </a>

            <a
              href={`tel:${PERSONAL_INFO.phone}`}
              className="p-3 rounded-xl bg-[#0B1120] border border-slate-800 hover:border-sky-500/50 hover:text-purple-400 hover:scale-110 transition-all duration-300 shadow-md group"
              title="Call Phone"
              aria-label="Phone"
            >
              <Phone className="w-5 h-5 group-hover:drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]" />
            </a>

            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#0B1120] border border-slate-800 text-xs sm:text-sm text-slate-300">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>{PERSONAL_INFO.location}</span>
            </div>
          </motion.div>

          {/* Quick Metrics & Counter Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.0 }}
            className="w-full pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
          >
            {PERSONAL_INFO.stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#0B1120]/80 border border-slate-800/90 backdrop-blur-xl hover:border-sky-500/40 hover:shadow-glow-cyan transition-all duration-300 flex flex-col items-center justify-center space-y-1 group"
              >
                <span className="text-2xl sm:text-3xl font-heading font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-purple-400 group-hover:scale-105 transition-transform">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-slate-400 font-sans font-medium text-center">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
