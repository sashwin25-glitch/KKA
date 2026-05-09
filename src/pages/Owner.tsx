import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Lock, 
  Plus, 
  Image as ImageIcon, 
  Film, 
  MapPin, 
  Tag, 
  ChevronRight,
  Loader2,
  CheckCircle2,
  LayoutGrid,
  Radio,
  Trash2,
  Edit2,
  Building,
  Zap
} from "lucide-react";
import { supabase } from "@/src/lib/supabase";
import { formatCurrency, cn } from "@/src/lib/utils";

import ReactMarkdown from "react-markdown";
import { routeToAI } from "@/src/lib/ai-router";
import { generatePropertyImage } from "@/src/lib/ai-router";

export default function Owner() {
  const [password, setPassword] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "6662") {
      setIsAuthorized(true);
      setError("");
    } else {
      setError("Incorrect Neural Key.");
      setPassword("");
    }
  };

  if (!isAuthorized) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] space-y-8 text-center"
        >
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gold-500/10 flex items-center justify-center mx-auto border border-gold-500/20">
            <Lock className="text-gold-500 w-6 h-6 md:w-8 md:h-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-display text-white">Owner Portal</h1>
            <p className="text-[9px] uppercase tracking-widest text-white/30 font-bold">Secure Access</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••"
              className="w-full bg-black/40 border border-white/5 rounded-2xl px-8 py-5 focus:outline-none focus:border-gold-500 transition-all text-center tracking-[0.5em] text-2xl font-bold placeholder:tracking-normal placeholder:text-white/10"
            />
            {error && <p className="text-red-500 text-[10px] uppercase tracking-widest font-bold">{error}</p>}
            <button className="w-full py-5 bg-gold-500 text-black rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-all shadow-xl shadow-gold-500/10">
              Unlock Terminal
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return <OwnerDashboard />;
}

type Tab = 'broadcast' | 'manage' | 'blueprint';

function OwnerDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('broadcast');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [localProperties, setLocalProperties] = useState<any[]>([]);

  const [blueprintDim, setBlueprintDim] = useState({ width: "", length: "", type: "2BHK Villa" });
  const [blueprintResult, setBlueprintResult] = useState<string | null>(null);
  const [isGeneratingBlueprint, setIsGeneratingBlueprint] = useState(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    price: "",
    type: "Plot",
    beds: "0",
    sqft: "",
    tag: "Exclusive",
    image: "",
    video: "",
    description: "",
  });

  const loadProperties = async () => {
    try {
      const { data, error } = await supabase.from("properties").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      setLocalProperties(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load properties:", err);
    }
  };

  useEffect(() => {
    loadProperties();
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData(prev => ({ ...prev, image: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) { 
        alert("Video size limit: 10MB for local storage.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => setFormData(prev => ({ ...prev, video: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Remove this asset?")) {
      try {
        const { error } = await supabase.from("properties").delete().eq("id", id);
        if (error) throw error;
        setSuccess("Asset Expunged.");
        await loadProperties();
      } catch (err) {
        console.error("Failed to delete:", err);
      } finally {
        setTimeout(() => setSuccess(""), 3000);
      }
    }
  };

  const handleEdit = (prop: any) => {
    setEditingId(prop.id);
    setFormData({
      title: prop.title,
      location: prop.location,
      price: String(prop.price),
      type: prop.type,
      beds: String(prop.beds),
      sqft: String(prop.sqft),
      tag: prop.tag,
      image: prop.image,
      video: prop.video || "",
      description: prop.description,
    });
    setActiveTab('broadcast');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGenerateBlueprint = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGeneratingBlueprint(true);
    setBlueprintResult(null);
    try {
      const prompt = `Generate a detailed Vastu-compliant architectural floor plan blueprint for a ${blueprintDim.type}. 
          Dimensions: ${blueprintDim.width}ft x ${blueprintDim.length}ft.
          Include:
          1. Placement of Main Door, Kitchen, Master Bedroom, Puja Room based on Vastu.
          2. Structural notes for footings and pillars.
          3. Aesthetic interior layout suggestions.
          Present it as a highly structured professional report.`;
      const result = await routeToAI(prompt, 'blueprint');
      setBlueprintResult(result);
    } catch (err) {
      console.error(err);
      setBlueprintResult("Failed to generate neural blueprint. Connection unstable.");
    } finally {
      setIsGeneratingBlueprint(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      let finalImageUrl = formData.image;
      
      // Since backend is removed, images are strictly stored as Base64.
      // Large files may cause performance degradation if not optimized on client.
      const propertyData = {
        title: formData.title,
        location: formData.location,
        price: Number(formData.price),
        type: formData.type,
        beds: Number(formData.beds),
        sqft: Number(formData.sqft),
        tag: formData.tag,
        image: finalImageUrl,
        video: formData.video,
        description: formData.description,
        status: "available",
      };

      if (editingId) {
        const { error } = await supabase.from("properties").update(propertyData).eq("id", editingId);
        if (error) throw error;
        setSuccess("Asset Updated.");
      } else {
        const { error } = await supabase.from("properties").insert([propertyData]);
        if (error) throw error;
        setSuccess("Asset Broadcasted.");
      }

      setEditingId(null);
      setFormData({
        title: "", location: "", price: "", type: "Plot", beds: "0", sqft: "", tag: "Exclusive", image: "", video: "", description: ""
      });
      await loadProperties();
      setTimeout(() => setActiveTab('manage'), 1500);
    } catch (err) {
      console.error(err);
      setSuccess("Error updating property.");
    } finally {
      setLoading(false);
      setTimeout(() => setSuccess(""), 3000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20 pb-40 space-y-12">
      {/* Header & Tabs */}
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[1px] bg-gold-500" />
              <span className="text-gold-500 text-[9px] uppercase tracking-[0.4em] font-bold">Admin Console</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display tracking-tight text-white">Owner Portal.</h1>
          </div>
          
          <div className="flex p-1.5 bg-white/[0.03] border border-white/5 rounded-2xl md:rounded-3xl w-full md:w-auto overflow-x-auto no-scrollbar">
            <button 
              onClick={() => setActiveTab('broadcast')}
              className={cn(
                "flex-1 md:flex-none px-4 md:px-8 py-3 rounded-xl md:rounded-2xl text-[10px] uppercase font-bold tracking-widest transition-all flex items-center justify-center gap-2 shrink-0",
                activeTab === 'broadcast' ? "bg-gold-500 text-black shadow-lg shadow-gold-500/20" : "text-white/40 hover:text-white"
              )}
            >
              <Radio size={14} /> Broadcast
            </button>
            <button 
              onClick={() => setActiveTab('blueprint')}
              className={cn(
                "flex-1 md:flex-none px-4 md:px-8 py-3 rounded-xl md:rounded-2xl text-[10px] uppercase font-bold tracking-widest transition-all flex items-center justify-center gap-2 shrink-0",
                activeTab === 'blueprint' ? "bg-gold-500 text-black shadow-lg shadow-gold-500/20" : "text-white/40 hover:text-white"
              )}
            >
              <Building size={14} /> AI Blueprint
            </button>
            <button 
              onClick={() => setActiveTab('manage')}
              className={cn(
                "flex-1 md:flex-none px-4 md:px-8 py-3 rounded-xl md:rounded-2xl text-[10px] uppercase font-bold tracking-widest transition-all flex items-center justify-center gap-2 shrink-0",
                activeTab === 'manage' ? "bg-gold-500 text-black shadow-lg shadow-gold-500/20" : "text-white/40 hover:text-white"
              )}
            >
              <LayoutGrid size={14} /> Portfolio
            </button>
          </div>
        </div>

        <AnimatePresence>
          {success && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-green-500/10 border border-green-500/20 px-6 py-4 rounded-2xl flex items-center gap-3"
            >
              <CheckCircle2 size={16} className="text-green-500" />
              <span className="text-[10px] uppercase tracking-widest text-green-500 font-bold">{success}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'broadcast' && (
          <motion.form 
            key="broadcast-form"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onSubmit={handleSubmit} 
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12"
          >
            <div className="lg:col-span-8 space-y-8 md:space-y-12">
              {/* Core Info */}
              <div className="glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl md:text-2xl font-display text-white">Asset Intelligence</h3>
                  {editingId && (
                    <button 
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setFormData({ title: "", location: "", price: "", type: "Plot", beds: "0", sqft: "", tag: "Exclusive", image: "", video: "", description: "" });
                      }}
                      className="text-[9px] uppercase tracking-widest text-gold-500 font-bold border-b border-gold-500/20"
                    >
                      Exit Edit Mode
                    </button>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Property Name</label>
                    <input 
                      required
                      value={formData.title}
                      onChange={e => setFormData({...formData, title: e.target.value})}
                      className="w-full bg-white/[0.02] border border-white/5 rounded-xl md:rounded-2xl px-6 py-4 focus:outline-none focus:border-gold-500/50 text-[13px] text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-white/20 w-4 h-4" />
                      <input 
                        required
                        value={formData.location}
                        onChange={e => setFormData({...formData, location: e.target.value})}
                        className="w-full bg-white/[0.02] border border-white/5 rounded-xl md:rounded-2xl pl-14 pr-6 py-4 focus:outline-none focus:border-gold-500/50 text-[13px] text-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Description</label>
                  <textarea 
                    rows={4}
                    required
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    placeholder="Architectural flow, neighborhood potential..."
                    className="w-full bg-white/[0.02] border border-white/5 rounded-2xl md:rounded-3xl px-8 py-6 focus:outline-none focus:border-gold-500/50 text-[13px] text-white/70 leading-relaxed"
                  />
                </div>
              </div>

              {/* Media Section */}
              <div className="glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] space-y-8">
                <h3 className="text-xl md:text-2xl font-display text-white">Visual Assets</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                  <div className="space-y-4">
                    <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Image Vision</label>
                    <div className="aspect-video relative group rounded-2xl md:rounded-3xl border-2 border-dashed border-white/5 hover:border-gold-500/30 overflow-hidden bg-white/[0.01] transition-all">
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                      {formData.image ? (
                        <img src={formData.image} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-white/10">
                          <ImageIcon size={32} />
                          <span className="text-[8px] uppercase tracking-widest font-bold">Upload Image</span>
                        </div>
                      )}
                    </div>
                    <input 
                      value={formData.image} 
                      onChange={e => setFormData({...formData, image: e.target.value})}
                      placeholder="Or paste URL..."
                      className="w-full bg-white/[0.01] border border-white/5 rounded-xl px-5 py-3 text-[10px] text-white/30"
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Cinematic Stream</label>
                    <div className="aspect-video relative group rounded-2xl md:rounded-3xl border-2 border-dashed border-white/5 hover:border-gold-500/30 overflow-hidden bg-white/[0.01] transition-all">
                      <input type="file" accept="video/*" onChange={handleVideoUpload} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                      {formData.video ? (
                        <div className="w-full h-full bg-black/40 flex items-center justify-center">
                          <Film size={32} className="text-gold-500 animate-pulse" />
                        </div>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-white/10">
                          <Film size={32} />
                          <span className="text-[8px] uppercase tracking-widest font-bold">Upload Video</span>
                        </div>
                      )}
                    </div>
                    <input 
                      value={formData.video} 
                      onChange={e => setFormData({...formData, video: e.target.value})}
                      placeholder="Or paste video URL..."
                      className="w-full bg-white/[0.01] border border-white/5 rounded-xl px-5 py-3 text-[10px] text-white/30"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-8">
              <div className="glass p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] space-y-10">
                <h3 className="text-xl md:text-2xl font-display text-white">Quantum Specs</h3>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Price (₹)</label>
                    <input 
                      required type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})}
                      className="w-full bg-white/[0.02] border border-white/5 rounded-xl md:rounded-2xl px-6 py-4 focus:outline-none focus:border-gold-500/50 text-xl font-display gold-text"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Type</label>
                    <select 
                      value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}
                      className="w-full bg-black border border-white/5 rounded-xl md:rounded-2xl px-6 py-4 focus:outline-none focus:border-gold-500/50 text-[10px] uppercase font-bold tracking-widest text-white"
                    >
                      <option value="Plot">Plot / மனை</option>
                      <option value="Villa">Villa / வீடு</option>
                      <option value="Commercial">Commercial / வணிக</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">BHK</label>
                      <input type="number" value={formData.beds} onChange={e => setFormData({...formData, beds: e.target.value})} className="w-full bg-white/[0.02] border border-white/5 rounded-xl md:rounded-2xl px-6 py-4 focus:outline-none focus:border-gold-500 text-white" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Sq.Ft</label>
                      <input type="number" value={formData.sqft} onChange={e => setFormData({...formData, sqft: e.target.value})} className="w-full bg-white/[0.02] border border-white/5 rounded-xl md:rounded-2xl px-6 py-4 focus:outline-none focus:border-gold-500 text-white" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Tag</label>
                    <input value={formData.tag} onChange={e => setFormData({...formData, tag: e.target.value})} className="w-full bg-white/[0.02] border border-white/5 rounded-xl md:rounded-2xl px-6 py-4 focus:outline-none focus:border-gold-500 text-[10px] uppercase font-bold tracking-widest text-white" />
                  </div>
                </div>

                <button 
                  disabled={loading}
                  className={cn(
                    "w-full py-6 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-4 transition-all shadow-2xl",
                    editingId ? "bg-white text-black hover:bg-gold-500" : "bg-gold-500 text-black hover:bg-white shadow-gold-500/20"
                  )}
                >
                  {loading ? <Loader2 className="animate-spin" size={16} /> : (
                    <>
                      {editingId ? "Apply Changes" : "Broadcast Asset"}
                      <ChevronRight size={14} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.form>
        )}

        {activeTab === 'blueprint' && (
          <motion.div
            key="blueprint-view"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="max-w-4xl mx-auto w-full space-y-12"
          >
            <div className="glass p-8 md:p-12 rounded-[2.5rem] md:rounded-[4rem] space-y-10">
              <div className="space-y-2">
                <h3 className="text-3xl font-display text-white">Neural Blueprint Generator.</h3>
                <p className="text-[10px] uppercase tracking-widest text-gold-500/60 font-bold">Vastu-Compliant Civil Engineering Engine</p>
              </div>

              <form onSubmit={handleGenerateBlueprint} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Width (Ft)</label>
                  <input required type="number" placeholder="30" value={blueprintDim.width} onChange={e => setBlueprintDim({...blueprintDim, width: e.target.value})} className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold-500 text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Length (Ft)</label>
                  <input required type="number" placeholder="40" value={blueprintDim.length} onChange={e => setBlueprintDim({...blueprintDim, length: e.target.value})} className="w-full bg-white/[0.02] border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold-500 text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-white/30 font-bold ml-2">Type</label>
                  <select value={blueprintDim.type} onChange={e => setBlueprintDim({...blueprintDim, type: e.target.value})} className="w-full bg-black border border-white/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-gold-500 text-[10px] uppercase font-bold tracking-widest text-white">
                    <option>2BHK Villa</option>
                    <option>3BHK Luxury</option>
                    <option>Commercial Complex</option>
                    <option>Modern Studio</option>
                  </select>
                </div>
                <button 
                  disabled={isGeneratingBlueprint}
                  className="md:col-span-3 w-full py-6 bg-gold-500 text-black rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {isGeneratingBlueprint ? <Loader2 className="animate-spin" size={16} /> : "Compute Neural Layout"}
                </button>
              </form>
            </div>

            {blueprintResult && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-8 md:p-16 rounded-[3rem] md:rounded-[4.5rem] border border-gold-500/10 shadow-2xl shadow-gold-500/5"
              >
                <div className="flex items-center gap-4 mb-10 pb-6 border-b border-white/5">
                  <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center border border-gold-500/20">
                    <Zap className="text-gold-500 w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xl font-display text-gold-500 mb-0 leading-none">Architectural Report</h4>
                    <p className="text-[9px] uppercase tracking-widest text-white/30 font-bold mt-1">Status: Neural Computation Complete</p>
                  </div>
                </div>
                <div className="prose-kka">
                  <ReactMarkdown
                    components={{
                      strong({ children }) { return <strong className="text-gold-500 font-bold">{children}</strong>; },
                      h1({ children }) { return <h1 className="text-2xl font-display text-white mb-4 mt-6">{children}</h1>; },
                      h2({ children }) { return <h2 className="text-xl font-display text-white mb-3 mt-5">{children}</h2>; },
                      h3({ children }) { return <h3 className="text-lg font-display text-white/80 mb-2 mt-4">{children}</h3>; },
                      ul({ children }) { return <ul className="list-disc pl-5 space-y-2 my-3 text-white/70">{children}</ul>; },
                      ol({ children }) { return <ol className="list-decimal pl-5 space-y-2 my-3 text-white/70">{children}</ol>; },
                      li({ children }) { return <li className="marker:text-gold-500/50">{children}</li>; },
                      p({ children }) { return <p className="mb-4 last:mb-0 text-white/70 leading-relaxed">{children}</p>; },
                    }}
                  >
                    {blueprintResult}
                  </ReactMarkdown>
                </div>

                {/* AI Image Generation */}
                <div className="mt-10 pt-8 border-t border-white/5 space-y-4">
                  <h5 className="text-[10px] uppercase tracking-widest text-gold-500/60 font-bold">Cinematic Visualization</h5>
                  <button
                    type="button"
                    disabled={isGeneratingImage}
                    onClick={async () => {
                      setIsGeneratingImage(true);
                      setGeneratedImageUrl(null);
                      const img = await generatePropertyImage(
                        `${blueprintDim.type}, ${blueprintDim.width}ft x ${blueprintDim.length}ft, ${blueprintDim.type} style architecture, Tamil Nadu`
                      );
                      setGeneratedImageUrl(img?.url ?? null);
                      if (!img) alert('Image generation unavailable. Please check your OpenAI API key and billing.');
                      setIsGeneratingImage(false);
                    }}
                    className="w-full py-5 border border-gold-500/30 text-gold-500 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-gold-500 hover:text-black transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isGeneratingImage ? (
                      <><div className="w-4 h-4 border-2 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" /> Generating Visualization...</>
                    ) : (
                      <>Generate AI Property Visualization</>
                    )}
                  </button>
                  {generatedImageUrl && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="rounded-2xl overflow-hidden border border-gold-500/20"
                    >
                      <img src={generatedImageUrl} alt="AI Generated Property" className="w-full object-cover" />
                      <div className="p-4 bg-black/40 text-[9px] uppercase tracking-widest text-white/30 text-center">
                        AI-Generated Architectural Visualization • KKA Intelligence
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {activeTab === 'manage' && (
          <motion.div 
            key="manage-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {localProperties.length > 0 ? localProperties.map((prop) => (
              <div key={prop.id} className="glass rounded-[2rem] overflow-hidden group border border-white/5 hover:border-gold-500/20 transition-all flex flex-col">
                <div className="aspect-[16/10] relative">
                  <img src={prop.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button onClick={() => handleEdit(prop)} className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/40 hover:text-gold-500 transition-colors">
                      <Edit2 size={14} />
                    </button>
                    <button onClick={() => handleDelete(prop.id)} className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/40 hover:text-red-500 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <div className="p-8 space-y-4 flex-1">
                  <div>
                    <h4 className="text-xl font-display text-white group-hover:gold-text mb-1">{prop.title}</h4>
                    <p className="text-[10px] uppercase tracking-widest text-white/30">{prop.location}</p>
                  </div>
                  <div className="flex justify-between items-end pt-4 border-t border-white/5 mt-auto">
                    <span className="text-lg font-display gold-text">{formatCurrency(prop.price)}</span>
                    <span className="text-[9px] uppercase tracking-widest text-white/20 font-bold">{prop.type}</span>
                  </div>
                </div>
              </div>
            )) : (
              <div className="col-span-full py-40 glass rounded-[4rem] text-center space-y-4 border-dashed border-2 border-white/5">
                <Radio className="text-white/10 mx-auto w-12 h-12" />
                <p className="text-white/20 uppercase tracking-widest text-[10px] font-bold">No active local broadcasts</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
