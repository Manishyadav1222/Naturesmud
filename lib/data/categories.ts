import { Category } from '@/lib/types';
import { products } from '@/lib/data/products';

export const categories: Category[] = [
  {
    id: 'c1',
    slug: 'dried-fruits',
    name: 'Dried Fruits',
    description: '100% pure naturally dehydrated and dried fruits in Nepal — Mango, Pineapple, Apple Rings, Papaya, Coconut Chips, Cranberries & Blueberries with fast delivery across Nepal.',
    image: '/products/authentic-dehydrated-mango.jpg',
    productCount: products.filter((p) => p.categorySlug === 'dried-fruits').length,
  },
  {
    id: 'c2',
    slug: 'powders',
    name: 'Powders',
    description: 'Cold-milled pure superfood powders in Nepal with 0 additives — Beetroot, Moringa, Sweet Potato, Banana, Carrot, Freeze-Dried Avocado & Strawberry Powder for daily nutrition and baby weaning.',
    image: '/products/strawberry-powder-v2.jpg',
    productCount: products.filter((p) => p.categorySlug === 'powders').length,
  },
  {
    id: 'c3',
    slug: 'nuts',
    name: 'Nuts',
    description: 'Premium whole cashews (W240), Himalayan almonds, pistachios, macadamias & energy trail mix in Nepal. Zero refined vegetable oil dry-roasted options delivered fresh in airtight glass jars.',
    image: '/products/nm-roasted-cashew-new.jpg',
    productCount: products.filter((p) => p.categorySlug === 'nuts').length,
  },
  {
    id: 'c4',
    slug: 'seeds',
    name: 'Seeds',
    description: 'Triple-cleaned superfood seeds in Nepal — high-swell black Chia Seeds, raw green Pumpkin Seeds, Flax Seeds (Alash), Sunflower Seeds & Himalayan Makhana fox nuts packed with plant protein and Omega-3.',
    image: '/products/pumpkin-seeds.jpg',
    productCount: products.filter((p) => p.categorySlug === 'seeds').length,
  },
  {
    id: 'c5',
    slug: 'oils',
    name: 'Oils',
    description: 'Cold-pressed extra virgin coconut oil in Nepal (500ml & 180ml). 100% unrefined, zero-hexane, centrifuge-extracted from fresh coconut milk for cooking, baby massage, and skin hydration.',
    image: '/products/coconut-oil.jpg',
    productCount: products.filter((p) => p.categorySlug === 'oils').length,
  },
  {
    id: 'c6',
    slug: 'salts-spices',
    name: 'Salts & Spices',
    description: 'Himalayan pink rock salt with 84+ trace minerals, Ayurvedic volcanic black salt (Bire Noon) & lab-tested pure Himalayan Shilajit resin in Nepal for cellular energy and vitality.',
    image: '/products/pink-salt.jpg',
    productCount: products.filter((p) => p.categorySlug === 'salts-spices').length,
  },
];

export const getCategoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
