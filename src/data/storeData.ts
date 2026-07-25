import type { Product, Category, LookbookItem, Testimonial } from '../types';

export const STORE_INFO = {
  name: "7 Days Men's Wear",
  tagline: "Style for Every Day of the Week",
  address: "206 SH 9, Nellikuppam, Tamil Nadu",
  phone: "+91 99943 08637",
  phoneClean: "+919994308637",
  whatsappUrl: "https://wa.me/919994308637?text=Hello%207%20Days%20Men's%20Wear!%20I%20am%20interested%20in%20your%20collection.",
  googleMapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15632.7481548698!2d79.66453915000001!3d11.758414900000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a54a01c3b123456%3A0x7d8e9f1a2b3c4d5e!2sNellikuppam%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 9:00 PM" },
    { days: "Sunday", time: "9:30 AM – 9:00 PM" }
  ],
  stats: [
    { value: "5+", label: "Years of Craft" },
    { value: "500+", label: "Curated Styles" },
    { value: "15k+", label: "Gentlemen Dressed" },
    { value: "100%", label: "Handpicked Quality" }
  ]
};

export const CATEGORIES: Category[] = [
  {
    id: 'shirts',
    name: 'Shirts',
    tagline: 'Tailored Linen & Structured Cotton',
    itemCount: '48 Styles',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'trousers',
    name: 'Trousers & Chinos',
    tagline: 'Precision Pleats & Modern Slim Cut',
    itemCount: '36 Styles',
    image: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'ethnic',
    name: 'Ethnic & Festive',
    tagline: 'Royal Kurta Sets & Nehru Jackets',
    itemCount: '28 Styles',
    image: 'https://img.faballey.com/images/Product/XMS01385Z/d3.jpg'
  },
  {
    id: 'denim',
    name: 'Selvedge Denim',
    tagline: 'Heavyweight Raw & Vintage Washes',
    itemCount: '24 Styles',
    image: 'https://th.bing.com/th/id/OIP.Tnf2SAYfNQfcwKhbFCHAtAHaLH?w=204&h=306&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
  },
  {
    id: 'footwear',
    name: 'Footwear',
    tagline: 'Leather Loafers & Handcrafted Boots',
    itemCount: '20 Styles',
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=1200&auto=format&fit=crop'
  },
  {
    id: 'accessories',
    name: 'Accessories',
    tagline: 'Full-Grain Leather Belts & Cufflinks',
    itemCount: '32 Items',
    image: 'https://th.bing.com/th/id/OIP.qVE9x4p2-RjD1etvGv5qmgHaHa?w=177&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Nellikuppam Atelier Linen Overshirt',
    category: 'shirts',
    categoryLabel: 'Shirts',
    price: 2499,
    originalPrice: 3299,
    tag: 'BESTSELLER',
    colors: ['Oatmeal', 'Midnight Black', 'Raw Olive'],
    sizes: ['M', 'L', 'XL', 'XXL'],
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1000&auto=format&fit=crop',
    description: 'Constructed from 100% French flax linen with a relaxed boxy fit, natural horn buttons, and twin patch chest pockets.',
    details: [
      '100% Organic European Linen',
      'Pre-washed for extra softness',
      'Reinforced double-needle stitching',
      'Designed for effortless layering'
    ],
    isBestseller: true,
    isNewArrival: true
  },
  {
    id: 'prod-2',
    name: 'Monochrome Pleated Tapered Trouser',
    category: 'trousers',
    categoryLabel: 'Trousers',
    price: 2899,
    originalPrice: 3599,
    tag: 'NEW ARRIVAL',
    colors: ['Charcoal Grey', 'Deep Black', 'Stone Beige'],
    sizes: ['30', '32', '34', '36', '38'],
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=1000&auto=format&fit=crop',
    description: 'Single-pleat tailored trousers crafted from premium stretch-wool blend. Features side waist adjusters and a sharp cropped taper.',
    details: [
      '70% Wool, 28% Viscose, 2% Elastane',
      'Adjustable side waist tabs (no belt needed)',
      'Deep side pockets & jet back pockets',
      'Wrinkle-resistant weave'
    ],
    isNewArrival: true
  },
  {
    id: 'prod-3',
    name: 'Heritage Silk-Cotton Kurta & Waistcoat Set',
    category: 'ethnic',
    categoryLabel: 'Ethnic Wear',
    price: 4999,
    originalPrice: 6499,
    tag: 'EDITORIAL',
    colors: ['Ivory Silk', 'Charcoal & Crimson', 'Royal Navy'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: 'https://img.faballey.com/images/Product/XMS01385Z/d3.jpg',
    secondaryImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
    description: 'An elegant 2-piece celebration ensemble featuring a hand-woven silk-blend short kurta complemented by a textured bandhgala waistcoat.',
    details: [
      'Hand-loomed Mulberry Silk & Cotton blend',
      'Hand-carved metal accent buttons',
      'Tailored slim mandarin collar',
      'Includes matching churidar pants'
    ],
    isBestseller: true
  },
  {
    id: 'prod-4',
    name: '7-Days Heavyweight Selvedge Denim Jacket',
    category: 'denim',
    categoryLabel: 'Denim',
    price: 3799,
    originalPrice: 4899,
    tag: 'LIMITED EDITION',
    colors: ['Washed Black', 'Raw Indigo'],
    sizes: ['M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1542272604-780c96856592?q=80&w=1000&auto=format&fit=crop',
    description: '14.5 oz Japanese selvedge denim trucker jacket with custom matte-black rivets, red accent stitching, and interior hidden pockets.',
    details: [
      '14.5 oz Sanforized Japanese Selvedge Denim',
      'Red selvedge ID on interior placket',
      'Custom 7 Days engraved hardware',
      'Ages uniquely with personal wear'
    ],
    isNewArrival: true
  },
  {
    id: 'prod-5',
    name: 'Artisanal Italian Leather Penny Loafer',
    category: 'footwear',
    categoryLabel: 'Footwear',
    price: 4499,
    originalPrice: 5999,
    tag: 'HANDCRAFTED',
    colors: ['Obsidian Black', 'Cognac Tan'],
    sizes: ['40', '41', '42', '43', '44'],
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?q=80&w=1000&auto=format&fit=crop',
    description: 'Blake-stitched full-grain calfskin loafers with cushioned orthotic leather insoles and non-slip stacked rubber heels.',
    details: [
      '100% Full-grain calfskin leather upper',
      'Hand-burnished toe & saddle detail',
      'Blake welt construction for durability',
      'Breathable leather lining'
    ],
    isBestseller: true
  },
  {
    id: 'prod-6',
    name: 'Minimalist Matte Leather Weekender Bag',
    category: 'accessories',
    categoryLabel: 'Accessories',
    price: 3299,
    originalPrice: 4299,
    tag: 'ESSENTIAL',
    colors: ['Jet Black', 'Deep Espresso'],
    sizes: ['One Size'],
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000&auto=format&fit=crop',
    description: 'Spacious architectural duffel bag with padded laptop sleeve, waterproof interior lining, and detachable shoulder strap with red accent edge.',
    details: [
      'Water-resistant full-grain matte leather',
      'Heavy-duty YKK matte black zippers',
      'Dedicated shoe compartment & padded 16" laptop pocket',
      'Airline cabin carry-on compliant'
    ],
    isNewArrival: true
  },
  {
    id: 'prod-7',
    name: 'Structured Grandad Collar Linen Shirt',
    category: 'shirts',
    categoryLabel: 'Shirts',
    price: 2199,
    originalPrice: 2799,
    tag: 'POPULAR',
    colors: ['Off-White', 'Slate Grey', 'Olive'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1000&auto=format&fit=crop',
    description: 'Band-collar casual shirt crafted from breathable cotton-linen blend. Clean front placket with concealed mother-of-pearl buttons.',
    details: [
      '55% Linen, 45% Cotton Blend',
      'Breathable, lightweight summer drape',
      'Curved hem for tucked or untucked styling',
      'Pre-shrunk fabric'
    ]
  },
  {
    id: 'prod-8',
    name: 'Double-Breasted Charcoal Wool Blazer',
    category: 'trousers',
    categoryLabel: 'Formal Wear',
    price: 6999,
    originalPrice: 8999,
    tag: 'STATEMENT',
    colors: ['Charcoal Grey', 'Pinstripe Black'],
    sizes: ['38R', '40R', '42R', '44R'],
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop',
    description: 'Impeccably tailored 6-button double breasted blazer with peak lapels, soft natural shoulders, and dual side vents.',
    details: [
      'Super 120s Australian Merino Wool',
      'Full canvas chest construction',
      'Real horn buttons with functional cuff buttonholes',
      'Interior silk cupro lining'
    ],
    isBestseller: true
  }
];

export const LOOKBOOK_IMAGES: LookbookItem[] = [
  {
    id: 'lb-1',
    title: 'Monochrome Monolith',
    season: 'Autumn / Winter 2026',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'aspect-[3/4]',
    description: 'Sharp tailored silhouettes featuring heavy Merino wool coats and single-pleat trousers.'
  },
  {
    id: 'lb-2',
    title: 'Architectural Linen',
    season: 'Spring / Summer',
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'aspect-[4/5]',
    description: 'Subtle textures, unlined blazers, and organic flax weaves designed for coastal elegance.'
  },
  {
    id: 'lb-3',
    title: 'The Nellikuppam Edit',
    season: 'Festive Capsule',
    image: 'https://img.faballey.com/images/Product/XMS01385Z/d3.jpg',
    aspectRatio: 'aspect-[3/4]',
    description: 'Contemporary interpretation of traditional South Indian silk kurtas and tailored waistcoats.'
  },
  {
    id: 'lb-4',
    title: 'Raw Selvedge & Leather',
    season: 'Core Collection',
    image: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'aspect-[16/10]',
    description: 'Heavyweight indigo denim paired with hand-finished Italian leather footwear.'
  },
  {
    id: 'lb-5',
    title: 'Everyday Essentials',
    season: 'Daily Uniform',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop',
    aspectRatio: 'aspect-[4/5]',
    description: 'Minimalist cotton shirts, unstructured overshirts, and versatile tapered trousers.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Karthik Subramanian',
    role: 'Architect & Design Director',
    city: 'Chennai / Nellikuppam',
    comment: '7 Days Men\'s Wear is by far the finest clothing destination in the region. Their attention to fabric drape, collar structure, and stitching precision rivals international luxury houses. The linen overshirts are my daily staple.',
    rating: 5
  },
  {
    id: 't-2',
    name: 'Dr. Rahul Varma',
    role: 'Surgeon & Fashion Enthusiast',
    city: 'Puducherry',
    comment: 'Finding modern, minimal menswear with tailored precision used to require trips to metro cities. 7 Days brings bespoke elegance right here to Nellikuppam. The double-breasted blazer fits like it was made to measure.',
    rating: 5
  },
  {
    id: 't-3',
    name: 'Vikram Raj',
    role: 'Creative Producer',
    city: 'Cuddalore',
    comment: 'The festive silk kurta set I purchased for my wedding reception received non-stop compliments. The quality of fabric and the deep charcoal tones are unmatched. Truly world-class customer service.',
    rating: 5
  }
];
