import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaGithub, FaExternalLinkAlt, FaCheck, FaLayerGroup, FaInfoCircle } from 'react-icons/fa';

export const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto backdrop-blur-md bg-black/70">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-3xl glass-panel bg-[#0d121f] border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header Banner Image */}
          <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-slate-900">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover filter brightness-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d121f] via-[#0d121f]/40 to-transparent" />
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2.5 rounded-full glass-panel text-slate-300 hover:text-white border border-slate-700/80 hover:border-red-500/50 transition-colors z-10"
              aria-label="Close modal"
            >
              <FaTimes className="w-4 h-4" />
            </button>

            {/* Category tag */}
            <div className="absolute bottom-4 left-6">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/80 text-white backdrop-blur-md shadow-glow">
                {project.category}
              </span>
            </div>
          </div>

          {/* Scrollable Content Body */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
            <div>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-white mb-2">
                {project.title}
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                {project.fullDescription || project.description}
              </p>
            </div>

            {/* Key Highlights */}
            {project.highlights && (
              <div className="space-y-3 p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
                <h4 className="text-xs font-semibold text-brand-400 uppercase tracking-wider flex items-center gap-2">
                  <FaInfoCircle className="w-3.5 h-3.5" />
                  <span>Architecture & Technical Accomplishments</span>
                </h4>
                <div className="space-y-2">
                  {project.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <FaCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technologies */}
            <div>
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <FaLayerGroup className="w-3.5 h-3.5 text-purple-400" />
                <span>Technologies Used</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-slate-800/80 border border-slate-700 text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-end gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass-panel hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-xs border border-slate-700 transition-colors"
              >
                <FaGithub className="w-4 h-4" />
                <span>View Source Code</span>
              </a>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-brand-accent hover:from-brand-600 hover:to-brand-700 text-white font-medium text-xs shadow-glow transition-all"
              >
                <FaExternalLinkAlt className="w-3.5 h-3.5" />
                <span>Live Demo / Details</span>
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
