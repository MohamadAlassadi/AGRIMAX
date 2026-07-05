import React from 'react';
import Container from '../common/Container';
import SectionTitle from '../common/SectionTitle';
import Button from '../ui/Button';

// Centralized conversion text structure optimized for corporate validation
const ctaContent = {
  header: {
    title: "Partner with Global Agribusiness Leaders",
    subtitle: "Connect with our distribution managers today to request comprehensive custom bio-formulation manufacturing packages or secure clinical veterinary medicine supply allocations."
  },
  action: {
    id: "cta-global-conversion",
    label: "Initiate Partnership Inquiry",
    href: "/contact"
  }
};

export default function CTASection() {
  return (
    <section className="relative py-16 md:py-24 bg-[var(--surface)] border-t border-[var(--border)] overflow-hidden transition-colors duration-300">
      {/* Structural subtle ambient backdrop overlay */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] rounded-full bg-[var(--primary)] filter blur-[130px] opacity-10" />
      </div>

      <Container>
        {/* Core Content Layout Panel: Wrapped inside an elegant container card */}
        <div 
          className="relative z-10 max-w-4xl mx-auto p-8 md:p-16 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-all duration-300 text-center flex flex-col items-center animate-[ctaPanelFadeIn_0.7s_ease-out_forwards]"
        >
          {/* Section Typography */}
          <div className="mb-8 md:mb-10 max-w-2xl">
            <SectionTitle 
              title={ctaContent.header.title} 
              subtitle={ctaContent.header.subtitle}
            />
          </div>

          {/* Core Functional Conversion Button */}
          <div className="w-full sm:w-auto animate-[ctaButtonPop_0.6s_cubic-bezier(0.16,1,0.3,1)_forwards]">
            <Button
              variant="primary"
              href={ctaContent.action.href}
              className="w-full sm:w-auto px-10 py-4 text-sm font-semibold tracking-wide shadow-[var(--shadow-sm)] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            >
              {ctaContent.action.label}
            </Button>
          </div>
        </div>
      </Container>

      {/* Embedded Lightweight Native Layout Keyframe CSS Rules */}
      <style>{`
        @keyframes ctaPanelFadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes ctaButtonPop {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </section>
  );
}