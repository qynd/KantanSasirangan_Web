import React from 'react';
import { Section } from './ui/Section';

export const Newsletter: React.FC = () => {
  return (
    <div className="bg-kantan-primary/5 border-y border-kantan-primary/10">
      <Section>
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="text-3xl font-serif font-bold text-kantan-dark mb-4">Dapatkan E-Book "Rahasia Pewarna Alam" Gratis</h2>
          <p className="text-gray-600 mb-8">
            Daftar newsletter kami untuk mendapatkan akses eksklusif ke koleksi terbaru, undangan workshop, dan tips merawat kain wastra.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Alamat Email Anda" 
              className="flex-1 px-6 py-4 rounded-none border border-gray-300 focus:outline-none focus:border-kantan-primary focus:ring-1 focus:ring-kantan-primary bg-white"
              required
            />
            <button type="submit" className="bg-kantan-dark text-white px-8 py-4 font-medium tracking-wide hover:bg-gray-800 transition-colors shadow-lg">
              DAFTAR
            </button>
          </form>
          <p className="text-xs text-gray-400 mt-4">Kami menghargai privasi Anda. Unsubscribe kapan saja.</p>
        </div>
      </Section>
    </div>
  );
};
