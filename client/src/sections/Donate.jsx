import { motion } from 'framer-motion';
import { Heart, Gift, Users, Landmark, Award } from 'lucide-react';

export default function Donate({ onDonateClick }) {
  const tiers = [
    {
      amount: '₹500',
      outcome: '5 girls receive pads for 1 month',
      icon: <Gift className="h-6 w-6 text-rose-500" />,
      color: 'border-rose-100 bg-rose-50/20 dark:bg-rose-950/10'
    },
    {
      amount: '₹1,500',
      outcome: '15 girls receive pads for 3 months',
      icon: <Users className="h-6 w-6 text-brand-purple" />,
      color: 'border-indigo-100 bg-indigo-50/20 dark:bg-indigo-950/10',
      featured: true
    },
    {
      amount: '₹5,000',
      outcome: '25 girls continue school with dignity',
      icon: <Award className="h-6 w-6 text-amber-500" />,
      color: 'border-amber-100 bg-amber-50/20 dark:bg-amber-950/10'
    },
    {
      amount: '₹10,000',
      outcome: 'An entire classroom is free from shame',
      icon: <Landmark className="h-6 w-6 text-emerald-500" />,
      color: 'border-emerald-100 bg-emerald-50/20 dark:bg-emerald-950/10'
    }
  ];

  return (
    <section id="donate" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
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
            How You Can Save Her Dignity
          </motion.h2>
          <div className="h-1 w-20 bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral mx-auto rounded-full mb-6" />
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-350 leading-relaxed font-semibold">
            Every contribution directly funds menstrual kit distribution, hygiene seminars, and school support programs. Choose an impact level below.
          </p>
        </div>

        {/* Donation Tiers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
              className={`relative border rounded-3xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-xl ${
                tier.featured 
                  ? 'border-brand-purple ring-2 ring-brand-purple/20 bg-white dark:bg-slate-900 scale-105 z-10' 
                  : `border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 ${tier.color}`
              }`}
            >
              {/* Highlight ribbon for most popular choice */}
              {tier.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-extrabold tracking-widest text-white bg-brand-purple uppercase">
                  Most Popular
                </span>
              )}

              <div className="space-y-4">
                {/* Icon */}
                <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl w-12 h-12 flex items-center justify-center shadow-sm border border-slate-100 dark:border-slate-700/30">
                  {tier.icon}
                </div>

                {/* Amount */}
                <div className="text-4xl font-extrabold text-slate-950 dark:text-white font-display">
                  {tier.amount}
                </div>

                {/* Outcome description */}
                <p className="text-slate-700 dark:text-slate-200 text-base font-extrabold leading-snug">
                  {tier.outcome}
                </p>
              </div>

              {/* Card Donate CTA */}
              <button
                onClick={onDonateClick}
                className={`w-full py-3.5 px-4 rounded-xl font-bold mt-8 flex items-center justify-center transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                  tier.featured
                    ? 'bg-brand-purple hover:bg-brand-purple-dark text-white shadow-md shadow-brand-purple/25'
                    : 'bg-white hover:bg-slate-105 border border-slate-200 text-slate-800 dark:bg-slate-800 dark:text-white dark:border-slate-700 dark:hover:bg-slate-700'
                }`}
              >
                <Heart className="h-4.5 w-4.5 mr-2 fill-current" />
                <span>Donate Now</span>
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
