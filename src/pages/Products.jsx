import React, { useState } from 'react';
import Container from '../components/common/Container';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/ui/Button';

// Content structure isolating copy from layout JSX
const productsContent = {
  hero: {
    title: "Enterprise Agricultural Ecosystems",
    description: "Deploy field-tested infrastructure engineered to optimize nutritional delivery, monitor soil intelligence, and maximize crop performance across diverse climates."
  },
  categories: [
    "All Systems",
    "Telemetry Hardware",
    "Bio-Nutrients",
    "Automation Software"
  ],
  products: [
    {
      id: "prod-1",
      name: "MaxiGrow Soil Telemetry Pod",
      category: "Telemetry Hardware",
      description: "Sub-surface multi-depth array tracking real-time nitrogen, phosphorus, potassium, and localized water tension matrix parameters.",
      actionText: "Request Specifications"
    },
    {
      id: "prod-2",
      name: "BioShield Resilient Flora Serum",
      category: "Bio-Nutrients",
      description: "Micro-organic catalyst suspension accelerating root cell structural density and structural protection against thermal drought stress.",
      actionText: "View Nutrient Profile"
    },
    {
      id: "prod-3",
      name: "AgriCore Command Dashboard",
      category: "Automation Software",
      description: "Predictive satellite telemetry and machine learning platform mapping daily transpiration patterns and growth modeling curves.",
      actionText: "Explore Platform"
    },
    {
      id: "prod-4",
      name: "HydroPulse Micro-Valve Hub",
      category: "Telemetry Hardware",
      description: "Autonomous fluid dynamics hub dispatching exact micro-liters of organic nutrient inputs based on continuous data responses.",
      actionText: "Request Specifications"
    },
    {
      id: "prod-5",
      name: "Ceres 11 Meta-Nutrient Blend",
      category: "Bio-Nutrients",
      description: "Broad-spectrum trace element supplement maximizing photosynthesis conversion efficiency during critical early bloom phases.",
      actionText: "View Nutrient Profile"
    },
    {
      id: "prod-6",
      name: "TerraLink Remote Gateway",
      category: "Automation Software",
      description: "Industrial mesh-network station synchronizing thousands of off-grid field sensors with local edge routing infrastructure.",
      actionText: "Explore Platform"
    }
  ],
  advantages: [
    {
      title: "Plug-and-Play Integration",
      description: "All sensors, software frameworks, and automated inputs automatically handshake across standard enterprise IoT protocols."
    },
    {
      title: "Climate-Hardened Build",
      description: "Hardware arrays are field-tested to withstand extreme conditions, maintaining sub-surface measurement calibration for years."
    },
    {
      title: "Immediate Operational Lift",
      description: "Enterprises deploying AGRIMAX platforms record an immediate reduction in fluid consumption alongside measurable volume increases."
    }
  ],
  quality: {
    badge: "AGRIMAX CALIBRATION STANDARD",
    heading: "Engineered to Industrial Standards",
    description: "Every item leaving our fabrication laboratories undergoes intensive physical stress testing, precise biological assay validation, and software regression auditing. We maintain an ironclad zero-defect protocol across hardware and chemical processing lines to ensure zero downtime for global farming enterprises."
  },
  cta: {
    heading: "Design a Custom Architecture for Your Fields",
    description: "Connect with our systems integration engineers to map out tailored telemetry grids and custom formulation distributions.",
    buttonText: "Consult an Engineer"
  }
};

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All Systems");

  // Filter products based on active interactive category selector
  const filteredProducts = activeCategory === "All Systems"
    ? productsContent.products
    : productsContent.products.filter(item => item.category === activeCategory);

  return (
    <main className="bg-[var(--background)] text-[var(--text)] min-h-screen font-sans pt-24 md:pt-32 pb-16 md:pb-24">
      
      {/* 1. Hero Section */}
      <section className="mb-12 md:mb-16 animate-[fadeIn_0.6s_ease-out]" aria-labelledby="products-hero">
        <Container>
          <div className="max-w-3xl">
            <SectionTitle id="products-hero" title={productsContent.hero.title} />
            <p className="mt-4 text-base md:text-lg text-[var(--text-light)] leading-relaxed">
              {productsContent.hero.description}
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Categories Horizontal Selector */}
      <section className="mb-12 border-b border-[var(--border)] pb-6" aria-label="Product categories">
        <Container>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none snap-x mask-linear">
            {productsContent.categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`px-5 py-2.5 text-sm font-medium whitespace-nowrap rounded-[var(--radius-md)] border snap-start transition-all duration-200 ${
                    isActive
                      ? 'bg-[var(--primary)] text-[var(--text-white)] border-[var(--primary)] shadow-[var(--shadow-sm)]'
                      : 'bg-[var(--surface)] text-[var(--text-light)] border-[var(--border)] hover:bg-[var(--surface-hover)] hover:text-[var(--text)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. Products Grid */}
      <section className="mb-20 md:mb-28" aria-label="Available products lineup">
        <Container>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 bg-[var(--surface-muted)] border border-[var(--border)] rounded-[var(--radius-lg)]">
              <p className="text-[var(--text-light)]">No systems match the selected classification.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] overflow-hidden shadow-[var(--shadow-sm)] flex flex-col transition-all duration-300 hover:shadow-[var(--shadow-md)] hover:border-[var(--primary)] group"
                >
                  {/* Premium Abstract Placeholder Asset Container */}
                  <div className="relative aspect-[16/10] bg-[var(--surface-muted)] border-b border-[var(--border)] flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--surface-hover)] to-[var(--surface-muted)] opacity-40 group-hover:opacity-60 transition-opacity duration-300" />
                    <svg className="w-12 h-12 text-[var(--text-light)] opacity-40 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                    <span className="absolute bottom-3 left-3 text-[10px] font-mono tracking-wider uppercase bg-[var(--surface)] px-2 py-0.5 rounded-[var(--radius-sm)] border border-[var(--border)] text-[var(--text-light)]">
                      {product.category}
                    </span>
                  </div>

                  {/* Core Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold mb-2 text-[var(--text)] group-hover:text-[var(--primary)] transition-colors duration-200">
                      {product.name}
                    </h3>
                    <p className="text-sm text-[var(--text-light)] leading-relaxed mb-6 flex-grow">
                      {product.description}
                    </p>
                    <div className="mt-auto pt-4 border-t border-[var(--border)]">
                      <Button to="/contact" variant="secondary" className="w-full justify-center text-center">
                        {product.actionText}
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* 4. Product Advantages */}
      <section className="py-16 md:py-20 bg-[var(--surface-muted)] border-t border-b border-[var(--border)]" aria-labelledby="advantages-heading">
        <Container>
          <div className="mb-12">
            <SectionTitle id="advantages-heading" title="Architectural Performance Factors" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {productsContent.advantages.map((advantage, index) => (
              <div 
                key={index} 
                className="bg-[var(--surface)] p-6 md:p-8 rounded-[var(--radius-lg)] border border-[var(--border)] shadow-[var(--shadow-sm)] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="text-xs font-mono font-bold text-[var(--accent)] mb-3 uppercase tracking-wider">
                  SPEC // 0{index + 1}
                </div>
                <h3 className="text-lg font-bold mb-3 text-[var(--text)]">
                  {advantage.title}
                </h3>
                <p className="text-sm text-[var(--text-light)] leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Quality Assurance */}
      <section className="py-16 md:py-24" aria-labelledby="qa-heading">
        <Container>
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] p-8 md:p-12 shadow-[var(--shadow-md)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--surface-muted)] rounded-full translate-x-16 -translate-y-16 pointer-events-none border border-[var(--border)]" />
            <div className="max-w-3xl relative z-10 space-y-4">
              <span className="inline-block text-xs font-mono tracking-widest font-bold text-[var(--primary)] bg-[var(--surface-muted)] px-3 py-1 rounded-[var(--radius-sm)] border border-[var(--border)]">
                {productsContent.quality.badge}
              </span>
              <h2 id="qa-heading" className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--text)]">
                {productsContent.quality.heading}
              </h2>
              <p className="text-[var(--text-light)] leading-relaxed text-base md:text-lg">
                {productsContent.quality.description}
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Bottom CTA */}
      <section className="py-16 md:py-20 border-t border-[var(--border)] text-center" aria-labelledby="products-cta">
        <Container>
          <div className="max-w-2xl mx-auto space-y-6">
            <SectionTitle id="products-cta" title={productsContent.cta.heading} />
            <p className="text-[var(--text-light)] max-w-lg mx-auto">
              {productsContent.cta.description}
            </p>
            <div className="pt-4">
              <Button to="/contact" variant="primary" size="lg">
                {productsContent.cta.buttonText}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Native keyframes block scoped safely for initial entry transition */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </main>
  );
}