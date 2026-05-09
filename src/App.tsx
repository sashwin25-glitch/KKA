import { lazy, Suspense, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "motion/react";
import Layout from "./components/Layout";
import IntroLoader from "./components/IntroLoader";
import ErrorBoundary from "./components/ErrorBoundary";
import LoadingFallback from "./components/LoadingFallback";

// Lazy load all pages for code splitting & faster initial load
const Home = lazy(() => import("./pages/Home"));
const Intelligence = lazy(() => import("./pages/Intelligence"));
const Properties = lazy(() => import("./pages/Properties"));
const About = lazy(() => import("./pages/About"));
const Owner = lazy(() => import("./pages/Owner"));

const Contact = () => (
  <div className="max-w-7xl mx-auto px-8 pt-20 pb-40 space-y-12">
    <div className="flex items-center gap-4">
      <div className="w-12 h-[1px] bg-gold-500" />
      <span className="text-gold-500 text-[10px] uppercase tracking-[0.5em] font-bold">Contact / தொடர்பு</span>
    </div>
    <h1 className="text-6xl md:text-8xl font-display gold-text mb-8 leading-[0.9] tracking-tighter">
      Inquire Now.
    </h1>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-4xl">
      <div className="space-y-8">
        <p className="text-white/50 text-lg leading-relaxed">
          Connect with the KKA elite advisory team. We respond within 24 hours for all qualified inquiries.
        </p>
        <div className="space-y-4">
          <div className="glass p-6 rounded-2xl border border-white/5 space-y-1">
            <p className="text-[9px] uppercase tracking-widest text-white/30 font-bold">Location</p>
            <p className="text-white">Coimbatore, Alandurai, Tamil Nadu</p>
          </div>
          <div className="glass p-6 rounded-2xl border border-white/5 space-y-1">
            <p className="text-[9px] uppercase tracking-widest text-white/30 font-bold">Email</p>
            <p className="text-gold-500">senthilkumar6662@gmail.com</p>
          </div>
          <div className="glass p-6 rounded-2xl border border-white/5 space-y-1">
            <p className="text-[9px] uppercase tracking-widest text-white/30 font-bold">Phone</p>
            <p className="text-white">+91 9944066662</p>
          </div>
        </div>
      </div>
      <form
        onSubmit={e => { e.preventDefault(); alert("Thank you for your inquiry. Our team will contact you within 24 hours."); }}
        className="space-y-6"
      >
        <div className="space-y-2">
          <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Full Name</label>
          <input required placeholder="Your name" className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold-500/50 text-white text-sm transition-all" />
        </div>
        <div className="space-y-2">
          <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Phone Number</label>
          <input required type="tel" placeholder="+91 98765 43210" className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold-500/50 text-white text-sm transition-all" />
        </div>
        <div className="space-y-2">
          <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Message</label>
          <textarea required rows={4} placeholder="Tell us about your property requirements..." className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold-500/50 text-white text-sm transition-all resize-none" />
        </div>
        <button type="submit" className="w-full py-5 bg-gold-500 text-black font-bold uppercase tracking-widest text-[10px] rounded-2xl hover:bg-white transition-all shadow-xl shadow-gold-500/10">
          Send Inquiry
        </button>
      </form>
    </div>
  </div>
);

export default function App() {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <ErrorBoundary>
      <Router>
        <AnimatePresence mode="wait">
          {showLoader ? (
            <IntroLoader onFinish={() => setShowLoader(false)} />
          ) : (
            <Layout>
              <Suspense fallback={<LoadingFallback />}>
                <Routes>
                  <Route path="/" element={<Properties />} />
                  <Route path="/home" element={<Home />} />
                  <Route path="/properties" element={<Properties />} />
                  <Route path="/intelligence" element={<Intelligence />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/owner" element={<Owner />} />
                  {/* 404 fallback */}
                  <Route path="*" element={
                    <div className="max-w-7xl mx-auto px-8 pt-20 pb-40 text-center space-y-8">
                      <h1 className="text-8xl font-display gold-text">404</h1>
                      <p className="text-white/40">Neural pathway not found.</p>
                    </div>
                  } />
                </Routes>
              </Suspense>
            </Layout>
          )}
        </AnimatePresence>
      </Router>
    </ErrorBoundary>
  );
}
