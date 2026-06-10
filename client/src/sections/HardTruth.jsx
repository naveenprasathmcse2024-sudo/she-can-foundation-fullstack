import { useEffect, useRef, useState } from 'react';
import { useInView, motion } from 'framer-motion';
import { AlertCircle, EyeOff, ShieldAlert } from 'lucide-react';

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

export default function HardTruth() {
  const facts = [
    {
      icon: <ShieldAlert className="h-6 w-6 text-brand-coral" />,
      prefix: '1 in ',
      target: 5,
      suffix: ' Girls',
      label: 'Drops out of school',
      description: 'Due to lack of sanitary pads, privacy, and sanitation facilities.'
    },
    {
      icon: <EyeOff className="h-6 w-6 text-brand-purple" />,
      target: 12,
      suffix: '+ Crore',
      label: 'Lack access to hygiene',
      description: 'Relying on unhygienic materials like rags, ash, and leaves.'
    },
    {
      icon: <AlertCircle className="h-6 w-6 text-emerald-500" />,
      target: 120000,
      suffix: '+',
      label: 'Girls Supported',
      description: 'Provided with menstrual kits, awareness books, and educational seminars.'
    }
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-900/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2 font-display"
          >
            The Hard Truth
          </motion.h2>
          <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">
            Underlying issues of menstrual health
          </p>
          <div className="h-1 w-16 bg-gradient-to-r from-brand-purple to-brand-coral mx-auto rounded-full" />
        </div>

        {/* Facts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {facts.map((fact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.15, duration: 0.6, ease: 'easeOut' }}
              className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center group"
            >
              {/* Icon */}
              <div className="p-3.5 rounded-2xl bg-slate-55 dark:bg-slate-800/60 mb-6 border border-slate-100 dark:border-slate-700/40 group-hover:scale-105 transition-transform duration-300">
                {fact.icon}
              </div>

              {/* Stat Value */}
              <div className="text-4xl sm:text-5xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-2 font-display">
                {fact.prefix && <span>{fact.prefix}</span>}
                <AnimatedCounter targetValue={fact.target} />
                <span>{fact.suffix}</span>
              </div>

              {/* Label */}
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-250 mb-2 font-display">
                {fact.label}
              </h3>

              {/* Description */}
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-semibold">
                {fact.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
