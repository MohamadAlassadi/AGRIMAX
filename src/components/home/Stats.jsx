import React from 'react';
import Container from '../common/Container';
import SectionTitle from '../common/SectionTitle';

// Local data object tailored for an agricultural and veterinary company
const stats = [
  {
    id: "stat-global-reach",
    value: "45+",
    title: "Countries Reached",
    description: "Exporting premium agrochemical and veterinary formulas across multiple continents."
  },
  {
    id: "stat-product-range",
    value: "280+",
    title: "Certified Products",
    description: "Extensive portfolio of safe crop protection and livestock health solutions."
  },
  {
    id: "stat-years-experience",
    value: "25+",
    title: "Years of Trust",
    description: "Decades of dedicated research and operational excellence in corporate agriculture."
  },
  {
    id: "stat-lab-research",
    value: "100%",
    title: "Quality Controlled",
    description: "Every patch thoroughly inspected in accredited scientific laboratories."
  }
];

export default function Stats() {
  return (
    <section className="py-16 md:py-24 bg-[var(--surface)] transition-colors duration-300">
      <Container>
        {/* Section Heading Hierarchy */}
        <div className="mb-12 md:mb-16 text-center animate-[fadeIn_0.6s_ease-out_forwards]">
          <SectionTitle 
            title="Our Operational Impact" 
            subtitle="Measurable milestones driving agricultural and veterinary advancement worldwide."
          />
        </div>

        {/* Stats Grid Structure: Mobile First (1 column) -> Tablet (2 columns) -> Desktop (4 columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col p-6 sm:p-8 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] hover:border-[var(--primary)] transition-all duration-300 ease-in-out transform hover:-translate-y-1 animate-[slideUp_0.6s_ease-out_forwards]"
            >
              {/* Stat Value */}
              <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--primary)] mb-2 group-hover:scale-[1.02] transition-transform duration-300 origin-left">
                {item.value}
              </span>

              {/* Stat Title */}
              <h3 className="text-lg font-bold text-[var(--text)] mb-2 tracking-tight">
                {item.title}
              </h3>

              {/* Stat Description */}
              <p className="text-sm text-[var(--text-light)] leading-relaxed mt-auto">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>

      {/* Embedded Lightweight Native Keyframe CSS Rules for Phase-Compliant Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}