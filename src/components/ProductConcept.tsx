import { CheckCircle2, Settings2 } from 'lucide-react';
import { conceptPoints } from '../data';

export default function ProductConcept() {
  return (
    <section id="concept" className="relative py-24 md:py-32 bg-navy-900 border-y border-white/[0.03] overflow-hidden">
      {/* Dynamic light leaks */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-ocean-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24" id="concept-headers">
          <p className="font-mono text-xs uppercase tracking-widest text-ocean-400 mb-3">
            Modular Platform
          </p>
          <h2 className="font-display font-medium text-3xl md:text-5xl text-white tracking-tight leading-tight" id="concept-title">
            Compact. Modular. <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-400 to-sky-600">Mission-Ready.</span>
          </h2>
          <p className="font-sans text-base md:text-lg text-gray-400 mt-6 leading-relaxed" id="concept-text">
            The vehicle is designed as a compact and portable unmanned surface platform. Its modular structure allows different sensors and payloads to be integrated depending on the mission.
          </p>
        </div>

        {/* Product Concept Checklist and value proposition */}
        <div className="max-w-4xl mx-auto space-y-8" id="concept-content-block">
          <div className="space-y-4 text-center max-w-2xl mx-auto">
            <span className="font-mono text-[10px] tracking-widest text-gray-400 uppercase">Core Platform Values</span>
            <h3 className="font-display font-bold text-2xl text-white">
              Engineered for Versatility
            </h3>
            <p className="font-sans text-sm text-gray-400 leading-relaxed">
              A catamaran hull delivers superb stability on ocean swell and lake currents alike, securing a perfectly leveled platform for dual thruster remote operations.
            </p>
          </div>

          {/* Checklist details style */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="concept-checklist">
            {conceptPoints.map((point, index) => (
              <div key={index} className="flex gap-4 items-start glassmorphism-card rounded-xl p-4" id={`concept-point-${index}`}>
                <div className="mt-1 flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-ocean-400" />
                </div>
                <div>
                  <p className="font-display text-sm font-medium text-white">{point}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Micro details block */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex gap-4 items-center max-w-xl mx-auto">
            <div className="p-2 rounded-lg bg-ocean-500/10">
              <Settings2 className="w-4 h-4 text-ocean-400" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase text-gray-500">Quick Swap Bracket</p>
              <p className="font-sans text-xs text-gray-300 mt-0.5">Payload swap is quick and requires no alignment calibration.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
