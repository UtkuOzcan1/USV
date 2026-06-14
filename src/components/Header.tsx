import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navItems } from '../data';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#overview');

  useEffect(() => {
    const handleScroll = () => {
      // Background styling toggle
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Live active section scroll spy
      const hashSections = navItems.map(item => item.href);
      const scrollPosition = window.scrollY + 120; // offset for header height

      for (const sect of hashSections) {
        const el = document.querySelector(sect);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sect);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offsetTop = (targetElement as HTMLElement).offsetTop - 80; // offset for floating nav
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="header-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy-950/80 backdrop-blur-md border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Abstract Catamaran Logo / Brand Mark */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setActiveSection('#overview');
          }}
          className="flex items-center gap-3 group"
          id="brand-logo"
        >
          <div className="relative w-8 h-8 flex items-center justify-center">
            {/* Symmetrical Left Hull */}
            <div className="absolute left-[3px] top-[4px] bottom-[4px] w-[6px] bg-gradient-to-b from-ocean-300 to-ocean-500 rounded-full transition-transform duration-300 group-hover:-translate-y-0.5" />
            {/* Symmetrical Right Hull */}
            <div className="absolute right-[3px] top-[4px] bottom-[4px] w-[6px] bg-gradient-to-b from-ocean-300 to-ocean-500 rounded-full transition-transform duration-300 group-hover:-translate-y-0.5" />
            {/* Crossbeam structure */}
            <div className="absolute left-1.5 right-1.5 top-[14px] h-[3px] bg-white/60 transition-all duration-300 group-hover:scale-x-90" />
            <div className="absolute left-3 right-3 top-[10px] h-[3px] bg-white/40 transition-all duration-300 group-hover:scale-x-90" />
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8" id="desktop-navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className={`font-sans text-xs uppercase tracking-widest transition-all duration-300 relative py-1 ${
                activeSection === item.href
                  ? 'text-ocean-400 font-medium'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeSection === item.href && (
                <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-ocean-400 to-ocean-500" />
              )}
            </a>
          ))}
        </nav>

        {/* Contact CTA Button (Right Aligned in Nav) */}
        <div className="hidden lg:flex items-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white border border-white/10 hover:border-ocean-400/40 hover:bg-ocean-500/10 px-5 py-2.5 rounded-full transition-all duration-300"
            id="nav-contact-cta"
          >
            Get Project Brief
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-400 hover:text-white p-1"
          aria-label="Toggle Navigation Menu"
          id="mobile-nav-toggle"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav overlay */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-navy-950/95 backdrop-blur-lg border-b border-white/10" id="mobile-nav-overlay">
          <nav className="flex flex-col px-8 py-6 gap-5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className={`font-display text-sm tracking-wider py-1 ${
                  activeSection === item.href
                    ? 'text-ocean-400'
                    : 'text-gray-300'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="mt-2 text-center text-xs font-semibold uppercase tracking-wider text-navy-950 bg-white hover:bg-gray-100 py-3 rounded-full transition-colors duration-300"
            >
              Get Project Brief
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
