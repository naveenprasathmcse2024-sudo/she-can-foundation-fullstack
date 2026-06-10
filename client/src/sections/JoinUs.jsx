import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function JoinUs() {
  const scrollToConnect = () => {
    const element = document.getElementById('connect');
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
    <section id="join-us" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Content Box */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <div className="inline-flex items-center space-x-2 bg-rose-50 dark:bg-rose-950/20 px-3.5 py-1.5 rounded-full border border-rose-100/30 dark:border-rose-900/30 text-xs font-bold text-brand-coral uppercase tracking-wider">
              <Sparkles className="h-4.5 w-4.5" />
              <span>Make a Difference</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white font-display">
              Join Our Team
            </h2>

            <p className="text-lg text-slate-700 dark:text-slate-200 font-semibold leading-relaxed">
              Join our team and make a difference in the lives of women in need.
            </p>

            <p className="text-base text-slate-650 dark:text-slate-350 leading-relaxed font-semibold">
              At She Can Foundation, we are committed to creating positive change and empowering women in communities across the globe. Whether you are passionate about education, health, awareness, or community support, there is a place for you on our team.
            </p>

            {/* Action */}
            <div className="pt-4">
              <button
                onClick={scrollToConnect}
                className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl text-white font-extrabold bg-gradient-to-r from-brand-purple via-brand-pink to-brand-coral hover:opacity-95 shadow-lg shadow-brand-purple/20 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span className="flex items-center space-x-2">
                  <span>Join Us</span>
                  <ArrowRight className="h-5 w-5 text-white transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </button>
            </div>
          </motion.div>

          {/* Right Side: Photo Box */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200/20 dark:border-slate-800/20 aspect-4/3 lg:aspect-square group">
              <img 
                src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200&auto=format&fit=crop" 
                alt="Volunteers smiling and collaborating"
                className="w-full h-full object-cover object-center transition-transform duration-[2000ms] group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent pointer-events-none" />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
