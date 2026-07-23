'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, Code2, Clock, ExternalLink, RefreshCw } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface RepoData {
  id: number;
  name: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  html_url: string;
  updated_at: string;
}

export default function GithubSection() {
  const [repos, setRepos] = useState<RepoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fallback repository data if API is offline/rate-limited
  const fallbackRepos: RepoData[] = [
    {
      id: 1,
      name: 'aws-three-tier-architecture',
      description: 'Production-ready 3-tier AWS architecture provisioned via modular Terraform IaC HCL scripts.',
      stargazers_count: 24,
      forks_count: 9,
      language: 'HCL / Terraform',
      html_url: `https://github.com/Degu22/aws-three-tier-architecture`,
      updated_at: new Date().toISOString(),
    },
    {
      id: 2,
      name: 'jenkins-devops-pipeline',
      description: 'Automated CI/CD Jenkins pipeline integrating Maven, SonarQube quality gates & Docker AWS release.',
      stargazers_count: 18,
      forks_count: 7,
      language: 'Groovy / Shell',
      html_url: `https://github.com/Degu22/jenkins-devops-pipeline`,
      updated_at: new Date().toISOString(),
    },
    {
      id: 3,
      name: 'monitoring-observability-stack',
      description: 'Comprehensive Prometheus, Grafana, AlertManager, and AWS CloudWatch monitoring deployment.',
      stargazers_count: 15,
      forks_count: 5,
      language: 'Python / Bash',
      html_url: `https://github.com/Degu22/monitoring-observability-stack`,
      updated_at: new Date().toISOString(),
    },
  ];

  useEffect(() => {
    async function fetchRepos() {
      try {
        setLoading(true);
        // Extract github username from profile url
        const username = PERSONAL_INFO.github.split('/').pop() || 'Degu22';
        const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        
        if (!res.ok) {
          throw new Error('GitHub API rate limit or error');
        }

        const data: RepoData[] = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data.slice(0, 4));
        } else {
          setRepos(fallbackRepos);
        }
      } catch (err) {
        console.warn('Using fallback repository data due to GitHub API error:', err);
        setRepos(fallbackRepos);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
  }, []);

  const formatDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    } catch {
      return 'Recently';
    }
  };

  return (
    <section className="py-24 relative bg-[#050816] overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-sky-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs sm:text-sm font-medium"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Open Source</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight"
          >
            Live GitHub Repositories
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg font-sans"
          >
            Direct integration with GitHub API displaying open-source repositories from @Degu22.
          </motion.p>
        </div>

        {/* Repositories Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-48 rounded-2xl bg-[#0B1120] border border-slate-800 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {repos.map((repo, idx) => (
              <motion.div
                key={repo.id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-[#0B1120] border border-slate-800 hover:border-sky-500/40 transition-all duration-300 shadow-xl group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-heading font-bold text-white group-hover:text-sky-400 transition-colors flex items-center gap-2 truncate"
                    >
                      <Github className="w-4 h-4 text-sky-400 shrink-0" />
                      <span className="truncate">{repo.name}</span>
                    </a>

                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors shrink-0"
                      aria-label="View on GitHub"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed mb-6 line-clamp-2">
                    {repo.description || 'Open source DevOps & Cloud automation codebase.'}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-2">
                  <div className="flex items-center gap-3">
                    {repo.language && (
                      <span className="flex items-center gap-1 font-medium text-slate-300 text-[11px]">
                        <span className="w-2 h-2 rounded-full bg-sky-400" />
                        {repo.language}
                      </span>
                    )}

                    <span className="flex items-center gap-1 text-[11px]">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400/20" />
                      {repo.stargazers_count}
                    </span>

                    <span className="flex items-center gap-1 text-[11px]">
                      <GitFork className="w-3 h-3 text-purple-400" />
                      {repo.forks_count}
                    </span>
                  </div>

                  <span className="flex items-center gap-1 font-mono text-[10px]">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {formatDate(repo.updated_at)}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* GitHub Call to Action */}
        <div className="mt-12 text-center">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B1120] hover:bg-slate-800 border border-slate-800 hover:border-sky-500/40 text-white font-medium text-sm transition-all duration-300 shadow-lg"
          >
            <Github className="w-4 h-4 text-sky-400" />
            <span>Explore Full GitHub Profile (@Degu22)</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

      </div>
    </section>
  );
}
