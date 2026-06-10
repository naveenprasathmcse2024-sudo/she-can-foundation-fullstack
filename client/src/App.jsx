import useDarkMode from './hooks/useDarkMode';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import qrCodeImg from './assets/qr_code.png';
import { useState } from 'react';

// Components
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import AnimatedBackground from './components/AnimatedBackground';

// Sections
import Hero from './sections/Hero';
import FounderMessage from './sections/FounderMessage';
import Mission from './sections/Mission';
import About from './sections/About';
import DignityCampaign from './sections/DignityCampaign';
import HardTruth from './sections/HardTruth';
import Donate from './sections/Donate';
import JoinUs from './sections/JoinUs';
import ConnectForm from './sections/ConnectForm';
import Footer from './sections/Footer';

// Pages
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';

// ── Main landing page ─────────────────────────────────────────────────────────
function HomePage({ theme, toggleTheme }) {
  const [showDemoModal, setShowDemoModal] = useState(false);

  return (
    <div className="min-h-screen relative transition-colors duration-300 bg-[#fffde7] text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      <ScrollProgress />
      <AnimatedBackground />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="relative z-10">
        <Hero onDonateClick={() => setShowDemoModal(true)} />
        <FounderMessage />
        <Mission />
        <About />
        <DignityCampaign />
        <HardTruth />
        <Donate onDonateClick={() => setShowDemoModal(true)} />
        <JoinUs />
        <ConnectForm />
      </main>

      <Footer />

      {/* Donate / QR Modal */}
      <AnimatePresence>
        {showDemoModal && (
          <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDemoModal(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-[420px] bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 z-10 p-6 text-center"
            >
              <button
                onClick={() => setShowDemoModal(false)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white font-display mt-2 mb-4">
                Support She Can Foundation
              </h3>

              <div className="mx-auto rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-inner bg-white p-3 max-w-[280px]">
                <img src={qrCodeImg} alt="Razorpay UPI QR Code" className="w-full h-auto object-contain" />
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 leading-relaxed font-semibold">
                Scan with any UPI app to donate.<br />
                <span className="text-[10px] text-slate-400 font-medium">
                  This is a demonstration website created for an internship task.
                </span>
              </p>

              <button
                onClick={() => setShowDemoModal(false)}
                className="w-full py-3 px-4 rounded-xl font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700 transition-all duration-200 mt-6 cursor-pointer"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Root with Router ──────────────────────────────────────────────────────────
export default function App() {
  const [theme, toggleTheme] = useDarkMode();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage theme={theme} toggleTheme={toggleTheme} />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
