import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, 
  ShieldCheck, 
  Compass, 
  Calculator,
  Building,
  Zap,
  ChevronRight,
  Info,
  ArrowRight
} from "lucide-react";
import { useState } from "react";
import { routeToAI } from "@/src/lib/ai-router";
import { formatCurrency, cn } from "@/src/lib/utils";

export default function Intelligence() {
  const [activeTool, setActiveTool] = useState<'roi' | 'vastu' | 'emi' | 'legal'>('roi');

  const tools = [
    { id: 'roi', name: 'ROI Predictor', icon: TrendingUp, desc: 'Yield estimation engine' },
    { id: 'vastu', name: 'Vastu Auditor', icon: Compass, desc: 'Ancient geometry analysis' },
    { id: 'emi', name: 'EMI Calculator', icon: Calculator, desc: 'Financial liquidity math' },
    { id: 'legal', name: 'Legal Consultant', icon: ShieldCheck, desc: 'Verification & Safety' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 pb-40 space-y-32">
      {/* Header */}
      <section className="space-y-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-gold-500" />
            <span className="text-gold-500 text-[10px] uppercase tracking-[0.5em] font-bold">Neural Infrastructure / நுண்ணறிவு</span>
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display leading-[0.85] tracking-tighter max-w-4xl">
            Predictive <br /> <span className="gold-text italic">Intelligence.</span>
          </h1>
          <p className="text-xl text-white/40 font-light max-w-2xl leading-relaxed italic border-l border-white/10 pl-8">
            Harnessing 15 years of demographic and geographical data across Coimbatore to provide institutional-grade investment prediction.
          </p>
        </motion.div>
      </section>

      {/* Tools Selector */}
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        <div className="lg:w-1/3 space-y-12">
          <div className="space-y-4">
            <h4 className="text-white text-[10px] uppercase tracking-[0.3em] font-bold">Analysis Suite</h4>
            <div className="grid grid-cols-1 gap-4">
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setActiveTool(tool.id as any)}
                  className={cn(
                    "p-8 rounded-[2rem] flex flex-col gap-4 text-left border transition-all duration-500",
                    activeTool === tool.id 
                      ? 'bg-gold-500 text-black border-gold-500 shadow-xl shadow-gold-500/10' 
                      : 'glass text-white/40 hover:text-white/70 border-white/5 hover:border-white/10'
                  )}
                >
                  <tool.icon className={cn("w-6 h-6", activeTool === tool.id ? "text-black" : "text-gold-500")} />
                  <div>
                    <div className="font-bold uppercase tracking-widest text-[10px]">{tool.name}</div>
                    <div className={cn("text-[9px] uppercase tracking-widest opacity-60 mt-1", activeTool === tool.id ? "text-black" : "text-white")}>{tool.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="glass p-8 rounded-[2rem] space-y-6">
            <h4 className="text-white text-[10px] uppercase tracking-[0.3em] font-bold flex items-center gap-2">
              <Zap size={14} className="text-gold-500" />
              Real-time Feeds
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-white/20">
                <span>Pollachi West</span>
                <span className="text-gold-500">+12%</span>
              </div>
              <div className="h-[1px] bg-white/5 w-full" />
              <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-white/20">
                <span>Avinashi Road</span>
                <span className="text-gold-500">+18%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-2/3">
          <AnimatePresence mode="wait">
            {activeTool === 'roi' && <ROIPredictor key="roi" />}
            {activeTool === 'vastu' && <VastuAnalyzer key="vastu" />}
            {activeTool === 'emi' && <EMICalculator key="emi" />}
            {activeTool === 'legal' && <LegalConsultant key="legal" />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string, value: string }) {
  return (
    <div className="text-center p-6 glass rounded-2xl">
      <div className="text-2xl font-display gold-text mb-1">{value}</div>
      <div className="text-[9px] uppercase tracking-[0.2em] text-white/30 font-bold">{label}</div>
    </div>
  );
}

function ROIPredictor() {
  const [invest, setInvest] = useState(5000000);
  const [years, setYears] = useState(5);
  const [aiReport, setAiReport] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const ANNUAL_RATE = 0.12; // 12% average appreciation for Coimbatore market
  const estimatedValue = invest * Math.pow(1 + ANNUAL_RATE, years);
  const growthPercent = ((estimatedValue - invest) / invest) * 100;

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    setAiReport('');
    try {
      const prompt = `Generate an institutional-grade real estate investment report for:
- Initial Capital: ₹${invest.toLocaleString('en-IN')}
- Investment Horizon: ${years} years
- Market: Coimbatore / Pollachi, Tamil Nadu
- Expected Annual Appreciation: ${(ANNUAL_RATE * 100).toFixed(0)}%
- Estimated Portfolio Value: ₹${estimatedValue.toLocaleString('en-IN')}
- Total Growth: ${growthPercent.toFixed(1)}%

Include: Market analysis, risk factors, ROI breakdown by year (5-year milestones), rental yield potential, and exit strategy recommendations. Format as a professional markdown report.`;
      const result = await routeToAI(prompt, 'financial');
      setAiReport(result);
    } catch {
      setAiReport('Report generation failed. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="space-y-6"
    >
      <div className="glass-gold p-12 lg:p-24 rounded-[4rem] group">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 mb-16">
          <div className="space-y-12">
            <div className="space-y-4">
              <h3 className="text-3xl font-display text-white">Investment Parameters</h3>
              <p className="text-white/30 text-xs italic tracking-wide">Adjust to simulate portfolio growth.</p>
            </div>

            <div className="space-y-10">
              <div className="space-y-5">
                <div className="flex justify-between text-[10px] tracking-[0.3em] uppercase text-white/40 font-bold">
                  <span>Initial Capital</span>
                  <span className="gold-text">{formatCurrency(invest)}</span>
                </div>
                <input
                  type="range"
                  min="1000000"
                  max="100000000"
                  step="500000"
                  value={invest}
                  onChange={(e) => setInvest(Number(e.target.value))}
                  className="w-full h-[2px] bg-white/10 appearance-none cursor-pointer accent-gold-500"
                />
              </div>

              <div className="space-y-5">
                <div className="flex justify-between text-[10px] tracking-[0.3em] uppercase text-white/40 font-bold">
                  <span>Horizon</span>
                  <span className="gold-text">{years} Years</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  className="w-full h-[2px] bg-white/10 appearance-none cursor-pointer accent-gold-500"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-10">
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold">Estimated Appreciation / மதிப்பீடு</p>
              <div className="text-6xl lg:text-7xl font-display gold-text tracking-tighter">
                {formatCurrency(estimatedValue)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-10 border-t border-white/5">
              <div>
                <p className="text-[9px] uppercase tracking-widest text-white/20 mb-1">Growth %</p>
                <p className="text-2xl font-display text-white italic">{growthPercent.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest text-white/20 mb-1">Annual Rate</p>
                <p className="text-2xl font-display text-gold-500">{(ANNUAL_RATE * 100).toFixed(0)}%</p>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleGenerateReport}
          disabled={isGenerating}
          className="w-full py-6 bg-white text-black rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-gold-500 transition-all flex items-center justify-center gap-4 disabled:opacity-60"
        >
          {isGenerating ? (
            <><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Generating Report...</>
          ) : (
            <>Generate Institutional Report <ArrowRight size={14} /></>
          )}
        </button>
      </div>

      {/* AI Report Output */}
      {aiReport && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 md:p-12 rounded-[3rem] border border-gold-500/10 prose-kka"
        >
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/5">
            <TrendingUp size={16} className="text-gold-500" />
            <h4 className="text-sm font-display text-gold-500 uppercase tracking-widest">Institutional Investment Report</h4>
          </div>
          <div dangerouslySetInnerHTML={{ __html: aiReport.replace(/\n/g, '<br/>') }} />
        </motion.div>
      )}
    </motion.div>
  );
}

function VastuAnalyzer() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass p-12 lg:p-20 rounded-[4rem] flex flex-col justify-between h-full"
    >
      <div className="space-y-12">
        <div className="space-y-4">
          <h3 className="text-4xl font-display text-white">Vastu Intelligence</h3>
          <p className="text-white/40 text-sm font-light leading-relaxed italic border-l border-gold-500 pl-6">
            Neural classification based on tradition and contemporary physics. 
            Automated scoring for directional alignment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { dir: 'North East', power: 'Dominant', score: '98' },
            { dir: 'South West', power: 'Subtle', score: '64' },
            { dir: 'East Facing', power: 'Auspicious', score: '92' },
            { dir: 'North Entrance', power: 'Prosperous', score: '88' },
          ].map((item) => (
            <div key={item.dir} className="p-6 rounded-3xl border border-white/5 bg-white/[0.02] flex items-center justify-between group hover:border-gold-500/30 transition-all">
              <div className="space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">{item.power}</span>
                <p className="text-sm font-medium tracking-wide text-white">{item.dir}</p>
              </div>
              <div className="text-xl font-display gold-text">{item.score}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-12">
        <button className="w-full py-6 border border-gold-500/30 text-gold-500 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-gold-500 hover:text-black transition-all">
          Upload Site Manual for Scan
        </button>
      </div>
    </motion.div>
  );
}

function EMICalculator() {
  const [loan, setLoan] = useState(5000000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);

  const calculateEMI = () => {
    const P = loan;
    const r = rate / (12 * 100);
    const n = tenure * 12;
    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return emi;
  };

  const emi = calculateEMI();
  const totalPayment = emi * tenure * 12;
  const totalInterest = totalPayment - loan;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass-gold p-12 lg:p-20 rounded-[4rem] group"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="space-y-10">
          <h3 className="text-3xl font-display text-white">EMI Intelligence</h3>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/30 font-bold">
                <span>Loan Amount</span>
                <span className="text-gold-500">{formatCurrency(loan)}</span>
              </div>
              <input type="range" min="100000" max="100000000" step="100000" value={loan} onChange={e => setLoan(Number(e.target.value))} className="w-full accent-gold-500 h-[1px] bg-white/10 appearance-none" />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/30 font-bold">
                <span>Interest Rate (%)</span>
                <span className="text-gold-500">{rate}%</span>
              </div>
              <input type="range" min="5" max="15" step="0.1" value={rate} onChange={e => setRate(Number(e.target.value))} className="w-full accent-gold-500 h-[1px] bg-white/10 appearance-none" />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-white/30 font-bold">
                <span>Tenure (Years)</span>
                <span className="text-gold-500">{tenure} Yrs</span>
              </div>
              <input type="range" min="1" max="30" value={tenure} onChange={e => setTenure(Number(e.target.value))} className="w-full accent-gold-500 h-[1px] bg-white/10 appearance-none" />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-12">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-bold">Monthly Installment / தவணை</p>
            <div className="text-6xl font-display gold-text tracking-tighter">
              {formatCurrency(emi)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
            <div>
              <p className="text-[9px] uppercase tracking-widest text-white/20 mb-1">Total Interest</p>
              <p className="text-xl font-display text-white">{formatCurrency(totalInterest)}</p>
            </div>
            <div>
              <p className="text-[9px] uppercase tracking-widest text-white/20 mb-1">Total Payment</p>
              <p className="text-xl font-display text-gold-500">{formatCurrency(totalPayment)}</p>
            </div>
          </div>
          
          {/* Amortization visualization hint */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 text-[9px] uppercase tracking-widest text-white/30 leading-loose">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-2 h-2 rounded-full bg-gold-500" />
              <span>Principal: {(loan/totalPayment * 100).toFixed(1)}%</span>
              <div className="w-2 h-2 rounded-full bg-white/20" />
              <span>Interest: {(totalInterest/totalPayment * 100).toFixed(1)}%</span>
            </div>
            <div className="w-full h-1 bg-white/5 flex rounded-full overflow-hidden">
               <div className="bg-gold-500" style={{ width: `${(loan/totalPayment * 100)}%` }} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function LegalConsultant() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass p-12 lg:p-20 rounded-[4rem] group"
    >
      <div className="space-y-16">
        <div className="space-y-4">
          <h3 className="text-4xl font-display text-white">Legal Verification Suite</h3>
          <p className="text-white/40 text-sm font-light leading-relaxed italic border-l border-gold-500 pl-6">
            Mandatory architectural documentation and verification protocols for Tamil Nadu real estate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          <div className="space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-gold-500">Document Checklist</h4>
            <div className="space-y-4">
              {[
                { name: 'Patta & Chitta', info: 'Ownership and land records' },
                { name: 'EC (Encumbrance Certificate)', info: '15-30 year history of transactions' },
                { name: 'Parent Documents', info: 'Trace ownership flow 50 years back' },
                { name: 'A-Register & FMB', info: 'Boundary and survey confirmation' },
                { name: 'Building Approval', info: 'DTCP or LP approval for structures' },
              ].map((doc) => (
                <div key={doc.name} className="flex gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                   <div className="w-5 h-5 rounded-full border border-gold-500/30 flex items-center justify-center shrink-0 mt-1">
                      <div className="w-2 h-2 bg-gold-500 rounded-full" />
                   </div>
                   <div>
                      <h5 className="text-[11px] font-bold text-white uppercase tracking-wider">{doc.name}</h5>
                      <p className="text-[10px] text-white/30 uppercase mt-1 italic">{doc.info}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-red-500 mb-6">Pitfall Warnings</h4>
              <div className="space-y-4 text-[10px] text-white/50 leading-loose uppercase tracking-widest font-light">
                <p>• Avoid purchasing property without verifying the 'Original' parent documents at the registrar office.</p>
                <p>• Check if the property is under 'Panchami Land' or agricultural land without conversion.</p>
                <p>• Ensure 'Nil' EC is generated physically, not just online, for final verification.</p>
              </div>
            </div>

            <div className="p-8 rounded-[2.5rem] bg-gold-500 text-black">
              <h4 className="text-[11px] uppercase tracking-widest font-black mb-4">Step-by-Step Purchase</h4>
              <ol className="space-y-3 text-[10px] tracking-widest font-bold">
                <li>1. Legal Opinion by Specialist</li>
                <li>2. Public Notice Execution</li>
                <li>3. Sale Agreement Registration</li>
                <li>4. Final Registry & Mutation</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
