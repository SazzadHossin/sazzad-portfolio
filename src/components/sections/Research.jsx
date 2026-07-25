import React from 'react';
import { motion } from 'framer-motion';
import { researchProjectsData } from '../../data/portfolioData';
import { FaMicroscope, FaCalendarAlt, FaTag, FaFlask, FaNetworkWired, FaCamera, FaCloudSun } from 'react-icons/fa';

export const Research = () => {
  const getIcon = (idx) => {
    switch (idx) {
      case 0: return FaNetworkWired;
      case 1: return FaCamera;
      case 2: return FaCloudSun;
      default: return FaFlask;
    }
  };

  return (
    <section id="research" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-400 mb-3 shadow-glow">
            <FaMicroscope className="w-3.5 h-3.5" />
            <span>APPLIED INVESTIGATIONS</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-100 tracking-tight">
            Research <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-3">
            Applied research in Internet of Things (IoT), AI-driven agricultural forecasting, and smartphone-based computer vision.
          </p>
        </div>

        {/* Research Projects Timeline / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {researchProjectsData.map((res, idx) => {
            const Icon = getIcon(idx);
            return (
              <motion.div
                key={res.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="glass-panel p-7 rounded-3xl border border-slate-800/80 hover:border-brand-500/40 transition-all duration-300 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:-translate-y-1.5 hover:shadow-2xl"
              >
                {/* Subtle top ambient glow */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-brand-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-purple-500/20 transition-all duration-500" />

                <div>
                  {/* Card Header: Project Number Badge & Year */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="px-3.5 py-1 rounded-full text-[11px] font-mono font-bold bg-brand-500/20 text-brand-300 border border-brand-500/30">
                      {res.projectNumber}
                    </span>

                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 text-xs font-mono font-semibold text-purple-300 border border-purple-500/30">
                      <FaCalendarAlt className="w-3 h-3 text-purple-400" />
                      <span>{res.year}</span>
                    </div>
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0 mt-1">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading font-bold text-base sm:text-lg text-white group-hover:text-brand-300 transition-colors leading-snug">
                      {res.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                    {res.description}
                  </p>
                </div>

                <div>
                  {/* Technologies Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/80">
                    {res.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-mono bg-slate-900/90 text-slate-300 border border-slate-800"
                      >
                        <FaTag className="w-2 h-2 text-brand-400" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
