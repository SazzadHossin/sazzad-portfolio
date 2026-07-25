import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { personalDetails } from '../../data/portfolioData';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#07090f] pt-12 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-brand-500 to-purple-600 p-[1px]">
              <div className="w-full h-full bg-[#0a0d14] rounded-[7px] flex items-center justify-center font-heading font-extrabold text-xs text-gradient">
                SH
              </div>
            </div>
            <span className="font-heading font-bold text-base text-white">Md. Sazzad Hossin</span>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-sm">
            Software Engineer | Full Stack Web Developer | AI & Machine Learning Enthusiast
          </p>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400">
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#education" className="hover:text-white transition-colors">Education</a>
          <a href="#research" className="hover:text-white transition-colors">Research</a>
          <a href="#certifications" className="hover:text-white transition-colors">Certifications</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          <a
            href={personalDetails.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl glass-panel text-slate-400 hover:text-white hover:border-brand-500/50 transition-all"
            aria-label="GitHub"
          >
            <FaGithub className="w-4 h-4" />
          </a>
          <a
            href={personalDetails.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl glass-panel text-slate-400 hover:text-sky-400 hover:border-sky-500/50 transition-all"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="w-4 h-4" />
          </a>
          <a
            href={personalDetails.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl glass-panel text-slate-400 hover:text-amber-400 hover:border-amber-500/50 transition-all"
            aria-label="LeetCode"
          >
            <SiLeetcode className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personalDetails.email}`}
            className="p-2.5 rounded-xl glass-panel text-slate-400 hover:text-rose-400 hover:border-rose-500/50 transition-all"
            aria-label="Email"
          >
            <FaEnvelope className="w-4 h-4" />
          </a>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
        <p>© {currentYear} Md. Sazzad Hossin. All rights reserved.</p>
      </div>
    </footer>
  );
};
