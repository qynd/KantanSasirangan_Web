import React from 'react';
import { Section } from './ui/Section';
import { Star } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Andini Putri",
    role: "Fashion Enthusiast",
    text: "Kainnya sangat nyaman di kulit, beda banget sama kain sasirangan pasar. Warnanya juga soft, earth tone banget. Suka!",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Budi Santoso",
    role: "Creative Director",
    text: "Membeli jaket Kantan bukan cuma beli baju, tapi beli karya seni. Detail motifnya luar biasa rapi. Worth every penny.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Sarah Wijaya",
    role: "Eco Activist",
    text: "Akhirnya nemu brand lokal Banjarmasin yang serius soal sustainability. Kemasannya pun zero waste. Salut buat Kantan.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=988&auto=format&fit=crop"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <div id="testimonials" className="bg-[#fcfcfc]">
      <Section>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-kantan-dark mb-4">Kata Mereka</h2>
            <p className="text-gray-600">Bergabunglah dengan #KantanPeople yang mencintai tradisi.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.id} className="bg-white p-8 shadow-sm rounded-xl border border-gray-50 relative">
                <div className="text-kantan-gold mb-4 flex gap-1">
                   {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900 font-serif">{t.name}</h4>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
};
