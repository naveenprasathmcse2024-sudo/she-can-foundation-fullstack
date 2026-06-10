import { motion } from 'framer-motion';
import studentsImage from '../assets/students_learning.png';

export default function ImageSection() {
  return (
    <section className="py-12 relative overflow-hidden bg-slate-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Animated Image Container */}
        <motion.div 
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative h-[400px] md:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl group border border-slate-200/20 dark:border-slate-800/20"
        >
          {/* Background Image with Hover Scale */}
          <motion.img 
            src={studentsImage} 
            alt="Students collaborating and learning together"
            className="w-full h-full object-cover object-center transition-transform duration-[2000ms] ease-out group-hover:scale-105"
            loading="lazy"
          />

          {/* Gradient dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/30 to-slate-950/40" />

          {/* Centered Glass Card Overlay */}
          <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="glass max-w-2xl w-full p-8 md:p-10 rounded-2xl md:rounded-3xl border border-white/20 dark:border-white/10 text-center shadow-2xl"
            >
              <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 tracking-tight leading-tight">
                Creating Opportunities.<br className="sm:hidden" /> Inspiring Change.
              </h2>
              
              <p className="text-sm md:text-base text-slate-100 dark:text-slate-200 leading-relaxed font-medium mb-0">
                Education is the foundation, but opportunity is the catalyst. We provide the mentorship, technology, and communities where ambition transforms into action.
              </p>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
