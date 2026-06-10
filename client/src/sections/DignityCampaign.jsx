import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';

export default function DignityCampaign() {
  return (
    <section id="dignity" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Her Period Shouldn't End Her Education
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral mx-auto rounded-full" />
        </div>

        {/* Side-by-Side Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Impact Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/20 dark:border-slate-800/20 aspect-4/3 lg:aspect-[3/4] group">
              <img 
                src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1200&auto=format&fit=crop" 
                alt="Schoolchild smiling during education"
                className="w-full h-full object-cover object-center transition-transform duration-[2000ms] group-hover:scale-105"
                loading="lazy"
              />
              {/* Subtle warm pink overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-pink/20 to-transparent pointer-events-none" />
            </div>
          </motion.div>

          {/* Right Side: Emotional Letter Story */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6 text-left order-1 lg:order-2"
          >
            <div className="text-sm font-bold text-brand-coral uppercase tracking-widest flex items-center space-x-1.5">
              <span>Menstrual Dignity Campaign</span>
            </div>

            <div className="space-y-4 font-semibold text-slate-700 dark:text-slate-200 text-base md:text-lg leading-relaxed pl-4 border-l-2 border-brand-pink/30">
              <p className="font-extrabold text-brand-purple text-lg md:text-xl">
                Dear Donor,
              </p>
              
              <p>
                Every month, a 13-year-old girl in a small village is forced to miss five days of school.
              </p>
              
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                Not because she doesn't want to learn.
              </p>
              
              <p className="text-slate-500 dark:text-slate-400 font-medium">
                Not because she is lazy.
              </p>
              
              <p className="font-extrabold text-slate-900 dark:text-white">
                But because she cannot afford something as basic as a sanitary pad.
              </p>
              
              <p>
                She hides at home in shame. She uses rags, newspapers, even unsafe alternatives — risking her health and dignity.
              </p>
              
              <p className="text-slate-650 dark:text-slate-300">
                Slowly, her dreams of education, freedom, and self-respect begin to fade.
              </p>
            </div>

            {/* Heart-wrenching Question */}
            <div className="bg-rose-50/50 dark:bg-rose-950/15 border border-rose-100/30 dark:border-rose-900/10 p-5 rounded-2xl flex items-start space-x-4">
              <HelpCircle className="h-6 w-6 text-brand-coral flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-extrabold text-slate-900 dark:text-white leading-tight font-display text-base md:text-lg">
                  What if it was your sister? Or your daughter?
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-normal">
                  A simple contribution of a sanitary pad pack keeps a girl in school and safeguards her future.
                </p>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
