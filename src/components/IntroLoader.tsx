import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export default function IntroLoader({ onFinish }: { onFinish: () => void }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sequence = async () => {
      await new Promise(r => setTimeout(r, 800)); // Dark ambient reveal
      setStep(1); // Logo/Symbol slow reveal
      await new Promise(r => setTimeout(r, 1200));
      setStep(2); // Brand Name
      await new Promise(r => setTimeout(r, 1200));
      setStep(3); // Founder Note
      await new Promise(r => setTimeout(r, 1200));
      onFinish();
    };
    sequence();
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[9999] bg-luxury-black flex items-center justify-center overflow-hidden">
      {/* Background Particles Simulation */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-[1px] w-[1px] bg-gold-400 rounded-full shadow-[0_0_8px_rgba(255,215,0,0.5)]"
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              opacity: 0 
            }}
            animate={{ 
              y: [null, -100],
              opacity: [0, 1, 0],
            }}
            transition={{ 
              duration: Math.random() * 4 + 3, 
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="reveal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
            className="relative"
          >
            <div className="w-24 h-24 rounded-full border border-gold-500/10 flex items-center justify-center relative">
              <motion.div 
                className="absolute inset-0 rounded-full border-t border-gold-500/40"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              <div className="text-gold-500 font-display text-2xl tracking-tighter">KKA</div>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="name"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center space-y-4"
          >
            <h1 className="text-2xl md:text-4xl font-display gold-text tracking-[0.4em] uppercase">
              KKA Private Estates
            </h1>
            <p className="text-[10px] uppercase tracking-[0.5em] text-white/20 font-bold">Coimbatore • Real Estate & Builders</p>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="owner"
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.1em" }}
            exit={{ opacity: 0 }}
            className="text-center space-y-4"
          >
            <span className="text-white/20 text-[9px] tracking-[0.4em] uppercase mb-4 block font-bold italic">Curating Future Legacies</span>
            <h2 className="text-4xl md:text-6xl font-display gold-text tracking-tighter">
              Senthilkumar R
            </h2>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        className="absolute bottom-20 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-white/[0.05]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 4 }}
      />
    </div>
  );
}
