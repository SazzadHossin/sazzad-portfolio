import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData } from '../../data/portfolioData';
import { useTheme } from '../../context/ThemeContext';
import { FaCode, FaShieldAlt } from 'react-icons/fa';

export const Skills = () => {
  const [activeTab, setActiveTab] = useState('All');
  const { theme } = useTheme();

  const categoryLabels = {
    Programming: 'Programming',
    Frameworks: 'Frameworks & Mobile',
    Cybersecurity: 'Cybersecurity & AppSec',
    Libraries: 'AI & Data Libraries',
    WebDatabases: 'Web & Databases',
    Tools: 'Tools & Platforms'
  };

  const categories = [
    'All',
    'Programming',
    'Frameworks & Mobile',
    'Cybersecurity & AppSec',
    'AI & Data Libraries',
    'Web & Databases',
    'Tools & Platforms'
  ];

  const getFilteredSkills = () => {
    if (activeTab === 'All') {
      return Object.entries(skillsData).flatMap(([catKey, skills]) =>
        skills.map(skill => ({ ...skill, category: categoryLabels[catKey] || catKey }))
      );
    }

    const key = Object.keys(categoryLabels).find(k => categoryLabels[k] === activeTab) || activeTab;
    return (skillsData[key] || []).map(skill => ({ ...skill, category: activeTab }));
  };

  const filteredSkills = getFilteredSkills();

  const coreConcepts = ['OOP', 'SDLC', 'Database Design (3NF)', 'RBAC', 'Row-Level Security (RLS)', 'JWT Authentication', 'Application Security', 'REST & SSE APIs', 'CNN', 'UML'];

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 transition-colors">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-600 dark:text-brand-400 mb-3 shadow-glow">
            <FaCode className="w-3 h-3" />
            <span>TECHNICAL TOOLKIT</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-slate-100 tracking-tight">
            Skills &amp; <span className="text-gradient">Proficiencies</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mt-3">
            Programming languages, full-stack &amp; mobile frameworks, application security controls, AI libraries, and relational database engineering.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                activeTab === cat
                  ? 'bg-gradient-to-r from-brand-500 to-brand-accent text-white shadow-glow scale-105'
                  : 'glass-panel text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:border-brand-500/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence>
            {filteredSkills.map((skill, idx) => {
              const Icon = skill.icon;
              const iconColor = theme === 'dark' && skill.darkColor ? skill.darkColor : skill.color;
              return (
                <motion.div
                  key={`${skill.category}-${skill.name}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25, delay: idx * 0.02 }}
                  className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 hover:border-brand-500/40 transition-all duration-300 hover:-translate-y-1 group relative shadow-md"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/60 flex items-center justify-center text-xl group-hover:scale-110 transition-transform shrink-0">
                        <Icon style={{ color: iconColor }} />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                          {skill.name}
                        </h3>
                        <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                          {skill.category}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-brand-700 dark:text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded border border-brand-500/20">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Animated Progress Bar */}
                  <div className="w-full bg-slate-200 dark:bg-slate-900/90 rounded-full h-2 overflow-hidden border border-slate-300/60 dark:border-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: 0.1 }}
                      className="h-full rounded-full bg-gradient-to-r from-brand-500 via-indigo-500 to-purple-500 shadow-glow"
                    />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Core Concepts Strip */}
        <div className="mt-14 glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <FaShieldAlt className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-900 dark:text-white block">Core Engineering &amp; Security Concepts</span>
              <span className="text-[11px] text-slate-600 dark:text-slate-400">Foundations applied across enterprise &amp; AI projects</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {coreConcepts.map((concept) => (
              <span
                key={concept}
                className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800"
              >
                {concept}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
