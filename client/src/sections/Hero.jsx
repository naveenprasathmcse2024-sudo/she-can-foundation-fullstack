import { motion } from 'framer-motion';
import { Heart, Users } from 'lucide-react';

export default function Hero({ onDonateClick }) {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20"
    >
      {/* Real Unsplash NGO Image Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-[url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1920&auto=format&fit=crop')]"
        aria-hidden="true"
      />
      {/* Light warm overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/60 via-slate-800/40 to-slate-900/50" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass-card rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl max-w-3xl mx-auto text-slate-800 dark:text-white"
        >
          {/* Highlight Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-rose-50 dark:bg-rose-950/40 text-brand-coral font-bold text-xs sm:text-sm tracking-wide mb-6 uppercase border border-rose-100 dark:border-rose-900/30"
          >
            <span>Empower. Educate. Inspire.</span>
          </motion.div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-slate-900 dark:text-white font-display">
            Together We Can<br />
            <span className="bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral bg-clip-text text-transparent">
              Change The World
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-650 dark:text-slate-200 leading-relaxed font-semibold mb-8 max-w-2xl mx-auto">
            She Can Foundation is a non-governmental organization dedicated to empowering women, supporting education, promoting menstrual health awareness, and creating opportunities for lasting social change.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={onDonateClick}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl text-white font-bold bg-gradient-to-r from-brand-coral via-brand-pink to-brand-purple hover:opacity-95 shadow-lg shadow-brand-coral/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Heart className="h-5 w-5 mr-2 fill-current" />
              <span>Donate Now</span>
            </button>

            <button
              onClick={() => scrollToSection('join-us')}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 dark:bg-slate-800 dark:text-white dark:border-slate-700 dark:hover:bg-slate-700 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <Users className="h-5 w-5 mr-2" />
              <span>Join Our Team</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
