import { motion } from 'framer-motion';
import { UserCheck, Globe, Trophy, Compass } from 'lucide-react';

export default function Programs() {
  const programs = [
    {
      icon: <UserCheck className="h-7 w-7 text-brand-purple" />,
      title: 'Student Development',
      description: 'One-on-one mentorship pairing, career mapping workshops, resume polishing, and placement counseling to jumpstart professional paths.'
    },
    {
      icon: <Globe className="h-7 w-7 text-brand-pink" />,
      title: 'Community Outreach',
      description: 'Field campaigns, social awareness drives, and collaboration initiatives that build a bridge between students and underprivileged families.'
    },
    {
      icon: <Trophy className="h-7 w-7 text-brand-blue" />,
      title: 'Leadership Training',
      description: 'Project coordination bootcamps, public speaking circles, and board simulation programs that shape decisive, empathetic young leaders.'
    },
    {
      icon: <Compass className="h-7 w-7 text-emerald-500" />,
      title: 'Learning Opportunities',
      description: 'Practical training courses, specialized tech credentials, coding cohorts, and scholarship pathways for deserving candidates.'
    }
  ];

  return (
    <section id="programs" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-slate-900/30">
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
            What We Do
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-blue mx-auto rounded-full mb-6" />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-lg text-slate-600 dark:text-slate-350 leading-relaxed font-medium"
          >
            We run comprehensive, action-oriented programs designed to touch every aspect of a student's personal and professional journey.
          </motion.p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="bg-white dark:bg-slate-800/40 p-8 rounded-2xl border border-slate-150 dark:border-slate-800/80 shadow-md hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 flex flex-col group"
            >
              {/* Icon container */}
              <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 mb-6 flex items-center justify-self-start self-start border border-slate-200/30 dark:border-slate-700/30 group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-slate-100 group-hover:scale-105 transition-all duration-300">
                {program.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight font-display">
                {program.title}
              </h3>

              {/* Description */}
              <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-sm sm:text-base font-medium flex-grow">
                {program.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
