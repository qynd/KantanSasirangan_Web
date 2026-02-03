import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Koleksi', href: '#collection' },
    { name: 'Nilai Kami', href: '#values' },
    { name: 'Tentang', href: '#story' },
    { name: 'Testimoni', href: '#testimonials' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo Area */}
        <a href="#" className="flex items-center gap-2 group">
           {/* Minimalist SVG Representation of the Stylized K from user request */}
           <div className="w-10 h-10 relative">
             <svg viewBox="0 0 100 100" className={`w-full h-full fill-current ${isScrolled ? 'text-kantan-primary' : 'text-kantan-primary'}`}>
                <path d="M20,10 L35,10 L35,45 L65,10 L85,10 L50,55 L85,95 L65,95 L35,60 L35,95 L20,95 Z" opacity="0.8" />
                <path d="M35,45 Q55,45 60,30 T85,15" fill="none" stroke="currentColor" strokeWidth="2" className="text-kantan-accent" />
             </svg>
           </div>
           <div className="flex flex-col">
             <span className={`text-xl font-serif font-bold tracking-widest leading-none ${isScrolled ? 'text-kantan-dark' : 'text-kantan-dark'}`}>
               KANTAN
             </span>
             <span className="text-[0.65rem] uppercase tracking-[0.2em] text-kantan-accent">Sasirangan</span>
           </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium hover:text-kantan-gold transition-colors ${
                isScrolled ? 'text-gray-800' : 'text-gray-900'
              }`}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-kantan-primary text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-kantan-dark transition-all shadow-md flex items-center gap-2">
            Belanja <ShoppingBag size={16} />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-kantan-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-6 px-6 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-serif text-kantan-dark"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="w-full bg-kantan-primary text-white py-3 rounded-md text-center font-medium">
            Lihat Katalog
          </button>
        </div>
      )}
    </nav>
  );
};
