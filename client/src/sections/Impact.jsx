import { useEffect, useRef, useState } from 'react';
import { useInView, motion } from 'framer-motion';
import { GraduationCap, Landmark, HelpCircle, Heart } from 'lucide-react';

function AnimatedCounter({ targetValue, duration = 1.8 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      let startTime = null;
      
      const animateCount = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / (duration * 1000), 1);
        
        const easeOutQuad = (t) => t * (2 - t);
        const currentCount = Math.floor(easeOutQuad(progress) * targetValue);
        
        setCount(currentCount);
        
        if (progress < 1) {
          window.requestAnimationFrame(animateCount);
        } else {
          setCount(targetValue);
        }
      };
      
      window.requestAnimationFrame(animateCount);
    }
  }, [isInView, targetValue, duration]);

  return <span ref={ref} className="tabular-nums">{count.toLocaleString()}</span>;
}

export default function Impact() {
  const stats = [
    {
      icon: <GraduationCap className="h-6 w-6 text-brand-purple" />,
      target: 120000,
      suffix: '+',
      label: 'Girls Supported',
      description: 'Gaining access to hygienic materials and education support.'
    },
    {
      icon: <HelpCircle className="h-6 w-6 text-brand-pink" />,
      target: 500,
      suffix: '+',
      label: 'Awareness Programs',
      description: 'Conducted in rural schools to break cultural taboos.'
    },
    {
      icon: <Landmark className="h-6 w-6 text-brand-coral" />,
      target: 100,
      suffix: '+',
      label: 'Communities Reached',
      description: 'Securing safe practices across local self-help networks.'
    },
    {
      icon: <Heart className="h-6 w-6 text-emerald-500" />,
      target: 1000,
      suffix: 's of',
      label: 'Lives Impacted',
      description: 'Inspiring lasting change, confidence, and self-respect.'
    }
  ];

  return (
    <section id="impact" className="py-24 bg-slate-50 dark:bg-slate-900/20 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4"
          >
            Our Impact
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral mx-auto rounded-full mb-6" />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-lg text-slate-600 dark:text-slate-350 leading-relaxed font-semibold"
          >
            Empowering girls, breaking taboos, and transforming rural education.
          </motion.p>
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-md hover:shadow-lg transition-all duration-350 flex flex-col items-center text-center group"
            >
              {/* Icon Container */}
              <div className="p-3.5 rounded-2xl bg-slate-55 dark:bg-slate-800/80 mb-6 flex items-center justify-center border border-slate-100 dark:border-slate-700/40 group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>

              {/* Number Counter */}
              <div className="text-4xl sm:text-5xl font-extrabold tracking-tight font-display bg-gradient-to-r from-slate-950 via-slate-800 to-slate-650 bg-clip-text text-transparent dark:from-white dark:to-slate-400 mb-3">
                {stat.suffix === 's of' ? (
                  <>
                    <span>Thousands</span>
                  </>
                ) : (
                  <>
                    <AnimatedCounter targetValue={stat.target} />
                    <span>{stat.suffix}</span>
                  </>
                )}
              </div>

              {/* Label */}
              <h3 className="text-lg font-bold text-slate-850 dark:text-slate-200 mb-2 font-display">
                {stat.label}
              </h3>

              {/* Description */}
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-semibold">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
