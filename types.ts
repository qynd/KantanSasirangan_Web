import React from 'react';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  colors: string[];
}

export interface ValueProp {
  id: number;
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  image: string;
}