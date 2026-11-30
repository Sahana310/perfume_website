export interface WorldConfig {
  id: number;
  slug: string;
  label: string;
  navName: string;
  headline: string;
  description: string;
  accentColor: string;
  bgImage: string;
  bottleImage: string;
  glowColor: string;
  lighting: {
    ambientColor: string;
    rimColor: string;
    highlightGlow: string;
  };
  particles: {
    type: 'sand' | 'forest' | 'petals' | 'ocean' | 'volcano';
    count: number;
    color: string;
    secondaryColor: string;
    speed: number;
    sizeRange: [number, number];
  };
}

export const WORLDS: WorldConfig[] = [
  {
    id: 1,
    slug: 'golden-desert',
    label: '01',
    navName: 'Golden Desert',
    headline: 'Inspired by Warmth',
    description: 'An expression of golden sunlight, rich amber and timeless elegance.',
    accentColor: '#d4af37',
    bgImage: '/assets/desert_bg.jpg',
    bottleImage: '/assets/bottle_amber.png',
    glowColor: 'rgba(212, 175, 55, 0.38)',
    lighting: {
      ambientColor: 'rgba(255, 230, 180, 0.25)',
      rimColor: 'rgba(255, 170, 0, 0.5)',
      highlightGlow: '0 0 50px rgba(212, 175, 55, 0.32)',
    },
    particles: {
      type: 'sand',
      count: 45,
      color: 'rgba(235, 205, 120, 0.75)',
      secondaryColor: 'rgba(212, 175, 55, 0.45)',
      speed: 1.1,
      sizeRange: [0.8, 2.0],
    },
  },
  {
    id: 2,
    slug: 'emerald-forest',
    label: '02',
    navName: 'Emerald Forest',
    headline: 'Inspired by Nature',
    description: 'A refreshing journey through lush greenery and earthy tranquillity.',
    accentColor: '#10b981',
    bgImage: '/assets/forest_bg.jpg',
    bottleImage: '/assets/bottle_emerald.png',
    glowColor: 'rgba(16, 185, 129, 0.36)',
    lighting: {
      ambientColor: 'rgba(200, 255, 220, 0.2)',
      rimColor: 'rgba(16, 185, 129, 0.5)',
      highlightGlow: '0 0 50px rgba(16, 185, 129, 0.32)',
    },
    particles: {
      type: 'forest',
      count: 35,
      color: 'rgba(110, 231, 145, 0.6)',
      secondaryColor: 'rgba(16, 185, 129, 0.35)',
      speed: 0.7,
      sizeRange: [1.0, 2.8],
    },
  },
  {
    id: 3,
    slug: 'crimson-floral',
    label: '03',
    navName: 'Crimson Floral',
    headline: 'Inspired by Passion',
    description: 'A captivating expression of delicate florals and enduring sophistication.',
    accentColor: '#e11d48',
    bgImage: '/assets/rose_bg.jpg',
    bottleImage: '/assets/bottle_ruby.png',
    glowColor: 'rgba(225, 29, 72, 0.38)',
    lighting: {
      ambientColor: 'rgba(255, 210, 220, 0.2)',
      rimColor: 'rgba(244, 63, 94, 0.55)',
      highlightGlow: '0 0 50px rgba(225, 29, 72, 0.35)',
    },
    particles: {
      type: 'petals',
      count: 24,
      color: 'rgba(190, 18, 60, 0.75)',
      secondaryColor: 'rgba(251, 113, 133, 0.5)',
      speed: 0.85,
      sizeRange: [2.0, 5.0],
    },
  },
  {
    id: 4,
    slug: 'ocean',
    label: '04',
    navName: 'Ocean',
    headline: 'Inspired by Freedom',
    description: 'An invigorating escape into the freshness of the endless ocean.',
    accentColor: '#38bdf8',
    bgImage: '/assets/ocean_bg.jpg',
    bottleImage: '/assets/bottle_sapphire.png',
    glowColor: 'rgba(56, 189, 248, 0.38)',
    lighting: {
      ambientColor: 'rgba(210, 240, 255, 0.22)',
      rimColor: 'rgba(56, 189, 248, 0.6)',
      highlightGlow: '0 0 50px rgba(56, 189, 248, 0.35)',
    },
    particles: {
      type: 'ocean',
      count: 40,
      color: 'rgba(56, 189, 248, 0.65)',
      secondaryColor: 'rgba(186, 230, 253, 0.45)',
      speed: 0.9,
      sizeRange: [1.0, 2.5],
    },
  },
  {
    id: 5,
    slug: 'volcanic',
    label: '05',
    navName: 'Volcanic',
    headline: 'Inspired by Intensity',
    description: 'A bold expression of depth, mystery and understated power.',
    accentColor: '#f97316',
    bgImage: '/assets/volcano_bg.jpg',
    bottleImage: '/assets/bottle_volcano.png',
    glowColor: 'rgba(249, 115, 22, 0.45)',
    lighting: {
      ambientColor: 'rgba(255, 180, 120, 0.2)',
      rimColor: 'rgba(255, 102, 0, 0.75)',
      highlightGlow: '0 0 50px rgba(234, 88, 12, 0.45)',
    },
    particles: {
      type: 'volcano',
      count: 42,
      color: 'rgba(234, 88, 12, 0.8)',
      secondaryColor: 'rgba(253, 186, 116, 0.5)',
      speed: 1.0,
      sizeRange: [1.0, 3.0],
    },
  },
];
