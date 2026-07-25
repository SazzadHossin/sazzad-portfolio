import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData } from '../../data/portfolioData';
import { FaCode } from 'react-icons/fa';

export const Skills = () => {
  const [activeTab, setActiveTab] = useState('All');

  const categoryLabels = {
    Programming: 'Programming',
    Frameworks: 'Frameworks',
    Libraries: 'Libraries',
    WebTechnologies: 'Web Technologies',
    Database: 'Database',
    Tools: 'Tools'
  };

  const categories = ['All', 'Programming', 'Frameworks', 'Libraries', 'Web Technologies', 'Database', 'Tools'];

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

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-slate-950/40">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-400 mb-3 shadow-glow">
            <FaCode className="w-3 h-3" />
            <span>TECHNICAL TOOLKIT</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-100 tracking-tight">
            Skills & <span className="text-gradient">Proficiencies</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-3">
            Core programming languages, frameworks, scientific libraries, web technologies, and software development tools.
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
                  : 'glass-panel text-slate-400 hover:text-slate-200 hover:border-brand-500/30'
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
              return (
                <motion.div
                  key={`${skill.name}-${idx}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: idx * 0.03 }}
                  className="glass-panel p-5 rounded-2xl border border-slate-800/80 hover:border-brand-500/40 transition-all duration-300 hover:-translate-y-1 group relative shadow-md"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-900/80 border border-slate-700/60 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                        <Icon style={{ color: skill.color }} className={skill.color.includes('text-') ? skill.color : ''} />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-sm text-white group-hover:text-brand-300 transition-colors">
                          {skill.name}
                        </h3>
                        <span className="text-[10px] font-medium text-slate-400">
                          {skill.category}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded border border-brand-500/20">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Modern Animated Progress Bar */}
                  <div className="w-full bg-slate-900/90 rounded-full h-2 overflow-hidden border border-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.15 }}
                      className="h-full rounded-full bg-gradient-to-r from-brand-500 via-indigo-500 to-purple-500 shadow-glow"
                    />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Tech summary strip */}
        <div className="mt-14 glass-panel p-6 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-slate-300">Continuous Learner & CS Graduate Candidate Developer</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
            <span>Skill Level Cap:</span>
            <span className="text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20 font-mono">Max 80%</span>
          </div>
        </div>

      </div>
    </section>
  );
};
