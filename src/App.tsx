import Header from './components/Header';
import Hero from './components/Hero';
import ProblemMotivation from './components/ProblemMotivation';
import ProductConcept from './components/ProductConcept';
import DesignPhilosophy from './components/DesignPhilosophy';
import SystemArchitecture from './components/SystemArchitecture';
import MissionCapabilities from './components/MissionCapabilities';
import Comparison from './components/Comparison';
import ContactInfo from './components/ContactInfo';
import Footer from './components/Footer';
import FadeIn from './components/FadeIn';

export default function App() {
  const handleScrollTo = (selector: string) => {
    const targetElement = document.querySelector(selector);
    if (targetElement) {
      const offsetTop = (targetElement as HTMLElement).offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-navy-950 font-sans text-gray-200 selection:bg-ocean-500/30 selection:text-white">
      {/* Premium background grid mesh backdrop overlay in techy cyber pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.5] bg-[linear-gradient(rgba(2,132,199,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(2,132,199,0.05)_1px,transparent_1px)] bg-[size:40px_40px] z-0" />

      {/* Floated Header Navigation bar */}
      <Header />

      {/* Core Section Stack with transition reveal effects */}
      <main className="relative z-10 overflow-x-hidden">
        
        {/* 1. Hero Hub */}
        <FadeIn delay={0.1}>
          <Hero onScrollTo={handleScrollTo} />
        </FadeIn>

        {/* 2. Problem / Motivation Row */}
        <FadeIn delay={0.1}>
          <ProblemMotivation />
        </FadeIn>

        {/* 3. Product Concept & Active Payload Customizer */}
        <FadeIn delay={0.1}>
          <ProductConcept />
        </FadeIn>

        {/* 4. Three Core Engineering Design Principles */}
        <FadeIn delay={0.1}>
          <DesignPhilosophy />
        </FadeIn>

        {/* 5. Mechatronic System Signal Flow Diagram */}
        <FadeIn delay={0.1}>
          <SystemArchitecture />
        </FadeIn>

        {/* 6. Mission Capabilities Grid */}
        <FadeIn delay={0.1}>
          <MissionCapabilities />
        </FadeIn>

        {/* 7. Crewed Operations vs USV Catalyst Matrix */}
        <FadeIn delay={0.1}>
          <Comparison />
        </FadeIn>

        {/* 8. Project details and telemetry briefs Request Card */}
        <FadeIn delay={0.1}>
          <ContactInfo />
        </FadeIn>

      </main>

      {/* Styled Brand Footer */}
      <Footer />
    </div>
  );
}

