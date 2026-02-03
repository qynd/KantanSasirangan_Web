import React from 'react';
import { Leaf, Palette, Gem, GraduationCap } from 'lucide-react';
import { Section } from './ui/Section';
import { ValueProp } from '../types';

const values: ValueProp[] = [
  {
    id: 1,
    title: 'Pewarna Alami',
    description: 'Ramah lingkungan dan aman di kulit. Menggunakan ekstrak kayu ulin, secang, dan indigo.',
    icon: Leaf,
  },
  {
    id: 2,
    title: 'Motif Kontemporer',
    description: 'Eksperimen budaya Banjar dengan sentuhan desain modern yang tidak pasaran.',
    icon: Palette,
  },
  {
    id: 3,
    title: 'Kualitas Premium',
    description: 'Diproduksi terbatas (limited edition) dengan kontrol kualitas jahitan yang ketat.',
    icon: Gem,
  },
  {
    id: 4,
    title: 'Edukasi Budaya',
    description: 'Setiap pembelian mendukung program workshop pelestarian sasirangan.',
    icon: GraduationCap,
  },
];

export const ValueProps: React.FC = () => {
  return (
    <div id="values" className="bg-white">
      <Section className="pb-8">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-kantan-dark mb-4">Kenapa Kantan?</h2>
            <div className="h-1 w-20 bg-kantan-primary mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((item) => (
              <div key={item.id} className="group p-8 border border-gray-100 bg-kantan-sand/30 hover:bg-white hover:shadow-xl transition-all duration-300 rounded-sm text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white text-kantan-primary mb-6 shadow-sm group-hover:bg-kantan-primary group-hover:text-white transition-colors">
                  <item.icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
};
