import { ApartmentType, GallerySection, LocationMetric } from './types';

// Helper to offer direct local images under /images/ and fall back to high-quality curated architecture Unsplash photos for zero-flicker out-of-the-box UI
export const IMAGES = {
  banner: [
    {
      local: '/images/banner1.jpg',
      fallback: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200',
      label: 'Luxury Modern Exterior'
    },
    {
      local: '/images/banner2.jpg',
      fallback: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
      label: 'Elegant Reception Lounge'
    },
    {
      local: '/images/banner3.jpg',
      fallback: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      label: 'Premium Gated Compound'
    }
  ],
  '2bed': [
    { local: '/images/apartment_2bed_1.jpg', fallback: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/apartment_2bed_2.jpg', fallback: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/apartment_2bed_3.jpg', fallback: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/apartment_2bed_4.jpg', fallback: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&q=80&w=1000' }
  ],
  '3bed': [
    { local: '/images/apartment_3bed_1.jpg', fallback: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/apartment_3bed_2.jpg', fallback: 'https://images.unsplash.com/photo-1560185127-6a2806647f81?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/apartment_3bed_3.jpg', fallback: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/apartment_3bed_4.jpg', fallback: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000' }
  ],
  kitchen: [
    { local: '/images/kitchen_1.jpg', fallback: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/kitchen_2.jpg', fallback: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/kitchen_3.jpg', fallback: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/kitchen_4.jpg', fallback: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1000' }
  ],
  outdoor: [
    { local: '/images/outdoor_1.jpg', fallback: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/outdoor_2.jpg', fallback: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/outdoor_3.jpg', fallback: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/outdoor_4.jpg', fallback: 'https://images.unsplash.com/photo-1564013799919-ab600027ffcb?auto=format&fit=crop&q=80&w=1000' }
  ],
  living: [
    { local: '/images/living_1.jpg', fallback: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/living_2.jpg', fallback: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/living_3.jpg', fallback: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&q=80&w=1000' },
    { local: '/images/living_4.jpg', fallback: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1000' }
  ]
};

// Return fallback URL if local path fails or during live dev, seamlessly supporting drop-in physical exports
export function getImagePath(type: keyof typeof IMAGES, index: number): string {
  const list = IMAGES[type];
  if (!list || !list[index]) return '';
  return list[index].fallback; // Using high quality dynamic Unsplash fallback for stunning initial load
}

export function getLocalImagePath(type: keyof typeof IMAGES, index: number): string {
  const list = IMAGES[type];
  if (!list || !list[index]) return '';
  return list[index].local;
}

export const APARTMENTS: ApartmentType[] = [
  {
    id: '2bed',
    name: 'Elegant 2-Bedroom Apartment',
    bedrooms: 2,
    priceDaily: 2000,
    priceMonthly: 25000,
    availability: 'Available Now',
    isVacant: true,
    description: 'Fully furnished and exceptionally styled key-turn apartment nestled in the safe, quiet enclave of New Avondale. Spanning a modern open-plan layout, it caters beautifully to busy professionals, corporate stayovers, and traveling guests.',
    images: IMAGES['2bed'].map(item => item.fallback),
    keyBullet: 'Perfect for working couples, corporate travelers, and small families wanting low-maintenance luxury.',
    amenities: [
      'Spacious main suite with plush king bedding',
      'Air-conditioned living space & bedrooms',
      'Fully equipped self-catering kitchen',
      'High-speed Free Wi-Fi for remote work',
      'Dedicated laundry unit (Washing machine + Pressing iron)',
      'Modern bathroom featuring a rain shower & bathtub',
      'Silent backup power system & 5,000L Reserve Water'
    ]
  },
  {
    id: '3bed',
    name: 'Prestige 3-Bedroom Apartment',
    bedrooms: 3,
    priceDaily: 2500,
    priceMonthly: 28000,
    availability: 'Now Vacant / Available',
    isVacant: true,
    description: 'An expansive premium corporate residence designed for comfortability and class. Featuring majestic high ceilings, spacious room configurations, private workspaces, and a private backyard. Ideally suited for large executive stays and refined family units.',
    images: IMAGES['3bed'].map(item => item.fallback),
    keyBullet: 'Exceptional size and spacing with full climate controls and high-definition smart entertainment hubs.',
    amenities: [
      'Master suite with private layout & premium materials',
      'Two oversized guest bedrooms with cozy beddings',
      'Central Climate Control + high-capacity Air Conditioning',
      'Smart TV entertainment hub with full cable plans',
      'Elite workspace corner with premium ergonomic feel',
      'State of the art self-catering kitchen & breakfast bar',
      'Private garden backyard patio & secure entertaining courtyard'
    ]
  }
];

export const GALLERIES: GallerySection[] = [
  {
    id: 'living-comfort',
    title: 'Living & Comfort Space',
    description: 'A relaxing open-plan living experience framed with premium designer furniture. Designed to maximize spacious lighting and cool airflow in Lusaka.',
    images: IMAGES.living.map(item => item.fallback),
    features: [
      'Comfortable and spacious layout with modern sofa config',
      'Multi-zone Air Conditioning for optimal climate control',
      'Smart TV with extensive international cable channels',
      'Bespoke ambient light fittings and polished ceramic floors'
    ]
  },
  {
    id: 'kitchen-gallery',
    title: 'Self-Catering Culinary Kitchen',
    description: 'A chef-worthy, fully self-catering culinary setup. Complete with generous counter worktops, deep storage cabinets, and functional cookers.',
    images: IMAGES.kitchen.map(item => item.fallback),
    features: [
      'Premium everyday appliances (Fridge, Microwave, Oven, Stove)',
      'Plentiful worktop space and solid stone surfaces',
      'Comprehensive cutlery, cook-set, and glassware packages',
      'Functional storage spaces and modern deep twin sinks'
    ]
  },
  {
    id: 'outdoor-gallery',
    title: 'Serene Backyard & Outdoor Area',
    description: 'Your own private sanctuary. Enjoy lazy weekend barbecues, fresh air, and shaded garden corners perfect for quiet coffee or social gatherings.',
    images: IMAGES.outdoor.map(item => item.fallback),
    features: [
      'Private fully fenced backyard for maximum safety & serenity',
      'Cosy outdoor sitting area with weather-proof furniture',
      'Premium BBQ grill stand suitable for entertaining',
      'Beautiful natural turf and clean garden path landscaping'
    ]
  }
];

export const LOCATION_METRICS: LocationMetric[] = [
  {
    name: 'Key Shopping Malls',
    distance: 'Under 1.0 km',
    description: 'Instantly access Twin Palms Mall, Garden City Mall & Waterfalls Mall for endless supermarkets, cafes, and luxury retail.',
    iconName: 'ShoppingBag'
  },
  {
    name: 'KK International Airport',
    distance: 'Only 10.0 km',
    description: 'A brief, traffic-friendly 15-minute commute to Kenneth Kaunda International Airport, avoiding congested city centers.',
    iconName: 'Plane'
  },
  {
    name: 'Sweat Factory Gym',
    distance: 'Under 1.5 km',
    description: 'Keep your health and peak fitness active at Lusaka’s premier modern workout facility just minutes down Gardenia road.',
    iconName: 'Dumbbell'
  },
  {
    name: 'Grandaddy’s Sports Café',
    distance: 'Short Walking Distance',
    description: 'Experience Lusaka’s vibrant evening dining, premier sports screenings, and highly rated local cuisine.',
    iconName: 'Utensils'
  }
];

export const SERVICES_LIST = [
  {
    title: 'Silent Solar & Inverter Backup Power',
    desc: 'Uninterrupted comfort. Our high-tech silent inverter power system bridges outages instantly and silently without noxious generator fumes.',
    icon: 'BatteryCharging',
    color: 'from-amber-500 to-yellow-600'
  },
  {
    title: '5,000L Reserve Water System',
    desc: 'Never suffer water disruptions. High-capacity clean water tanks and pressurized pumping guarantee high-volume flow for hot tub baths and rain showers.',
    icon: 'Droplet',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    title: 'Automatic Gate & High Security',
    desc: 'Complete peace of mind. Gated with automatic electric entry system, 24/7 security warden onsite, tall walls, and smart CCTV monitors.',
    icon: 'ShieldCheck',
    color: 'from-emerald-500 to-teal-600'
  },
  {
    title: 'Ergonomic High Speeds Free Wi-Fi',
    desc: 'Uncapped hyper-fast fiber internet pre-connected, tailored perfectly for reliable video conferencing, corporate work, or 4K evening streams.',
    icon: 'Wifi',
    color: 'from-indigo-500 to-purple-600'
  },
  {
    title: 'On-Demand Support Team',
    desc: 'Professional housekeeping and caretaker staff available daily to keep settings immaculate, laundered, and handle any utility tasks immediately.',
    icon: 'Sparkles',
    color: 'from-pink-500 to-rose-600'
  }
];

export const WHATSAPP_PHONE = '+260770552284'; // Raw number for URL
export const EMAIL_ADDRESS = 'tamandaapartments@gmail.com';

export function generateWhatsAppLink(text: string): string {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}

export function generateEmailLink(subject: string, body: string): string {
  return `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
