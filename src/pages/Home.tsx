import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  ArrowRight, 
  ChevronRight, 
  ShieldCheck, 
  TrendingUp, 
  Zap, 
  MapPin, 
  Home as HomeIcon,
  Search,
  Sparkles
} from "lucide-react";
import { Link } from "react-router-dom";
import { formatCurrency, cn } from "@/src/lib/utils";
import { routeToAI } from "@/src/lib/ai-router";

import { supabase } from "@/src/lib/supabase";

interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  tag: string;
  image: string;
}

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  // AI State
  const [aiInput, setAiInput] = useState("");
  const [aiQuery, setAiQuery] = useState("Looking for a 3BHK villa with Vastu compliance in Coimbatore...");
  const [aiResponse, setAiResponse] = useState("Based on Civil Engineering & Vastu standards, I recommend the North-East alignment. Estimated EMI for this ₹1.8Cr asset is ₹1.4L/mo. Legal checklist: Chitta & Parent Docs verified.");
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleAiInquiry = async () => {
    if (!aiInput.trim() || isAiLoading) return;
    
    setAiQuery(aiInput);
    setAiInput("");
    setIsAiLoading(true);
    
    try {
      const response = await routeToAI(aiInput, 'general');
      setAiResponse(response);
    } catch (e) {
      setAiResponse("I am currently experiencing a neural synchronization error. Please try again.");
    } finally {
      setIsAiLoading(false);
    }
  };

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("properties")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(3);

        if (error) throw error;
        setProperties(data as Property[] || []);
      } catch (err) {
        console.error("Error fetching properties:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  return (
    <div className="space-y-40 pb-40">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-6 md:px-12">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 relative z-20">
          
          {/* Hero Content (Left) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-center space-y-12"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-[1px] bg-gold-500/50" />
              <span className="text-gold-500 text-[10px] uppercase tracking-[0.6em] font-bold">The Pinnacle of Heritage / பாரம்பரியம்</span>
            </div>
            
            <div className="space-y-6">
              <h2 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.9] tracking-tighter">
                Elegance <br/>
                <span className="italic font-light gold-text">Redefined.</span>
              </h2>
              <p className="text-xl md:text-2xl font-display italic text-gray-400 border-l border-gold-500/20 pl-6 py-2">
                நிபுணத்துவ வடிவமைப்பு மற்றும் தொழில்நுட்பத்துடன் <br/> உங்கள் கனவு இல்லம்.
              </p>
            </div>

            <p className="max-w-xl text-white/50 leading-relaxed font-light text-lg">
              KKA Real Estate brings a fusion of traditional Tamil Nadu craftsmanship and futuristic AI intelligence. 
              Discover plots and homes that increase in value and character.
            </p>

            <div className="flex flex-wrap gap-8 pt-4">
              <Link to="/properties" className="group flex items-center gap-4 bg-gold-500 px-10 py-5 text-black font-bold uppercase tracking-widest text-xs hover:bg-white transition-all">
                The Portfolio
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/intelligence" className="flex items-center gap-4 px-10 py-5 border border-white/10 hover:border-gold-500 text-white font-bold uppercase tracking-widest text-xs transition-all">
                AI ROI Engine
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 pt-12 items-center">
              <div>
                <p className="text-3xl font-display text-white">1.4Cr+</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mt-2">Avg. Appreciation</p>
              </div>
              <div>
                <p className="text-3xl font-display text-white">2k+</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mt-2">Elite Clients</p>
              </div>
            </div>
          </motion.div>

          {/* AI Advisor Panel (Right) */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="lg:col-span-5 flex items-center"
          >
            <div className="w-full glass-gold rounded-[3rem] p-12 cinematic-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8">
                 <Sparkles className="text-gold-500/20 w-32 h-32 absolute -top-8 -right-8 rotate-12" />
              </div>

              <div className="relative z-10 space-y-10">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
                  <h3 className="text-gold-500 font-display text-2xl tracking-tighter uppercase">Intelligence Core</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-white/[0.03] p-6 rounded-2xl border border-white/5 transition-all">
                    <p className="text-[10px] text-white/30 uppercase tracking-widest mb-2 font-bold">User Inquiry</p>
                    <p className="text-sm italic text-white/60">"{aiQuery}"</p>
                  </div>
                  
                  <div className="bg-gold-500/10 p-6 rounded-2xl border border-gold-500/20 transition-all min-h-[120px]">
                    <p className="text-[10px] text-gold-500 uppercase tracking-widest mb-2 font-bold flex items-center justify-between">
                      <span>KKA Advisor (Expert Mode)</span>
                      {isAiLoading && <span className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-ping" />}
                    </p>
                    {isAiLoading ? (
                      <div className="space-y-2 mt-4">
                        <div className="h-2 bg-gold-500/20 rounded w-full animate-pulse" />
                        <div className="h-2 bg-gold-500/20 rounded w-5/6 animate-pulse" />
                        <div className="h-2 bg-gold-500/20 rounded w-4/6 animate-pulse" />
                      </div>
                    ) : (
                      <p className="text-sm leading-relaxed text-white/80 line-clamp-4">
                        {aiResponse}
                      </p>
                    )}
                  </div>
                </div>

                <div className="relative">
                  <input 
                    type="text" 
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleAiInquiry(); }}
                    placeholder="Inquire with AI..." 
                    disabled={isAiLoading}
                    className="w-full bg-black/40 border border-white/5 rounded-2xl px-8 py-5 focus:outline-none focus:border-gold-500 transition-all text-sm pr-16 disabled:opacity-50"
                  />
                  <button 
                    onClick={handleAiInquiry}
                    disabled={isAiLoading || !aiInput.trim()}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 gold-gradient rounded-xl flex items-center justify-center cursor-pointer hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100 border-none outline-none"
                  >
                    <ChevronRight size={20} className="text-black" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Ambient Decorative Background */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
           <div className="absolute top-1/4 right-[5%] w-[600px] h-[600px] bg-gold-500/5 blur-[120px] rounded-full" />
           <div className="absolute bottom-0 left-[20%] w-[300px] h-[300px] bg-gold-500/10 blur-[100px] rounded-full" />
        </div>
      </section>

      {/* Philosophy / About Section */}
      <section className="px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="relative group">
          <div className="absolute -inset-4 bg-gold-500/10 rounded-[3rem] blur-2xl group-hover:bg-gold-500/20 transition-all" />
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200" 
            className="relative rounded-[2.5rem] grayscale group-hover:grayscale-0 transition-all duration-1000 object-cover aspect-[4/3]"
            alt="Architecture"
          />
        </div>
        <div className="space-y-10">
          <div className="space-y-4">
            <h4 className="text-gold-500 uppercase tracking-[0.4em] text-[10px] font-bold">The Visionary Approach / தொலைநோக்கு</h4>
            <h3 className="text-4xl md:text-6xl font-display leading-[1.1]">Where Design Meets <br/><span className="italic gold-text">Intelligence.</span></h3>
          </div>
          <p className="text-white/50 text-lg leading-relaxed font-light">
            Founded by Senthilkumar R, KKA Real Estate & Builders transcends conventional property development. 
            We integrate regional heritage with modern AI, ensuring every acre we sell serves as a canvas for your legacy.
          </p>
          <div className="pt-6">
            <Link to="/about" className="text-gold-500 flex items-center gap-4 hover:gap-6 transition-all uppercase tracking-[0.2em] text-[10px] font-bold">
              Learn Our Legacy <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Intelligence Features */}
      <section className="px-8 max-w-7xl mx-auto space-y-24">
        <div className="text-center space-y-6 max-w-2xl mx-auto">
          <h4 className="text-gold-500 uppercase tracking-[0.5em] text-[10px] font-bold">AI Features / செயற்கை நுண்ணறிவு</h4>
          <h2 className="text-4xl md:text-6xl font-display">Proprietary Tech.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { 
              title: "ROI Forecasting", 
              desc: "Predict land value trends in Tamil Nadu with 94% accuracy using custom data models.",
              icon: TrendingUp
            },
            { 
              title: "Vastu Analysis", 
              desc: "Real-time layout scoring ensuring spiritual and architectural harmony.",
              icon: ShieldCheck
            },
            { 
              title: "Virtual Tours", 
              desc: "Experience high-fidelity cinematic fly-throughs of future property developments.",
              icon: Search
            },
          ].map((feature, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="glass p-12 rounded-[2.5rem] space-y-8 group transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-gold-500 group-hover:bg-gold-500 group-hover:text-black transition-all">
                <feature.icon size={28} />
              </div>
              <div className="space-y-4">
                <h4 className="text-2xl font-display tracking-tight whitespace-nowrap">{feature.title}</h4>
                <p className="text-white/40 text-sm leading-relaxed font-light">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="px-8 max-w-7xl mx-auto space-y-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between items-start gap-8">
          <div className="space-y-4">
            <h4 className="text-gold-500 uppercase tracking-[0.5em] text-[10px] font-bold">The Portfolio / சொத்துக்கள்</h4>
            <h3 className="text-4xl md:text-6xl font-display">Refining Luxury.</h3>
          </div>
          <Link to="/properties" className="group text-white/50 hover:text-gold-500 transition-all uppercase tracking-[0.2em] text-[10px] font-bold flex items-center gap-4">
            Full Portfolio <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {properties.length > 0 ? properties.map((prop) => (
            <motion.div 
              key={prop.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="premium-card group"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src={prop.image || "https://images.unsplash.com/photo-1600607687940-c52fb036999c?auto=format&fit=crop&q=80&w=800"} 
                  alt={prop.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute top-8 left-8">
                  <span className="px-4 py-2 glass-gold rounded-full text-[9px] uppercase tracking-widest text-gold-200">
                    {prop.tag || "Exclusive"}
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-8 left-8 right-8 space-y-2">
                  <h4 className="text-2xl font-display text-white">{prop.title}</h4>
                  <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-widest">
                    <MapPin size={12} className="text-gold-500" />
                    {prop.location}
                  </div>
                </div>
              </div>
              <div className="p-8 flex items-center justify-between border-x border-b border-white/5 rounded-b-3xl">
                <div className="text-2xl font-display text-gold-500">
                  {formatCurrency(prop.price)}
                </div>
                <div className="flex gap-4 text-[9px] uppercase tracking-widest text-white/20">
                  <span>{prop.beds} BHK</span>
                  <span>{prop.sqft} SQFT</span>
                </div>
              </div>
            </motion.div>
          )) : (
            [1, 2, 3].map(i => (
              <div key={i} className="premium-card group glass h-[450px] animate-pulse flex flex-col items-center justify-center border border-white/5 relative overflow-hidden">
                 <div className="absolute inset-0 skeleton opacity-20" />
                 <div className="w-12 h-12 rounded-full border border-gold-500/20 flex items-center justify-center mb-4 relative z-10">
                   <div className="w-6 h-6 border-2 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
                 </div>
                 <span className="text-[10px] uppercase tracking-widest text-white/30 italic relative z-10">Initializing Assets...</span>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Visionary Section */}
      <section className="relative py-40 px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gold-900/[0.03] backdrop-blur-3xl" />
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24 relative z-10">
          <div className="lg:w-1/2 relative group">
            <div className="absolute -inset-10 bg-gold-500/5 blur-3xl rounded-full" />
            <div className="relative aspect-square md:aspect-[4/5] rounded-[4rem] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                alt="Senthilkumar R"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
          </div>
          <div className="lg:w-1/2 space-y-12">
            <div className="space-y-6">
              <div className="text-gold-500 text-6xl font-display opacity-30">“</div>
              <p className="text-3xl md:text-5xl font-display leading-[1.2] text-white/90 italic tracking-tight">
                Luxury is not found in the scale of the structure, but in the <span className="gold-text not-italic font-medium">precision</span> of the vision.
              </p>
              <div className="pt-8 flex items-center gap-6">
                <div className="w-16 h-[1px] bg-gold-500/50" />
                <div>
                  <h5 className="text-2xl font-display gold-text uppercase tracking-tighter">Senthilkumar R</h5>
                  <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold mt-1">Founding Visionary | கே.கே.ஏ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="max-w-7xl mx-auto px-8">
        <div className="glass-gold p-16 md:p-32 rounded-[5rem] text-center space-y-12 relative overflow-hidden group">
          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             className="relative z-10 space-y-8"
          >
            <h3 className="text-5xl md:text-8xl font-display tracking-tighter">The Inner <span className="gold-text italic">Circle.</span></h3>
            <p className="text-white/40 max-w-xl mx-auto text-lg font-light leading-relaxed">
              Become part of the most exclusive property community in Tamil Nadu and gain early access to architectural gems.
            </p>
            <div className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto pt-8">
              <input 
                type="email" 
                placeholder="Exquisite Email" 
                className="flex-1 bg-white/[0.03] border border-white/5 rounded-2xl px-8 py-5 focus:outline-none focus:border-gold-500 text-sm transition-all"
              />
              <button className="bg-gold-500 text-black px-10 py-5 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-all">
                Subscribe
              </button>
            </div>
          </motion.div>
          <Sparkles className="absolute -bottom-20 -left-20 w-80 h-80 text-gold-500/5 -rotate-12" />
        </div>
      </section>
    </div>
  );
}
