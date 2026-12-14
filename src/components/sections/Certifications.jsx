import React from 'react';
import { motion } from 'framer-motion';
import { certificationsData } from '../../data/portfolioData';
import { FaCertificate, FaExternalLinkAlt, FaAward, FaLinkedin, FaGithub, FaCalendarAlt } from 'react-icons/fa';

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 transition-colors">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-600 dark:text-brand-400 mb-3 shadow-glow">
            <FaAward className="w-3.5 h-3.5" />
            <span>VERIFIED ACCOMPLISHMENTS</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-slate-100 tracking-tight">
            Professional <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mt-3">
            Career Essentials credentials issued by Microsoft, GitHub, and LinkedIn Learning across software development, AI, data analysis, and version control.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800/80 hover:border-brand-500/40 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:-translate-y-1.5 hover:shadow-2xl relative overflow-hidden"
            >
              {/* Subtle accent glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-brand-500/20 transition-all duration-500" />

              <div>
                {/* Issuer Badge & Date Header */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80">
                    {cert.provider === 'GitHub' ? (
                      <FaGithub className="w-3.5 h-3.5 text-slate-800 dark:text-white shrink-0" />
                    ) : (
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 23 23">
                        <path fill="#f25022" d="M1 1h10v10H1z" />
                        <path fill="#7fba00" d="M12 1h10v10H12z" />
                        <path fill="#00a4ef" d="M1 12h10v10H1z" />
                        <path fill="#ffb900" d="M12 12h10v10H12z" />
                      </svg>
                    )}
                    <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">{cert.provider}</span>
                    <span className="text-slate-400 dark:text-slate-600">|</span>
                    <FaLinkedin className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
                    <span className="text-[10px] font-bold text-slate-700 dark:text-slate-300">LinkedIn</span>
                  </div>

                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-500/10 text-brand-700 dark:text-brand-300 border border-brand-500/20 text-[10px] font-mono font-semibold shrink-0">
                    <FaCalendarAlt className="w-2.5 h-2.5" />
                    {cert.date}
                  </span>
                </div>

                {/* Title */}
                <div className="flex items-start gap-2.5 mb-2">
                  <FaCertificate className="w-4 h-4 text-brand-600 dark:text-brand-400 shrink-0 mt-1" />
                  <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors leading-snug">
                    {cert.title}
                  </h3>
                </div>

                {/* Short Description */}
                <p className="text-slate-600 dark:text-slate-300 text-xs leading-relaxed mb-5">
                  {cert.description}
                </p>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-mono bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80">
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-brand-500 via-brand-accent to-brand-purple hover:from-brand-600 hover:to-brand-800 text-white font-semibold text-xs shadow-glow transition-all duration-300 group/btn"
                >
                  <span>View Certificate</span>
                  <FaExternalLinkAlt className="w-3 h-3 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
