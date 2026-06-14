import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollUpToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#020617] border-t border-white/[0.03] py-12 relative overflow-hidden" id="page-footer">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        
        {/* Sub-label required */}
        <div className="flex flex-col items-center md:items-start space-y-1.5 text-center md:text-left">
          <p className="font-display font-semibold text-sm text-white tracking-wider">
            Smart Water Surface Operations
          </p>
          <p className="font-sans text-[11px] text-gray-500">
            A compact, modular, catamaran-based unmanned surface vehicle concept.
          </p>
        </div>

        {/* Dynamic scroll anchor right */}
        <div className="flex items-center gap-6" id="footer-actions">
          <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest hidden sm:inline-block">
            © 2026 OCEANRAFT MECHATRONICS CO.
          </span>
          <button
            onClick={scrollUpToTop}
            className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/5 hover:border-ocean-400 hover:bg-ocean-500/10 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 group"
            id="back-to-top-button"
            aria-label="Scroll to top of page"
          >
            <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
