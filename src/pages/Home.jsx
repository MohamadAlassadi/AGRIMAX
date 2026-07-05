import React from 'react';
import Hero from '../components/home/Hero';
import Stats from '../components/home/Stats';
import AboutPreview from '../components/home/AboutPreview';
import ProductsPreview from '../components/home/ProductsPreview';
import WhyChooseUs from '../components/home/WhyChooseUs';
import CTASection from '../components/home/CTASection';

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <AboutPreview />
      <ProductsPreview />
      <WhyChooseUs />
      <CTASection />
    </main>
  );
}