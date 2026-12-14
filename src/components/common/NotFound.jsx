import React from 'react';
import { motion } from 'framer-motion';
import { FaHome, FaExclamationTriangle } from 'react-icons/fa';

export const NotFound = ({ onReset }) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-50 bg-slate-50 dark:bg-[#0a0d14]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-slate-800 text-center max-w-md w-full shadow-2xl"
      >
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 dark:text-amber-400 mx-auto mb-6 shadow-glow">
          <FaExclamationTriangle className="w-8 h-8" />
        </div>

        <h1 className="font-heading font-extrabold text-6xl text-gradient mb-2">404</h1>
        <h2 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-3">Page Not Found</h2>
        <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed mb-8">
          The route or resource you are looking for has been moved, renamed, or does not exist.
        </p>

        <button
          onClick={onReset || (() => { window.location.href = '/'; })}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-brand-accent hover:from-brand-600 hover:to-brand-700 text-white font-semibold text-xs shadow-glow transition-all"
        >
          <FaHome className="w-4 h-4" />
          <span>Return to Portfolio</span>
        </button>
      </motion.div>
    </div>
  );
};
