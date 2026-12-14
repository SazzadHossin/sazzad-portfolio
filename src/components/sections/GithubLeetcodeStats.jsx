import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fallbackGithubStats, fallbackLeetcodeStats } from '../../data/portfolioData';
import { FaGithub, FaChartLine, FaExternalLinkAlt } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const LANGUAGE_COLORS = {
  JavaScript: '#eab308',
  TypeScript: '#3b82f6',
  Python: '#3776ab',
  PHP: '#6366f1',
  Java: '#ea580c',
  Dart: '#0284c7',
  HTML: '#e34f26',
  CSS: '#2563eb',
  'C++': '#00599c',
  C: '#64748b'
};

export const GithubLeetcodeStats = () => {
  const [ghStats, setGhStats] = useState(fallbackGithubStats);
  const [lcStats, setLcStats] = useState(fallbackLeetcodeStats);

  // Fetch Live GitHub User + Repos Data
  useEffect(() => {
    async function fetchGitHubData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/SazzadHossin'),
          fetch('https://api.github.com/users/SazzadHossin/repos?per_page=100')
        ]);

        let nextStats = {};

        if (userRes.ok) {
          const userData = await userRes.json();
          nextStats = {
            ...nextStats,
            username: userData.login || 'SazzadHossin',
            publicRepos: userData.public_repos ?? null,
            followers: userData.followers ?? null,
            following: userData.following ?? null
          };
        }

        if (reposRes.ok) {
          const repos = await reposRes.json();
          if (Array.isArray(repos)) {
            const starsEarned = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
            const langCounts = {};
            repos.forEach((repo) => {
              if (repo.language) {
                langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
              }
            });
            const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0);
            const topLanguages = totalLangRepos > 0
              ? Object.entries(langCounts)
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 4)
                  .map(([name, count]) => ({
                    name,
                    percentage: Math.round((count / totalLangRepos) * 100),
                    color: LANGUAGE_COLORS[name] || '#64748b'
                  }))
              : [];

            nextStats = {
              ...nextStats,
              starsEarned,
              topLanguages
            };
          }
        }

        if (Object.keys(nextStats).length > 0) {
          setGhStats(prev => ({ ...prev, ...nextStats }));
        }
      } catch (err) {
        console.warn('GitHub live fetch unavailable:', err);
      }
    }

    fetchGitHubData();
  }, []);

  // Fetch Live LeetCode Data
  useEffect(() => {
    async function fetchLeetCodeData() {
      const endpoints = [
        'https://leetcode-stats-api.herokuapp.com/Sazzad_Hossin',
        'https://leetcode-api-faisalshohag.vercel.app/Sazzad_Hossin'
      ];

      for (const url of endpoints) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const data = await res.json();
          if (data && (data.status === 'success' || typeof data.totalSolved === 'number')) {
            setLcStats(prev => ({
              ...prev,
              totalSolved: data.totalSolved ?? prev.totalSolved,
              easySolved: data.easySolved ?? prev.easySolved,
              mediumSolved: data.mediumSolved ?? prev.mediumSolved,
              hardSolved: data.hardSolved ?? prev.hardSolved,
              acceptanceRate: data.acceptanceRate ? `${data.acceptanceRate}%` : prev.acceptanceRate,
              ranking: data.ranking ? `#${data.ranking.toLocaleString()}` : prev.ranking
            }));
            return;
          }
        } catch (err) {
          console.warn(`LeetCode endpoint unavailable (${url}):`, err);
        }
      }
    }

    fetchLeetCodeData();
  }, []);

  const hasLiveLeetCode = typeof lcStats.totalSolved === 'number';

  return (
    <section id="telemetry" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10 bg-slate-100/70 dark:bg-slate-950/40 transition-colors">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-600 dark:text-brand-400 mb-3 shadow-glow">
            <FaChartLine className="w-3.5 h-3.5" />
            <span>LIVE DEVELOPER TELEMETRY</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-slate-100 tracking-tight">
            GitHub &amp; <span className="text-gradient">LeetCode Activity</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mt-3">
            Live open-source repositories, contribution heatmap, and algorithmic problem-solving profile.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* GitHub Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-900 dark:text-white">
                    <FaGithub className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">GitHub Profile Summary</h3>
                    <a
                      href="https://github.com/SazzadHossin"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-brand-600 dark:text-brand-400 hover:underline font-mono"
                    >
                      @{ghStats.username}
                    </a>
                  </div>
                </div>

                <a
                  href="https://github.com/SazzadHossin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-700 dark:text-brand-300 border border-brand-500/20 hover:bg-brand-500/20 transition-colors"
                >
                  <span>Live Profile</span>
                  <FaExternalLinkAlt className="w-2.5 h-2.5" />
                </a>
              </div>

              {/* 4 Stat Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div className="glass-panel p-3 rounded-xl text-center border border-slate-200 dark:border-slate-800">
                  <span className="text-lg font-heading font-extrabold text-slate-900 dark:text-white block">
                    {ghStats.publicRepos ?? '—'}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Public Repos</span>
                </div>
                <div className="glass-panel p-3 rounded-xl text-center border border-slate-200 dark:border-slate-800">
                  <span className="text-lg font-heading font-extrabold text-gradient block">
                    {ghStats.followers ?? '—'}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Followers</span>
                </div>
                <div className="glass-panel p-3 rounded-xl text-center border border-slate-200 dark:border-slate-800">
                  <span className="text-lg font-heading font-extrabold text-indigo-600 dark:text-indigo-400 block">
                    {ghStats.following ?? '—'}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Following</span>
                </div>
                <div className="glass-panel p-3 rounded-xl text-center border border-slate-200 dark:border-slate-800">
                  <span className="text-lg font-heading font-extrabold text-amber-600 dark:text-amber-400 block">
                    {ghStats.starsEarned ?? '—'}
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold">Stars Earned</span>
                </div>
              </div>

              {/* Live GitHub Contribution Heatmap Widget */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-3">
                  <span className="font-medium">GitHub Contribution Graph</span>
                  <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">Live Contribution Feed</span>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto flex justify-center bg-white dark:bg-slate-950/60">
                  <img
                    src="https://ghchart.rshah.org/3b82f6/SazzadHossin"
                    alt="SazzadHossin's GitHub Contribution Chart"
                    className="w-full max-w-full rounded"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Top languages bar */}
            <div>
              {ghStats.topLanguages.length > 0 && (
                <>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-2">Repository Language Breakdown</span>
                  <div className="w-full h-2.5 rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 mb-2">
                    {ghStats.topLanguages.map((lang) => (
                      <div
                        key={lang.name}
                        style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                        title={`${lang.name}: ${lang.percentage}%`}
                      />
                    ))}
                  </div>
                </>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 dark:text-slate-400 pt-2">
                <div className="flex flex-wrap gap-3">
                  {ghStats.topLanguages.map((lang) => (
                    <div key={lang.name} className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lang.color }} />
                      <span>{lang.name} ({lang.percentage}%)</span>
                    </div>
                  ))}
                </div>
                <a
                  href="https://github.com/SazzadHossin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-600 dark:text-brand-400 hover:underline font-semibold ml-auto"
                >
                  View GitHub Profile →
                </a>
              </div>
            </div>

          </motion.div>

          {/* LeetCode Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                    <SiLeetcode className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">LeetCode Profile</h3>
                    <a
                      href="https://leetcode.com/u/Sazzad_Hossin/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-amber-600 dark:text-amber-400 hover:underline font-mono"
                    >
                      @{lcStats.username}
                    </a>
                  </div>
                </div>

                {lcStats.ranking && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
                    {lcStats.ranking}
                  </span>
                )}
              </div>

              {hasLiveLeetCode ? (
                <>
                  {/* Central Solved & Acceptance */}
                  <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-around mb-6 text-center">
                    <div>
                      <span className="text-3xl font-heading font-extrabold text-gradient block">{lcStats.totalSolved}</span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Solved</span>
                    </div>
                    <div className="w-px h-12 bg-slate-200 dark:bg-slate-800" />
                    <div>
                      <span className="text-2xl font-heading font-extrabold text-emerald-600 dark:text-emerald-400 block">
                        {lcStats.acceptanceRate || '—'}
                      </span>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Acceptance</span>
                    </div>
                  </div>

                  {/* Difficulty Breakdown Bars */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1">
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Easy</span>
                        <span className="text-slate-700 dark:text-slate-300 font-mono">{lcStats.easySolved ?? 0} Solved</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-300/60 dark:border-slate-800">
                        <div className="h-full bg-emerald-500 dark:bg-emerald-400 rounded-full" style={{ width: `${Math.min(100, ((lcStats.easySolved || 0) / 150) * 100)}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1">
                        <span className="text-amber-600 dark:text-amber-400 font-semibold">Medium</span>
                        <span className="text-slate-700 dark:text-slate-300 font-mono">{lcStats.mediumSolved ?? 0} Solved</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-300/60 dark:border-slate-800">
                        <div className="h-full bg-amber-500 dark:bg-amber-400 rounded-full" style={{ width: `${Math.min(100, ((lcStats.mediumSolved || 0) / 100) * 100)}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1">
                        <span className="text-rose-600 dark:text-rose-400 font-semibold">Hard</span>
                        <span className="text-slate-700 dark:text-slate-300 font-mono">{lcStats.hardSolved ?? 0} Solved</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-300/60 dark:border-slate-800">
                        <div className="h-full bg-rose-500 dark:bg-rose-400 rounded-full" style={{ width: `${Math.min(100, ((lcStats.hardSolved || 0) / 40) * 100)}%` }} />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-6 rounded-2xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-center my-6 space-y-2">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Data Structures &amp; Algorithms Practice
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Solving algorithmic problems in Python, Java, and C++ on LeetCode. View live submissions and profile activity directly on LeetCode.
                  </p>
                </div>
              )}
            </div>

            {/* LeetCode link */}
            <a
              href="https://leetcode.com/u/Sazzad_Hossin/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl glass-panel hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white font-medium text-xs border border-slate-200 dark:border-slate-700 transition-colors"
            >
              <SiLeetcode className="w-4 h-4 text-amber-500" />
              <span>View LeetCode Profile</span>
            </a>

          </motion.div>

        </div>

      </div>
    </section>
  );
};
