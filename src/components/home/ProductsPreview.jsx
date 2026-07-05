import React from 'react';
import Container from '../common/Container';
import SectionTitle from '../common/SectionTitle';
import Button from '../ui/Button';

// Centralized premium product categories object optimized for corporate agro-vet branding
const productsData = {
  header: {
    title: "High-Performance Formulas",
    subtitle: "Scientifically optimized crop protection solutions and specialized animal healthcare therapeutics."
  },
  viewAllButton: {
    label: "View Full Portfolio",
    href: "/products"
  },
  products: [
    {
      id: "prod-crop-protection",
      title: "Advanced Crop Protection",
      description: "Precision-engineered herbicides, fungicides, and insecticides designed to maximize field yield while maintaining strict environmental compliance.",
      ctaLabel: "Technical Specs",
      href: "/products/crop-protection"
    },
    {
      id: "prod-vet-pharma",
      title: "Veterinary Pharmaceuticals",
      description: "Premium therapeutic formulas, essential broad-spectrum antibiotics, and vital metabolic supplements built to safeguard commercial livestock.",
      ctaLabel: "Therapeutic Index",
      href: "/products/veterinary"
    },
    {
      id: "prod-bio-nutrients",
      title: "Bio-Nutritional Solubles",
      description: "Next-generation liquid plant nutrients and highly bioavailable organic stimulants crafted to accelerate deep cell development.",
      ctaLabel: "Nutrient Profiles",
      href: "/products/bio-nutrients"
    }
  ]
};

export default function ProductsPreview() {
  return (
    <section className="py-16 md:py-24 bg-[var(--surface)] transition-colors duration-300">
      <Container>
        
        {/* Section Header Layout */}
        <div className="mb-12 md:mb-16 text-center animate-[productsFadeIn_0.6s_ease-out_forwards]">
          <SectionTitle 
            title={productsData.header.title} 
            subtitle={productsData.header.subtitle}
          />
        </div>

        {/* Responsive Grid Structure: 1 Column Mobile -> 3 Columns Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 md:mb-16">
          {productsData.products.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col h-full rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background)] shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] hover:border-[var(--primary)] overflow-hidden transition-all duration-300 ease-in-out transform hover:-translate-y-1 animate-[productsSlideUp_0.6s_ease-out_forwards]"
            >
              {/* Elegant Minimalist Placeholder Visual */}
              <div 
                className="w-full h-48 border-b border-[var(--border)] bg-[var(--surface-muted)] relative flex items-center justify-center p-6 text-center transition-colors duration-300 group-hover:bg-[var(--surface-hover)]"
              >
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-[var(--background)] to-transparent opacity-20 pointer-events-none" 
                  aria-hidden="true" 
                />
                <div className="relative pointer-events-none">
                  <span className="text-xs font-bold tracking-widest text-[var(--text-light)] uppercase block mb-1">
                    Product Line Segment
                  </span>
                  <div className="w-6 h-0.5 bg-[var(--accent)] mx-auto opacity-60 group-hover:w-12 transition-all duration-300" aria-hidden="true" />
                </div>
              </div>

              {/* Card Body Content */}
              <div className="flex flex-col flex-grow p-6 sm:p-8">
                <h3 className="text-xl font-bold text-[var(--text)] mb-3 tracking-tight group-hover:text-[var(--primary)] transition-colors duration-200">
                  {product.title}
                </h3>
                
                <p className="text-sm text-[var(--text-light)] leading-relaxed mb-6 flex-grow">
                  {product.description}
                </p>

                {/* Local Action Button */}
                <Button
                  variant="secondary"
                  href={product.href}
                  className="w-full justify-center text-center text-xs font-bold tracking-wider uppercase py-3 border border-[var(--border)] hover:bg-[var(--surface-muted)]"
                >
                  {product.ctaLabel}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Centralized Global View All Action */}
        <div className="flex justify-center animate-[productsFadeIn_0.8s_ease-out_forwards]">
          <Button
            variant="primary"
            href={productsData.viewAllButton.href}
            className="px-10 py-4 text-sm font-semibold tracking-wide shadow-[var(--shadow-sm)] hover:scale-[1.01]"
          >
            {productsData.viewAllButton.label}
          </Button>
        </div>

      </Container>

      {/* Embedded Native Utility Layout Animation Keyframes */}
      <style>{`
        @keyframes productsFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes productsSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}