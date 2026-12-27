import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub, FaLinkedin, FaEnvelope, FaDownload, FaPaperPlane,
  FaChevronDown, FaGraduationCap, FaMapMarkerAlt, FaShieldAlt
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { personalDetails } from '../../data/portfolioData';

export const Hero = ({ onOpenResume }) => {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect loop
  useEffect(() => {
    const roles = personalDetails.roles;
    const fullText = roles[currentRoleIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && currentText === fullText) {
      typingSpeed = 2200;
      const timer = setTimeout(() => setIsDeleting(true), typingSpeed);
      return () => clearTimeout(timer);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      typingSpeed = 300;
    }

    const timer = setTimeout(() => {
      setCurrentText(
        isDeleting
          ? fullText.substring(0, currentText.length - 1)
          : fullText.substring(0, currentText.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">

      {/* Ambient background glow effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-brand-500/20 via-indigo-500/20 to-purple-500/20 rounded-full blur-[120px] pointer-events-none -z-10 animate-glow-pulse" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-emerald-500/10 rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left z-10"
        >
          {/* Professional Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-brand-500/40 text-xs font-semibold text-brand-700 dark:text-brand-300 mb-6 shadow-glow">
            <FaShieldAlt className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
            <span>BSc in CSE (IUB) • MSc in Cyber Security (BUP)</span>
          </div>

          {/* Name & Title */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] mb-4 text-slate-900 dark:text-white">
            Hi, I&apos;m <span className="text-gradient">{personalDetails.name}</span>
          </h1>

          {/* Animated Typing Text */}
          <div className="h-10 sm:h-12 mb-6 flex items-center">
            <span className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300 font-heading">
              {currentText}
              <span className="animate-pulse text-brand-600 dark:text-brand-400 font-bold ml-1">|</span>
            </span>
          </div>

          {/* Short Bio */}
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mb-8 font-normal">
            Computer Science &amp; Engineering graduate with Software Engineering internship experience at{' '}
            <strong className="text-slate-900 dark:text-white">Logic Software Ltd</strong>, pursuing a{' '}
            <strong className="text-slate-900 dark:text-white">Masters in Cyber Security at BUP</strong>. Building secure full-stack enterprise applications, on-device AI systems, and resilient databases.
          </p>

          {/* Location & Institution highlights */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8 text-xs font-medium text-slate-700 dark:text-slate-300">
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg glass-panel">
              <FaMapMarkerAlt className="text-brand-600 dark:text-brand-400" />
              <span>{personalDetails.location}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg glass-panel">
              <FaShieldAlt className="text-purple-600 dark:text-purple-400" />
              <span>MSc in Cyber Security | BUP</span>
            </div>
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg glass-panel">
              <FaGraduationCap className="text-emerald-600 dark:text-emerald-400" />
              <span>BSc in CSE | IUB (2026)</span>
            </div>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10 w-full sm:w-auto">
            <button
              onClick={onOpenResume}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-500 via-brand-accent to-brand-purple hover:from-brand-600 hover:to-brand-800 text-white font-semibold text-sm shadow-glow transition-all duration-300 hover:scale-[1.03] active:scale-95 group"
            >
              <FaDownload className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              <span>View / Download CV</span>
            </button>

            <a
              href="#contact"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl glass-panel hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-300 dark:border-slate-700/60 hover:border-brand-500/50 text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white font-semibold text-sm transition-all duration-300 hover:scale-[1.03] active:scale-95 group"
            >
              <FaPaperPlane className="w-4 h-4 text-brand-600 dark:text-brand-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Media Links */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Connect:</span>
            <div className="flex items-center gap-3">
              <a
                href={personalDetails.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass-panel text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-brand-500/50 hover:shadow-glow transition-all duration-300"
                aria-label="GitHub Profile"
              >
                <FaGithub className="w-5 h-5" />
              </a>
              <a
                href={personalDetails.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass-panel text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-white hover:border-brand-500/50 hover:shadow-glow transition-all duration-300"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              </a>
              <a
                href={personalDetails.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl glass-panel text-slate-700 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-500/50 hover:shadow-glow transition-all duration-300"
                aria-label="LeetCode Profile"
              >
                <SiLeetcode className="w-5 h-5 text-amber-500" />
              </a>
              <a
                href={`mailto:${personalDetails.email}`}
                className="p-3 rounded-xl glass-panel text-slate-700 dark:text-slate-300 hover:text-rose-600 dark:hover:text-white hover:border-brand-500/50 hover:shadow-glow transition-all duration-300"
                aria-label="Email Me"
              >
                <FaEnvelope className="w-5 h-5 text-rose-500 dark:text-rose-400" />
              </a>
            </div>
          </div>

        </motion.div>

        {/* Right Avatar & Stat Highlights Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col items-center justify-center relative z-10"
        >
          {/* Avatar Container with Glowing Gradient Ring */}
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-brand-500 via-indigo-500 to-purple-600 rounded-3xl blur-xl opacity-60 dark:opacity-70 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-gradient-x" />

            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-3xl p-1.5 bg-white dark:bg-[#0a0d14] border border-slate-200 dark:border-slate-700/60 overflow-hidden shadow-2xl">
              <img
                src="/profile.jpg"
                alt="Md. Sazzad Hossin"
                className="w-full h-full object-cover object-top rounded-2xl filter brightness-105 contrast-105 transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/profile.png";
                }}
              />

              {/* Overlay Glass Badge */}
              <div className="absolute bottom-3 left-3 right-3 glass-panel p-2.5 rounded-xl flex items-center justify-between backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-brand-400 animate-pulse"></div>
                  <span className="text-xs font-semibold text-slate-900 dark:text-white">SWE • AI • CyberSec</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-500/15 text-brand-700 dark:text-brand-300 border border-brand-500/30 font-semibold">BUP MSc</span>
              </div>
            </div>
          </div>

          {/* Stat Cards Grid below Profile */}
          <div className="grid grid-cols-2 gap-3 mt-8 w-full max-w-sm">
            {personalDetails.stats.map((stat, idx) => (
              <div key={idx} className="glass-panel p-3.5 rounded-xl flex flex-col items-center text-center border border-slate-200 dark:border-slate-800/80 hover:border-brand-500/40 transition-all duration-300">
                <span className="text-lg sm:text-xl font-heading font-extrabold text-gradient">{stat.value}</span>
                <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400 mt-0.5">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors animate-bounce cursor-pointer z-20"
      >
        <span>Scroll to explore</span>
        <FaChevronDown className="w-3.5 h-3.5" />
      </a>

    </section>
  );
};
