import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaGraduationCap, FaChartLine, FaLaptopCode, FaBrain, 
  FaRocket, FaGlobe, FaTerminal, FaStar
} from 'react-icons/fa';

export const About = () => {
  const highlightCards = [
    {
      icon: FaGraduationCap,
      color: "from-blue-500 to-indigo-600",
      accentBorder: "group-hover:border-blue-500/50",
      badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      title: "Education",
      description: "Computer Science and Engineering Graduate Candidate",
      subtitle: "Independent University, Bangladesh (IUB)"
    },
    {
      icon: FaChartLine,
      color: "from-emerald-500 to-teal-500",
      accentBorder: "group-hover:border-emerald-500/50",
      badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      title: "Academic Performance",
      description: "CGPA: 3.20 / 4.00",
      subtitle: "Independent University, Bangladesh"
    },
    {
      icon: FaLaptopCode,
      color: "from-cyan-500 to-blue-500",
      accentBorder: "group-hover:border-cyan-500/50",
      badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
      title: "Software Engineering",
      description: "Hands-on experience in Full Stack Web Development, Software Engineering, Database Design, RESTful APIs, and Object-Oriented Programming.",
      subtitle: "Full Stack & RESTful APIs"
    },
    {
      icon: FaBrain,
      color: "from-purple-500 to-pink-500",
      accentBorder: "group-hover:border-purple-500/50",
      badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      title: "AI & ML Research",
      description: "Hands-on research experience in Artificial Intelligence (AI), Machine Learning (ML), Computer Vision, Internet of Things (IoT), and Smart Agriculture, focusing on real-world intelligent systems and practical applications.",
      subtitle: "AI, ML & Smart Systems"
    },
    {
      icon: FaRocket,
      color: "from-amber-500 to-orange-500",
      accentBorder: "group-hover:border-amber-500/50",
      badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/20",
      title: "Projects",
      description: "Completed 10+ academic and personal software development projects across Web Development, AI, IoT, Database Systems, and Enterprise Applications.",
      subtitle: "10+ Completed Projects"
    },
    {
      icon: FaGlobe,
      color: "from-rose-500 to-purple-600",
      accentBorder: "group-hover:border-rose-500/50",
      badgeColor: "bg-rose-500/10 text-rose-400 border-rose-500/20",
      title: "Career Goal",
      description: "Aspiring Software Engineer passionate about building scalable applications, solving real-world problems, contributing to open-source projects, and continuously learning modern technologies.",
      subtitle: "Local & Global Opportunities"
    }
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Section Header: Engineering Background */}
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-400 mb-3 shadow-glow">
            <FaGraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC & PROFESSIONAL PROFILE</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-100 tracking-tight">
            Engineering <span className="text-gradient">Background</span>
          </h2>
          <p className="text-brand-400 font-semibold text-sm mt-2 font-mono">
            Independent University, Bangladesh (IUB)
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-brand-500 to-brand-purple rounded-full mt-3"></div>
        </div>

        {/* Narrative Glass Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel p-8 sm:p-10 rounded-3xl border border-slate-800/80 shadow-2xl relative overflow-hidden"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 shrink-0">
              <FaGraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-white">Engineering Background</h3>
              <span className="text-xs text-slate-400 font-medium">Independent University, Bangladesh (IUB)</span>
            </div>
          </div>

          <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
            <p>
              I am a <strong className="text-white font-semibold">Computer Science and Engineering Graduate Candidate</strong> at <strong className="text-brand-300 font-semibold">Independent University, Bangladesh (IUB)</strong> with a strong interest in <span className="text-brand-400 font-medium">Software Engineering</span>, <span className="text-brand-400 font-medium">Full Stack Web Development</span>, <span className="text-brand-400 font-medium">Artificial Intelligence (AI)</span>, <span className="text-brand-400 font-medium">Internet of Things (IoT)</span>, and <span className="text-brand-400 font-medium">Computer Vision</span>.
            </p>

            <p>
              I enjoy building <strong className="text-slate-100">scalable, reliable, and user-focused software solutions</strong> while applying technology to solve real-world challenges in <span className="text-emerald-400 font-medium">agriculture</span> and <span className="text-rose-400 font-medium">healthcare</span>. My experience includes developing full-stack web applications, database-driven systems, AI-powered computer vision solutions, and IoT-based platforms.
            </p>

            <p>
              I am passionate about writing <strong className="text-slate-100">clean, maintainable code</strong>, designing <strong className="text-slate-100">efficient software architectures</strong>, and continuously learning modern technologies to build impactful software products.
            </p>
          </div>
        </motion.div>

        {/* Dedicated Key Highlights Grid: Desktop (2 cols x 3 rows), Tablet (2 cols), Mobile (1 col) */}
        <div>
          <div className="flex flex-col items-center text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-brand-500/20 text-[11px] font-semibold text-brand-400 mb-2">
              <FaStar className="w-3 h-3 text-amber-400" />
              <span>AT A GLANCE</span>
            </div>
            <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
              Key <span className="text-gradient">Highlights</span>
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-lg">
              Quick 15-second profile summary for recruiters and engineering leaders
            </p>
          </div>

          {/* 2 columns x 3 rows on desktop / tablet, 1 column on mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6">
            {highlightCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className={`glass-panel p-6 rounded-3xl border border-slate-800/90 hover:bg-slate-900/60 ${card.accentBorder} transition-all duration-300 hover:-translate-y-1.5 shadow-xl group flex flex-col justify-between relative overflow-hidden`}
                >
                  {/* Top-Right Soft Gradient Ambient Glow */}
                  <div className={`absolute -top-12 -right-12 w-24 h-24 bg-gradient-to-br ${card.color} opacity-10 blur-xl group-hover:opacity-25 transition-opacity rounded-full`} />

                  <div>
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.color} p-[1px] shadow-glow shrink-0`}>
                        <div className="w-full h-full bg-[#0a0d14] rounded-[15px] flex items-center justify-center text-white">
                          <Icon className="w-5 h-5 text-brand-300 group-hover:scale-110 transition-transform" />
                        </div>
                      </div>

                      <span className={`px-3 py-1 rounded-full text-[10px] font-mono font-semibold border ${card.badgeColor}`}>
                        {card.subtitle}
                      </span>
                    </div>

                    <h4 className="font-heading font-bold text-lg text-white group-hover:text-brand-300 transition-colors mb-2">
                      {card.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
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
