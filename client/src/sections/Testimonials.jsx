import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      initials: 'SJ',
      gradient: 'from-brand-purple to-brand-blue',
      name: 'Sarah Jenkins',
      role: 'Student, Web Dev Cohort',
      text: 'The web development cohort completely changed my trajectory. I went from having zero coding knowledge to building real-world projects and securing my first internship within months.'
    },
    {
      initials: 'PP',
      gradient: 'from-brand-pink to-brand-purple',
      name: 'Priya Patel',
      role: 'Volunteer Mentor',
      text: 'Volunteering as a mentor at She Can Foundation has been an incredibly rewarding experience. Seeing the spark of curiosity in these students and watching them build leadership confidence is priceless.'
    },
    {
      initials: 'AD',
      gradient: 'from-brand-blue to-brand-pink',
      name: 'Aisha Diop',
      role: 'Student, Leadership Program',
      text: 'She Can Foundation provided me with not just learning bootcamps, but a community of mentors who supported me through every challenge. I now feel fully equipped to lead my own local initiatives.'
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-slate-50 dark:bg-slate-900/30">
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
            What Our Community Says
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-blue mx-auto rounded-full mb-6" />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-lg text-slate-600 dark:text-slate-350 leading-relaxed font-medium"
          >
            Hear directly from the students whose lives have been transformed and the volunteers who drive our mission forward.
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.15, duration: 0.6, ease: 'easeOut' }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="glass-card rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:shadow-brand-purple/5 relative overflow-hidden flex flex-col justify-between group border border-slate-200/40 dark:border-slate-800/40"
            >
              {/* Quote Icon Background decoration */}
              <Quote className="absolute right-6 top-6 h-10 w-10 text-slate-200/50 dark:text-slate-800/50 -z-10 group-hover:scale-110 transition-transform duration-300" />
              
              {/* Text */}
              <p className="text-slate-650 dark:text-slate-300 leading-relaxed italic text-sm sm:text-base font-semibold mb-6 flex-grow">
                "{test.text}"
              </p>

              {/* User Meta Row */}
              <div className="flex items-center space-x-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                {/* Custom Gradient Avatar */}
                <div className={`h-12 w-12 rounded-full bg-gradient-to-tr ${test.gradient} flex items-center justify-center text-white font-extrabold text-sm shadow-md`}>
                  {test.initials}
                </div>
                
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-base tracking-tight font-display">
                    {test.name}
                  </h3>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {test.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
