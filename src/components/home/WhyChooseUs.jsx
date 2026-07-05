import React from 'react';
import Container from '../common/Container';
import SectionTitle from '../common/SectionTitle';

// Centralized business strengths data mapped for professional corporate layout
const benefitsData = {
  header: {
    title: "Strategic Competitive Advantages",
    subtitle: "Why agricultural enterprises and veterinary networks select our biochemical distribution framework."
  },
  features: [
    {
      id: "feat-quality",
      number: "01",
      title: "Regulatory Compliance",
      description: "All chemical and medical batches strictly align with international bio-safety thresholds and local agricultural Ministry authorizations."
    },
    {
      id: "feat-supply",
      number: "02",
      title: "Unbroken Supply Network",
      description: "Precision automated cold-chain systems ensure therapeutic shipments remain chemically stable from manufacturing plant to deployment."
    },
    {
      id: "feat-research",
      number: "03",
      title: "Scientific Leadership",
      description: "Our localized field research teams offer technical formulation diagnostics directly to agronomists and commercial farms."
    },
    {
      id: "feat-support",
      number: "04",
      title: "Enterprise Advisory",
      description: "Providing 24/7 dedicated account verification support to manage bulk distributor supply requests and shipping allocations safely."
    }
  ]
};

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-[var(--background)] transition-colors duration-300">
      <Container>
        
        {/* Section Typography Layout */}
        <div className="mb-12 md:mb-16 text-center animate-[whyFadeIn_0.6s_ease-out_forwards]">
          <SectionTitle 
            title={benefitsData.header.title} 
            subtitle={benefitsData.header.subtitle}
          />
        </div>

        {/* Feature Grid: Mobile First -> Tablet 2 Columns -> Desktop 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {benefitsData.features.map((feature) => (
            <div
              key={feature.id}
              className="group flex flex-col p-6 sm:p-8 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] hover:border-[var(--primary)] transition-all duration-300 ease-in-out transform hover:-translate-y-1 animate-[whySlideUp_0.6s_ease-out_forwards]"
            >
              {/* Premium Numeric Sequential Badge */}
              <div 
                className="inline-flex items-center justify-center w-10 h-10 rounded-[var(--radius-sm)] bg-[var(--background)] border border-[var(--border)] text-sm font-bold text-[var(--primary)] mb-6 transition-all duration-300 group-hover:bg-[var(--primary)] group-hover:text-[var(--background)] group-hover:border-[var(--primary)]"
              >
                {feature.number}
              </div>

              {/* Title Typography */}
              <h3 className="text-lg font-bold text-[var(--text)] mb-3 tracking-tight group-hover:text-[var(--primary)] transition-colors duration-200">
                {feature.title}
              </h3>

              {/* Description Paragraph */}
              <p className="text-sm text-[var(--text-light)] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </Container>

      {/* Embedded Native Utility Layout Animation Keyframes */}
      <style>{`
        @keyframes whyFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes whySlideUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}