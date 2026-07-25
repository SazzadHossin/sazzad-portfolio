import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projectsData } from '../../data/portfolioData';
import { ProjectModal } from '../ui/ProjectModal';
import { FaFolderOpen, FaGithub, FaExternalLinkAlt, FaExpandAlt, FaCodeBranch } from 'react-icons/fa';

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'AI & Mobile', 'Full Stack', 'Full Stack & IoT', 'Database & Analytics', 'Software Engineering'];

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter(p => p.category.toLowerCase().includes(activeFilter.toLowerCase()) || activeFilter.includes(p.category));

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-400 mb-3 shadow-glow">
            <FaFolderOpen className="w-3 h-3" />
            <span>FEATURED WORK</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-100 tracking-tight">
            Software <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mt-3">
            Real-world web applications, machine learning systems, and enterprise tools engineered with modern tech stacks.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-brand-500 to-brand-accent text-white shadow-glow scale-105'
                  : 'glass-panel text-slate-400 hover:text-slate-200 hover:border-brand-500/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-panel rounded-3xl border border-slate-800/80 hover:border-brand-500/40 overflow-hidden flex flex-col justify-between group shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1.5"
              >
                <div>
                  {/* Card Image Banner */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900 cursor-pointer" onClick={() => setSelectedProject(project)}>
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121723] via-transparent to-transparent opacity-90" />
                    
                    {/* Hover expand overlay */}
                    <div className="absolute inset-0 bg-brand-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-xs">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-white text-xs font-semibold shadow-glow">
                        <FaExpandAlt className="w-3.5 h-3.5" />
                        <span>View Architecture</span>
                      </span>
                    </div>

                    {/* Category Tag */}
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-semibold bg-slate-900/80 text-brand-300 border border-slate-700 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h3 
                      onClick={() => setSelectedProject(project)}
                      className="font-heading font-bold text-lg text-white mb-2 group-hover:text-brand-300 transition-colors cursor-pointer"
                    >
                      {project.title}
                    </h3>

                    <p className="text-slate-400 text-xs leading-relaxed mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-slate-900/90 text-slate-300 border border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="px-2 py-1 rounded-md text-[10px] font-mono text-slate-400 bg-slate-900">
                          +{project.technologies.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-800/50">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors"
                  >
                    <FaGithub className="w-4 h-4 text-slate-400" />
                    <span>Source Code</span>
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-400 hover:text-brand-300 transition-colors"
                  >
                    <span>Live Demo</span>
                    <FaExternalLinkAlt className="w-3 h-3" />
                  </a>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Project Detail Modal */}
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}

      </div>
    </section>
  );
};
