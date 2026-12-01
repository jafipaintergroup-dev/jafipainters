import projectPortfolio from './projectPortfolio.json';

export interface PhoneContact {
  display: string;
  href: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'interior' | 'exterior' | 'commercial';
  sectorLabel: 'Domestic' | 'Commercial' | 'Domestic & Commercial';
  meta: string;
  summary: string;
  details: string;
  image: string;
  imageAlt: string;
  inclusions: string[];
  recommendedSheen: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Interior' | 'Exterior' | 'Commercial';
  location: string;
  duration: string;
  surfaces: string;
  coatings: string;
  summary: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  checklist: string[];
}

export interface ArchitecturalSwatch {
  id: string;
  name: string;
  code: string;
  hex: string;
  trimHex: string;
  accentHex: string;
  previewImage: string;
  previewAlt: string;
  surface: string;
  sheen: string;
  coats: string;
  notes: string;
}

export interface FaqItem {
  id: string;
  category: 'Quotes & Pricing' | 'Preparation' | 'Commercial';
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  legalName: 'Jafi Painters Group PTY LTD',
  shortName: 'Jafi Painters Group',
  country: 'Australia',
  tagline: 'Interior & Exterior · Domestic & Commercial',
  offer: 'Free Quote',
  email: 'jafipainters@gmail.com',
  phones: [
    {
      display: '+61 400 840 986',
      href: 'tel:+61400840986',
      label: 'Phone & WhatsApp Business',
    },
  ] as PhoneContact[],
  whatsapp: {
    display: '+61 400 840 986',
    href: 'https://wa.me/61400840986?text=Hi%20Jafi%20Painters%20Group%2C%20I%20would%20like%20to%20request%20a%20free%20quote.',
    label: 'WhatsApp Business',
  },
  heroImage: '/images/hero/interior-painter.jpg',
  heroAlt:
    'Jafi painter applying paint to a deep teal interior wall with a spray gun',
  servicesHeroImage: '/images/services/services-hero-painting-flooring.jpg',
  servicesHeroAlt:
    'Painters working on interior walls and a coated floor in a commercial fit-out',
  aboutHeroImage: '/images/company/about-hero-painting-team.jpg',
  aboutHeroAlt:
    'Painting team standing inside a bright interior renovation site',
  exteriorShowcaseImage: '/images/company/heritage-exterior.jpg',
  exteriorShowcaseAlt:
    'Freshly painted Australian Victorian terrace house exterior with crisp limestone render and dark wrought-iron lacework',
  craftImage: '/images/company/painting-tools.jpg',
  craftAlt:
    'Professional angled paintbrush, microfiber roller, paint tin, and colour fan deck on canvas drop sheet',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'interior-painting',
    number: '01',
    title: 'Interior Painting',
    category: 'interior',
    sectorLabel: 'Domestic & Commercial',
    meta: 'Walls · Ceilings · Timber Trim · Doors',
    summary:
      'Low-VOC interior finishes for living areas, bedrooms, kitchens, and hallways with crisp cut lines and dust-controlled preparation.',
    details:
      'Every interior project starts with full floor and joinery protection, followed by plaster repairs, gap sealing, and precision multi-coat roller and brush work.',
    image: '/images/services/interior-ceiling-painting.jpg',
    imageAlt:
      'Jafi painter rolling a fresh coat of white paint onto an interior ceiling',
    inclusions: [
      'Full floor, cabinetry, and furniture masking before work begins',
      'Plaster patching, gap filling, and fine orbital sanding between coats',
      'Flat ceiling acrylics, washable low-sheen walls, and satin enamels',
    ],
    recommendedSheen: 'Washable Low-Sheen Acrylic & Satin Enamel',
  },
  {
    id: 'exterior-painting',
    number: '02',
    title: 'Exterior Painting',
    category: 'exterior',
    sectorLabel: 'Domestic & Commercial',
    meta: 'Weatherboard · Render · Brick · Fascia & Eaves',
    summary:
      'UV-stable, weather-resistant exterior coating systems built to protect Australian properties against harsh sun, coastal salt, and rain.',
    details:
      'We wash down weathered surfaces, strip loose paint, prime exposed timber or masonry, and apply durable exterior membranes that hold colour cleanly.',
    image: '/images/services/exterior-painting-team.jpg',
    imageAlt:
      'Jafi painters preparing and painting the exterior of a large house',
    inclusions: [
      'High-pressure surface wash, mould treatment, and flaking paint removal',
      'Timber priming, caulking, and elastomeric crack bridging on masonry',
      'Two full finish coats on fascia, gutters, eaves, cladding, and pergolas',
    ],
    recommendedSheen: 'UV-Shield Exterior Low-Sheen & Satin Trim',
  },
  {
    id: 'domestic-residential',
    number: '03',
    title: 'Domestic & Residential',
    category: 'interior',
    sectorLabel: 'Domestic',
    meta: 'Family Homes · Apartments · Pre-Sale Repaints',
    summary:
      'Tidy, respectful residential painting tailored around occupied homes, renovations, investment properties, and pre-sale refreshes.',
    details:
      'Whether refreshing a single living space or repainting an entire residence before sale, our team packs down neatly at the end of every shift.',
    image: '/images/services/residential-interior.jpg',
    imageAlt:
      'Bright Australian home interior with freshly painted walls',
    inclusions: [
      'Daily end-of-shift pack-down so living spaces stay comfortable',
      'Feature walls, stairwells, skirting boards, and architrave restoration',
      'Clear written schedule and colour specification prior to start',
    ],
    recommendedSheen: 'Low-Odour Matt & Low-Sheen Interior Systems',
  },
  {
    id: 'commercial-strata',
    number: '04',
    title: 'Commercial & Strata',
    category: 'commercial',
    sectorLabel: 'Commercial',
    meta: 'Offices · Retail Fit-Outs · Common Areas',
    summary:
      'Dependable commercial and strata painting scheduled around trading hours to keep staff, tenants, and customers moving smoothly.',
    details:
      'We coordinate staged zone access, evening or weekend shifts, and hard-wearing scuff-resistant coatings built for high-traffic corridors and lobbies.',
    image: '/images/services/commercial-fitout.jpg',
    imageAlt:
      'Commercial painting handover inside a freshly painted modern Australian office studio',
    inclusions: [
      'Flexible evening and weekend scheduling for active workplaces',
      'Hard-wearing scuff-resistant coatings for high-traffic corridors',
      'Consistent finish across lobbies, shopfronts, warehouses, and stairwells',
    ],
    recommendedSheen: 'Commercial Hard-Wearing Low-Sheen & Semi-Gloss',
  },
];

function getProjectCategory(category: string): ProjectItem['category'] {
  switch (category) {
    case 'Interior':
    case 'Exterior':
    case 'Commercial':
      return category;
    default:
      throw new Error(`Unknown project category: ${category}`);
  }
}

export const PROJECTS: ProjectItem[] = projectPortfolio.projects.map(
  (project) => {
    const imagePath = `/images/projects/${project.id}`;
    return {
      id: project.id,
      title: project.title,
      category: getProjectCategory(project.category),
      location: project.location,
      duration: project.turnaround,
      surfaces: project.surfacesCompleted,
      coatings: project.coatingSystem,
      summary: project.description,
      beforeImage: `${imagePath}/before.jpg`,
      beforeAlt: `${project.title} before painting`,
      afterImage: `${imagePath}/after.jpg`,
      afterAlt: `${project.title} after painting`,
    };
  }
);

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'On-Site Inspection & Free Quote',
    description:
      'We inspect substrate condition, measure areas accurately, discuss finish options, and provide a clear written quote with no hidden extras.',
    checklist: [
      'Full room or exterior measure',
      'Substrate & moisture check',
      'Itemised written quote',
    ],
  },
  {
    number: '02',
    title: 'Masking, Patching & Sanding',
    description:
      'Floors, cabinetry, and fixtures are masked cleanly before we fill cracks, sand imperfections, and treat stains or weathered surfaces.',
    checklist: [
      'Heavy-duty drop sheets & tape',
      'Plaster & gap filling',
      'Dust-controlled sanding',
    ],
  },
  {
    number: '03',
    title: 'Priming & Multi-Coat Application',
    description:
      'Bare timber, repaired plaster, and masonry receive dedicated primers followed by even, full-coverage finish coats with sharp edge lines.',
    checklist: [
      'Targeted stain/timber primer',
      '2 full topcoats for durability',
      'Clean hand-cut lines',
    ],
  },
  {
    number: '04',
    title: 'Final Walk-Through & Handover',
    description:
      'Every wall, trim, and exterior elevation is inspected in natural light with you before we remove all masking and leave the site spotless.',
    checklist: [
      'Daylight quality check',
      'Full site cleanup',
      'Touch-up paint labelling',
    ],
  },
];

export const ARCHITECTURAL_SWATCHES: ArchitecturalSwatch[] = [
  {
    id: 'surfmist-plaster',
    name: 'Surfmist White',
    code: 'JP-01',
    hex: '#F2F0EA',
    trimHex: '#FFFFFF',
    accentHex: '#D8D4CA',
    previewImage: '/images/color-studio/surfmist-white-living-room.jpg',
    previewAlt:
      'Sunlit living room with Surfmist White walls, neutral furnishings, and timber flooring.',
    surface: 'Living Room Walls',
    sheen: 'Washable Low-Sheen Acrylic',
    coats: 'Primer as required + 2 finish coats',
    notes:
      'Soft warm-white walls keep this sunlit living room bright and pair with crisp white trim and natural timber.',
  },
  {
    id: 'limestone-neutral',
    name: 'Warm Limestone',
    code: 'JP-02',
    hex: '#DFD8CC',
    trimHex: '#F7F6F2',
    accentHex: '#BEB4A2',
    previewImage: '/images/color-studio/warm-limestone-living-room.jpg',
    previewAlt:
      'Sunlit living room with Warm Limestone walls, neutral furnishings, and timber flooring.',
    surface: 'Living Room Walls',
    sheen: 'Washable Low-Sheen Acrylic',
    coats: 'Primer as required + 2 finish coats',
    notes:
      'Warm beige walls give this living room a grounded, welcoming feel alongside light trim and timber flooring.',
  },
  {
    id: 'eucalyptus-ash',
    name: 'Eucalyptus Sage',
    code: 'JP-03',
    hex: '#B9C4B8',
    trimHex: '#F5F5F2',
    accentHex: '#8A9889',
    previewImage: '/images/color-studio/eucalyptus-sage-living-room.jpg',
    previewAlt:
      'Sunlit living room with Eucalyptus Sage walls, neutral furnishings, and timber flooring.',
    surface: 'Living Room Walls',
    sheen: 'Washable Low-Sheen Acrylic',
    coats: 'Primer as required + 2 finish coats',
    notes:
      'Muted sage-green walls bring a calm natural tone to this living room and pair with timber and crisp white trim.',
  },
  {
    id: 'harbour-slate',
    name: 'Harbour Slate',
    code: 'JP-04',
    hex: '#364A5E',
    trimHex: '#F3F3F0',
    accentHex: '#233240',
    previewImage: '/images/color-studio/harbour-slate-living-room.jpg',
    previewAlt:
      'Sunlit living room with Harbour Slate walls, neutral furnishings, and timber flooring.',
    surface: 'Living Room Walls',
    sheen: 'Washable Low-Sheen Acrylic',
    coats: 'Primer as required + 2 finish coats',
    notes:
      'Deep coastal blue-slate walls create a cool, modern living room balanced by neutral furnishings and warm timber.',
  },
  {
    id: 'studio-ochre',
    name: 'Signal Ochre',
    code: 'JP-05',
    hex: '#E5A812',
    trimHex: '#1A1A18',
    accentHex: '#B88306',
    previewImage: '/images/color-studio/signal-ochre-living-room.jpg',
    previewAlt:
      'Sunlit living room with Signal Ochre walls, neutral furnishings, and timber flooring.',
    surface: 'Living Room Walls',
    sheen: 'Washable Low-Sheen Acrylic',
    coats: 'Primer as required + 2 finish coats',
    notes:
      'Golden ochre walls bring warmth to this living room, balanced by neutral furnishings, light trim, and timber.',
  },
  {
    id: 'heritage-crimson',
    name: 'Heritage Crimson',
    code: 'JP-06',
    hex: '#B52A24',
    trimHex: '#F5F3EE',
    accentHex: '#891D18',
    previewImage: '/images/color-studio/heritage-crimson-living-room.jpg',
    previewAlt:
      'Sunlit living room with Heritage Crimson walls, neutral furnishings, and timber flooring.',
    surface: 'Living Room Walls',
    sheen: 'Washable Low-Sheen Acrylic',
    coats: 'Primer as required + 2 finish coats',
    notes:
      'Rich crimson walls give this living room a bold heritage-inspired look alongside light trim and timber flooring.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'free-quote',
    category: 'Quotes & Pricing',
    question: 'Do you provide free, no-obligation quotes?',
    answer:
      'Yes. We offer a free on-site inspection and written quote for all interior, exterior, domestic, and commercial projects before any work begins.',
  },
  {
    id: 'paint-brands',
    category: 'Preparation',
    question: 'Which paint brands and finishes do you use?',
    answer:
      'We work with trusted Australian architectural coating systems including Dulux, Taubmans, Haymes, and Wattyl, and can colour-match any shade from your preferred swatch deck.',
  },
  {
    id: 'surface-prep',
    category: 'Preparation',
    question: 'Is plaster patching, sanding, and masking included?',
    answer:
      'Yes. Every quote details the preparation required—covering floors and furniture, filling nail holes and hairline cracks, sanding between coats, and priming bare or stained areas.',
  },
  {
    id: 'occupied-homes',
    category: 'Quotes & Pricing',
    question: 'Can you paint our home while we are still living in it?',
    answer:
      'Yes. For occupied domestic homes, we work room by room using low-VOC, low-odour paints and pack down tools cleanly at the end of each day so your household remains comfortable.',
  },
  {
    id: 'commercial-hours',
    category: 'Commercial',
    question: 'Do you offer after-hours or weekend commercial painting?',
    answer:
      'Yes. For offices, retail stores, and strata common areas, we schedule evening, weekend, or staged zone work so your business operations experience minimal disruption.',
  },
  {
    id: 'contact-direct',
    category: 'Quotes & Pricing',
    question: 'How quickly can I book an inspection or speak with your team?',
    answer:
      'You can call or message us on WhatsApp Business at +61 400 840 986, email jafipainters@gmail.com, or submit the Free Quote form on our Contact page.',
  },
];
