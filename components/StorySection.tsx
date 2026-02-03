import React from 'react';
import { Section } from './ui/Section';

export const StorySection: React.FC = () => {
  return (
    <div id="story" className="bg-kantan-dark text-white overflow-hidden">
      <Section className="py-0">
        <div className="grid lg:grid-cols-2">
          {/* Image Side */}
          <div className="relative h-[60vh] lg:h-auto overflow-hidden">
            <img 
              src="https://media.istockphoto.com/id/2251533568/id/foto/tampilan-tekstil-tradisional-sasirangan-dan-jumputan-dari-kalimantan-dikenal-dengan-warna.jpg?s=1024x1024&w=is&k=20&c=zoTc8yjtv0T19Y21KD2v_OuhR0D1JnsrTMaCW_8VVTw=" 
              alt="Proses pewarnaan kain sasirangan"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-kantan-dark/80 to-transparent lg:bg-none"></div>
          </div>

          {/* Content Side */}
          <div className="flex items-center p-8 lg:p-24">
            <div>
              <span className="text-kantan-gold font-bold tracking-[0.2em] text-xs uppercase mb-4 block">Di Balik Layar</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                Seni Jelujur & <br/>Pewarna Alam
              </h2>
              <div className="space-y-6 text-gray-300 leading-relaxed font-light">
                <p>
                  Kantan Sasirangan bukan sekadar brand fashion, melainkan jembatan antara warisan leluhur Kalimantan Selatan dengan gaya hidup sadar lingkungan masa kini.
                </p>
                <p>
                  Setiap helai kain dikerjakan secara manual dengan teknik <em className="text-white font-serif">shibori</em> tradisional. Kami menolak penggunaan pewarna sintetis yang merusak sungai, beralih sepenuhnya pada ekstrak akar, kulit kayu, dan daun-daunan asli hutan Kalimantan.
                </p>
              </div>
              
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-gray-700 pt-8">
                <div>
                  <p className="text-3xl font-serif text-white">100%</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">Natural Dye</p>
                </div>
                <div>
                  <p className="text-3xl font-serif text-white">50+</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">Pengrajin</p>
                </div>
                <div>
                  <p className="text-3xl font-serif text-white">200+</p>
                  <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">Motif Unik</p>
                </div>
              </div>

              <button className="mt-10 text-white border-b border-white pb-1 hover:text-kantan-gold hover:border-kantan-gold transition-colors">
                Pelajari Proses Kami &rarr;
              </button>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};
