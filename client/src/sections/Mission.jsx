import { motion } from 'framer-motion';
import { Eye, Award, Sparkles } from 'lucide-react';

export default function Mission() {
  const pillars = [
    {
      icon: <Award className="h-6 w-6 text-rose-500" />,
      title: 'Empower',
      description: 'Cultivating independence, technical skill sets, and economic autonomy to enable self-reliance.'
    },
    {
      icon: <Eye className="h-6 w-6 text-brand-purple" />,
      title: 'Educate',
      description: 'Fostering continuous learning, digital literacy, and fundamental academic access for young girls.'
    },
    {
      icon: <Sparkles className="h-6 w-6 text-amber-500" />,
      title: 'Inspire',
      description: 'Highlighting community successes to motivate structural changes and raise societal support.'
    }
  ];

  return (
    <section id="mission" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Our Mission
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral mx-auto rounded-full mb-8" />
        </div>

        {/* Side-by-Side Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Photo & Statement Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Visual Photo Block */}
            <div className="relative h-[300px] sm:h-[350px] w-full rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800">
              <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1200&auto=format&fit=crop" 
                alt="Women collaborating and learning in workshop"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent" />
            </div>

            {/* Statement Callout Card */}
            <div className="bg-rose-50/50 dark:bg-rose-950/10 border border-rose-100/40 dark:border-rose-900/10 p-6 md:p-8 rounded-2xl">
              <p className="text-xl md:text-2xl text-slate-900 dark:text-rose-100 font-extrabold leading-relaxed font-display text-center">
                "To empower women through education, awareness, support, and opportunities while building stronger and more equitable communities."
              </p>
            </div>
          </motion.div>

          {/* Right Side: Pillars Cards */}
          <div className="lg:col-span-6 space-y-6">
            {pillars.map((pillar, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                className="flex items-start space-x-5 p-6 bg-slate-50 dark:bg-slate-900/35 border border-slate-200/50 dark:border-slate-800/80 rounded-2xl transition-all duration-300 hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700"
              >
                {/* Icon Container */}
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center border border-slate-200/20 dark:border-slate-700/25">
                  {pillar.icon}
                </div>

                {/* Content */}
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white font-display">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-350 leading-relaxed text-sm md:text-base font-semibold">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
