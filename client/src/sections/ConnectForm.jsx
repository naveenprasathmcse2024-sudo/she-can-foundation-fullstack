import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, MessageSquare, Loader2, Send, AlertCircle } from 'lucide-react';

export default function ConnectForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [focused, setFocused] = useState({ name: false, email: false, message: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleFocus = (field) => setFocused((prev) => ({ ...prev, [field]: true }));
  const handleBlur = (field) => setFocused((prev) => ({ ...prev, [field]: false }));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (submitError) setSubmitError('');
  };

  const validate = () => {
    let valid = true;
    const newErrors = { name: '', email: '', message: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'Full Name is required';
      valid = false;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email Address is required';
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      valid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
      valid = false;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Submission failed. Please try again.');
      }

      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="connect" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-slate-950">

      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 rounded-full bg-brand-purple/5 dark:bg-brand-purple/2 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-brand-pink/5 dark:bg-brand-pink/2 blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Connect With She Can Foundation
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral mx-auto rounded-full mb-6" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-lg text-slate-650 dark:text-slate-350 font-medium"
          >
            Have questions, ideas, or want to support our mission? We'd love to hear from you.
          </motion.p>
        </div>

        {/* Main Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-8 md:p-12 border border-slate-200/50 dark:border-slate-800/80 shadow-2xl relative"
        >
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-8"
                noValidate
              >
                {/* Name Field */}
                <div className="space-y-1 relative">
                  <div className="relative flex items-center">
                    <User className={`absolute left-4 h-5 w-5 transition-colors duration-250 ${focused.name ? 'text-brand-purple' : 'text-slate-400 dark:text-slate-500'}`} />
                    <input
                      type="text"
                      name="name"
                      id="contact-name"
                      value={formData.name}
                      onFocus={() => handleFocus('name')}
                      onBlur={() => handleBlur('name')}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      autoComplete="name"
                      className={`w-full pl-12 pr-4 py-4 rounded-xl border bg-white/50 dark:bg-slate-900/30 text-slate-900 dark:text-white font-semibold outline-none transition-all duration-200 ${
                        errors.name
                          ? 'border-rose-500 ring-1 ring-rose-500/20'
                          : focused.name
                          ? 'border-brand-purple ring-2 ring-brand-purple/10'
                          : 'border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    />
                    <label
                      htmlFor="contact-name"
                      className={`absolute left-12 transition-all duration-200 pointer-events-none font-semibold ${
                        focused.name || formData.name
                          ? 'text-xs -translate-y-6 translate-x-[-12px] bg-white dark:bg-slate-900 px-2 py-0.5 rounded text-brand-purple dark:text-brand-purple-light shadow-sm border border-slate-100 dark:border-slate-800'
                          : 'text-sm text-slate-455 dark:text-slate-400'
                      }`}
                    >
                      Full Name
                    </label>
                  </div>
                  {errors.name && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-rose-500 font-semibold pl-2">
                      {errors.name}
                    </motion.p>
                  )}
                </div>

                {/* Email Field */}
                <div className="space-y-1 relative">
                  <div className="relative flex items-center">
                    <Mail className={`absolute left-4 h-5 w-5 transition-colors duration-250 ${focused.email ? 'text-brand-purple' : 'text-slate-400 dark:text-slate-500'}`} />
                    <input
                      type="email"
                      name="email"
                      id="contact-email"
                      value={formData.email}
                      onFocus={() => handleFocus('email')}
                      onBlur={() => handleBlur('email')}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      autoComplete="email"
                      className={`w-full pl-12 pr-4 py-4 rounded-xl border bg-white/50 dark:bg-slate-900/30 text-slate-900 dark:text-white font-semibold outline-none transition-all duration-200 ${
                        errors.email
                          ? 'border-rose-500 ring-1 ring-rose-500/20'
                          : focused.email
                          ? 'border-brand-purple ring-2 ring-brand-purple/10'
                          : 'border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    />
                    <label
                      htmlFor="contact-email"
                      className={`absolute left-12 transition-all duration-200 pointer-events-none font-semibold ${
                        focused.email || formData.email
                          ? 'text-xs -translate-y-6 translate-x-[-12px] bg-white dark:bg-slate-900 px-2 py-0.5 rounded text-brand-purple dark:text-brand-purple-light shadow-sm border border-slate-100 dark:border-slate-800'
                          : 'text-sm text-slate-455 dark:text-slate-400'
                      }`}
                    >
                      Email Address
                    </label>
                  </div>
                  {errors.email && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-rose-500 font-semibold pl-2">
                      {errors.email}
                    </motion.p>
                  )}
                </div>

                {/* Message Field */}
                <div className="space-y-1 relative">
                  <div className="relative flex items-start">
                    <MessageSquare className={`absolute left-4 top-4.5 h-5 w-5 transition-colors duration-250 ${focused.message ? 'text-brand-purple' : 'text-slate-400 dark:text-slate-500'}`} />
                    <textarea
                      name="message"
                      id="contact-message"
                      value={formData.message}
                      onFocus={() => handleFocus('message')}
                      onBlur={() => handleBlur('message')}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      rows={5}
                      className={`w-full pl-12 pr-4 py-4 rounded-xl border bg-white/50 dark:bg-slate-900/30 text-slate-900 dark:text-white font-semibold outline-none transition-all duration-200 resize-none ${
                        errors.message
                          ? 'border-rose-500 ring-1 ring-rose-500/20'
                          : focused.message
                          ? 'border-brand-purple ring-2 ring-brand-purple/10'
                          : 'border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    />
                    <label
                      htmlFor="contact-message"
                      className={`absolute left-12 top-4.5 transition-all duration-200 pointer-events-none font-semibold ${
                        focused.message || formData.message
                          ? 'text-xs -translate-y-6.5 translate-x-[-12px] bg-white dark:bg-slate-900 px-2 py-0.5 rounded text-brand-purple dark:text-brand-purple-light shadow-sm border border-slate-100 dark:border-slate-800'
                          : 'text-sm text-slate-455 dark:text-slate-400'
                      }`}
                    >
                      Message
                    </label>
                  </div>
                  {errors.message && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-xs text-rose-500 font-semibold pl-2">
                      {errors.message}
                    </motion.p>
                  )}
                </div>

                {/* Server-side error banner */}
                <AnimatePresence>
                  {submitError && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-start gap-3 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50"
                    >
                      <AlertCircle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                      <p className="text-sm font-semibold text-rose-600 dark:text-rose-400">{submitError}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full relative flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-bold text-white bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral hover:opacity-95 shadow-lg shadow-brand-purple/20 transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Application</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              /* ── Success State ─────────────────────────────────── */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="text-center py-8 flex flex-col items-center justify-center space-y-6"
              >
                {/* Animated checkmark */}
                <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/50 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/10">
                  <motion.svg className="w-10 h-10 text-emerald-500" viewBox="0 0 52 52">
                    <motion.circle
                      cx="26" cy="26" r="23"
                      fill="none" stroke="currentColor" strokeWidth="3.5"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5 }}
                    />
                    <motion.path
                      fill="none" stroke="currentColor" strokeWidth="4"
                      strokeLinecap="round" strokeLinejoin="round"
                      d="M16 27l8 8 14-15"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.4, duration: 0.4 }}
                    />
                  </motion.svg>
                </div>

                <div className="space-y-3">
                  <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white font-display">
                    🎉 Message Received Successfully
                  </h3>
                  <p className="text-lg text-slate-700 dark:text-slate-200 font-semibold">
                    Thank you for connecting with She Can Foundation.
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 font-medium">
                    Your message has been securely received by our team. We appreciate your interest and support.
                  </p>
                </div>

                <button
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-3 rounded-xl font-bold bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 transition-colors duration-250 cursor-pointer"
                >
                  Send Another Message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
