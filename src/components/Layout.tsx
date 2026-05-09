import { motion, AnimatePresence } from "motion/react";
import { 
  Building2, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Sparkles, 
  Search,
  LayoutDashboard,
  UserCircle,
  Menu,
  X
} from "lucide-react";
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/src/lib/utils";

import AIAssistant from "./AIAssistant";


export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Portfolio", path: "/properties", icon: Building2 },
    { name: "Intelligence", path: "/intelligence", icon: Sparkles },
    { name: "Owner", path: "/owner", icon: UserCircle },
  ];

  return (
    <div className="min-h-screen bg-luxury-black font-body selection:bg-gold-500 selection:text-luxury-black overflow-x-hidden relative flex flex-col">
      {/* Navigation */}
      <nav 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-4 md:px-12 flex items-center shrink-0",
          isScrolled ? "h-20 bg-luxury-black/90 backdrop-blur-2xl border-b border-white/5" : "h-24 md:h-28 bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 md:gap-5 group">
            <div className="w-8 h-8 md:w-10 md:h-10 border border-gold-500 rotate-45 flex items-center justify-center transition-all duration-500 group-hover:rotate-180 group-hover:bg-gold-500">
              <span className="text-gold-500 font-bold -rotate-45 group-hover:-rotate-180 transition-all text-lg italic leading-none group-hover:text-black">K</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-[8px] md:text-sm font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase gold-text leading-none mb-1">KKA Real-Estate</h1>
              <p className="text-[6px] md:text-[8px] tracking-[0.1em] md:tracking-[0.2em] uppercase opacity-40">Elite Property Solutions</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <Link 
                key={item.path}
                to={item.path}
                className={cn(
                  "text-[10px] uppercase tracking-widest transition-colors relative group py-2 font-bold",
                  location.pathname === item.path ? "text-gold-500" : "text-white/50 hover:text-white"
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link to="/contact" className="px-6 py-2.5 bg-gold-500 text-black text-[9px] uppercase tracking-[0.2em] font-bold hover:bg-white transition-all rounded-sm">
              Inquire
            </Link>
          </div>

          <button className="lg:hidden p-2 glass rounded-xl text-white/50 hover:text-gold-500 transition-colors" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            className="fixed inset-0 z-[60] bg-luxury-black/98 backdrop-blur-2xl flex flex-col p-8 md:p-12"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setIsMenuOpen(false)} className="p-4 glass rounded-full text-white/50">
                <X size={24} />
              </button>
            </div>
            <div className="flex flex-col gap-6">
              {navItems.map((item) => (
                <Link 
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-4xl font-display text-white/40 hover:text-gold-500 transition-all uppercase flex items-center justify-between group"
                >
                  {item.name}
                  <item.icon className="text-white/10 group-hover:text-gold-500" size={24} />
                </Link>
              ))}
              <Link onClick={() => setIsMenuOpen(false)} to="/contact" className="mt-8 text-2xl gold-text font-display uppercase tracking-widest">Contact</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 w-full pt-20 md:pt-28 isolate">
        {children}
      </main>

      {/* AI Assistant — floating chat panel */}
      <AIAssistant />

      {/* Floating Action Buttons (WhatsApp + Phone) */}
      <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-40 flex flex-col gap-3 md:gap-4 pointer-events-none">
        <div className="flex flex-col gap-3 md:gap-4 pointer-events-auto">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.open('https://wa.me/919944066662')}
            className="w-10 h-10 md:w-12 md:h-12 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl text-white"
          >
            <MessageCircle className="w-5 h-5 md:w-6 md:h-6" />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => window.open('tel:+919944066662')}
            className="w-10 h-10 md:w-12 md:h-12 bg-gold-600 rounded-full flex items-center justify-center shadow-2xl text-white"
          >
            <Phone className="w-4 h-4 md:w-5 md:h-5" />
          </motion.button>
        </div>
      </div>

      <footer className="border-t border-white/5 bg-luxury-gray/30 pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
            <div className="lg:col-span-5 space-y-8">
              <Link to="/" className="inline-block">
                <h1 className="text-2xl font-display gold-text tracking-tighter uppercase mb-2">KKA Real-Estate</h1>
                <p className="text-[10px] tracking-[0.5em] text-white/30 uppercase">The Benchmark of Luxury</p>
              </Link>
              <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                Tamil Nadu's premier property curators. Combining deep regional heritage with AI-driven market intelligence for the sophisticated investor.
              </p>
              <div className="flex gap-6 mt-8">
                 {/* Social Placeholder icons or simple text */}
                 <span className="text-[10px] uppercase tracking-widest text-white/20 hover:text-gold-500 cursor-pointer transition-colors">Instagram</span>
                 <span className="text-[10px] uppercase tracking-widest text-white/20 hover:text-gold-500 cursor-pointer transition-colors">LinkedIn</span>
              </div>
            </div>
            
            <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
              <div className="space-y-6">
                <h4 className="text-white text-[10px] uppercase tracking-[0.3em] font-bold">Solutions</h4>
                <ul className="space-y-4 text-sm text-white/30">
                  <li className="hover:text-gold-500 cursor-pointer transition-all">Commercial</li>
                  <li className="hover:text-gold-500 cursor-pointer transition-all">Residential</li>
                  <li className="hover:text-gold-500 cursor-pointer transition-all">Investment Aids</li>
                </ul>
              </div>
              <div className="space-y-6">
                <h4 className="text-white text-[10px] uppercase tracking-[0.3em] font-bold">Inquiries</h4>
                <div className="space-y-4 text-sm text-white/30">
                  <p>Coimbatore, Alandurai</p>
                  <p>Tamil Nadu, India</p>
                  <p>+91 9944066662</p>
                  <p className="text-gold-500/60">senthilkumar6662@gmail.com</p>
                </div>
              </div>
              <div className="col-span-2 md:col-span-1 space-y-6">
                 <h4 className="text-white text-[10px] uppercase tracking-[0.3em] font-bold">Availability</h4>
                 <p className="text-sm text-white/30">24/7 Priority Support for Members</p>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[9px] uppercase tracking-widest text-white/20">© 2024 KKA Real-Estate & Builders. All rights architectural.</p>
            <div className="flex gap-8">
              <Link to="/owner" className="text-[9px] uppercase tracking-widest text-gold-500/50 hover:text-gold-500 cursor-pointer transition-all">Owner Portal</Link>
              <span className="text-[9px] uppercase tracking-widest text-white/20 hover:text-white cursor-pointer transition-all">Privacy Policy</span>
              <span className="text-[9px] uppercase tracking-widest text-white/20 hover:text-white cursor-pointer transition-all">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
