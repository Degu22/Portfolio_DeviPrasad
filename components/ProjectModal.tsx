'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, ShieldCheck, Cpu, Layers, Server, Cloud, Activity } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl rounded-3xl bg-[#0B1120] border border-slate-700/80 shadow-2xl overflow-hidden z-10 my-8"
        >
          {/* Header */}
          <div className="p-6 sm:p-8 border-b border-slate-800 flex items-start justify-between bg-slate-900/50">
            <div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 text-sky-400 border border-sky-500/30">
                {project.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white mt-2">
                {project.title}
              </h3>
              <p className="text-sm text-slate-400 mt-1">{project.subtitle}</p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 sm:p-8 space-y-8 max-h-[75vh] overflow-y-auto">
            
            {/* Visual Graphic Mockup / SVG Architecture Diagram */}
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />

              <div className="w-full text-center mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-sky-400 flex items-center justify-center gap-1">
                  <Layers className="w-3.5 h-3.5" />
                  System Blueprint Architecture Diagram
                </span>
              </div>

              {/* Dynamic SVG Visual Representation */}
              {project.id === 'aws-three-tier' && (
                <svg className="w-full max-w-xl h-48 sm:h-56" viewBox="0 0 600 200" fill="none">
                  {/* Internet / Route53 & CloudFront */}
                  <rect x="20" y="70" width="100" height="60" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
                  <text x="70" y="98" fill="#38BDF8" fontSize="11" textAnchor="middle" fontWeight="bold">CloudFront CDN</text>
                  <text x="70" y="115" fill="#94A3B8" fontSize="9" textAnchor="middle">& Route53 DNS</text>

                  {/* Arrow 1 */}
                  <line x1="120" y1="100" x2="170" y2="100" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" />

                  {/* Public Subnet / ALB */}
                  <rect x="170" y="50" width="120" height="100" rx="12" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.5" />
                  <text x="230" y="85" fill="#60A5FA" fontSize="11" textAnchor="middle" fontWeight="bold">Public Subnet</text>
                  <text x="230" y="105" fill="#E2E8F0" fontSize="10" textAnchor="middle">App Load Balancer</text>
                  <text x="230" y="122" fill="#94A3B8" fontSize="9" textAnchor="middle">ACM SSL Certificate</text>

                  {/* Arrow 2 */}
                  <line x1="290" y1="100" x2="340" y2="100" stroke="#3B82F6" strokeWidth="2" strokeDasharray="4 4" />

                  {/* Private Subnet / Auto Scaling EC2 */}
                  <rect x="340" y="30" width="130" height="140" rx="12" fill="#0F172A" stroke="#8B5CF6" strokeWidth="1.5" />
                  <text x="405" y="65" fill="#C084FC" fontSize="11" textAnchor="middle" fontWeight="bold">Private App Subnet</text>
                  <rect x="355" y="80" width="100" height="35" rx="6" fill="#1E1B4B" stroke="#8B5CF6" strokeWidth="1" />
                  <text x="405" y="102" fill="#E2E8F0" fontSize="10" textAnchor="middle">Auto Scaling EC2</text>
                  <text x="405" y="145" fill="#94A3B8" fontSize="9" textAnchor="middle">Multi-AZ Deployment</text>

                  {/* Arrow 3 */}
                  <line x1="470" y1="100" x2="510" y2="100" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="4 4" />

                  {/* Database Subnet / Multi-AZ RDS */}
                  <rect x="510" y="60" width="70" height="80" rx="12" fill="#0F172A" stroke="#10B981" strokeWidth="1.5" />
                  <text x="545" y="95" fill="#34D399" fontSize="11" textAnchor="middle" fontWeight="bold">Multi-AZ</text>
                  <text x="545" y="112" fill="#E2E8F0" fontSize="10" textAnchor="middle">RDS DB</text>
                </svg>
              )}

              {project.id === 'kubernetes-eks-deployment' && (
                <svg className="w-full max-w-xl h-48 sm:h-56" viewBox="0 0 600 200" fill="none">
                  {/* Ingress */}
                  <rect x="30" y="60" width="110" height="80" rx="12" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
                  <text x="85" y="95" fill="#38BDF8" fontSize="11" textAnchor="middle" fontWeight="bold">NGINX Ingress</text>
                  <text x="85" y="112" fill="#94A3B8" fontSize="9" textAnchor="middle">Controller</text>

                  <line x1="140" y1="100" x2="190" y2="100" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" />

                  {/* EKS Cluster Node Boundary */}
                  <rect x="190" y="25" width="370" height="150" rx="16" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="6 6" />
                  <text x="375" y="48" fill="#60A5FA" fontSize="12" textAnchor="middle" fontWeight="bold">Amazon EKS Cluster Nodes</text>

                  {/* Pod 1 */}
                  <rect x="210" y="65" width="100" height="90" rx="8" fill="#1E293B" stroke="#8B5CF6" strokeWidth="1" />
                  <text x="260" y="95" fill="#C084FC" fontSize="11" textAnchor="middle" fontWeight="bold">Pod App V1</text>
                  <text x="260" y="112" fill="#94A3B8" fontSize="9" textAnchor="middle">Docker Container</text>
                  <text x="260" y="135" fill="#34D399" fontSize="9" textAnchor="middle">HPA Auto-Scale</text>

                  {/* Pod 2 */}
                  <rect x="325" y="65" width="100" height="90" rx="8" fill="#1E293B" stroke="#8B5CF6" strokeWidth="1" />
                  <text x="375" y="95" fill="#C084FC" fontSize="11" textAnchor="middle" fontWeight="bold">Pod App V2</text>
                  <text x="375" y="112" fill="#94A3B8" fontSize="9" textAnchor="middle">Docker Container</text>
                  <text x="375" y="135" fill="#34D399" fontSize="9" textAnchor="middle">HPA Auto-Scale</text>

                  {/* Helm */}
                  <rect x="440" y="65" width="100" height="90" rx="8" fill="#1E293B" stroke="#38BDF8" strokeWidth="1" />
                  <text x="490" y="95" fill="#38BDF8" fontSize="11" textAnchor="middle" fontWeight="bold">Helm Release</text>
                  <text x="490" y="112" fill="#94A3B8" fontSize="9" textAnchor="middle">Config & Secrets</text>
                </svg>
              )}

              {project.id === 'jenkins-cicd-pipeline' && (
                <svg className="w-full max-w-xl h-48 sm:h-56" viewBox="0 0 600 200" fill="none">
                  {/* GitHub */}
                  <rect x="20" y="70" width="90" height="60" rx="10" fill="#0F172A" stroke="#E2E8F0" strokeWidth="1.5" />
                  <text x="65" y="98" fill="#FFFFFF" fontSize="10" textAnchor="middle" fontWeight="bold">GitHub Push</text>
                  <text x="65" y="114" fill="#94A3B8" fontSize="8" textAnchor="middle">Webhook Trigger</text>

                  <line x1="110" y1="100" x2="150" y2="100" stroke="#38BDF8" strokeWidth="2" />

                  {/* Jenkins */}
                  <rect x="150" y="55" width="110" height="90" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
                  <text x="205" y="85" fill="#38BDF8" fontSize="11" textAnchor="middle" fontWeight="bold">Jenkins Master</text>
                  <text x="205" y="105" fill="#94A3B8" fontSize="9" textAnchor="middle">Declarative Pipeline</text>

                  <line x1="260" y1="100" x2="300" y2="100" stroke="#38BDF8" strokeWidth="2" />

                  {/* SonarQube */}
                  <rect x="300" y="60" width="110" height="80" rx="10" fill="#0F172A" stroke="#3B82F6" strokeWidth="1.5" />
                  <text x="355" y="90" fill="#60A5FA" fontSize="10" textAnchor="middle" fontWeight="bold">SonarQube Gate</text>
                  <text x="355" y="110" fill="#34D399" fontSize="9" textAnchor="middle">Code Pass ✓</text>

                  <line x1="410" y1="100" x2="450" y2="100" stroke="#38BDF8" strokeWidth="2" />

                  {/* Docker & AWS */}
                  <rect x="450" y="55" width="130" height="90" rx="10" fill="#0F172A" stroke="#8B5CF6" strokeWidth="1.5" />
                  <text x="515" y="85" fill="#C084FC" fontSize="11" textAnchor="middle" fontWeight="bold">Docker Push</text>
                  <text x="515" y="105" fill="#E2E8F0" fontSize="9" textAnchor="middle">Deploy to AWS EKS</text>
                </svg>
              )}

              {project.id === 'observability-monitoring-stack' && (
                <svg className="w-full max-w-xl h-48 sm:h-56" viewBox="0 0 600 200" fill="none">
                  {/* Hosts & Pods */}
                  <rect x="30" y="55" width="110" height="90" rx="10" fill="#0F172A" stroke="#94A3B8" strokeWidth="1.5" />
                  <text x="85" y="88" fill="#E2E8F0" fontSize="10" textAnchor="middle" fontWeight="bold">Hosts & Pods</text>
                  <text x="85" y="108" fill="#94A3B8" fontSize="9" textAnchor="middle">Metrics & Logs</text>

                  <line x1="140" y1="100" x2="190" y2="100" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" />

                  {/* Prometheus & CloudWatch */}
                  <rect x="190" y="50" width="140" height="100" rx="10" fill="#0F172A" stroke="#F97316" strokeWidth="1.5" />
                  <text x="260" y="85" fill="#FB923C" fontSize="11" textAnchor="middle" fontWeight="bold">Prometheus Engine</text>
                  <text x="260" y="105" fill="#94A3B8" fontSize="9" textAnchor="middle">& AWS CloudWatch Logs</text>

                  <line x1="330" y1="100" x2="380" y2="100" stroke="#38BDF8" strokeWidth="2" />

                  {/* Grafana & AlertManager */}
                  <rect x="380" y="50" width="180" height="100" rx="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
                  <text x="470" y="85" fill="#38BDF8" fontSize="11" textAnchor="middle" fontWeight="bold">Grafana Dashboards</text>
                  <text x="470" y="108" fill="#F43F5E" fontSize="9" textAnchor="middle">AlertManager Slack Hooks</text>
                </svg>
              )}
            </div>

            {/* Description */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                Detailed Implementation Overview
              </h4>
              <p className="text-slate-300 leading-relaxed text-base">
                {project.description}
              </p>
            </div>

            {/* Features Tags Grid */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                Technologies & Architecture Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.features.map((feat, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-900 text-sky-300 border border-slate-800 flex items-center gap-1.5"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                    {feat}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Stats */}
            {project.stats && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-800">
                {project.stats.map((st, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-center">
                    <span className="text-xl font-bold font-heading text-sky-400 block">{st.value}</span>
                    <span className="text-xs text-slate-400 font-medium">{st.label}</span>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Modal Footer */}
          <div className="p-6 border-t border-slate-800 bg-slate-900/50 flex flex-wrap items-center justify-end gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-[#0B1120] hover:bg-slate-800 border border-slate-700 text-white font-medium text-sm flex items-center gap-2 transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Repository</span>
            </a>

            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-purple-600 text-white font-medium text-sm flex items-center gap-2 shadow-lg shadow-sky-500/20"
            >
              Close Blueprint
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
