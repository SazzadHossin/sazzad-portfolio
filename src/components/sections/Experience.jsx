import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../../data/portfolioData';
import {
  FaBriefcase, FaBuilding, FaCalendarAlt, FaMapMarkerAlt,
  FaCheck, FaShieldAlt, FaGithub
} from 'react-icons/fa';

export const Experience = () => {
  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 bg-slate-100/70 dark:bg-slate-950/40 transition-colors">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-600 dark:text-brand-400 mb-3 shadow-glow">
            <FaBriefcase className="w-3.5 h-3.5" />
            <span>INDUSTRY EXPERIENCE</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-slate-100 tracking-tight">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mt-3">
            Hands-on software engineering and application security experience delivering production-ready enterprise systems.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experienceData.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-2xl relative overflow-hidden"
            >
              {/* Subtle ambient glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8 pb-6 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-500 to-purple-600 p-[1px] shadow-glow shrink-0">
                    <div className="w-full h-full bg-white dark:bg-[#0a0d14] rounded-[15px] flex items-center justify-center">
                      <FaBuilding className="w-6 h-6 text-brand-600 dark:text-brand-400" />
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
                        {exp.type}
                      </span>
                    </div>

                    <h4 className="text-base font-semibold text-brand-600 dark:text-brand-400 mt-1">
                      {exp.company}
                    </h4>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400 mt-2">
                      <span className="flex items-center gap-1.5">
                        <FaCalendarAlt className="text-brand-500 dark:text-brand-400" />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FaMapMarkerAlt className="text-rose-500 dark:text-rose-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>
                </div>

                {exp.repoUrl && (
                  <a
                    href={exp.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900/90 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition-colors shrink-0"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span>GitHub Repository</span>
                  </a>
                )}
              </div>

              {/* Project summary */}
              <div className="mb-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider mb-2">
                  <FaShieldAlt className="w-3.5 h-3.5" />
                  <span>Key Project: {exp.project}</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                  {exp.summary}
                </p>
              </div>

              {/* Metrics strip */}
              {exp.metrics && (
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {exp.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-3.5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-center"
                    >
                      <span className="font-heading font-extrabold text-xl sm:text-2xl text-gradient block">
                        {metric.value}
                      </span>
                      <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
                        {metric.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Bullet Highlights */}
              <div className="space-y-3 mb-7">
                {exp.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <FaCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
