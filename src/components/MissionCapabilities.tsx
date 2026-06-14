import { Sliders, Camera, Award, Shield, FileSpreadsheet } from 'lucide-react';
import { missionCards } from '../data';

export default function MissionCapabilities() {
  const getMissionIcon = (id: string) => {
    switch (id) {
      case 'environmental':
        return <FileSpreadsheet className="w-5 h-5 text-sky-400" />;
      case 'inspection':
        return <Camera className="w-5 h-5 text-indigo-400" />;
      case 'research':
        return <Sliders className="w-5 h-5 text-emerald-400" />;
      case 'remote-obs':
        return <Shield className="w-5 h-5 text-rose-400" />;
      default:
        return <FileSpreadsheet className="w-5 h-5 text-white" />;
    }
  };

  const getMissionGradient = (id: string) => {
    switch (id) {
      case 'environmental':
        return 'from-sky-500/10 via-sky-500/2 to-transparent';
      case 'inspection':
        return 'from-indigo-500/10 via-indigo-500/2 to-transparent';
      case 'research':
        return 'from-emerald-500/10 via-emerald-500/2 to-transparent';
      case 'remote-obs':
        return 'from-[var(--color-navy-800)] via-navy-900 to-transparent';
      default:
        return 'from-ocean-500/10 to-transparent';
    }
  };

  return (
    <section id="missions" className="relative py-24 md:py-32 bg-navy-950 overflow-hidden">
      {/* Glow ambient background lights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-ocean-500/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Headline */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24" id="missions-header">
          <p className="font-mono text-xs uppercase tracking-widest text-ocean-400 mb-3">
            Operational Scope
          </p>
          <h2 className="font-display font-medium text-3xl md:text-5xl text-white tracking-tight leading-tight">
            Designed for Real Water Surface Missions
          </h2>
          <p className="font-sans text-sm md:text-base text-gray-400 mt-5 leading-relaxed">
            The platform's lightweight modularity allows teams to quickly configure physical attachments and software suites to execute complex water sweeps safely and repeats.
          </p>
        </div>

        {/* 2x2 Clean Bento Grid Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="missions-cards-grid">
          {missionCards.map((mission, index) => (
            <div
              key={mission.id}
              className={`glassmorphism-card rounded-3xl p-8 md:p-10 flex flex-col justify-between group relative overflow-hidden bg-gradient-to-br ${getMissionGradient(mission.id)}`}
              id={`mission-card-${mission.id}`}
            >
              {/* Subtle top decoration wire */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

              <div className="space-y-6">
                
                {/* Header layout of the card: index & icon */}
                <div className="flex justify-between items-center" id={`mission-card-head-${mission.id}`}>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500 font-medium px-2.5 py-1 bg-white/[0.03] border border-white/5 rounded-full">
                    MISSION PROFILE 0{index + 1}
                  </span>
                  <div className="w-9 h-9 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center group-hover:bg-white/[0.05] transition-colors duration-300">
                    {getMissionIcon(mission.id)}
                  </div>
                </div>

                {/* Typography block */}
                <div className="space-y-3">
                  <h3 className="font-display font-semibold text-xl md:text-2xl text-white tracking-tight">
                    {mission.title}
                  </h3>
                  <p className="font-sans text-xs md:text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {mission.description}
                  </p>
                </div>
                
              </div>

              {/* Engineering Specs sub-list inside card */}
              <div className="mt-8 pt-6 border-t border-white/5 space-y-3" id={`mission-card-specs-${mission.id}`}>
                <span className="font-mono text-[8.5px] uppercase text-ocean-400 tracking-wider">Example Payload Suite Config</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                  {mission.specDetails.map((spec, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-2" id={`spec-${mission.id}-${sIdx}`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-ocean-400 opacity-60" />
                      <span className="font-mono text-[10px] text-gray-300 tracking-tight">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Premium footer highlights of capabilities */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 mt-16 border-t border-white/5 text-center md:text-left" id="missions-stats">
          <div>
            <h4 className="font-display text-2xl font-bold text-white">4-6 Hours</h4>
            <p className="font-mono text-[9px] text-gray-500 uppercase tracking-widest mt-1">Operational Range</p>
          </div>
          <div>
            <h4 className="font-display text-2xl font-bold text-white">IP67</h4>
            <p className="font-mono text-[9px] text-gray-500 uppercase tracking-widest mt-1">Waterproof Seal</p>
          </div>
          <div>
            <h4 className="font-display text-2xl font-bold text-white">3.5 Knots</h4>
            <p className="font-mono text-[9px] text-gray-500 uppercase tracking-widest mt-1">Cruising Speed</p>
          </div>
          <div>
            <h4 className="font-display text-2xl font-bold text-white">CAN-Bus</h4>
            <p className="font-mono text-[9px] text-gray-500 uppercase tracking-widest mt-1">Sensor Bus Integration</p>
          </div>
        </div>

      </div>
    </section>
  );
}
