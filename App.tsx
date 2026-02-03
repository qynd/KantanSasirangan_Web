import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ValueProps } from './components/ValueProps';
import { ProductShowcase } from './components/ProductShowcase';
import { StorySection } from './components/StorySection';
import { Testimonials } from './components/Testimonials';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-white selection:bg-kantan-gold selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <ValueProps />
        <ProductShowcase />
        <StorySection />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}

export default App;
