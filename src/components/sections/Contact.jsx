import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { personalDetails } from '../../data/portfolioData';
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin,
  FaUser, FaTag, FaCommentDots, FaArrowRight, FaCheckCircle,
  FaExclamationCircle, FaSpinner
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ submitting: false, success: false, error: null });

  const validate = () => {
    const newErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      newErrors.name = 'Full name is required.';
    }

    if (!trimmedEmail) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!trimmedMessage) {
      newErrors.message = 'Message content cannot be empty.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus({ submitting: false, success: false, error: 'Please correct the highlighted fields.' });
      return;
    }

    setStatus({ submitting: true, success: false, error: null });

    setTimeout(() => {
      setStatus({ submitting: false, success: true, error: null });

      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      const mailtoUrl = `mailto:${personalDetails.email}?subject=${encodeURIComponent(formData.subject.trim() || 'Career Opportunity / Collaboration')}&body=${encodeURIComponent(`Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`)}`;
      window.location.href = mailtoUrl;

      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    }, 900);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative z-10 transition-colors">
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-brand-500/30 text-xs font-semibold text-brand-600 dark:text-brand-400 mb-3 shadow-glow">
            <FaEnvelope className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-slate-100 tracking-tight">
            Contact <span className="text-gradient">Information</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mt-3">
            Open for Software Engineering, Application Security, and Cybersecurity opportunities, research collaborations, and project inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">

          {/* Left Contact Information Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between gap-4"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-xl space-y-6 flex-1">
              <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-2">
                Direct Channels
              </h3>

              <div className="space-y-4">
                <a
                  href={`mailto:${personalDetails.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl glass-panel hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 hover:border-brand-500/40 transition-all duration-300 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center group-hover:scale-110 transition-transform shrink-0">
                    <FaEnvelope className="w-5 h-5 text-rose-500 dark:text-rose-400" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Email Address</span>
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-slate-950 dark:group-hover:text-white transition-colors break-all">{personalDetails.email}</span>
                  </div>
                </a>

                <a
                  href={personalDetails.phoneTel}
                  className="flex items-center gap-4 p-4 rounded-2xl glass-panel hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all duration-300 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform shrink-0">
                    <FaPhone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Phone / WhatsApp</span>
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors">{personalDetails.phone}</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl glass-panel border border-slate-200 dark:border-slate-800">
                  <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                    <FaMapMarkerAlt className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Location</span>
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{personalDetails.location}</span>
                  </div>
                </div>
              </div>

              {/* Social profiles strip */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-3">Developer Profiles</span>
                <div className="flex gap-2.5">
                  <a
                    href={personalDetails.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl glass-panel hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white border border-slate-200 dark:border-slate-700 transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <FaGithub className="w-4 h-4" />
                    <span className="text-xs font-semibold">GitHub</span>
                  </a>

                  <a
                    href={personalDetails.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl glass-panel hover:bg-slate-100 dark:hover:bg-slate-800 text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <FaLinkedin className="w-4 h-4" />
                    <span className="text-xs font-semibold">LinkedIn</span>
                  </a>

                  <a
                    href={personalDetails.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl glass-panel hover:bg-slate-100 dark:hover:bg-slate-800 text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 border border-slate-200 dark:border-slate-700 transition-colors"
                    aria-label="LeetCode Profile"
                  >
                    <SiLeetcode className="w-4 h-4" />
                    <span className="text-xs font-semibold">LeetCode</span>
                  </a>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-slate-200 dark:border-slate-800/80 shadow-2xl relative overflow-hidden"
          >
            <div className="mb-8">
              <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white tracking-tight mb-2">
                Let&apos;s Connect
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
                Have a project, collaboration, or career opportunity in mind? Feel free to send me a message, and I&apos;ll get back to you as soon as possible.
              </p>
            </div>

            <AnimatePresence>
              {status.success && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center gap-3 text-emerald-700 dark:text-emerald-300 text-xs font-medium"
                >
                  <FaCheckCircle className="w-5 h-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>Thank you! Your email client has been opened with your message. I will respond promptly.</span>
                </motion.div>
              )}

              {status.error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-3 text-rose-700 dark:text-rose-300 text-xs font-medium"
                >
                  <FaExclamationCircle className="w-5 h-5 shrink-0 text-rose-600 dark:text-rose-400" />
                  <span>{status.error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                {/* Name Input */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Full Name <span className="text-rose-500 dark:text-rose-400">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                      <FaUser className="w-4 h-4" />
                    </div>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900/90 border text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 transition-colors ${
                        errors.name
                          ? 'border-rose-500/80 focus:ring-rose-500/50'
                          : 'border-slate-300 dark:border-slate-700/80 focus:border-brand-500 focus:ring-brand-500/40'
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <span className="text-[11px] text-rose-600 dark:text-rose-400 mt-1.5 block font-medium">{errors.name}</span>
                  )}
                </div>

                {/* Email Input */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Email Address <span className="text-rose-500 dark:text-rose-400">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                      <FaEnvelope className="w-4 h-4" />
                    </div>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      required
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900/90 border text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 transition-colors ${
                        errors.email
                          ? 'border-rose-500/80 focus:ring-rose-500/50'
                          : 'border-slate-300 dark:border-slate-700/80 focus:border-brand-500 focus:ring-brand-500/40'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <span className="text-[11px] text-rose-600 dark:text-rose-400 mt-1.5 block font-medium">{errors.email}</span>
                  )}
                </div>

              </div>

              {/* Subject Input */}
              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  Subject
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                    <FaTag className="w-4 h-4" />
                  </div>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Software Engineer Role, AppSec Collaboration"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40 transition-colors"
                  />
                </div>
              </div>

              {/* Message Input */}
              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                  Message <span className="text-rose-500 dark:text-rose-400">*</span>
                </label>
                <div className="relative">
                  <div className="absolute top-3.5 left-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                    <FaCommentDots className="w-4 h-4" />
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Write your message here..."
                    required
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white dark:bg-slate-900/90 border text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm focus:outline-none focus:ring-2 transition-colors resize-none ${
                      errors.message
                        ? 'border-rose-500/80 focus:ring-rose-500/50'
                        : 'border-slate-300 dark:border-slate-700/80 focus:border-brand-500 focus:ring-brand-500/40'
                    }`}
                  />
                </div>
                {errors.message && (
                  <span className="text-[11px] text-rose-600 dark:text-rose-400 mt-1.5 block font-medium">{errors.message}</span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status.submitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-500 via-brand-accent to-brand-purple hover:from-brand-600 hover:to-brand-800 text-white font-semibold text-sm shadow-glow transition-all duration-300 flex items-center justify-center gap-2 group active:scale-[0.99] disabled:opacity-60"
              >
                {status.submitting ? (
                  <>
                    <FaSpinner className="w-4 h-4 animate-spin" />
                    <span>Preparing Email...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <FaArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
