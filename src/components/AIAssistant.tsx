import { motion, AnimatePresence } from "motion/react";
import ReactMarkdown from "react-markdown";
import {
  Sparkles,
  Send,
  Bot,
  X,
  Compass,
  FileText,
  ShieldCheck,
  Ruler,
  TrendingUp,
  Calculator,
  Building,
  Zap,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { routeToAI, getTaskType } from "@/src/lib/ai-router";
import ServiceModal, { ServiceType } from "./ServiceModal";
import { cn } from "@/src/lib/utils";

interface Message {
  role: "bot" | "user";
  text: string;
}

const QUICK_SERVICES: { name: ServiceType; icon: any }[] = [
  { name: "Vastu Analysis", icon: Compass },
  { name: "Document Analysis", icon: FileText },
  { name: "Document Audit", icon: ShieldCheck },
  { name: "Blueprint Maker", icon: Ruler },
  { name: "Investment ROI", icon: TrendingUp },
  { name: "Loan Calculator", icon: Calculator },
  { name: "Structural Check", icon: Building },
];

const MODAL_TRIGGERS = new Set<ServiceType>(
  QUICK_SERVICES.map((s) => s.name)
);

export default function AIAssistant() {
  // Default closed — user opens it intentionally
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Greetings. I am **KKA Private Intelligence**. I am your multi-disciplinary consultant for Vastu, civil engineering, financial strategy, and legal compliance. How may I architect your success today?",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeService, setActiveService] = useState<ServiceType | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isLoading]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  const handleSend = async (overrideInput?: string) => {
    const textToSend =
      typeof overrideInput === "string" ? overrideInput : input;
    if (!textToSend.trim() || isLoading) return;

    // Open service modal for structured inputs
    if (MODAL_TRIGGERS.has(textToSend as ServiceType)) {
      setActiveService(textToSend as ServiceType);
      return;
    }

    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: textToSend }]);
    setIsLoading(true);

    try {
      // Simulate typing delay for natural feel
      await new Promise((resolve) =>
        setTimeout(resolve, 600 + Math.random() * 800)
      );

      // Route to best AI based on query content
      const taskType = detectTaskType(textToSend);
      const response = await routeToAI(textToSend, taskType);
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: response ?? "No response received." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "I apologize, the neural stream is currently disconnected. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleServiceSubmit = async (prompt: string) => {
    const serviceName = activeService;
    setActiveService(null);

    setMessages((prev) => [
      ...prev,
      { role: "user", text: `Execute ${serviceName} analysis.` },
    ]);
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      const taskType = getTaskType(serviceName ?? "");
      const response = await routeToAI(prompt, taskType);
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: response ?? "Analysis failed." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Neural buffer overflow. Analysis failed." },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-28 right-4 md:bottom-28 md:right-8 z-[60]">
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

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 20 }}
            className="w-[calc(100vw-2rem)] md:w-[400px] h-[580px] mb-4 glass rounded-3xl overflow-hidden flex flex-col shadow-2xl border border-white/5"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/5 flex items-center justify-between bg-black/50 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gold-500/10 flex items-center justify-center border border-gold-500/20 shrink-0">
                  <Bot className="text-gold-500 w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display gold-text tracking-tight text-sm">
                    KKA Intelligence
                  </h4>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 bg-gold-500 rounded-full animate-pulse" />
                    <span className="text-[8px] text-white/30 uppercase tracking-[0.2em] font-bold">
                      Neural Engine Active
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close AI Assistant"
                className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center hover:bg-white/5 transition-all"
              >
                <X className="w-3.5 h-3.5 text-white/40" />
              </button>
            </div>

            {/* Chat Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-hide"
            >
              {/* Quick service buttons — shown only at start */}
              {messages.length === 1 && (
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-[1px] bg-gold-500/30" />
                    <span className="text-[7px] uppercase tracking-[0.3em] font-black text-white/20">
                      Neural Solutions Suite
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {QUICK_SERVICES.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => handleSend(item.name)}
                        className="flex flex-col items-center justify-center gap-2 p-3 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-gold-500 hover:text-black transition-all duration-300 group text-left"
                      >
                        <item.icon
                          size={15}
                          className="text-gold-500 group-hover:text-black transition-colors shrink-0"
                        />
                        <span className="text-[7px] uppercase tracking-widest font-black text-center leading-tight">
                          {item.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Messages */}
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex flex-col max-w-[88%]",
                    m.role === "user"
                      ? "ml-auto items-end"
                      : "mr-auto items-start"
                  )}
                >
                  <div
                    className={cn(
                      "px-4 py-3 rounded-[1.5rem] text-[12px] leading-relaxed",
                      m.role === "user"
                        ? "bg-gold-500 text-black rounded-tr-sm font-semibold shadow-lg shadow-gold-500/10"
                        : "bg-white/[0.06] border border-white/10 text-white/90 rounded-tl-sm shadow-xl"
                    )}
                  >
                    {m.role === "bot" ? (
                      <div className="prose-kka">
                        <ReactMarkdown
                          components={{
                            // ReactMarkdown v10 — no 'inline' prop
                            code(props) {
                              const { children, className } = props;
                              const isBlock = className?.includes("language-");
                              return isBlock ? (
                                <pre className="bg-black/40 border border-white/10 rounded-xl p-3 overflow-x-auto scrollbar-hide my-3">
                                  <code className="text-[11px] font-mono text-white/80">
                                    {children}
                                  </code>
                                </pre>
                              ) : (
                                <code className="bg-white/10 px-1.5 py-0.5 rounded text-gold-500 font-mono text-[11px]">
                                  {children}
                                </code>
                              );
                            },
                          }}
                        >
                          {m.text}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      m.text
                    )}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <div className="flex items-center gap-2 p-2">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-gold-500/50 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-1.5 h-1.5 bg-gold-500/50 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-1.5 h-1.5 bg-gold-500/50 rounded-full animate-bounce" />
                  </div>
                  <span className="text-[8px] uppercase tracking-widest text-white/20">
                    Thinking...
                  </span>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 bg-black/60 border-t border-white/5 shrink-0">
              <div className="relative">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  // Fix: onKeyDown replaces deprecated onKeyPress
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder="Ask about Vastu, ROI, Legal, Blueprints..."
                  aria-label="Chat with KKA AI"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-4 py-3 pr-14 focus:outline-none focus:border-gold-500/50 text-[12px] transition-all placeholder:text-white/20"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-gold-500 text-black rounded-xl hover:bg-white transition-all flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
        className="w-14 h-14 gold-gradient rounded-[1.75rem] flex items-center justify-center shadow-2xl shadow-gold-500/30 relative group z-10"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 90 }}
            >
              <X className="text-black w-5 h-5" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ scale: 0, rotate: 90 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: -90 }}
            >
              <Sparkles className="text-black w-5 h-5 group-hover:rotate-12 transition-transform" />
            </motion.div>
          )}
        </AnimatePresence>
        {/* Notification dot */}
        {!isOpen && (
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full border-2 border-luxury-black animate-pulse" />
        )}
      </motion.button>
    </div>
  );
}

/** Detect task type from user message keywords */
function detectTaskType(message: string): import("@/src/lib/ai-router").AITaskType {
  const lower = message.toLowerCase();
  if (lower.match(/legal|document|patta|chitta|ec|encumbrance|title deed|deed|parent doc|fraud/))
    return "legal";
  if (lower.match(/emi|loan|interest|tenure|finance|invest|roi|return|yield|rent|monthly/))
    return "financial";
  if (lower.match(/blueprint|floor plan|room|layout|bhk|bedroom|kitchen|plan/))
    return "blueprint";
  if (lower.match(/vastu|direction|north|south|east|west|entrance|energy|spiritual/))
    return "vastu";
  if (lower.match(/construction|cement|steel|labour|labor|cost|build|structure|pillar/))
    return "construction";
  return "chat";
}
