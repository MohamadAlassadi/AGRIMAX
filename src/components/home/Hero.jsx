import React from 'react';
import Container from '../common/Container';
import Button from '../ui/Button';

// Centralized content object tailored for an agricultural and veterinary company
const heroContent = {
  badge: "Sustainable Agriculture & Veterinary Excellence",
  title: {
    highlight: "Cultivating Growth,",
    main: "Protecting Livestock Vitality"
  },
  description: "Providing world-class agrochemical solutions and premium veterinary pharmaceuticals. We empower farmers and veterinarians globally with scientifically proven products to secure food systems and optimize yield.",
  buttons: [
    {
      id: "hero-primary",
      label: "Explore Our Products",
      variant: "primary",
      href: "/products"
    },
    {
      id: "hero-secondary",
      label: "Technical Support",
      variant: "secondary",
      href: "/contact"
    }
  ],
  imagePlaceholder: {
    title: "Agro-Vet Research & Innovation Hub",
    subtitle: "Secure Production Ecosystem"
  }
};

export default function Hero() {
  return (
    <section 
      className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16 lg:py-24 bg-[var(--background)]"
    >
      {/* Decorative corporate ambient background layers */}
      <div className="absolute inset-0 opacity-40 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[var(--primary)] filter blur-[140px] opacity-10 animate-[pulse_6s_ease-in-out_infinite]" />
        <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] rounded-full bg-[var(--accent)] filter blur-[120px] opacity-10 animate-[pulse_8s_ease-in-out_infinite]" />
      </div>

      <Container>
        {/* Two-column structural layout: Mobile first, transitions smoothly to 2 columns on lg screens */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left max-w-2xl mx-auto lg:mx-0 animate-[fadeIn_0.8s_ease-out_forwards]">
            
            {/* Contextual Badge */}
            <span 
              className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 text-xs font-semibold uppercase tracking-wider rounded-[var(--radius-sm)] bg-[var(--surface)] border border-[var(--border)] text-[var(--primary)] shadow-[var(--shadow-sm)]"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              {heroContent.badge}
            </span>

            {/* Premium Heading Hierarchy */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text)] mb-6 leading-[1.15]">
              <span className="block text-[var(--primary)] mb-1">
                {heroContent.title.highlight}
              </span>
              <span>{heroContent.title.main}</span>
            </h1>

            {/* Corporate/Scientific Description Description */}
            <p className="text-base sm:text-lg text-[var(--text-light)] mb-10 leading-relaxed max-w-xl">
              {heroContent.description}
            </p>

            {/* Action Buttons via map */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              {heroContent.buttons.map((btn) => (
                <Button
                  key={btn.id}
                  variant={btn.variant}
                  href={btn.href}
                  className="w-full sm:w-auto px-8 py-4 text-center text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  {btn.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Right Column: Premium Placeholder Visual */}
          <div 
            className="lg:col-span-5 w-full h-[320px] sm:h-[400px] lg:h-[480px] rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-lg)] relative overflow-hidden group flex flex-col items-center justify-center p-6 text-center transition-all duration-500 hover:border-[var(--primary)] hover:shadow-[var(--shadow-xl)] animate-[slideUp_0.8s_ease-out_forwards]"
          >
            {/* Geometric abstract structural background */}
            <div 
              className="absolute inset-0 bg-gradient-to-br from-[var(--surface)] to-[var(--background)] opacity-50" 
              aria-hidden="true"
            />
            <div 
              className="absolute -top-12 -right-12 w-48 h-48 rounded-full border border-[var(--border)] group-hover:scale-110 group-hover:border-[var(--primary)] transition-transform duration-500 opacity-40" 
              aria-hidden="true"
            />
            <div 
              className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full border border-[var(--border)] group-hover:scale-105 transition-transform duration-500 opacity-20" 
              aria-hidden="true"
            />

            {/* Elegant placeholder typography and minimal status indicators */}
            <div className="relative z-10 pointer-events-none">
              <div 
                className="w-12 h-12 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background)] flex items-center justify-center mx-auto mb-4 text-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-[var(--background)] transition-all duration-300"
                aria-hidden="true"
              >
                🔬
              </div>
              <h3 className="text-lg font-bold tracking-tight text-[var(--text)] mb-2">
                {heroContent.imagePlaceholder.title}
              </h3>
              <p className="text-xs font-medium tracking-widest text-[var(--text-light)] uppercase">
                {heroContent.imagePlaceholder.subtitle}
              </p>
            </div>

            {/* Subtle interactive accent layout overlay */}
            <div 
              className="absolute bottom-0 left-0 right-0 h-1 bg-[var(--primary)] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" 
              aria-hidden="true"
            />
          </div>

        </div>
      </Container>

      {/* Embedded Lightweight Native Utility Keyframe CSS Rules for Phase-Compliant Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}