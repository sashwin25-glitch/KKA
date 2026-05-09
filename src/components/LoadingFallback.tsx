export default function LoadingFallback() {
  return (
    <div className="min-h-screen bg-luxury-black flex items-center justify-center">
      <div className="flex flex-col items-center gap-8">
        {/* Spinning gold diamond */}
        <div className="relative w-16 h-16">
          <div
            className="absolute inset-0 border-2 border-gold-500/30 rotate-45 rounded-sm animate-spin"
            style={{ animationDuration: "2s" }}
          />
          <div
            className="absolute inset-2 border border-gold-500/60 rotate-45 rounded-sm animate-spin"
            style={{ animationDuration: "1.5s", animationDirection: "reverse" }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-gold-500 font-display font-bold italic text-lg">K</span>
          </div>
        </div>

        <div className="space-y-2 text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] text-white/30 font-bold">
            KKA Intelligence
          </p>
          <p className="text-[8px] uppercase tracking-widest text-white/10">
            Loading Neural Assets...
          </p>
        </div>
      </div>
    </div>
  );
}
