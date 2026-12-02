export interface WorldDetails {
  inspiration: string;
  mood: string;
  aromaticCharacter: string;
  sensoryDescription: string;
}

export interface WorldConfig {
  id: number;
  slug: string;
  label: string;
  navName: string;
  headline: string;
  description: string;
  details: WorldDetails;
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
    headline: 'The Essence of Warmth',
    description:
      'Inspired by sun-kissed dunes, rich amber and the timeless warmth of golden landscapes. An expression of refined elegance.',
    details: {
      inspiration:
        'Sunlight lingering across sculpted desert dunes at dusk, capturing the quiet radiance of endless golden horizons.',
      mood: 'Radiant, tranquil, and enveloping — a serene warmth shaped by stillness and light.',
      aromaticCharacter:
        'Warm amber-toned character with golden resinous depth and sunlit softness.',
      sensoryDescription:
        'A luminous impression of desert air cooling toward twilight, balanced with poised, unhurried warmth.',
    },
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
    headline: 'Nature in Every Note',
    description:
      'A refreshing escape into lush greenery, earthy textures and the calming stillness of nature.',
    details: {
      inspiration:
        'Morning light drifting through a sheltered woodland canopy after rainfall, where greenery feels vibrant and untamed.',
      mood: 'Restorative, grounded, and calm — a peaceful refuge steeped in natural stillness.',
      aromaticCharacter:
        'Crisp botanical-toned character evoking damp leaves, mossy shade, and clean forest air.',
      sensoryDescription:
        'Cool mist woven through sun-dappled foliage, bringing an immediate sense of clarity and natural balance.',
    },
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
    headline: 'An Expression of Passion',
    description:
      'Inspired by delicate rose petals and rich floral depth, capturing romance and timeless sophistication.',
    details: {
      inspiration:
        'Layers of crimson velvet petals opening in quiet evening light, celebrating poise and enduring emotion.',
      mood: 'Intimate, poetic, and expressive — rich with soft drama and classic elegance.',
      aromaticCharacter:
        'Lush floral-toned character balancing plush petal softness with warm evening depth.',
      sensoryDescription:
        'A tactile impression of dew-touched silk and deep crimson bloom, unfolding gracefully on lingering air.',
    },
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
    slug: 'sapphire-ocean',
    label: '04',
    navName: 'Sapphire Ocean',
    headline: 'A Breath of Freedom',
    description:
      'Inspired by endless blue waters, refreshing ocean breezes and the purity of coastal landscapes.',
    details: {
      inspiration:
        'Open coastal swells catching bright daylight along an unbroken horizon of water and sky.',
      mood: 'Expansive, invigorating, and weightless — defined by pure clarity and fluid motion.',
      aromaticCharacter:
        'Breezy marine-toned character reminiscent of sea mist, sun-bleached air, and mineral freshness.',
      sensoryDescription:
        'A crisp surge of ocean spray carried across cool salt wind, settling into luminous coastal calm.',
    },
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
    slug: 'volcanic-obsidian',
    label: '05',
    navName: 'Volcanic Obsidian',
    headline: 'The Power of Intensity',
    description:
      'A bold expression of mystery, depth and strength, inspired by the dramatic beauty of volcanic landscapes.',
    details: {
      inspiration:
        'Sculpted dark basalt cliffs illuminated by glowing embers against a dramatic nocturnal sky.',
      mood: 'Commanding, sculptural, and enigmatic — built on the tension between shadow and inner warmth.',
      aromaticCharacter:
        'Deep smoky-toned character with dark mineral resonance and smouldering warmth.',
      sensoryDescription:
        'The quiet intensity of dark stone radiating residual heat, leaving a bold yet composed impression.',
    },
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
