import React from 'react';
import Container from '../components/common/Container';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/ui/Button';

// Content isolated from JSX as per guidelines
const aboutContent = {
  hero: {
    badge: "ABOUT AGRIMAX",
    heading: "Cultivating the Future of Sustainable Agriculture",
    description: "At AGRIMAX, we bridge the gap between traditional farming wisdom and modern technological breakthroughs. Our mission is to empower farmers globally with high-yield, resilient, and eco-friendly agricultural ecosystems."
  },
  story: {
    heading: "Our Journey",
    paragraphs: [
      "Founded with a vision to revolutionize global food production, AGRIMAX began as a small team of agronomists and engineers determined to solve critical farming challenges. Over the years, we have grown into an industry leader, delivering data-driven cultivation ecosystems that balance production efficiency with environmental stewardship.",
      "Today, we proudly serve thousands of producers across the globe, transforming barren fields into thriving, optimized landscapes. By utilizing advanced soil telemetry, crop intelligence, and regenerative techniques, we are setting a new standard for modern enterprise agriculture."
    ],
    imageAlt: "AGRIMAX Agricultural Innovation Facility"
  },
  missionVision: {
    mission: {
      title: "Our Mission",
      description: "To deliver scalable, innovative, and highly efficient agricultural solutions that maximize crop yields while actively preserving planetary resources for generations to come."
    },
    vision: {
      title: "Our Vision",
      description: "To become the global cornerstone of climate-resilient farming, where smart technology and ecological balance coexist to eliminate food insecurity sustainably."
    }
  },
  values: [
    {
      title: "Sustainability First",
      description: "Every framework we build and solution we deploy prioritizes long-term soil vitality and resource preservation."
    },
    {
      title: "Data-Driven Precision",
      description: "We eliminate guesswork. Our approaches rely heavily on precise real-time analytics and verified agronomic research."
    },
    {
      title: "Farmer-Centric Innovation",
      description: "We design with the end-user in mind, ensuring our cutting-edge tech remains accessible, practical, and highly profitable."
    },
    {
      title: "Uncompromising Integrity",
      description: "We build transparent relationships with our partners, stakeholders, and the ecosystems we are trusted to cultivate."
    }
  ],
  whyChooseUs: {
    heading: "Why Choose AGRIMAX",
    features: [
      {
        title: "Proven Yield Optimization",
        description: "Our methodologies consistently increase crop performance by up to 35% through custom-tailored nutritional profiles and micro-climate analytics."
      },
      {
        title: "End-to-End Integration",
        description: "From hardware sensors to machine-learning software dashboards, we provide an entirely unified ecosystem that fits into your existing workflow."
      },
      {
        title: "24/7 Agronomist Support",
        description: "Access on-demand expert consultation from seasoned crop scientists and technical engineers whenever critical anomalies present themselves."
      }
    ]
  },
  cta: {
    heading: "Ready to Transform Your Yield?",
    subheading: "Partner with AGRIMAX today and bring elite data infrastructure to your agricultural enterprise.",
    buttonText: "Get in Touch"
  }
};

export default function About() {
  return (
    <main className="bg-[var(--background)] text-[var(--text)] min-h-screen font-sans">
      
      {/* 1. Hero Section */}
      <section 
        className="relative pt-24 pb-16 md:pt-32 md:pb-24 border-b border-[var(--border)] bg-[var(--surface-muted)] overflow-hidden"
        aria-labelledby="hero-heading"
      >
        <Container>
          <div className="max-w-3xl animate-[fadeIn_0.8s_ease-out]">
            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase text-[var(--primary)] bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-sm)] mb-4">
              {aboutContent.hero.badge}
            </span>
            <h1 
              id="hero-heading" 
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text)] mb-6 leading-[1.1]"
            >
              {aboutContent.hero.heading}
            </h1>
            <p className="text-lg md:text-xl text-[var(--text-light)] leading-relaxed">
              {aboutContent.hero.description}
            </p>
          </div>
        </Container>
      </section>

      {/* 2. Company Story */}
      <section className="py-16 md:py-24" aria-labelledby="story-heading">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <SectionTitle title={aboutContent.story.heading} />
              {aboutContent.story.paragraphs.map((paragraph, index) => (
                <p key={index} className="text-[var(--text-light)] leading-relaxed text-base md:text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
            
            {/* Premium Interactive Image Placeholder Card */}
            <div className="relative group aspect-[4/3] w-full bg-[var(--surface)] rounded-[var(--radius-lg)] border border-[var(--border)] shadow-[var(--shadow-md)] flex items-center justify-center overflow-hidden transition-all duration-300 hover:shadow-[var(--shadow-xl)] hover:border-[var(--primary)]">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--surface-hover)] to-[var(--surface-muted)] opacity-50 transition-opacity group-hover:opacity-70" />
              <div className="relative text-center p-6 transition-transform duration-300 group-hover:scale-105">
                <svg className="w-16 h-16 mx-auto mb-4 text-[var(--primary)] opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="block text-sm font-semibold uppercase tracking-wider text-[var(--text-light)]">
                  {aboutContent.story.imageAlt}
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Mission & Vision */}
      <section className="py-16 md:py-24 bg-[var(--surface-muted)] border-t border-b border-[var(--border)]" aria-label="Mission and Vision">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="p-8 md:p-10 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-sm)] transition-transform duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 flex items-center justify-center bg-[var(--surface-muted)] text-[var(--primary)] rounded-[var(--radius-md)] mb-6 border border-[var(--border)]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-4 text-[var(--text)]">
                {aboutContent.missionVision.mission.title}
              </h2>
              <p className="text-[var(--text-light)] leading-relaxed">
                {aboutContent.missionVision.mission.description}
              </p>
            </article>

            <article className="p-8 md:p-10 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-sm)] transition-transform duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 flex items-center justify-center bg-[var(--surface-muted)] text-[var(--secondary)] rounded-[var(--radius-md)] mb-6 border border-[var(--border)]">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold mb-4 text-[var(--text)]">
                {aboutContent.missionVision.vision.title}
              </h2>
              <p className="text-[var(--text-light)] leading-relaxed">
                {aboutContent.missionVision.vision.description}
              </p>
            </article>
          </div>
        </Container>
      </section>

      {/* 4. Core Values */}
      <section className="py-16 md:py-24" aria-labelledby="values-heading">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <SectionTitle id="values-heading" title="Our Core Values" />
            <p className="text-[var(--text-light)] mt-4">
              The immutable principles that drive our engineering decisions, client partnerships, and company culture day in and day out.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutContent.values.map((value, index) => (
              <article 
                key={index}
                className="p-6 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-md)] shadow-[var(--shadow-sm)] hover:border-[var(--accent)] transition-all duration-200 group"
              >
                <div className="text-xs font-bold text-[var(--primary)] mb-3 tracking-widest uppercase">
                  0{index + 1} // VALUE
                </div>
                <h3 className="text-xl font-bold mb-3 text-[var(--text)] group-hover:text-[var(--primary)] transition-colors duration-200">
                  {value.title}
                </h3>
                <p className="text-sm text-[var(--text-light)] leading-relaxed">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Why Choose AGRIMAX */}
      <section className="py-16 md:py-24 bg-[var(--surface-muted)] border-t border-[var(--border)]" aria-labelledby="why-heading">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <SectionTitle id="why-heading" title={aboutContent.whyChooseUs.heading} />
            </div>
            
            <div className="space-y-6">
              {aboutContent.whyChooseUs.features.map((feature, index) => (
                <div 
                  key={index}
                  className="p-6 md:p-8 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] flex flex-col sm:flex-row gap-4 sm:gap-6 items-start transition-all duration-200 hover:shadow-[var(--shadow-md)]"
                >
                  <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[var(--primary)] text-[var(--text-white)] text-sm font-bold">
                    ✓
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[var(--text)]">
                      {feature.title}
                    </h3>
                    <p className="text-[var(--text-light)] leading-relaxed text-sm md:text-base">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Bottom CTA */}
      <section className="py-20 md:py-28 border-t border-[var(--border)] bg-[var(--surface)] text-center relative overflow-hidden" aria-labelledby="cta-heading">
        <Container>
          <div className="max-w-2xl mx-auto space-y-6 relative z-10">
            <SectionTitle id="cta-heading" title={aboutContent.cta.heading} />
            <p className="text-lg text-[var(--text-light)] max-w-lg mx-auto leading-relaxed">
              {aboutContent.cta.subheading}
            </p>
            <div className="pt-4">
              <Button to="/contact" variant="primary" size="lg" className="inline-block">
                {aboutContent.cta.buttonText}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Native CSS Animation injected locally to preserve lock rules */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </main>
  );
}