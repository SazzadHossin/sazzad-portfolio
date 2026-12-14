import React from 'react';
import { motion } from 'framer-motion';
import { educationData, schoolEducationData } from '../../data/portfolioData';
import { FaGraduationCap, FaAward, FaBookOpen, FaCalendarAlt, FaMapMarkerAlt, FaCheck, FaShieldAlt } from 'react-icons/fa';

export const Education = () => {
  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 transition-colors">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-600 dark:text-brand-400 mb-3 shadow-glow">
            <FaGraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-slate-100 tracking-tight">
            Education &amp; <span className="text-gradient">Qualifications</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mt-3">
            Graduate studies in Cyber Security at BUP paired with an undergraduate Computer Science &amp; Engineering degree from IUB.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {educationData.map((edu, idx) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-2xl relative overflow-hidden"
            >
              {/* Top ambient accent */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-slate-200 dark:border-slate-800">

                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-500 to-purple-600 p-[1px] shadow-glow shrink-0">
                    <div className="w-full h-full bg-white dark:bg-[#0a0d14] rounded-[15px] flex items-center justify-center">
                      {edu.isCurrent ? (
                        <FaShieldAlt className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                      ) : (
                        <FaGraduationCap className="w-7 h-7 text-brand-600 dark:text-brand-400" />
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                        {edu.degree}
                      </h3>
                      {edu.isCurrent && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/25">
                          Current Major
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-semibold text-brand-600 dark:text-brand-400 mt-1">
                      {edu.institution}
                    </h4>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400 mt-2">
                      <span className="flex items-center gap-1.5">
                        <FaCalendarAlt className="text-brand-500 dark:text-brand-400" />
                        {edu.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <FaMapMarkerAlt className="text-rose-500 dark:text-rose-400" />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Badge (Weekend Program / CGPA) */}
                <div className="self-start md:self-center glass-panel px-5 py-3 rounded-2xl border border-brand-500/30 text-center shadow-glow shrink-0">
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                    {edu.badgeLabel}
                  </span>
                  <span className="font-heading font-extrabold text-xl sm:text-2xl text-gradient">
                    {edu.badgeValue}
                  </span>
                </div>

              </div>

              {/* Description */}
              <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-8">
                {edu.description}
              </p>

              {/* Relevant Coursework */}
              <div className="mb-8">
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <FaBookOpen className="text-purple-600 dark:text-purple-400" />
                  <span>Core Focus &amp; Coursework</span>
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {edu.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-brand-500/40 transition-colors"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Academic Achievements */}
              <div>
                <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <FaAward className="text-amber-500 dark:text-amber-400" />
                  <span>Key Highlights</span>
                </h4>
                <div className="space-y-2">
                  {edu.achievements.map((item, index) => (
                    <div key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <FaCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}

          {/* Compact HSC & SSC Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {schoolEducationData.map((school) => (
              <div
                key={school.level}
                className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-4"
              >
                <div>
                  <span className="text-[11px] font-mono font-semibold text-brand-600 dark:text-brand-400">
                    Year: {school.year}
                  </span>
                  <h4 className="font-heading font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-0.5">
                    {school.level}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {school.institution}
                  </p>
                </div>
                <span className="px-3 py-1.5 rounded-xl text-xs font-mono font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 shrink-0">
                  {school.result}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
