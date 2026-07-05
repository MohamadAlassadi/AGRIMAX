import React from 'react';
import Container from '../common/Container';
import SectionTitle from '../common/SectionTitle';
import Button from '../ui/Button';

// Centralized content object mapping the corporate identity structure
const aboutContent = {
  sectionHeader: {
    title: "Pioneering Agro-Veterinary Standards",
    subtitle: "A trusted partnership committed to scientific innovation and high-yield sustainability."
  },
  paragraphs: [
    "Established with a vision to revolutionize farming ecosystems, our corporate infrastructure integrates state-of-the-art biochemistry with premium veterinary medicine. We ensure every link in the agricultural supply chain remains resilient, productive, and secure.",
    "Through precision-engineered crop protection products and advanced animal health protocols, we empower industry professionals, distributors, and global enterprise operations to scale safely while respecting environmental thresholds."
  ],
  cta: {
    label: "Discover Our Mission",
    href: "/about"
  },
  placeholderVisual: {
    tagline: "Corporate Integrity",
    title: "Biochemical Hub & Safety Lab"
  }
};

export default function AboutPreview() {
  return (
    <section className="py-16 md:py-24 bg-[var(--background)] overflow-hidden">
      <Container>
        {/* Two-column structural grid: Mobile First layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Placeholder Visual */}
          <div 
            className="order-2 lg:order-1 lg:col-span-5 w-full h-[300px] sm:h-[380px] lg:h-[440px] rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] hover:border-[var(--primary)] p-8 flex flex-col justify-between relative group transition-all duration-500 ease-in-out animate-[aboutSlideIn_0.7s_ease-out_forwards]"
          >
            {/* Minimalist geometric structural overlays */}
            <div 
              className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[var(--surface-muted)] to-transparent rounded-bl-[var(--radius-lg)] opacity-40 pointer-events-none" 
              aria-hidden="true" 
            />
            <div 
              className="absolute bottom-4 left-4 w-12 h-12 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--background)] opacity-20 group-hover:rotate-45 group-hover:border-[var(--primary)] transition-transform duration-500 pointer-events-none" 
              aria-hidden="true" 
            />

            <div className="relative z-10 pointer-events-none">
              <span className="text-xs font-bold tracking-widest text-[var(--primary)] uppercase">
                {aboutContent.placeholderVisual.tagline}
              </span>
            </div>

            <div className="relative z-10 pointer-events-none">
              <h3 className="text-lg font-bold tracking-tight text-[var(--text)] mb-2">
                {aboutContent.placeholderVisual.title}
              </h3>
              <div className="w-8 h-1 bg-[var(--accent)] rounded-[var(--radius-sm)] group-hover:w-16 transition-all duration-300" aria-hidden="true" />
            </div>
          </div>

          {/* Right Column: Text and Corporate Narrative */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col items-start animate-[aboutFadeIn_0.7s_ease-out_forwards]">
            
            <SectionTitle 
              title={aboutContent.sectionHeader.title} 
              subtitle={aboutContent.sectionHeader.subtitle}
            />

            <div className="mt-6 mb-8 space-y-4 text-base text-[var(--text-light)] leading-relaxed max-w-2xl">
              {aboutContent.paragraphs.map((paragraph, index) => (
                <p key={`about-p-${index}`}>
                  {paragraph}
                </p>
              ))}
            </div>

            <Button
              variant="primary"
              href={aboutContent.cta.href}
              className="px-8 py-3.5 text-sm font-semibold tracking-wide transition-transform duration-300 hover:scale-[1.01]"
            >
              {aboutContent.cta.label}
            </Button>

          </div>

        </div>
      </Container>

      {/* Embedded Native Utility CSS Keyframes */}
      <style>{`
        @keyframes aboutFadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes aboutSlideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}