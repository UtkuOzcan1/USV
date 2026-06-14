import { ShieldAlert, DollarSign, Droplet } from 'lucide-react';
import { problemCards } from '../data';

export default function ProblemMotivation() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-orange-400" />;
      case 'DollarSign':
        return <DollarSign className="w-6 h-6 text-emerald-400" />;
      case 'Droplet':
        return <Droplet className="w-6 h-6 text-sky-400" />;
      default:
        return <ShieldAlert className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section id="motivation" className="relative py-24 md:py-32 bg-gradient-to-b from-navy-950 to-navy-900 overflow-hidden">
      {/* Background soft lighting glows */}
      <div className="absolute top-[10%] right-[-10%] w-[350px] h-[350px] bg-ocean-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Horizontal structure layout: Title + Paragraph */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16 md:mb-24" id="motivation-head-block">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-ocean-400 mb-3 block">
              The Mission Focus
            </p>
            <h2 className="font-display font-medium text-3xl md:text-4xl text-white tracking-tight leading-tight" id="motivation-heading">
              Rethinking Water <br />
              Surface Operations
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="font-sans text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl" id="motivation-paragraph">
              Water surface operations in lakes, harbors, marinas, and coastal areas often rely on manual inspection, boats, fuel, and field personnel. These operations can increase cost, create safety risks, and cause environmental impact.
            </p>
          </div>
        </div>

        {/* Premium Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8" id="motivation-cards-grid">
          {problemCards.map((card, idx) => (
            <div
              key={card.id}
              className="glassmorphism-card rounded-2xl p-8 md:p-10 flex flex-col justify-between group relative overflow-hidden"
              id={`problem-card-${card.id}`}
            >
              {/* Hover reveal image */}
              {card.image && (
                <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" id={`problem-card-image-${card.id}`}>
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/85 to-navy-950/60" />
                </div>
              )}

              {/* Corner subtle glow lines */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              
              <div className="space-y-6 relative z-10">
                {/* Visual Icon with soft circular backplate */}
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/[0.03] border border-white/5 relative group-hover:border-ocean-500/20 group-hover:bg-ocean-500/5 transition-all duration-300">
                  {getIcon(card.iconName)}
                </div>

                <div className="space-y-3">
                  <h3 className="font-display font-semibold text-lg text-white">
                    {card.title}
                  </h3>
                  <p className="font-sans text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {card.description}
                  </p>
                </div>
              </div>

              {/* Decorative indexing */}
              <div className="pt-8 mt-4 border-t border-white/5 flex justify-between items-center relative z-10" id={`problem-card-foot-${idx}`}>
                <span className="font-mono text-[10px] text-gray-500 tracking-wider">
                  INDEX 0{idx + 1}
                </span>
                <span className="font-mono text-[10px] text-ocean-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  Critical Challenge
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Highlight quote banner */}
        <div className="mt-16 md:mt-24 py-10 px-8 md:px-12 rounded-2xl glassmorphism flex flex-col md:flex-row justify-between items-center gap-6" id="motivation-banner-cta">
          <div className="max-w-xl text-center md:text-left">
            <h4 className="font-display font-medium text-white mb-2 text-base md:text-lg">
              Transitioning towards autonomous monitoring
            </h4>
            <p className="font-sans text-xs text-gray-400 leading-relaxed">
              Leveraging electric, zero-emissions surface craft guarantees robust daily telemetry sweeps while human operators remain safe on solid ground.
            </p>
          </div>
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-ocean-400 px-4 py-2 bg-ocean-500/10 border border-ocean-500/20 rounded-full whitespace-nowrap">
            Zero Emissions Platform
          </span>
        </div>

      </div>
    </section>
  );
}
