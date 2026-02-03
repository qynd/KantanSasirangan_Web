import React from 'react';
import { Section } from './ui/Section';
import { Product } from '../types';

const products: Product[] = [
  {
    id: 1,
    name: "Jaket Bombersasirangan 'Ulin'",
    category: "Outerwear",
    price: "IDR 450.000",
    image: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800",
    colors: ["#3f2e26", "#8b5a2b"]
  },
  {
    id: 2,
    name: "Kemeja Casual 'Indigo'",
    category: "Men's Wear",
    price: "IDR 325.000",
    image: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=800",
    colors: ["#1e3a8a", "#e2e8f0"]
  },
  {
    id: 3,
    name: "Tunisi Series 'Senja'",
    category: "Women's Wear",
    price: "IDR 389.000",
    image: "https://images.pexels.com/photos/157675/pexels-photo-157675.jpeg?auto=compress&cs=tinysrgb&w=800",
    colors: ["#9a3412", "#fbbf24"]
  },
];

export const ProductShowcase: React.FC = () => {
  return (
    <div id="collection" className="bg-[#f8f8f8]">
      <Section>
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <span className="text-kantan-accent font-bold tracking-widest text-xs uppercase mb-2 block">Pilihan Kurator</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-kantan-dark">Koleksi Unggulan</h2>
            </div>
            <button className="hidden md:block text-kantan-primary font-medium hover:underline decoration-1 underline-offset-4">Lihat Semua Produk &rarr;</button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300">
                <div className="relative overflow-hidden aspect-[4/5]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <button className="w-full bg-white/95 backdrop-blur text-kantan-dark py-3 font-medium text-sm tracking-wide hover:bg-kantan-dark hover:text-white transition-colors">
                      ADD TO CART
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-xs text-gray-500 uppercase tracking-wide">{product.category}</p>
                    <div className="flex gap-1">
                      {product.colors.map(c => (
                        <div key={c} className="w-3 h-3 rounded-full border border-gray-200" style={{ backgroundColor: c }}></div>
                      ))}
                    </div>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-gray-900 mb-1 group-hover:text-kantan-primary transition-colors">{product.name}</h3>
                  <p className="text-gray-700 font-medium">{product.price}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center md:hidden">
            <button className="btn-primary w-full">Lihat Semua Produk</button>
          </div>
        </div>
      </Section>
    </div>
  );
};
