import React from 'react';
import Container from '../components/common/Container';
import SectionTitle from '../components/common/SectionTitle';
import Button from '../components/ui/Button';

// Content structure isolating all raw strings from presentation markup
const contactContent = {
  hero: {
    title: "Connect with Our Systems Architects",
    description: "Whether you are scaling an enterprise corporate farm network or looking to optimize existing telemetry deployments, our engineering teams are available globally."
  },
  contactInfo: [
    {
      label: "Phone Support",
      value: "+1 (800) 555-AGRI",
      subtitle: "Mon-Fri, 8AM - 6PM EST",
      iconType: "phone"
    },
    {
      label: "Secure Email",
      value: "integrations@agrimax-telemetry.com",
      subtitle: "Response within 12 operational hours",
      iconType: "email"
    },
    {
      label: "Corporate HQ",
      value: "100 Innovation Way, Suite 400",
      subtitle: "Silicon Valley Tech District, CA",
      iconType: "address"
    },
    {
      label: "Operational Hours",
      value: "Global Monitoring 24/7",
      subtitle: "Enterprise SLA support systems active",
      iconType: "hours"
    }
  ],
  form: {
    title: "Enterprise Inquiry Framework",
    fields: {
      name: { label: "Full Name / Organization", placeholder: "e.g., Vanguard Agritech Corporation" },
      email: { label: "Corporate Email Address", placeholder: "name@company.com" },
      phone: { label: "Contact Telephone Number", placeholder: "+1 (555) 000-0000" },
      subject: { label: "Inquiry Domain", placeholder: "Select or input target system configuration" },
      message: { label: "System Requirements / Operational Scope", placeholder: "Detail your field layout, soil types, or data pipeline challenges..." }
    },
    submitText: "Dispatch Request Protocol"
  },
  faq: [
    {
      question: "What is the typical infrastructure provisioning timeline?",
      answer: "Standard field telemetry arrays and micro-valve hub physical deployments generally conclude within 14 operational days following final layout sign-off."
    },
    {
      question: "Do you integrate with third-party enterprise platforms?",
      answer: "Yes. The AgriCore software engine exposes standard rest endpoints and handshakes perfectly with legacy ERP and farm management software layers."
    },
    {
      question: "How are custom bio-nutrient blends ordered?",
      answer: "Following sub-surface chemical evaluation via our telemetry pods, custom soil profiles are routed directly to our synthesis labs for custom batching."
    }
  ],
  cta: {
    heading: "Protecting Data and Crop Vitality Universally",
    description: "Every deployment framework includes integrated security protocols, localized machine redundancy, and continuous hardware health telemetry out of the box."
  }
};

export default function Contact() {
  // Prevent submission page refresh for UI-only state compliance
  const handleFormSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <main className="bg-[var(--background)] text-[var(--text)] min-h-screen font-sans pt-24 md:pt-32 pb-16 md:pb-24">
      
      {/* 1. Hero Section */}
      <section className="mb-12 md:mb-16 animate-[fadeIn_0.5s_ease-out]" aria-labelledby="contact-hero">
        <Container>
          <div className="max-w-3xl">
            <SectionTitle id="contact-hero" title={contactContent.hero.title} />
            <p className="mt-4 text-base md:text-lg text-[var(--text-light)] leading-relaxed">
              {contactContent.hero.description}
            </p>
          </div>
        </Container>
      </section>

      {/* Grid wrapper for primary transactional blocks */}
      <section className="mb-20" aria-label="Communication nodes and inquiry submission form">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: 2. Contact Information Grid */}
            <div className="lg:col-span-5 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {contactContent.contactInfo.map((info, index) => (
                  <div 
                    key={index}
                    className="p-6 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-sm)] transition-all duration-200 hover:border-[var(--primary)]"
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--surface-muted)] flex items-center justify-center text-[var(--primary)] border border-[var(--border)]">
                        {info.iconType === 'phone' && (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                        )}
                        {info.iconType === 'email' && (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                        )}
                        {info.iconType === 'address' && (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                        )}
                        {info.iconType === 'hours' && (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                        )}
                      </div>
                      <span className="text-xs font-mono tracking-wider text-[var(--text-light)] uppercase">{info.label}</span>
                    </div>
                    <p className="text-base md:text-lg font-bold text-[var(--text)] break-all">{info.value}</p>
                    <p className="text-xs text-[var(--text-light)] mt-1">{info.subtitle}</p>
                  </div>
                ))}
              </div>

              {/* 4. Location Placeholder Card */}
              <div className="p-6 bg-[var(--surface-muted)] border border-[var(--border)] rounded-[var(--radius-lg)] relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--surface-hover)] to-[var(--surface-muted)] opacity-30 group-hover:opacity-50 transition-opacity" />
                <div className="relative z-10 text-center py-10 space-y-3">
                  <svg className="w-10 h-10 mx-auto text-[var(--text-light)] opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  <span className="block text-xs font-mono uppercase tracking-wider text-[var(--text-light)]">Interactive Matrix Map Placeholder</span>
                  <span className="block text-[11px] text-[var(--primary)] font-semibold uppercase">GPS Matrix Nodes Calibrated</span>
                </div>
              </div>
            </div>

            {/* Right Column: 3. Contact Form Block */}
            <div className="lg:col-span-7 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] p-6 md:p-8 shadow-[var(--shadow-md)]">
              <h2 className="text-xl md:text-2xl font-bold mb-6 text-[var(--text)] border-b border-[var(--border)] pb-4">
                {contactContent.form.title}
              </h2>
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-light)] mb-2">{contactContent.form.fields.name.label}</label>
                  <input type="text" placeholder={contactContent.form.fields.name.placeholder} className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-[var(--radius-md)] text-sm text-[var(--text)] outline-none focus:border-[var(--primary)] transition-colors duration-200" />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-light)] mb-2">{contactContent.form.fields.email.label}</label>
                    <input type="email" placeholder={contactContent.form.fields.email.placeholder} className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-[var(--radius-md)] text-sm text-[var(--text)] outline-none focus:border-[var(--primary)] transition-colors duration-200" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-light)] mb-2">{contactContent.form.fields.phone.label}</label>
                    <input type="tel" placeholder={contactContent.form.fields.phone.placeholder} className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-[var(--radius-md)] text-sm text-[var(--text)] outline-none focus:border-[var(--primary)] transition-colors duration-200" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-light)] mb-2">{contactContent.form.fields.subject.label}</label>
                  <input type="text" placeholder={contactContent.form.fields.subject.placeholder} className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-[var(--radius-md)] text-sm text-[var(--text)] outline-none focus:border-[var(--primary)] transition-colors duration-200" />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-light)] mb-2">{contactContent.form.fields.message.label}</label>
                  <textarea rows="5" placeholder={contactContent.form.fields.message.placeholder} className="w-full px-4 py-3 bg-[var(--background)] border border-[var(--border)] rounded-[var(--radius-md)] text-sm text-[var(--text)] outline-none focus:border-[var(--primary)] transition-colors duration-200 resize-none"></textarea>
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="primary" className="w-full justify-center py-3.5">
                    {contactContent.form.submitText}
                  </Button>
                </div>
              </form>
            </div>

          </div>
        </Container>
      </section>

      {/* 5. FAQ Preview Section */}
      <section className="py-16 md:py-24 bg-[var(--surface-muted)] border-t border-b border-[var(--border)]" aria-labelledby="faq-heading">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <SectionTitle id="faq-heading" title="Integration Reference Parameters" />
            </div>
            <div className="space-y-4">
              {contactContent.faq.map((item, index) => (
                <div 
                  key={index}
                  className="p-6 bg-[var(--surface)] border border-[var(--border)] rounded-[var(--radius-lg)] transition-all duration-200"
                >
                  <h3 className="text-base md:text-lg font-bold text-[var(--text)] mb-2">
                    {item.question}
                  </h3>
                  <p className="text-sm text-[var(--text-light)] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 6. Bottom CTA */}
      <section className="py-16 md:py-20 text-center" aria-labelledby="contact-cta">
        <Container>
          <div className="max-w-2xl mx-auto space-y-4">
            <SectionTitle id="contact-cta" title={contactContent.cta.heading} />
            <p className="text-sm md:text-base text-[var(--text-light)] max-w-lg mx-auto leading-relaxed">
              {contactContent.cta.description}
            </p>
          </div>
        </Container>
      </section>

      {/* Embedded Native Animation keyframes */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />
    </main>
  );
}