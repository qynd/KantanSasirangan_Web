import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Hero: React.FC = () => {
  return (
    <div className="relative w-full min-h-screen flex items-center bg-[#fdfcf8] overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-kantan-sand opacity-50 skew-x-12 translate-x-20 hidden lg:block"></div>

      <div className="container mx-auto px-6 pt-32 lg:pt-28 relative z-10 grid lg:grid-cols-2 gap-12 items-center h-full">

        {/* Text Content */}
        <div className="order-2 lg:order-1 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 border border-kantan-accent/30 rounded-full text-kantan-accent text-xs font-bold tracking-widest uppercase mb-6 bg-emerald-50">
              New Collection 2025
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-kantan-dark leading-[1.1] mb-6">
              Fashion Tradisi <br />
              <span className="text-kantan-primary italic">Banjar</span> dengan <br />
              Pewarna Alam.
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
              Rasakan sentuhan autentik Sasirangan yang dibuat handmade dengan pewarna alami. Premium, etis, dan berkelanjutan untuk gaya modern Anda.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-kantan-dark text-white rounded-none font-medium text-sm tracking-wide hover:bg-gray-800 transition-all flex items-center justify-center gap-2 group shadow-lg">
                LIHAT KOLEKSI
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border border-kantan-dark text-kantan-dark rounded-none font-medium text-sm tracking-wide hover:bg-gray-50 transition-all">
                TENTANG KAMI
              </button>
            </div>

            <div className="mt-12 flex items-center gap-8 text-gray-500 text-sm font-medium">
              <span className="flex items-center gap-2"><div className="w-2 h-2 bg-kantan-accent rounded-full"></div> 100% Handmade</span>
              <span className="flex items-center gap-2"><div className="w-2 h-2 bg-kantan-gold rounded-full"></div> Natural Dyes</span>
            </div>
          </motion.div>
        </div>

        {/* Hero Image */}
        <div className="order-1 lg:order-2 relative h-[50vh] lg:h-[85vh] w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full h-full relative"
          >
            {/* Main Image - Using Unsplash as placeholder for high quality fashion shot */}
            <div className="absolute inset-0 bg-gray-200 rounded-lg overflow-hidden shadow-2xl">
              <img
                src="/JacketKantan.jpg"
                // src="https://www.radioidola.com/2023/agustinus-sandi-pendiri-kantan-sasirangan/Agustinus-Sandi-Pendiri-Kantan-Sasirangan.jpg" // BROKEN: 404 Not Found (This is a page URL, not a direct image) 
                alt="Model wearing authentic Kantan Sasirangan Jacket"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-8 left-8 bg-white/90 backdrop-blur p-4 max-w-xs shadow-lg border-l-4 border-kantan-gold"
            >
              <p className="font-serif text-lg text-kantan-dark italic">"Limited Edition"</p>
              <p className="text-xs text-gray-600 uppercase tracking-wide mt-1">Series: Borneo Earth</p>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};
