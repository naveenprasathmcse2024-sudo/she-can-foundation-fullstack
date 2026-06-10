import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ShieldCheck, X, FileText } from 'lucide-react';
import certificateImg from '../assets/certificate.png';

export default function About() {
  const [showCertModal, setShowCertModal] = useState(false);

  const handleLearnMoreScroll = (e) => {
    e.preventDefault();
    const element = document.getElementById('dignity');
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
    <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Global Vision, Local Action
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral mx-auto rounded-full" />
        </div>

        {/* Content Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Content & Action Buttons */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <p className="text-lg text-slate-700 dark:text-slate-200 font-semibold leading-relaxed">
              We are She Can Foundation, a non-governmental organization registered under the Indian Society Act, 1860, dedicated to empowering women and creating a more equitable society.
            </p>
            
            <p className="text-base text-slate-600 dark:text-slate-350 leading-relaxed font-semibold">
              We provide support, resources, and training to women in communities across the globe, working closely with local organizations, governments, and communities to ensure that our programs are effective and sustainable.
            </p>
            
            <p className="text-base text-slate-650 dark:text-slate-350 leading-relaxed font-medium">
              Through advocacy campaigns and initiatives, we raise awareness of women's issues and create opportunities for lasting social impact. We believe that by working together, we can revolutionize society and create a better world for all.
            </p>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#dignity"
                onClick={handleLearnMoreScroll}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-bold bg-brand-purple hover:bg-brand-purple-dark text-white shadow-md shadow-brand-purple/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <BookOpen className="h-5 w-5 mr-2" />
                <span>Learn More</span>
              </a>

              <button
                onClick={() => setShowCertModal(true)}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700/50 shadow-sm transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <ShieldCheck className="h-5 w-5 mr-2 text-rose-500" />
                <span>Our Certificates</span>
              </button>
            </div>
          </motion.div>

          {/* Right Side: Visual Graphic / Unsplash Photo */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/20 dark:border-slate-800/20 aspect-4/3 lg:aspect-square group">
              <img 
                src="https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?q=80&w=1200&auto=format&fit=crop" 
                alt="Rural outreach and self help groups"
                className="w-full h-full object-cover object-center transition-transform duration-[2000ms] group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent pointer-events-none" />
            </div>
          </motion.div>

        </div>

      </div>

      {/* Interactive Certificates Modal */}
      <AnimatePresence>
        {showCertModal && (
          <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCertModal(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            {/* Modal Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800 z-10 p-6 md:p-8 text-left"
            >
              {/* Close button */}
              <button 
                onClick={() => setShowCertModal(false)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 hover:bg-slate-250 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 hover:text-slate-800 dark:text-slate-350 dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-start space-x-4 mb-4">
                <div className="p-3 bg-rose-50 dark:bg-rose-950/30 rounded-2xl border border-rose-100 dark:border-rose-900/30 text-rose-500">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                    Our Certificate
                  </h3>
                  <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                    Registration compliance & recognition records
                  </p>
                </div>
              </div>

              {/* Certificate Image display */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white p-2">
                <img 
                  src={certificateImg} 
                  alt="She Can Foundation Registration Certificate" 
                  className="w-full h-auto object-contain rounded-lg"
                />
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setShowCertModal(false)}
                  className="px-6 py-2.5 rounded-xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-850 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
