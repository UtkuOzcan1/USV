import { ArrowRight, Waves, Zap, Compass, RotateCcw } from 'lucide-react';

interface HeroProps {
  onScrollTo: (selector: string) => void;
}

export default function Hero({ onScrollTo }: HeroProps) {
  return (
    <section
      id="overview"
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center items-center overflow-hidden"
    >
      {/* Background Ambience and Glow FX */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-ocean-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[300px] h-[300px] bg-sky-500/5 rounded-full blur-[90px] pointer-events-none animate-pulse-subtle" />

      {/* Grid Pattern overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.015)_0%,transparent_85%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Column: Product Positioning & Action Core */}
        <div className="lg:col-span-7 flex flex-col text-left space-y-6 md:space-y-8" id="hero-headlines">
          {/* Tagline Badge */}
          <div className="inline-flex self-start items-center gap-2 px-3 py-1 bg-ocean-500/10 border border-ocean-500/25 rounded-full" id="hero-tagline-badge">
            <span className="w-1.5 h-1.5 bg-ocean-400 rounded-full animate-ping" />
            <span className="font-mono text-[10px] tracking-widest text-ocean-300 uppercase">
              Next-Gen Autonomous Marine Platform
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.1]" id="hero-main-title">
              Compact <br className="hidden sm:inline" />
              Unmanned Surface Vehicle
            </h1>
            <p className="font-display font-medium text-lg sm:text-xl text-gray-200 leading-relaxed max-w-2xl" id="hero-subheadline">
              A modular catamaran-based platform designed for safer, smarter, and more flexible water surface operations.
            </p>
          </div>

          <p className="font-sans text-sm md:text-base text-gray-400 leading-relaxed max-w-xl" id="hero-supporting-text">
            Engineered for inspection, monitoring, research, and remote observation missions, this unmanned surface vehicle combines stable hull design, dual-motor maneuvering, and modular sensor integration in a compact platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2" id="hero-action-buttons">
            <button
              onClick={() => onScrollTo('#system')}
              className="flex items-center justify-center gap-2 group text-xs font-semibold uppercase tracking-wider text-navy-950 bg-white hover:bg-gray-100 px-8 py-4 rounded-full transition-all duration-300 glow-blue"
              id="btn-explore-system"
            >
              Explore the System
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => onScrollTo('#missions')}
              className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-white border border-white/10 hover:border-ocean-400 hover:bg-ocean-500/5 px-8 py-4 rounded-full transition-all duration-300"
              id="btn-view-missions"
            >
              View Missions
            </button>
          </div>

          {/* Quick specs horizontal band */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/5 max-w-md" id="hero-brief-metrics">
            <div>
              <p className="font-mono text-[10px] uppercase text-gray-500 tracking-widest">Hull Geometry</p>
              <p className="font-display text-base font-semibold text-white mt-1">Catamaran</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase text-gray-500 tracking-widest">Propulsion</p>
              <p className="font-display text-base font-semibold text-white mt-1">Dual-Thruster</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase text-gray-500 tracking-widest">Maneuvering</p>
              <p className="font-display text-base font-semibold text-white mt-1">Differential</p>
            </div>
          </div>
        </div>

        {/* Right Column: Premium Interactive 3D-Like Vector Render */}
        <div className="lg:col-span-5 flex justify-center items-center relative" id="hero-graphic-stage">
          {/* Concentric telemetry rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[340px] h-[340px] border border-white/5 rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="w-[260px] h-[260px] border border-dashed border-ocean-500/10 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
            <div className="w-[420px] h-[420px] border border-white/3 rounded-full animate-[spin_100s_linear_infinite]" />
          </div>

          <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">
            {/* Water dynamic surface reflection glows */}
            <div className="absolute bottom-10 left-12 right-12 h-6 bg-gradient-to-r from-ocean-500/0 via-ocean-400/25 to-ocean-500/0 blur-md pointer-events-none" />

            {/* Real USV photograph */}
            <img
              src="/usv-hero.png"
              alt="Compact autonomous unmanned surface vehicle catamaran"
              className="w-full h-full object-contain rounded-2xl drop-shadow-[0_20px_50px_rgba(14,165,233,0.5)] relative z-10 transition-transform duration-700 hover:scale-105"
            />

            {/* Float labels (Interactive annotations) */}
            <div className="absolute right-0 top-1/4 bg-navy-900/90 border border-white/5 backdrop-blur-md rounded-lg py-1.5 px-3 flex items-center gap-2 pointer-events-none" id="float-stabilizer-tag">
              <Compass className="w-3.5 h-3.5 text-ocean-400" />
              <span className="font-mono text-[9px] uppercase tracking-wider text-gray-300">Catamaran Stability</span>
            </div>
            
            <div className="absolute left-0 bottom-1/4 bg-navy-900/90 border border-white/5 backdrop-blur-md rounded-lg py-1.5 px-3 flex items-center gap-2 pointer-events-none" id="float-propulsion-tag">
              <Zap className="w-3.5 h-3.5 text-ocean-400" />
              <span className="font-mono text-[9px] uppercase tracking-wider text-gray-300">Dual Differential Thrust</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating anchor scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20 group" onClick={() => onScrollTo('#motivation')} id="scroll-hint">
        <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 group-hover:text-ocean-300 transition-colors duration-300">
          Scroll to explore
        </span>
        <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center p-1 group-hover:border-ocean-400/40 transition-colors duration-300">
          <div className="w-1.5 h-2 bg-ocean-400 rounded-full animate-bounce mt-0.5" />
        </div>
      </div>
    </section>
  );
}
