import { Radio, Cpu, Network, Zap, Waves, Compass } from 'lucide-react';
import { systemFeatureBlocks } from '../data';

export default function SystemArchitecture() {
  const getIconForBlock = (index: number) => {
    switch (index) {
      case 0:
        return <Waves className="w-5 h-5 text-sky-400" />;
      case 1:
        return <Zap className="w-5 h-5 text-amber-400" />;
      case 2:
        return <Compass className="w-5 h-5 text-emerald-400" />;
      case 3:
        return <Radio className="w-5 h-5 text-indigo-400" />;
      case 4:
        return <Cpu className="w-5 h-5 text-purple-400" />;
      case 5:
        return <Network className="w-5 h-5 text-rose-400" />;
      default:
        return <Cpu className="w-5 h-5 text-white" />;
    }
  };

  return (
    <section id="system" className="relative py-24 md:py-32 bg-navy-900 border-t border-white/[0.02] overflow-hidden">
      <div className="absolute top-[10%] right-10 w-[450px] h-[450px] bg-ocean-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title & Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16 md:mb-24" id="system-header">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-ocean-400 mb-3 block">
              The Mechatronic Stack
            </p>
            <h2 className="font-display font-medium text-3xl md:text-4xl text-white tracking-tight leading-tight" id="system-title">
              Integrated Mechatronic <br />
              Architecture
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="font-sans text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl" id="system-subtitle">
              The system combines mechanical design, propulsion, electronics, control, communication, and sensor integration into a single mission-oriented platform.
            </p>
          </div>
        </div>

        {/* Feature blocks (Grid of 6 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" id="system-feature-blocks">
          {systemFeatureBlocks.map((blk, idx) => (
            <div
              key={idx}
              className="p-6 md:p-8 rounded-2xl bg-white/[0.015] border border-white/5 hover:border-white/10 hover:bg-white/[0.03] transition-all duration-300 flex items-start gap-4"
              id={`system-block-${idx}`}
            >
              <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/5 font-mono text-ocean-400 shrink-0">
                {getIconForBlock(idx)}
              </div>
              <div className="space-y-2">
                <h4 className="font-display font-semibold text-sm text-white">{blk.title}</h4>
                <p className="font-sans text-xs text-gray-400 leading-relaxed">{blk.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
