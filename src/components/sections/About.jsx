import React from 'react';
import { motion } from 'framer-motion';
import {
  FaShieldAlt, FaBriefcase, FaLaptopCode, FaBrain,
  FaTrophy, FaGlobe, FaUserShield, FaStar
} from 'react-icons/fa';
import { personalDetails } from '../../data/portfolioData';

export const About = () => {
  const highlightCards = [
    {
      icon: FaShieldAlt,
      color: "from-blue-500 to-indigo-600",
      accentBorder: "group-hover:border-blue-500/50",
      badgeColor: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/25",
      title: "Graduate Major",
      description: "Pursuing Masters in Cyber Security (Professional) at Bangladesh University of Professionals (BUP) after graduating with a BSc in CSE from IUB.",
      subtitle: "MSc in Cyber Security | BUP"
    },
    {
      icon: FaBriefcase,
      color: "from-emerald-500 to-teal-500",
      accentBorder: "group-hover:border-emerald-500/50",
      badgeColor: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/25",
      title: "Industry Experience",
      description: "Completed a 3-month Software Engineering internship at Logic Software Ltd, engineering an enterprise RFID-Based Yarn Inventory Management System.",
      subtitle: "Logic Software Ltd"
    },
    {
      icon: FaLaptopCode,
      color: "from-cyan-500 to-blue-500",
      accentBorder: "group-hover:border-cyan-500/50",
      badgeColor: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/25",
      title: "Full Stack & AppSec",
      description: "Hands-on experience in Next.js, TypeScript, React.js, Node.js, PHP (PDO), PostgreSQL (RLS), 3NF MySQL schemas, RBAC, bcrypt hashing, SQLi prevention, and audit trails.",
      subtitle: "Secure Engineering"
    },
    {
      icon: FaBrain,
      color: "from-purple-500 to-pink-500",
      accentBorder: "group-hover:border-purple-500/50",
      badgeColor: "bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/25",
      title: "AI & ML Research",
      description: "Authored and submitted a computer vision research paper; built on-device TensorFlow Lite (EfficientNetB0) & Google ML Kit mobile AI solutions.",
      subtitle: "Computer Vision & IoT"
    },
    {
      icon: FaTrophy,
      color: "from-amber-500 to-orange-500",
      accentBorder: "group-hover:border-amber-500/50",
      badgeColor: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25",
      title: "Competition Achievement",
      description: "Secured 4th place among 67 competing teams at the IUB TechFest by developing core Treasurer and Member Management modules in JavaFX.",
      subtitle: "4th / 67 Teams • TechFest"
    },
    {
      icon: FaGlobe,
      color: "from-rose-500 to-purple-600",
      accentBorder: "group-hover:border-rose-500/50",
      badgeColor: "bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/25",
      title: "Career Focus",
      description: "Combining strong software engineering fundamentals with practical application security to build resilient, scalable, and trustworthy systems.",
      subtitle: "SWE & Cybersecurity"
    }
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto space-y-16">

        {/* Section Header: Engineering Background */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-600 dark:text-brand-400 mb-3 shadow-glow">
            <FaUserShield className="w-3.5 h-3.5" />
            <span>PROFESSIONAL PROFILE</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-slate-100 tracking-tight">
            Engineering &amp; <span className="text-gradient">Security Background</span>
          </h2>
          <p className="text-brand-600 dark:text-brand-400 font-semibold text-sm mt-2 font-mono">
            BSc in CSE (IUB) • MSc in Cyber Security (BUP)
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-500 to-brand-purple rounded-full mt-3"></div>
        </div>

        {/* Narrative Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-2xl relative overflow-hidden"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-600 dark:text-brand-400 shrink-0">
              <FaUserShield className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">About Me</h3>
              <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                Software Development, Applied AI &amp; Cybersecurity
              </span>
            </div>
          </div>

          <div className="space-y-4 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            <p>
              I am a <strong className="text-slate-900 dark:text-white font-semibold">Computer Science and Engineering graduate</strong> from{' '}
              <strong className="text-brand-600 dark:text-brand-300 font-semibold">Independent University, Bangladesh (IUB)</strong> with Software Engineering internship experience at{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">Logic Software Ltd</strong>, currently pursuing a{' '}
              <strong className="text-purple-700 dark:text-purple-300 font-semibold">Masters in Cyber Security (Professional)</strong> at{' '}
              <strong className="text-brand-600 dark:text-brand-300 font-semibold">Bangladesh University of Professionals (BUP)</strong>.
            </p>

            <p>
              I specialize in building <strong className="text-slate-900 dark:text-slate-100">full-stack enterprise web applications</strong>,{' '}
              <strong className="text-slate-900 dark:text-slate-100">on-device mobile AI solutions</strong>, and{' '}
              <strong className="text-slate-900 dark:text-slate-100">secure relational database systems</strong>—incorporating practical application security controls such as Role-Based Access Control (RBAC), bcrypt password hashing, PDO prepared statements for SQL injection prevention, session authentication, and audit trails.
            </p>

            <p>
              Alongside software engineering, I conduct applied research in <span className="text-emerald-700 dark:text-emerald-400 font-medium">Artificial Intelligence</span>,{' '}
              <span className="text-brand-600 dark:text-brand-400 font-medium">Computer Vision</span>, and{' '}
              <span className="text-purple-700 dark:text-purple-400 font-medium">IoT systems</span>, bridging reliable engineering with modern cybersecurity principles.
            </p>
          </div>

          {/* Languages strip */}
          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Languages:</span>
            {personalDetails.languages.map((lang) => (
              <span
                key={lang.name}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800"
              >
                {lang.name} <span className="text-slate-500 dark:text-slate-400">({lang.level})</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Dedicated Key Highlights Grid */}
        <div>
          <div className="flex flex-col items-center text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-brand-500/20 text-[11px] font-semibold text-brand-600 dark:text-brand-400 mb-2">
              <FaStar className="w-3 h-3 text-amber-500 dark:text-amber-400" />
              <span>AT A GLANCE</span>
            </div>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
              Key <span className="text-gradient">Highlights</span>
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-1 max-w-lg">
              Quick summary of my academic background, industry internship, security engineering, and research
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlightCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className={`glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800/90 hover:bg-white dark:hover:bg-slate-900/60 ${card.accentBorder} transition-all duration-300 hover:-translate-y-1.5 shadow-xl group flex flex-col justify-between relative overflow-hidden`}
                >
                  {/* Top-Right Soft Gradient Ambient Glow */}
                  <div className={`absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br ${card.color} opacity-10 blur-xl group-hover:opacity-25 transition-opacity rounded-full`} />

                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.color} p-[1px] shadow-glow shrink-0`}>
                        <div className="w-full h-full bg-white dark:bg-[#0a0d14] rounded-[15px] flex items-center justify-center">
                          <Icon className="w-5 h-5 text-brand-600 dark:text-brand-300 group-hover:scale-110 transition-transform" />
                        </div>
                      </div>

                      <span className={`px-3 py-1 rounded-full text-[10px] font-mono font-semibold border ${card.badgeColor}`}>
                        {card.subtitle}
                      </span>
                    </div>

                    <h4 className="font-heading font-bold text-lg text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors mb-2">
                      {card.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
