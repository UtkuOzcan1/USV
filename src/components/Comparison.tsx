import { AlertCircle, CheckCircle, Flame, BatteryCharging, Ship, ShieldCheck, Landmark, Compass, EyeOff, Radio } from 'lucide-react';
import { traditionalOps, usvOps } from '../data';

export default function Comparison() {
  return (
    <section id="comparison" className="relative py-24 md:py-32 bg-navy-900 border-t border-white/[0.02] overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-[25%] left-1/4 -translate-y-1/2 w-[350px] h-[350px] bg-sky-500/5 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[25%] right-10 w-[300px] h-[300px] bg-ocean-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24" id="comparison-headers">
          <p className="font-mono text-xs uppercase tracking-widest text-ocean-400 mb-3">
            Efficiency Comparison
          </p>
          <h2 className="font-display font-medium text-3xl md:text-5xl text-white tracking-tight leading-tight">
            A Smarter Way to Operate on Water
          </h2>
          <p className="font-sans text-sm md:text-base text-gray-400 mt-5 leading-relaxed">
            Comparing classic crewed vessel sweeps against the lightweight mechatronic catamaran platform. The differences define clean, swift, cost-effective mission delivery.
          </p>
        </div>

        {/* Binary Column Comparison Arena */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch" id="comparison-arena-columns">
          
          {/* Column 1: Traditional Operations (Conservative / Lower Contrast) */}
          <div className="bg-white/[0.01] border border-white/5 rounded-3xl p-8 md:p-10 flex flex-col justify-between" id="comparison-traditional-left">
            <div className="space-y-8">
              <div className="flex items-center gap-4 border-b border-white/[0.03] pb-6">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 shrink-0">
                  <Flame className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Traditional Water Surface Operations
                  </h3>
                  <p className="font-sans text-[11px] text-gray-500">Crewed vessel runs and manual field procedures</p>
                </div>
              </div>

              {/* Items checklist */}
              <div className="space-y-4" id="compar-traditional-list">
                {traditionalOps.map((item, index) => (
                  <div key={item.id} className="flex gap-3.5 items-start" id={`traditional-item-${index}`}>
                    <div className="mt-1 flex-shrink-0">
                      <AlertCircle className="w-4 h-4 text-orange-400" />
                    </div>
                    <div>
                      <p className="font-sans text-sm text-gray-400 font-medium leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Downside telemetry label */}
            <div className="pt-10 mt-8 border-t border-white/[0.03] flex justify-between items-center bg-transparent">
              <span className="font-mono text-[9px] uppercase tracking-wider text-gray-500">Hazard Category</span>
              <span className="font-mono text-[9px] text-orange-400 uppercase tracking-widest font-semibold px-2.5 py-0.5 bg-orange-500/10 rounded border border-orange-500/10">
                High Resource Profile
              </span>
            </div>
          </div>

          {/* Column 2: USV Autonomous Operations (Apple-inspired brilliant glassmorphic pop) */}
          <div className="glassmorphism-card rounded-3xl p-8 md:p-10 flex flex-col justify-between glow-blue-subtle" id="comparison-usv-right">
            <div className="space-y-8">
              <div className="flex items-center gap-4 border-b border-ocean-500/10 pb-6">
                <div className="w-10 h-10 rounded-xl bg-ocean-500/15 flex items-center justify-center border border-ocean-500/30 shrink-0">
                  <BatteryCharging className="w-5 h-5 text-ocean-400 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    USV-Based Operations
                  </h3>
                  <p className="font-sans text-[11px] text-ocean-300">Clean, zero-emissions autopilot catamaran sweep</p>
                </div>
              </div>

              {/* Items checklist */}
              <div className="space-y-4 font-sans" id="compar-usv-list">
                {usvOps.map((item, index) => (
                  <div key={item.id} className="flex gap-3.5 items-start" id={`usv-item-${index}`}>
                    <div className="mt-0.5 flex-shrink-0">
                      <CheckCircle className="w-4.5 h-4.5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-display text-sm text-white font-semibold leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Upside highlight */}
            <div className="pt-10 mt-8 border-t border-ocean-500/10 flex justify-between items-center bg-transparent">
              <span className="font-mono text-[9px] uppercase tracking-wider text-gray-400">Optimization Rank</span>
              <span className="font-mono text-[9px] text-emerald-400 uppercase tracking-widest font-semibold px-2.5 py-0.5 bg-emerald-500/10 rounded border border-emerald-500/10">
                Next-Gen Operational Flow
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
