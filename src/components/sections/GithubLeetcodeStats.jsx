import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { fallbackGithubStats, fallbackLeetcodeStats } from '../../data/portfolioData';
import { FaGithub, FaUsers, FaStar, FaChartLine, FaCheckCircle, FaFire, FaGlobe, FaCodeBranch } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

export const GithubLeetcodeStats = () => {
  const [ghStats, setGhStats] = useState(fallbackGithubStats);
  const [lcStats, setLcStats] = useState(fallbackLeetcodeStats);

  // Fetch Live GitHub Data
  useEffect(() => {
    async function fetchGitHubData() {
      try {
        const res = await fetch('https://api.github.com/users/SazzadHossin');
        if (res.ok) {
          const data = await res.json();
          setGhStats(prev => ({
            ...prev,
            username: data.login || 'SazzadHossin',
            publicRepos: data.public_repos ?? prev.publicRepos,
            followers: data.followers ?? prev.followers,
            following: data.following ?? prev.following,
          }));
        }
      } catch (err) {
        console.warn("Using GitHub fallback data:", err);
      }
    }

    fetchGitHubData();
  }, []);

  // Fetch Live LeetCode Data
  useEffect(() => {
    async function fetchLeetCodeData() {
      try {
        const res = await fetch('https://leetcode-stats-api.herokuapp.com/Sazzad_Hossin');
        if (res.ok) {
          const data = await res.json();
          if (data.status === 'success') {
            setLcStats(prev => ({
              ...prev,
              totalSolved: data.totalSolved ?? prev.totalSolved,
              easySolved: data.easySolved ?? prev.easySolved,
              mediumSolved: data.mediumSolved ?? prev.mediumSolved,
              hardSolved: data.hardSolved ?? prev.hardSolved,
              acceptanceRate: data.acceptanceRate ? `${data.acceptanceRate}%` : prev.acceptanceRate,
              ranking: data.ranking ? `#${data.ranking}` : prev.ranking,
            }));
          }
        }
      } catch (err) {
        console.warn("Using LeetCode fallback data:", err);
      }
    }

    fetchLeetCodeData();
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-400 mb-3 shadow-glow">
            <FaChartLine className="w-3.5 h-3.5" />
            <span>LIVE DEVELOPER TELEMETRY</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-100 tracking-tight">
            GitHub & <span className="text-gradient">LeetCode Activity</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-3">
            Real-time open source contribution metrics, streak statistics, and algorithmic problem-solving telemetry.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* GitHub Stats Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/80 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-white">
                    <FaGithub className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-white">GitHub Profile Summary</h3>
                    <a
                      href="https://github.com/SazzadHossin"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-brand-400 hover:underline font-mono"
                    >
                      @SazzadHossin
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <FaFire className="w-3 h-3 text-amber-400 animate-pulse" />
                    <span>{ghStats.contributionStreak}</span>
                  </span>
                </div>
              </div>

              {/* 4 Stat Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div className="glass-panel p-3 rounded-xl text-center border border-slate-800">
                  <span className="text-lg font-heading font-extrabold text-white block">{ghStats.publicRepos}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Public Repos</span>
                </div>
                <div className="glass-panel p-3 rounded-xl text-center border border-slate-800">
                  <span className="text-lg font-heading font-extrabold text-gradient block">{ghStats.followers}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Followers</span>
                </div>
                <div className="glass-panel p-3 rounded-xl text-center border border-slate-800">
                  <span className="text-lg font-heading font-extrabold text-indigo-400 block">{ghStats.following}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Following</span>
                </div>
                <div className="glass-panel p-3 rounded-xl text-center border border-slate-800">
                  <span className="text-lg font-heading font-extrabold text-amber-400 block">{ghStats.starsEarned}</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Stars Earned</span>
                </div>
              </div>

              {/* Live GitHub Contribution Heatmap Widget */}
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                  <span className="font-medium">GitHub Contribution Graph</span>
                  <span className="text-[11px] font-mono text-emerald-400 font-semibold">{ghStats.contributionsThisYear} contributions in 2025-2026</span>
                </div>
                
                <div className="glass-panel p-4 rounded-2xl border border-slate-800 overflow-x-auto flex justify-center bg-slate-950/60">
                  <img
                    src="https://ghchart.rshah.org/3b82f6/SazzadHossin"
                    alt="SazzadHossin's GitHub Contribution Chart"
                    className="w-full max-w-full rounded filter brightness-105 contrast-110"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Top languages bar */}
            <div>
              <span className="text-xs font-semibold text-slate-400 block mb-2">Most Used Programming Languages</span>
              <div className="w-full h-2.5 rounded-full overflow-hidden flex bg-slate-900 border border-slate-800 mb-2">
                {ghStats.topLanguages.map((lang) => (
                  <div
                    key={lang.name}
                    style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                    title={`${lang.name}: ${lang.percentage}%`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-400 pt-2">
                <div className="flex flex-wrap gap-3">
                  {ghStats.topLanguages.map((lang) => (
                    <div key={lang.name} className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: lang.color }} />
                      <span>{lang.name}</span>
                    </div>
                  ))}
                </div>
                <a
                  href="https://github.com/SazzadHossin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-400 hover:underline font-semibold"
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
            className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800/80 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                    <SiLeetcode className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-white">LeetCode Profile</h3>
                    <a
                      href="https://leetcode.com/u/Sazzad_Hossin/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-amber-400 hover:underline font-mono"
                    >
                      @Sazzad_Hossin
                    </a>
                  </div>
                </div>
                
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  {lcStats.ranking}
                </span>
              </div>

              {/* Central Solved Ring & Global Ranking */}
              <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex items-center justify-around mb-6 text-center">
                <div>
                  <span className="text-3xl font-heading font-extrabold text-gradient block">{lcStats.totalSolved}</span>
                  <span className="text-xs font-medium text-slate-400">Total Solved</span>
                </div>
                <div className="w-px h-12 bg-slate-800" />
                <div>
                  <span className="text-2xl font-heading font-extrabold text-emerald-400 block">{lcStats.acceptanceRate}</span>
                  <span className="text-xs font-medium text-slate-400">Acceptance Rate</span>
                </div>
                <div className="w-px h-12 bg-slate-800" />
                <div>
                  <span className="text-xl font-heading font-extrabold text-amber-400 block">{lcStats.contestRating}</span>
                  <span className="text-[10px] font-medium text-slate-400 uppercase">Rating</span>
                </div>
              </div>

              {/* Difficulty Breakdown Bars */}
              <div className="space-y-4 mb-6">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-emerald-400 font-semibold">Easy</span>
                    <span className="text-slate-300 font-mono">{lcStats.easySolved} Solved</span>
                  </div>
                  <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${Math.min(100, (lcStats.easySolved / 150) * 100)}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-amber-400 font-semibold">Medium</span>
                    <span className="text-slate-300 font-mono">{lcStats.mediumSolved} Solved</span>
                  </div>
                  <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: `${Math.min(100, (lcStats.mediumSolved / 100) * 100)}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-rose-400 font-semibold">Hard</span>
                    <span className="text-slate-300 font-mono">{lcStats.hardSolved} Solved</span>
                  </div>
                  <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                    <div className="h-full bg-rose-400 rounded-full" style={{ width: `${Math.min(100, (lcStats.hardSolved / 40) * 100)}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* LeetCode link */}
            <a
              href="https://leetcode.com/u/Sazzad_Hossin/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl glass-panel hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-xs border border-slate-700 transition-colors"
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
