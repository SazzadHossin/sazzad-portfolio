import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaDownload, FaPrint, FaBriefcase, FaGraduationCap, FaCode, FaCheck, FaAward, FaBuilding } from 'react-icons/fa';
import { personalDetails, skillsData, projectsData, educationData } from '../../data/portfolioData';

export const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadCV = () => {
    // Generate text/markdown downloadable blob or trigger PDF download
    const cvText = `
MD. SAZZAD HOSSIN
Software Engineer | Full Stack Developer | AI Enthusiast
Email: ${personalDetails.email} | Location: ${personalDetails.location}
GitHub: ${personalDetails.github} | LinkedIn: ${personalDetails.linkedin}

====================================================================
SUMMARY
====================================================================
Computer Science & Engineering Graduate Candidate at Independent University, Bangladesh (IUB).
Passionate about Full Stack Web Development, Artificial Intelligence, and scalable system engineering.
Seeking Software Engineer and Full Stack Developer Internship opportunities.

====================================================================
EDUCATION
====================================================================
Independent University, Bangladesh (IUB)
BSc in Computer Science and Engineering
CGPA: 3.20 / 4.00 | Expected Graduation: 2025

====================================================================
FEATURED PROJECTS
====================================================================
1. FishFresh Scanner (Flutter, TensorFlow Lite, Google ML Kit)
   - On-device AI mobile scanner for real-time fish freshness scoring.

2. RFID-Based Yarn Inventory Management System (React.js, Node.js, Express.js, MySQL)
   - Enterprise IoT inventory management system with real-time stock telemetry.

3. Blood Donation Management System (React.js, Node.js, Express.js, MySQL)
   - Lifesaving web platform linking urgent blood seekers with registered donors.

4. Agriculture Demand & Supply Analysis System (MySQL, SQL Stored Procedures)
   - Database analytics tool for district crop yield and pricing forecasting.

5. Bangladesh Red Crescent Society Management System (Java, OOP Principles)
   - Desktop application for volunteer dispatch and disaster relief logistics.

====================================================================
TECHNICAL SKILLS
====================================================================
Frontend: HTML5, CSS3, JavaScript (ES6+), React.js, Tailwind CSS
Backend: Node.js, Express.js, PHP, RESTful APIs
Databases: MySQL, SQL Relational Modeling
Languages: Python, Java, C/C++, SQL
Tools: Git, GitHub, VS Code, Postman
`;

    const blob = new Blob([cvText.trim()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Md_Sazzad_Hossin_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto backdrop-blur-md bg-black/75">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl glass-panel bg-[#0a0d14] border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col"
        >
          {/* Modal Header Controls */}
          <div className="p-6 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-400 border border-brand-500/20">
                <FaBriefcase className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-heading font-extrabold text-xl text-white">Curriculum Vitae</h2>
                <p className="text-xs text-slate-400">Md. Sazzad Hossin - Software Engineer</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleDownloadCV}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-brand-500 to-brand-accent hover:from-brand-600 hover:to-brand-700 text-white font-medium text-xs shadow-glow transition-all"
              >
                <FaDownload className="w-3.5 h-3.5" />
                <span>Download CV</span>
              </button>

              <button
                onClick={onClose}
                className="p-2.5 rounded-xl glass-panel text-slate-300 hover:text-white border border-slate-700 hover:border-rose-500/50 transition-colors"
                aria-label="Close modal"
              >
                <FaTimes className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* CV Document Sheet Body */}
          <div className="p-8 sm:p-10 overflow-y-auto space-y-8 bg-[#0f1420]">
            
            {/* Header Identity */}
            <div className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row justify-between gap-4">
              <div>
                <h1 className="font-heading font-extrabold text-3xl text-white tracking-tight">{personalDetails.name}</h1>
                <p className="text-sm font-semibold text-brand-400 mt-1">{personalDetails.title}</p>
                <p className="text-xs text-slate-400 mt-1">{personalDetails.location} | {personalDetails.institution}</p>
              </div>

              <div className="text-xs text-slate-300 space-y-1 font-mono">
                <p>Email: <span className="text-brand-300">{personalDetails.email}</span></p>
                <p>GitHub: <a href={personalDetails.github} target="_blank" rel="noopener noreferrer" className="text-brand-400 hover:underline">github.com/mdsazzadhossin</a></p>
                <p>LinkedIn: <a href={personalDetails.linkedin} target="_blank" rel="noopener noreferrer" className="text-sky-400 hover:underline">linkedin.com/in/mdsazzadhossin</a></p>
              </div>
            </div>

            {/* Objective & Bio */}
            <div>
              <h3 className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-2 font-mono flex items-center gap-2">
                <FaBriefcase /> SUMMARY
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                {personalDetails.bio}
              </p>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-3 font-mono flex items-center gap-2">
                <FaGraduationCap /> EDUCATION
              </h3>
              {educationData.map(edu => (
                <div key={edu.institution} className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-sm text-white">{edu.institution}</h4>
                    <span className="text-xs text-brand-300 font-mono">CGPA: {edu.cgpa}</span>
                  </div>
                  <p className="text-xs font-medium text-slate-300">{edu.degree} ({edu.duration})</p>
                  <p className="text-[11px] text-slate-400 mt-2">Core Coursework: {edu.coursework.join(', ')}</p>
                </div>
              ))}
            </div>

            {/* Technical Skills */}
            <div>
              <h3 className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-3 font-mono flex items-center gap-2">
                <FaCode /> TECHNICAL SKILLS
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {Object.entries(skillsData).map(([cat, skills]) => (
                  <div key={cat} className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
                    <span className="font-bold text-slate-200 block mb-1">{cat}:</span>
                    <span className="text-slate-400 font-mono">{skills.map(s => s.name).join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Featured Projects */}
            <div>
              <h3 className="text-xs font-semibold text-brand-400 uppercase tracking-wider mb-3 font-mono">
                FEATURED PROJECTS
              </h3>
              <div className="space-y-3">
                {projectsData.map(proj => (
                  <div key={proj.id} className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-bold text-sm text-white">{proj.title}</h4>
                      <span className="text-[10px] font-mono text-purple-400">{proj.category}</span>
                    </div>
                    <p className="text-xs text-slate-300 mb-2">{proj.description}</p>
                    <p className="text-[11px] text-slate-400 font-mono">Tech Stack: {proj.technologies.join(' • ')}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
