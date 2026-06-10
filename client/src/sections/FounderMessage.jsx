import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function FounderMessage() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/20 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="bg-white dark:bg-slate-900 rounded-3xl p-8 md:p-14 border border-slate-200/60 dark:border-slate-800 shadow-xl relative"
        >
          {/* Large decorative quotation mark */}
          <Quote className="absolute right-8 top-8 h-20 w-20 text-slate-100 dark:text-slate-800/60 pointer-events-none -z-0" />

          <div className="relative z-10 flex flex-col items-center text-center space-y-8">
            {/* Header */}
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2 font-display">
                A Message From Our Founder
              </h2>
              <div className="h-1 w-16 bg-gradient-to-r from-brand-purple to-brand-coral mx-auto rounded-full" />
            </div>

            {/* Quote Block */}
            <blockquote className="max-w-2xl text-lg md:text-xl text-slate-700 dark:text-slate-200 leading-relaxed font-semibold italic border-l-4 border-brand-coral pl-4 md:pl-6 text-left">
              "Together, we can break down barriers and empower women. At She Can Foundation, we believe that if we all do our part, there is no challenge too great to overcome. Join us in our mission to create a world where every woman has the opportunity to thrive and succeed."
            </blockquote>

            {/* Author Profile */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 w-full max-w-xs">
              <h3 className="text-lg font-bold text-slate-950 dark:text-white tracking-wide font-display">
                REETA MISHRA
              </h3>
              <p className="text-xs font-bold text-brand-purple dark:text-brand-purple-light uppercase tracking-widest mt-1">
                Founder & President
              </p>
              <p className="text-xs font-semibold text-slate-400 dark:text-slate-500">
                She Can Foundation
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
