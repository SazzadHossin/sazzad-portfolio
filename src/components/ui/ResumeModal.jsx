import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaTimes, FaDownload, FaExternalLinkAlt, FaBriefcase,
  FaGraduationCap, FaCode, FaAward, FaGlobe
} from 'react-icons/fa';
import {
  personalDetails, experienceData, skillsData,
  projectsData, educationData, certificationsData
} from '../../data/portfolioData';

export const ResumeModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const skillCategoryLabels = {
    Programming: 'Programming Languages',
    Frameworks: 'Frameworks & Mobile',
    Cybersecurity: 'Cybersecurity & AppSec',
    Libraries: 'AI & Data Libraries',
    WebDatabases: 'Web & Databases',
    Tools: 'Tools & Platforms'
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto backdrop-blur-md bg-slate-950/75"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-white dark:bg-[#0a0d14] border border-slate-200 dark:border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col"
      >
        {/* Modal Header Controls */}
        <div className="p-5 sm:p-6 bg-slate-50 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
              <FaBriefcase className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">Curriculum Vitae</h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Md. Sazzad Hossin — Software Development, AI &amp; Cybersecurity
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={personalDetails.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-medium text-xs transition-colors"
            >
              <FaExternalLinkAlt className="w-3 h-3" />
              <span>Open PDF</span>
            </a>

            <a
              href={personalDetails.resumeUrl}
              download="Md_Sazzad_Hossin_CV.pdf"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-accent hover:from-brand-600 hover:to-brand-700 text-white font-medium text-xs shadow-glow transition-all"
            >
              <FaDownload className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 hover:border-rose-500/50 transition-colors"
              aria-label="Close modal"
            >
              <FaTimes className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* CV Document Sheet Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-white dark:bg-[#0f1420]">

          {/* Header Identity */}
          <div className="border-b border-slate-200 dark:border-slate-800 pb-6 flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <h1 className="font-heading font-extrabold text-3xl text-slate-900 dark:text-white tracking-tight">{personalDetails.name}</h1>
              <p className="text-sm font-semibold text-brand-600 dark:text-brand-400 mt-1">{personalDetails.title}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {personalDetails.location} | {personalDetails.phone}
              </p>
            </div>

            <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1 font-mono">
              <p>Email: <a href={`mailto:${personalDetails.email}`} className="text-brand-600 dark:text-brand-300 hover:underline">{personalDetails.email}</a></p>
              <p>GitHub: <a href={personalDetails.github} target="_blank" rel="noopener noreferrer" className="text-brand-600 dark:text-brand-400 hover:underline">github.com/SazzadHossin</a></p>
              <p>LinkedIn: <a href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer" className="text-sky-600 dark:text-sky-400 hover:underline">linkedin.com/in/SazzadHossin</a></p>
            </div>
          </div>

          {/* Summary */}
          <div>
            <h3 className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-2 font-mono flex items-center gap-2">
              <FaBriefcase /> PROFESSIONAL SUMMARY
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              {personalDetails.bio}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-3 font-mono flex items-center gap-2">
              <FaBriefcase /> EXPERIENCE
            </h3>
            <div className="space-y-3">
              {experienceData.map((exp) => (
                <div key={exp.id} className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{exp.role} — {exp.company}</h4>
                    <span className="text-xs text-brand-600 dark:text-brand-300 font-mono">{exp.duration}</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">{exp.summary}</p>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 dark:text-slate-400">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-3 font-mono flex items-center gap-2">
              <FaGraduationCap /> EDUCATION
            </h3>
            <div className="space-y-3">
              {educationData.map((edu) => (
                <div key={edu.institution} className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-1">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{edu.degree}</h4>
                    <span className="text-xs text-brand-600 dark:text-brand-300 font-mono">
                      {edu.badgeLabel === 'CGPA' ? `CGPA: ${edu.badgeValue}` : `${edu.badgeValue} ${edu.badgeLabel}`}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    {edu.institution} ({edu.duration})
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-3 font-mono flex items-center gap-2">
              <FaCode /> TECHNICAL SKILLS
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {Object.entries(skillsData).map(([cat, skills]) => (
                <div key={cat} className="bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800">
                  <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    {skillCategoryLabels[cat] || cat}:
                  </span>
                  <span className="text-slate-600 dark:text-slate-400 font-mono">
                    {skills.map(s => s.name).join(', ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Projects */}
          <div>
            <h3 className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-3 font-mono">
              PROJECTS
            </h3>
            <div className="space-y-3">
              {projectsData.map((proj) => (
                <div key={proj.id} className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="flex flex-wrap justify-between items-center gap-2 mb-1">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">{proj.title}</h4>
                    <span className="text-[10px] font-mono text-purple-600 dark:text-purple-400 font-semibold">
                      {proj.badge || proj.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 mb-2">{proj.description}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">Tech Stack: {proj.technologies.join(' • ')}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications & Languages */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-2 font-mono flex items-center gap-2">
                <FaAward /> CERTIFICATIONS
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {certificationsData.map((c) => (
                  <li key={c.id}>
                    <span className="font-medium">{c.title}</span>{' '}
                    <span className="text-slate-500 dark:text-slate-400">({c.date})</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-2 font-mono flex items-center gap-2">
                <FaGlobe /> LANGUAGES
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {personalDetails.languages.map((lang) => (
                  <li key={lang.name}>
                    <span className="font-semibold">{lang.name}:</span> {lang.level}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </motion.div>
    </motion.div>
  );
};
