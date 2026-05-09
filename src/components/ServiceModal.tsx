import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { X, Plus, Minus, Calculator, ShieldCheck, Compass, BarChart3, Ruler, FileText } from "lucide-react";
import { cn } from "@/src/lib/utils";

export type ServiceType =
  | 'Blueprint Maker'
  | 'Vastu Analysis'
  | 'Document Audit'
  | 'Document Analysis'
  | 'Investment ROI'
  | 'Loan Calculator'
  | 'Structural Check';

interface ServiceModalProps {
  isOpen: boolean;
  type: ServiceType | null;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

function getInitialFormData(type: ServiceType | null) {
  switch (type) {
    case 'Blueprint Maker':
      return { bhk: 2, area: 1200, facing: 'East', style: 'Modern' };
    case 'Vastu Analysis':
      return { facing: 'East', roomType: 'Hall', concerns: '' };
    case 'Investment ROI':
      return { amount: 5000000, duration: 5, type: 'Residential' };
    case 'Loan Calculator':
      return { principal: 2500000, rate: 8.5, tenure: 15 };
    case 'Structural Check':
      return { age: 0, floors: 1, condition: 'New' };
    case 'Document Analysis':
    case 'Document Audit':
      return { docType: 'Title Deed', issues: '' };
    default:
      return {};
  }
}

export default function ServiceModal({ isOpen, type, onClose, onSubmit }: ServiceModalProps) {
  // FIX: was incorrectly using useState as useEffect — now properly initialised
  const [formData, setFormData] = useState<any>(() => getInitialFormData(type));

  // Re-sync form when type changes
  useEffect(() => {
    if (type) setFormData(getInitialFormData(type));
  }, [type]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!isOpen || !type) return null;

  const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white text-sm focus:border-gold-500 focus:outline-none transition-colors";
  const selectClass = "w-full bg-black/60 border border-white/10 rounded-xl p-3 text-white text-xs uppercase font-bold outline-none appearance-none focus:border-gold-500 transition-colors";

  const renderFields = () => {
    switch (type) {
      case 'Blueprint Maker':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">BHK</label>
              <div className="flex items-center gap-4 p-3 glass rounded-xl border border-white/5">
                <button
                  type="button"
                  onClick={() => setFormData((f: any) => ({ ...f, bhk: Math.max(1, (f.bhk || 2) - 1) }))}
                  className="p-1 hover:text-gold-500 transition-colors"
                >
                  <Minus size={14} />
                </button>
                <div className="flex-1 text-center font-display text-white">{formData.bhk || 2} BHK</div>
                <button
                  type="button"
                  onClick={() => setFormData((f: any) => ({ ...f, bhk: (f.bhk || 2) + 1 }))}
                  className="p-1 hover:text-gold-500 transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Area (SQFT)</label>
              <input type="number" value={formData.area} onChange={e => setFormData({ ...formData, area: e.target.value })} className={inputClass} />
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Facing Direction</label>
              <select value={formData.facing} onChange={e => setFormData({ ...formData, facing: e.target.value })} className={selectClass}>
                {['East', 'West', 'North', 'South'].map(d => <option key={d} value={d} className="bg-luxury-black">{d}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Style</label>
              <select value={formData.style} onChange={e => setFormData({ ...formData, style: e.target.value })} className={selectClass}>
                {['Modern', 'Traditional', 'Contemporary', 'Luxury'].map(s => <option key={s} value={s} className="bg-luxury-black">{s}</option>)}
              </select>
            </div>
          </div>
        );

      case 'Vastu Analysis':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Plot Facing</label>
              <select value={formData.facing} onChange={e => setFormData({ ...formData, facing: e.target.value })} className={selectClass}>
                {['East', 'West', 'North', 'South', 'North-East', 'South-West'].map(d => <option key={d} value={d} className="bg-luxury-black">{d}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Room / Area</label>
              <select value={formData.roomType} onChange={e => setFormData({ ...formData, roomType: e.target.value })} className={selectClass}>
                {['Hall', 'Kitchen', 'Master Bedroom', 'Pooja Room', 'Main Entrance', 'Bathroom', 'Study'].map(r => <option key={r} value={r} className="bg-luxury-black">{r}</option>)}
              </select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Specific Concerns</label>
              <textarea
                placeholder="e.g., Main entrance faces south-west, kitchen is in north-east..."
                rows={3}
                value={formData.concerns}
                onChange={e => setFormData({ ...formData, concerns: e.target.value })}
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>
        );

      case 'Investment ROI':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Investment Amount (₹)</label>
              <input type="number" value={formData.amount} onChange={e => setFormData({ ...formData, amount: e.target.value })} className={inputClass} />
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Duration (Years)</label>
              <input type="number" value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} className={inputClass} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Property Type</label>
              <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} className={selectClass}>
                {['Residential', 'Commercial', 'Agricultural Plot', 'Villa', 'Apartment'].map(t => <option key={t} value={t} className="bg-luxury-black">{t}</option>)}
              </select>
            </div>
          </div>
        );

      case 'Loan Calculator':
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Loan Amount (₹)</label>
              <input type="number" value={formData.principal} onChange={e => setFormData({ ...formData, principal: e.target.value })} className={inputClass} />
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Interest Rate (%)</label>
              <input type="number" step="0.1" value={formData.rate} onChange={e => setFormData({ ...formData, rate: e.target.value })} className={inputClass} />
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Tenure (Years)</label>
              <input type="number" value={formData.tenure} onChange={e => setFormData({ ...formData, tenure: e.target.value })} className={inputClass} />
            </div>
          </div>
        );

      case 'Structural Check':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Building Age (Years)</label>
              <input type="number" value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} className={inputClass} />
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Number of Floors</label>
              <input type="number" value={formData.floors} onChange={e => setFormData({ ...formData, floors: e.target.value })} className={inputClass} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Current Condition</label>
              <select value={formData.condition} onChange={e => setFormData({ ...formData, condition: e.target.value })} className={selectClass}>
                {['New', 'Good', 'Average', 'Poor', 'Under Construction'].map(c => <option key={c} value={c} className="bg-luxury-black">{c}</option>)}
              </select>
            </div>
          </div>
        );

      case 'Document Analysis':
      case 'Document Audit':
        return (
          <div className="space-y-5">
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Document Type</label>
              <select value={formData.docType} onChange={e => setFormData({ ...formData, docType: e.target.value })} className={selectClass}>
                {['Title Deed', 'Encumbrance Certificate', 'Mother Deed', 'Patta / Chitta', 'Building Plan Approval', 'Sale Agreement', 'A-Register / FMB'].map(d =>
                  <option key={d} value={d} className="bg-luxury-black">{d}</option>
                )}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-[0.2em] text-gold-500 font-black">Details / Queries</label>
              <textarea
                placeholder="e.g., Year of registration, seller names, survey number, any disputes..."
                rows={4}
                value={formData.issues}
                onChange={e => setFormData({ ...formData, issues: e.target.value })}
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'Blueprint Maker': return <Ruler className="text-gold-500" size={20} />;
      case 'Vastu Analysis': return <Compass className="text-gold-500" size={20} />;
      case 'Document Audit': return <ShieldCheck className="text-gold-500" size={20} />;
      case 'Investment ROI': return <BarChart3 className="text-gold-500" size={20} />;
      case 'Loan Calculator': return <Calculator className="text-gold-500" size={20} />;
      case 'Structural Check': return <Ruler className="text-gold-500" size={20} />;
      default: return <FileText className="text-gold-500" size={20} />;
    }
  };

  const handleSubmit = () => {
    let prompt = `EXECUTE ${type.toUpperCase()} PROTOCOL — KKA Real Estate Intelligence:\n\n`;
    Object.keys(formData).forEach(key => {
      const label = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');
      prompt += `- **${label}**: ${formData[key]}\n`;
    });
    prompt += `\nProvide a detailed professional report with actionable recommendations for Tamil Nadu market context.`;
    onSubmit(prompt);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${type} Configuration`}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/90 backdrop-blur-2xl"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-lg glass rounded-[2.5rem] border border-gold-500/10 overflow-hidden shadow-2xl"
      >
        <div className="p-6 md:p-8 space-y-6">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 rounded-2xl bg-gold-500/10 flex items-center justify-center border border-gold-500/20">
                {getIcon()}
              </div>
              <div className="space-y-1">
                <h3 className="text-xl font-display text-white">{type}</h3>
                <p className="text-[9px] text-white/30 uppercase tracking-[0.2em] font-bold">
                  Neural Parameter Configuration
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
            >
              <X size={16} className="text-white/40" />
            </button>
          </div>

          {/* Form Fields */}
          <div className="py-2">{renderFields()}</div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            className="w-full py-5 bg-gold-500 text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:bg-white transition-all shadow-xl shadow-gold-500/20 active:scale-[0.98]"
          >
            Submit Parameters to Neural Engine
          </button>
        </div>
      </motion.div>
    </div>
  );
}
