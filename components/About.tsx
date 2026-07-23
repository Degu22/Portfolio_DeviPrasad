'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  Cloud,
  Cpu,
  Server,
  Activity,
  Terminal,
  CheckCircle2,
  Lock,
  Globe,
  Award,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function About() {
  const highlights = [
    {
      icon: Cloud,
      title: 'Cloud & Infrastructure as Code',
      description: 'Designing fault-tolerant multi-AZ AWS architectures with modular Terraform HCL scripts and automated state management.',
    },
    {
      icon: Server,
      title: 'Containers & Orchestration',
      description: 'Building microservice container images with Docker and managing auto-scaled Kubernetes (EKS) clusters with Helm charts.',
    },
    {
      icon: Cpu,
      title: 'Automated CI/CD Pipelines',
      description: 'Constructing robust delivery pipelines using Jenkins & GitHub Actions with automated code security (SonarQube) & zero downtime.',
    },
    {
      icon: Activity,
      title: 'Observability & Monitoring',
      description: 'Implementing end-to-end monitoring using Prometheus, Grafana, CloudWatch, and ELK stack for rapid incident response.',
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-[#050816] overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs sm:text-sm font-medium"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>About Me</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight"
          >
            Architecting Resilient Cloud &{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-blue-500 to-purple-500">
              DevOps Automation
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg font-sans"
          >
            Bridging software engineering and reliable cloud operations with automation-first principles.
          </motion.p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Profile Image Avatar with Animated Glowing Border */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-80 h-96 sm:w-96 sm:h-[420px]">
              {/* Outer Animated Multi-Color Rotating Gradient Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 opacity-80 blur-lg group-hover:opacity-100 group-hover:blur-xl transition duration-1000 group-hover:duration-200 animate-spin-slow" />
              
              {/* Inner Card Container */}
              <div className="relative w-full h-full rounded-3xl bg-[#0B1120] border border-slate-800 p-2.5 flex flex-col items-center justify-between overflow-hidden shadow-2xl">
                
                {/* Real High-Resolution Portrait Photo */}
                <div className="relative w-full h-[320px] sm:h-[340px] rounded-2xl overflow-hidden border border-slate-800/80 shadow-inner group-hover:scale-[1.02] transition-transform duration-500">
                  <Image
                    src="/profile-new.jpg"
                    alt="Devi Prasad Gudipally"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-top"
                  />
                  {/* Subtle Image Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-transparent to-transparent opacity-60" />
                </div>

                {/* Footer Caption inside card */}
                <div className="w-full pt-2.5 pb-1 px-3 flex items-center justify-between text-xs text-slate-300">
                  <div className="flex flex-col">
                    <span className="font-heading font-bold text-sm text-white">
                      Devi Prasad Gudipally
                    </span>
                    <span className="text-[11px] text-sky-400 font-medium">
                      DevOps & Cloud Engineer
                    </span>
                  </div>

                  <span className="flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Available
                  </span>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Text Description & Highlights Grid */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-heading font-semibold text-white">
                DevOps & Cloud Engineer with 2+ Years of Production Experience
              </h3>
              <p className="text-slate-300 leading-relaxed font-sans text-base sm:text-lg">
                I specialize in architecting, automating, and maintaining highly available cloud infrastructure. With expertise across <strong className="text-sky-400 font-semibold">AWS, Terraform, Docker, Kubernetes, Jenkins, GitHub Actions, Ansible, and Prometheus/Grafana</strong>, I empower engineering teams to deliver software rapidly and securely.
              </p>
              <p className="text-slate-400 leading-relaxed font-sans text-base">
                Holding a Master's degree in Telecommunication Systems from Blekinge Institute of Technology (Sweden) and hands-on experience at EXNER Technologies, I approach platform engineering with a rigorous, analytical, and reliability-driven mindset.
              </p>
            </motion.div>

            {/* Competency Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="p-5 rounded-2xl bg-[#0B1120] border border-slate-800/80 hover:border-sky-500/40 hover:bg-[#0E1628] transition-all duration-300 group shadow-md"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 mb-3 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-heading font-semibold text-white group-hover:text-sky-400 transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
