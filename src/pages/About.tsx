import { motion } from "motion/react";
import { User, Award, History, Building2 } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20 pb-40 space-y-40">
      <section className="space-y-12 max-w-4xl">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="space-y-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-gold-500" />
            <span className="text-gold-500 text-[10px] uppercase tracking-[0.5em] font-bold">A Legacy of Trust / நம்பிக்கை</span>
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.85] tracking-tighter">
            Architecting <br /> <span className="gold-text italic">Generations.</span>
          </h1>
          <p className="text-xl text-white/40 font-light max-w-2xl leading-relaxed italic border-l border-white/10 pl-8">
            Decades of commitment to Tamil Nadu's architectural development. We blend ancestral wisdom with predictive neural modeling to secure your financial legacy.
          </p>
        </motion.div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
        {[
          { 
            title: "Honest Heritage", 
            desc: "Decades of trust-building with absolute transparency and documentation precision.",
            icon: History 
          },
          { 
            title: "Quantum Strategy", 
            desc: "Integrated neural systems for property valuation and ROI assurance.",
            icon: Award 
          },
          { 
            title: "Elite Partners", 
            desc: "Collaborations with world-class structural engineers and cinematic designers.",
            icon: Building2 
          },
        ].map((item, i) => (
          <motion.div 
            key={i} 
            whileHover={{ y: -10 }}
            className="glass p-12 rounded-[3.5rem] space-y-10 group transition-all"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-black transition-all">
              <item.icon size={28} />
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-display tracking-tight text-white">{item.title}</h3>
              <p className="text-white/30 text-sm font-light leading-relaxed">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <section className="relative group">
        <div className="absolute -inset-10 bg-gold-500/[0.03] blur-3xl rounded-[5rem]" />
        <div className="relative glass p-12 lg:p-24 rounded-[4rem] flex flex-col lg:flex-row items-center gap-24 overflow-hidden">
          <div className="lg:w-1/2 space-y-12">
            <div className="space-y-6">
              <h4 className="text-gold-500 uppercase tracking-[0.4em] text-[10px] font-bold">The Visionary / நிறுவனர்</h4>
              <h2 className="text-4xl md:text-6xl font-display leading-tight tracking-tighter">Senthilkumar R</h2>
            </div>
            <p className="text-white/60 text-xl font-display italic leading-relaxed">
              "KKA Real Estate is not just a commercial venture; it is a promise of stability for the Tamil families we serve."
            </p>
            <div className="pt-8 border-t border-white/5 space-y-2">
              <div className="text-gold-500 font-bold uppercase tracking-[0.2em] text-[10px]">Managing Director</div>
              <div className="text-white/20 text-[9px] uppercase tracking-widest font-bold">Founded In 2004 | கோவை</div>
            </div>
          </div>
          <div className="lg:w-1/2 aspect-square lg:aspect-[4/5] rounded-[3rem] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-1000">
            <img 
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=1200" 
              alt="Leadership"
              className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-all duration-1000"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
