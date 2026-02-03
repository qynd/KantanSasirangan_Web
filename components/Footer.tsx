import React from 'react';
import { Instagram, Facebook, MessageCircle, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-kantan-dark text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl font-serif font-bold tracking-widest text-white">KANTAN</span>
             </div>
             <p className="text-gray-400 text-sm leading-relaxed mb-6">
               Menghidupkan kembali tradisi Sasirangan dengan sentuhan modern dan etika lingkungan yang berkelanjutan.
             </p>
             <div className="flex gap-4">
               <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-white hover:text-kantan-dark transition-all">
                 <Instagram size={18} />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-white hover:text-kantan-dark transition-all">
                 <Facebook size={18} />
               </a>
             </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-kantan-sand">Belanja</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Semua Produk</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pria</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Wanita</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Aksesoris</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-kantan-sand">Dukungan</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Panduan Ukuran</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Perawatan Kain</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pengiriman & Retur</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-6 text-kantan-sand">Hubungi Kami</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="shrink-0 mt-1" />
                <span>Jl. Pangeran Hidayatullah, Banjarbaru, Kalimantan Selatan</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={18} />
                <span>+62 812 3456 7890</span>
              </li>
            </ul>
            <button className="mt-6 border border-white/20 text-white px-6 py-2 text-sm hover:bg-white hover:text-kantan-dark transition-colors w-full">
              Chat WhatsApp
            </button>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2024 Kantan Sasirangan. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
