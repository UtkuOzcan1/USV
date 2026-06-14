import { philosophyCards } from '../data';

export default function DesignPhilosophy() {
  return (
    <section id="design" className="relative py-24 md:py-32 bg-navy-950 overflow-hidden">
      {/* Dynamic spot background highlights */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-ocean-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="max-w-3xl mb-16 md:mb-24" id="philosophy-header">
          <p className="font-mono text-xs uppercase tracking-widest text-ocean-400 mb-3 block">
            The Engineering Thesis
          </p>
          <h2 className="font-display font-medium text-3xl md:text-5xl text-white tracking-tight leading-tight" id="philosophy-title">
            Built on Three Core Principles
          </h2>
          <p className="font-sans text-sm md:text-base text-gray-400 mt-5 max-w-2xl" id="philosophy-sub">
            The fundamental architecture of this catamaran vehicle focuses on optimizing spatial physics, reducing mechanical parts to prevent failure, and enabling fast modular adaptation.
          </p>
        </div>

        {/* 3 Large Structural Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12" id="philosophy-grid">
          {philosophyCards.map((card, index) => (
            <div
              key={card.id}
              className="border-t border-white/10 pt-8 flex flex-col justify-between h-full group relative"
              id={`philosophy-card-${card.id}`}
            >
              {/* Dynamic hover line */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-ocean-400 to-sky-500 group-hover:w-full transition-all duration-500" />

              <div className="space-y-6">
                {/* Big stylistic index */}
                <div className="flex justify-between items-baseline">
                  <span className="font-display font-light text-5xl md:text-6xl text-gray-800 group-hover:text-ocean-400/40 transition-colors duration-400">
                    0{index + 1}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-ocean-300 font-medium px-2.5 py-1 bg-ocean-500/5 rounded-full border border-ocean-500/10">
                    {card.accentText}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display font-semibold text-xl md:text-2xl text-white tracking-tight">
                    {card.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Decorative foot tag */}
              <div className="mt-8 pt-4 flex items-center justify-between pointer-events-none border-t border-white/[0.02]">
                <span className="font-mono text-[8.5px] uppercase text-gray-600">Platform Spec</span>
                <span className="w-1.5 h-1.5 bg-white/20 rounded-full group-hover:bg-ocean-400 transition-colors duration-300" />
              </div>
            </div>
          ))}
        </div>

        {/* Large abstract text feature (Elegance) */}
        <div className="mt-28 border-t border-white/5 pt-12 flex flex-col items-center justify-center text-center max-w-2xl mx-auto" id="philosophy-quote">
          <p className="font-display font-light italic text-lg text-gray-400 leading-relaxed">
            "Eliminating unnecessary mechanical complexity allows for safer, highly repeatable operations in delicate ecosystems where failures are not an option."
          </p>
          <div className="w-10 h-[1.5px] bg-ocean-400 mt-6" />
        </div>

      </div>
    </section>
  );
}
