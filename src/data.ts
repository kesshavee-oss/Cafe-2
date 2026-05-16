/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Review } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // Breakfast
  {
    id: '1',
    name: 'Sourdough Avocado Smash',
    description: 'Poached eggs, chili flakes, feta, and microgreens on toasted artisanal sourdough.',
    price: 450,
    category: 'Breakfast',
    dietary: ['Veg'],
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800',
    isSpecial: true
  },
  {
    id: '2',
    name: 'Truffle Mushroom Omelette',
    description: 'Creamy mushroom ragout, truffle oil, and local parmesan with house salad.',
    price: 490,
    category: 'Breakfast',
    dietary: ['Veg', 'GF'],
    image: 'https://images.unsplash.com/photo-1510629954389-c1e0da47d414?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b3',
    name: 'French Toast Brûlée',
    description: 'Brioche soaked in vanilla bean custard, seasonal berries, and salted caramel.',
    price: 420,
    category: 'Breakfast',
    dietary: ['Veg'],
    image: 'https://images.unsplash.com/photo-1484723046838-412e88984f2f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'b4',
    name: 'Akuri on Toast',
    description: 'Parsi-style spicy scrambled eggs with fresh cilantro and buttered pav.',
    price: 380,
    category: 'Breakfast',
    dietary: ['Veg'],
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&q=80&w=800'
  },

  // Lunch
  {
    id: '3',
    name: 'Quinoa Power Bowl',
    description: 'Roasted sweet potato, kale, chickpeas, avocado, and tahini dressing.',
    price: 520,
    category: 'Lunch',
    dietary: ['Vegan', 'GF'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Artisan Chicken Pasta',
    description: 'Handcrafted pappardelle in a sun-dried tomato and basil cream sauce.',
    price: 650,
    category: 'Lunch',
    dietary: ['Non-Veg'],
    image: 'https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800',
    isSpecial: true
  },
  {
    id: 'l3',
    name: 'Smoked Salmon Bagel',
    description: 'Norwegian salmon, caper cream cheese, pickled onions, and dill.',
    price: 680,
    category: 'Lunch',
    dietary: ['Non-Veg'],
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'l4',
    name: 'Burrata & Heirloom Salad',
    description: 'Creamy burrata, balsamic glaze, fresh basil, and toasted pine nuts.',
    price: 590,
    category: 'Lunch',
    dietary: ['Veg', 'GF'],
    image: 'https://images.unsplash.com/photo-1602881917760-7379db593981?auto=format&fit=crop&q=80&w=800'
  },

  // Specialty Coffee
  {
    id: '5',
    name: 'Single Origin Pour Over',
    description: 'Sourced from Chikmagalur estates. Notes of chocolate and hazelnut.',
    price: 320,
    category: 'Specialty Coffee',
    dietary: ['Vegan'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '6',
    name: 'Oat Milk Flat White',
    description: 'Signature espresso blend with creamy, double-steamed oat milk.',
    price: 280,
    category: 'Specialty Coffee',
    dietary: ['Vegan'],
    image: 'https://images.unsplash.com/photo-1534706936160-d5ee67737249?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c3',
    name: 'Nitro Cold Brew',
    description: '12-hour steeped coffee charged with nitrogen for a creamy, stout-like texture.',
    price: 350,
    category: 'Specialty Coffee',
    dietary: ['Vegan'],
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'c4',
    name: 'Rose & Cardamom Latte',
    description: 'A delicate floral twist on our classic latte, inspired by Indian botanicals.',
    price: 310,
    category: 'Specialty Coffee',
    dietary: ['Veg'],
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&q=80&w=800'
  }
];

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1559925393-8be0ec41b5ec?auto=format&fit=crop&q=80&w=800',
  'https://images.unsplash.com/photo-1463797221720-6b07e6426c24?auto=format&fit=crop&q=80&w=800'
];

export const REVIEWS: Review[] = [
  { id: '1', author: 'Ananya S.', rating: 5, comment: 'The best coffee in Bangalore! The workspace is so peaceful. Highly recommend the Sourdough Smash.', date: '2024-03-10' },
  { id: '2', author: 'Rahul M.', rating: 4, comment: 'Great vibes and even better food. Perfect for a weekend brunch.', date: '2024-03-08' },
];
