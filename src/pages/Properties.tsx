import { motion, AnimatePresence } from "motion/react";
import ReactMarkdown from "react-markdown";
import { 
  Building2, 
  MapPin, 
  Search, 
  BedDouble,
  Maximize2,
  ChevronRight,
  TrendingUp,
  Compass,
  Calculator,
  ShieldCheck,
  Building,
  Zap,
  Loader2,
  Send,
  Sparkles,
  MessageCircle,
  X,
  Plus,
  Minus,
  Ruler,
  FileText
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import ServiceModal, { ServiceType } from "@/src/components/ServiceModal";
import { supabase } from "@/src/lib/supabase";
import { formatCurrency, cn } from "@/src/lib/utils";
import { routeToAI, getTaskType } from "@/src/lib/ai-router";

interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  type: string;
  tag: string;
  image: string;
  status: string;
  description?: string;
}

const DEFAULT_PROPERTIES: Property[] = [
  {
    id: 'p1',
    title: 'Golden Aura Villas',
    location: 'Avinashi Road, Coimbatore',
    price: 18500000,
    beds: 3,
    baths: 3,
    sqft: 2400,
    type: 'Villa',
    tag: 'Elite',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200',
    status: 'available',
    description: 'Vastu-compliant luxury villa with private pool and premium finishes.'
  },
  {
    id: 'p2',
    title: 'Emerald Green Estates',
    location: 'Pollachi West, TN',
    price: 4500000,
    beds: 0,
    baths: 0,
    sqft: 1200,
    type: 'Plot',
    tag: 'Hot Deal',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200',
    status: 'available',
    description: 'Perfect investment plot in a growing green corridor.'
  },
  {
    id: 'p3',
    title: 'Blue Horizon Tech-Zone',
    location: 'Saravanampatti, CBE',
    price: 8500000,
    beds: 0,
    baths: 0,
    sqft: 1800,
    type: 'Commercial',
    tag: 'Premium',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
    status: 'available',
    description: 'Prime commercial space in the heart of the IT hub.'
  }
];

export default function Properties() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [properties, setProperties] = useState<Property[]>(DEFAULT_PROPERTIES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("properties")
          .select("*")
          .order("price", { ascending: false });

        if (error) throw error;
        
        // Merge with default properties for demo purposes if DB is empty
        const fetchedProps = Array.isArray(data) ? (data as Property[]) : [];
        const merged = [...fetchedProps, ...DEFAULT_PROPERTIES];
        const unique = Array.from(new Map(merged.map(p => [p.id, p])).values());
        
        setProperties(unique);
      } catch (err) {
        console.error("Error fetching properties from Supabase:", err);
        setProperties(DEFAULT_PROPERTIES);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, []);

  const filtered = properties.filter(p => {
    const matchesType = filter === "All" || p.type === filter;
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                          p.location.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 pb-40 space-y-24">
      {/* 1. Header & Intelligence Menu (NOW AT TOP) */}
      <section className="space-y-12">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="space-y-4 md:space-y-6 max-w-4xl"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-gold-500/50" />
            <span className="text-gold-500 text-[9px] md:text-[10px] uppercase tracking-[0.5em] font-bold">Portfolio / சொத்து பட்டியல்கள்</span>
          </div>
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-display leading-[0.9] tracking-tighter">
            Elite <br className="hidden md:block"/> Listings.
          </h1>
        </motion.div>
      </section>

      {/* 2. Property Display Section (Images & Descriptions) */}
      <section className="space-y-12">
        <div className="flex items-center gap-4">
          <div className="w-8 h-[1px] bg-gold-500/30" />
          <p className="text-[9px] uppercase tracking-[0.4em] text-white/30 font-black">Available Assets</p>
        </div>

        <div className="sticky top-20 md:top-24 z-30 flex flex-col lg:flex-row gap-4 items-center justify-between glass p-2 rounded-2xl md:rounded-[2.5rem] backdrop-blur-2xl border border-white/5">
          <div className="relative w-full lg:w-80 group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-gold-500 transition-colors w-3.5 h-3.5" />
            <input 
              type="text" 
              placeholder="Search assets..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent rounded-xl pl-12 pr-6 py-3.5 focus:outline-none text-[11px] font-medium tracking-wider placeholder:text-white/10"
            />
          </div>

          <div className="flex gap-1 p-1 bg-black/20 rounded-xl w-full lg:w-auto">
            {["All", "Villa", "Plot", "Commercial"].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={cn(
                  "flex-1 lg:flex-none px-5 py-2.5 rounded-lg transition-all text-[9px] uppercase tracking-[0.2em] font-black",
                  filter === t ? "bg-gold-500 text-black shadow-lg shadow-gold-500/10" : "text-white/20 hover:text-white/40"
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1,2,3].map(i => (
              <div key={i} className="aspect-[4/5] rounded-[3rem] bg-white/[0.01] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            <AnimatePresence mode="popLayout">
              {filtered.map((prop) => (
              <motion.div 
                layout
                key={prop.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ scale: 1.02 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gold-500/0 group-hover:bg-gold-500/10 transition-all duration-700 blur-[80px] -z-10 rounded-full" />
                
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] md:rounded-[3.5rem] border border-white/5 bg-luxury-gray transition-all duration-700 group-hover:border-gold-500/30 group-hover:shadow-[0_0_50px_rgba(184,142,47,0.15)]">
                  <img 
                    src={prop.image || "https://images.unsplash.com/photo-1628592102751-ba83b0314276?auto=format&fit=crop&q=80&w=800"} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-100 group-hover:scale-110 transition-all duration-1000 ease-out"
                    alt={prop.title}
                  />
                  
                  <div className="absolute top-8 left-8 right-8 z-20">
                     <div className="flex justify-between items-start">
                       <div className="space-y-1">
                         <h3 className="text-xl md:text-2xl font-display text-white group-hover:gold-text transition-colors leading-none tracking-tight">{prop.title}</h3>
                         <p className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-black">{prop.location}</p>
                       </div>
                       <div className="glass px-2 py-1 rounded text-[7px] gold-text font-black uppercase tracking-widest border border-gold-500/20">Elite</div>
                     </div>
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60 z-10" />
                  
                  <div className="absolute bottom-8 left-8 right-8 space-y-4 z-20">
                     <div className="flex items-center justify-between pt-6 border-t border-white/5">
                        <div className="text-2xl font-display gold-text">{formatCurrency(prop.price)}</div>
                        <div className="flex gap-4 text-[8px] uppercase tracking-widest text-white/20 font-bold">
                            {prop.beds > 0 && <span>{prop.beds} BHK</span>}
                            <span>{prop.sqft} FT²</span>
                        </div>
                     </div>
                  </div>

                  <div className="absolute inset-0 bg-luxury-black/95 opacity-0 group-hover:opacity-100 transition-all duration-500 p-8 md:p-12 flex flex-col justify-between backdrop-blur-lg z-30">
                    <div className="space-y-8">
                       <div className="flex items-center justify-between border-b border-white/5 pb-4">
                          <h4 className="text-gold-500 uppercase tracking-[0.2em] text-[10px] font-black">Strategic Assets</h4>
                          <Zap size={14} className="text-gold-500" />
                       </div>
                       
                       <div className="space-y-6">
                         <div className="space-y-1">
                           <p className="text-[8px] text-white/20 uppercase tracking-widest">Market Valuation</p>
                           <p className="text-2xl font-display text-white leading-none">{formatCurrency(prop.price)}</p>
                         </div>
                         <div className="grid grid-cols-2 gap-6">
                           <div>
                             <p className="text-[8px] text-white/10 uppercase mb-1">Architecture</p>
                             <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest">{prop.type}</p>
                           </div>
                           <div>
                             <p className="text-[8px] text-white/10 uppercase mb-1">Footprint</p>
                             <p className="text-[10px] text-white/60 font-bold uppercase tracking-widest">{prop.sqft} SQFT</p>
                           </div>
                         </div>
                         <div className="p-5 glass rounded-2xl bg-white/[0.01] border-l-2 border-gold-500/20">
                           <p className="text-[10px] text-white/40 leading-relaxed font-light italic mb-0">
                             {prop.description || "Investment-grade property verified with full legal clearance and Vastu alignment."}
                           </p>
                         </div>
                       </div>
                    </div>
                    <button className="w-full py-4 bg-gold-500 text-black text-[9px] uppercase font-black tracking-[0.2em] hover:bg-white transition-all rounded-2xl active:scale-95 shadow-xl shadow-gold-500/10">
                      Reserve Assessment
                    </button>
                  </div>
                </div>
              </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* 3. Neural Advisor Section (AI CHAT) */}
      <section id="ai-consultant" className="space-y-12 pt-12 border-t border-white/5 pb-24">
        <div className="flex flex-col md:flex-row items-baseline gap-6 pb-8">
          <h2 className="text-4xl md:text-6xl font-display italic">Neural Advisory Board.</h2>
          <span className="text-[9px] uppercase tracking-[0.4em] font-black text-gold-500/30 tracking-widest leading-none">Generational Engineering Intelligence</span>
        </div>
        <IntegratedAI />
      </section>

      {!loading && filtered.length === 0 && (
        <div className="text-center py-32 space-y-6">
          <div className="text-gold-500 uppercase tracking-widest text-xs">No records matching parameters</div>
          <p className="text-gray-400 font-light">Contact our advisory board for custom asset discovery.</p>
        </div>
      )}
    </div>

  );
}

function IntegratedAI() {
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Protocol initialized. I am your KKA Real-Estate Intelligence Unit. Requesting precise data on Vastu, Legal, or Structural ROI?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeService, setActiveService] = useState<ServiceType | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isLoading]);

  const handleSend = async (overrideInput?: string) => {
    const textToSend = typeof overrideInput === 'string' ? overrideInput : input;
    if (!textToSend.trim() || isLoading) return;

    const modalTriggers: ServiceType[] = [
      "Blueprint Maker", 
      "Vastu Analysis", 
      "Document Audit", 
      "Document Analysis", 
      "Investment ROI", 
      "Loan Calculator", 
      "Structural Check"
    ];

    if (modalTriggers.includes(textToSend as ServiceType)) {
      setActiveService(textToSend as ServiceType);
      return;
    }

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setIsLoading(true);

    try {
      // Typing delay
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1000));

      const response = await routeToAI(textToSend, 'chat');
      setMessages(prev => [...prev, { role: 'bot', text: response ?? 'No response.' }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: "Neural stream unstable. Attempting reconnection..." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleServiceSubmit = async (prompt: string) => {
    const serviceName = activeService;
    setActiveService(null);
    
    setMessages(prev => [...prev, { role: 'user', text: `Execute ${serviceName} analysis.` }]);
    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const taskType = getTaskType(serviceName ?? '');
      const response = await routeToAI(prompt, taskType);
      setMessages(prev => [...prev, { role: 'bot', text: response ?? 'Analysis complete.' }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: "Neural buffer overflow. Analysis failed." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-12 items-start">
      <AnimatePresence>
        {activeService && (
          <ServiceModal 
            isOpen={!!activeService} 
            type={activeService}
            onClose={() => setActiveService(null)} 
            onSubmit={handleServiceSubmit} 
          />
        )}
      </AnimatePresence>

      {/* COMMAND CENTER DASHBOARD */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Sparkles size={16} className="text-gold-500" />
          <h3 className="text-sm font-display uppercase tracking-[0.3em] text-white/50 italic">Neural Solutions Suite</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {[
            { name: "Vastu Analysis", icon: Compass, desc: "Alignment" },
            { name: "Document Analysis", icon: FileText, desc: "Legal Scan" },
            { name: "Document Audit", icon: ShieldCheck, desc: "Audit" },
            { name: "Blueprint Maker", icon: Ruler, desc: "Architect" },
            { name: "Investment ROI", icon: TrendingUp, desc: "Returns" },
            { name: "Loan Calculator", icon: Calculator, desc: "Finance" },
            { name: "Structural Check", icon: Building, desc: "Verify" }
          ].map((feature) => (
            <button
              key={feature.name}
              onClick={() => handleSend(feature.name)}
              className="group relative h-32 md:h-40 glass rounded-3xl border border-white/5 hover:border-gold-500/30 transition-all duration-500 overflow-hidden text-left p-6 md:p-8"
            >
              <div className="absolute top-0 right-0 p-4 md:p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <feature.icon className="text-gold-500 w-10 h-10 md:w-12 md:h-12 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
              </div>
              <div className="space-y-2 md:space-y-3 relative z-10">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gold-500/10 flex items-center justify-center border border-gold-500/20 group-hover:bg-gold-500 group-hover:text-black transition-all duration-500">
                  <feature.icon size={14} />
                </div>
                <div>
                  <p className="text-[7px] md:text-[9px] text-gold-500/50 uppercase tracking-[0.2em] font-black group-hover:text-gold-500 transition-colors">{feature.desc}</p>
                  <h4 className="text-[10px] md:text-[11px] font-display text-white mt-0.5 md:mt-1 uppercase tracking-widest">{feature.name}</h4>
                </div>
              </div>
            </button>
          ))}
          <div className="hidden md:flex glass rounded-3xl border border-white/5 items-center justify-center p-8 bg-gold-500/5">
             <div className="text-center space-y-2">
                <p className="text-[8px] uppercase tracking-[0.3em] text-gold-500 font-black">System Status</p>
                <div className="flex items-center justify-center gap-2">
                   <div className="w-1 h-1 bg-gold-500 rounded-full animate-pulse" />
                   <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Neural Net Online</p>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-1 glass rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden border border-white/5 flex flex-col h-[600px] md:h-[750px] shadow-2xl relative transition-all duration-700 hover:border-white/10">
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-8 md:p-12 space-y-8 scrollbar-hide scroll-smooth"
        >
          {messages.map((m, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={i} 
              className={cn(
                "flex items-start gap-4",
                m.role === 'user' ? "flex-row-reverse" : "flex-row"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center shrink-0 border mt-1",
                m.role === 'user' ? "bg-gold-500 border-gold-600" : "bg-gradient-to-br from-luxury-black to-luxury-gray border-gold-500/30"
              )}>
                {m.role === 'user' ? <MessageCircle size={14} className="text-black" /> : <Sparkles size={14} className="text-gold-500" />}
              </div>
              <div className={cn(
                "max-w-[90%] p-6 md:p-8 text-xs md:text-sm leading-relaxed prose prose-invert prose-sm",
                m.role === 'user' 
                  ? "bg-gold-500 text-black rounded-[2.5rem] rounded-tr-none font-bold shadow-lg shadow-gold-500/10" 
                  : "bg-gradient-to-b from-white/[0.06] to-transparent text-white/90 rounded-[2.5rem] rounded-tl-none border border-white/10 shadow-2xl backdrop-blur-md"
              )}>
                {m.role === 'bot' ? (
                  <div className="markdown-container prose prose-invert prose-sm max-w-none">
                    <ReactMarkdown
                      components={{
                        code(props) {
                          const { children, className } = props;
                          const isBlock = className?.includes('language-');
                          return isBlock ? (
                            <pre className="bg-black/60 border border-white/10 rounded-2xl p-6 overflow-x-auto scrollbar-hide shadow-inner my-4">
                              <code className="text-[13px] font-mono leading-relaxed text-white/80">{children}</code>
                            </pre>
                          ) : (
                            <code className="bg-white/10 px-1.5 py-0.5 rounded text-gold-500 font-mono text-[11px]">{children}</code>
                          );
                        },
                        ul({ children }) {
                          return <ul className="list-disc pl-6 space-y-3 my-6 text-white/70">{children}</ul>;
                        },
                        ol({ children }) {
                          return <ol className="list-decimal pl-6 space-y-3 my-6 text-white/70">{children}</ol>;
                        },
                        li({ children }) {
                          return <li className="marker:text-gold-500/50 pl-2">{children}</li>;
                        },
                        p({ children }) {
                          return <p className="mb-5 last:mb-0 leading-relaxed text-white/80">{children}</p>;
                        },
                        strong({ children }) {
                          return <strong className="text-gold-500 font-bold tracking-wide">{children}</strong>;
                        },
                        h1({ children }) { return <h1 className="text-2xl font-display gold-text mb-6 mt-8">{children}</h1>; },
                        h2({ children }) { return <h2 className="text-xl font-display text-white mb-4 mt-6">{children}</h2>; },
                        h3({ children }) { return <h3 className="text-lg font-display text-white/90 mb-3 mt-5">{children}</h3>; }
                      }}
                    >
                      {m.text}
                    </ReactMarkdown>
                  </div>
                ) : (
                  m.text
                )}
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <div className="flex justify-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                <Loader2 size={14} className="animate-spin text-gold-500" />
              </div>
              <div className="p-6 bg-white/[0.02] rounded-[2rem] border border-white/5 animate-pulse">
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/20 font-black">Decrypting Neural Response...</span>
              </div>
            </div>
          )}
        </div>

        <div className="p-8 md:p-10 bg-black/60 backdrop-blur-3xl border-t border-white/10">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-gold-500/20 to-transparent rounded-[2.5rem] blur opacity-25 group-focus-within:opacity-50 transition duration-1000" />
            <div className="relative flex items-center gap-4">
              <input 
                id="integrated-chat-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder="Submit your query (BHK, Area, Direction, etc...)"
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl md:rounded-[2.5rem] px-8 py-5 md:py-8 focus:outline-none focus:border-gold-500/50 text-sm text-white transition-all placeholder:text-white/10 shadow-2xl"
              />
              <button 
                onClick={() => handleSend()}
                className="p-5 md:p-6 bg-gold-500 text-black rounded-2xl md:rounded-[2rem] hover:bg-white transition-all shadow-xl shadow-gold-500/20 active:scale-95 group-hover:shadow-gold-500/40"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
          <div className="flex justify-between items-center mt-6 px-4">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[8px] uppercase tracking-[0.2em] text-white/20 font-bold">Neural Engine v4.1 Active</span>
            </div>
            <button 
              onClick={() => setMessages([{ role: 'bot', text: 'Neural buffer cleared. New session initiated. How can I assist?' }])}
              className="text-[8px] uppercase tracking-widest text-white/10 hover:text-gold-500 transition-colors"
            >
              Reset Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
