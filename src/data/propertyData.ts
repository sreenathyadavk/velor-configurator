import {
  PropertySpec,
  RoomItem,
  MaterialSpecimen,
  FloorPlanArea,
  LocationPoint,
  SpatialWalkthroughStep
} from '../types';

export const PROPERTY_INFO = {
  brand: 'AURELIA ESTATE',
  name: 'CASA AURELIA',
  tagline: 'A private contemporary residence overlooking the Mediterranean.',
  heroCatchphrase: 'A PRIVATE WORLD ABOVE THE MEDITERRANEAN.',
  locationName: 'Amalfi Coast, Italy',
  coordinates: '40°37\'58.2"N 14°36\'11.8"E',
  elevation: '210m Above Sea Level',
  priceNumeric: 7800000,
  priceFormatted: '€7,800,000',
  yearCompleted: '2024',
  totalAreaSqFt: '6,840',
  totalAreaSqm: '635',
  siteArea: '14,200 m² (3.5 Acres)',
  bedrooms: 5,
  bathrooms: 7,
};

export const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2000&auto=format&fit=crop',
  arrival: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
  residenceExterior: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2000&auto=format&fit=crop',
  architectureCantilever: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop',
  livingRoom: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop',
  kitchen: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2000&auto=format&fit=crop',
  masterSuite: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=2000&auto=format&fit=crop',
  bathroom: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2000&auto=format&fit=crop',
  terrace: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2000&auto=format&fit=crop',
  pool: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2000&auto=format&fit=crop',
  wineCellar: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2000&auto=format&fit=crop',
  coastlineView: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=2000&auto=format&fit=crop',
  sunsetAmalfi: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop',
  travertineTexture: 'https://images.unsplash.com/photo-1590402494682-cd3fb53b1f70?q=80&w=1200&auto=format&fit=crop',
  walnutTexture: 'https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=1200&auto=format&fit=crop',
  stoneTexture: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=1200&auto=format&fit=crop',
  metalTexture: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200&auto=format&fit=crop',
};

export const PROPERTY_SPECS: PropertySpec[] = [
  { label: 'Interior Living Space', value: '6,840 SQ FT', detail: '635 m² conditioned area', category: 'dimension' },
  { label: 'Private Terraces & Decks', value: '3,450 SQ FT', detail: '320 m² travertine loggias', category: 'dimension' },
  { label: 'Private Grounds', value: '3.5 ACRES', detail: 'Tiered olive & citrus orchards', category: 'grounds' },
  { label: 'Bedrooms', value: '5 SUITES', detail: 'All ocean-facing with private balconies', category: 'primary' },
  { label: 'Bathrooms', value: '7 EN-SUITE', detail: 'Hand-carved travertine monolithic tubs', category: 'primary' },
  { label: 'Horizon Infinity Pool', value: '22 METRES', detail: 'Heated saltwater with basalt spillover edge', category: 'grounds' },
  { label: 'Subterranean Cellar', value: '1,400 BOTTLES', detail: 'Climate-calibrated stone vault', category: 'systems' },
  { label: 'Private Gated Access', value: 'DUAL HELIPAD READY', detail: 'Private cliff funicular & subterranean garage', category: 'systems' },
];

export const ROOMS_GALLERY: RoomItem[] = [
  {
    id: 'living-room',
    number: '01',
    title: 'THE GREAT ROOM',
    subtitle: 'Triple-Aspect Salone',
    dimensions: '118 m² / 1,270 sq ft',
    aspect: 'South-Southwest Horizon',
    description: 'Conceived as an expansive glass pavilion, the main salon eliminates boundaries between interior shelter and the Tyrrhenian horizon with 4.2m motorized floor-to-ceiling glazing.',
    image: IMAGES.livingRoom,
    highlights: ['4.2m motorized guillotine glass panels', 'Roman travertine floating fireplace', 'Custom fumed European oak millwork'],
    materials: ['Roman Travertine Navona', 'Acoustic slatted timber', 'Brushed bronze hardware']
  },
  {
    id: 'kitchen',
    number: '02',
    title: 'CULINARY PAVILION',
    subtitle: 'Monolithic Show & Prep Kitchens',
    dimensions: '64 m² / 690 sq ft',
    aspect: 'Morning East & Coastal South',
    description: 'Sculpted around an 8-meter island of bush-hammered Grigio Carnico marble, featuring concealed Gaggenau 400 Series appliances and an adjoining climate-controlled sommelier pantry.',
    image: IMAGES.kitchen,
    highlights: ['8m monolithic marble island', 'Concealed preparatory back-kitchen', 'Integrated glass wine maturation column'],
    materials: ['Grigio Carnico Marble', 'Smoked Eucalyptus veneer', 'Patinated brass']
  },
  {
    id: 'master-suite',
    number: '03',
    title: 'BELVEDERE MASTER SUITE',
    subtitle: 'Private Cantilevered Sanctuary',
    dimensions: '94 m² / 1,010 sq ft',
    aspect: 'Unobstructed 270° Sea Panorama',
    description: 'Occupying the entire western upper cantilever, the master retreat opens onto a private suspended solarium where sunrise and sunset trace the curvature of the Amalfi cliffs.',
    image: IMAGES.masterSuite,
    highlights: ['Private 45 m² wrap-around sunrise terrace', 'Dual bespoke walk-in dressing galleries', 'Bio-ethanol hearth integrated into headwall'],
    materials: ['Bleached Chevron Walnut', 'Hand-stitched nubuck leather', 'Linen drapery']
  },
  {
    id: 'bathroom',
    number: '04',
    title: 'THE MONOLITHIC BATH',
    subtitle: 'Thermal Spa Sanctuary',
    dimensions: '38 m² / 410 sq ft',
    aspect: 'Cliffside Coastline',
    description: 'Carved from solid blocks of Roman Travertine, featuring an open-air sunken soaking tub oriented directly toward the Positano headland and a rain mist wellness shower.',
    image: IMAGES.bathroom,
    highlights: ['Single-block carved travertine soaking vessel', 'Aromatherapy rain-sky shower', 'Underfloor radiant stone heating'],
    materials: ['Roman Travertine Navona', 'Gunmetal brushed fixtures', 'Frameless fluted glass']
  },
  {
    id: 'terrace',
    number: '05',
    title: 'THE HORIZON LOGGIA',
    subtitle: 'Outdoor Salone & Pergola',
    dimensions: '140 m² / 1,500 sq ft',
    aspect: 'Direct Mediterranean South',
    description: 'Deep cantilevered rooflines provide dappled shade over the open-air dining terrace, anchored by a wood-fired outdoor kitchen and sunken fireside conversation pit.',
    image: IMAGES.terrace,
    highlights: ['Motorized louvered timber bioclimatic pergolas', 'Sunken conversation pit with gas flame ring', 'Integrated outdoor audio & night illumination'],
    materials: ['Thermal Ipe decking', 'Honed basalt stone', 'Weathered zinc accents']
  },
  {
    id: 'pool',
    number: '06',
    title: 'THE INFINITY MIRROR',
    subtitle: '22m Cantilevered Horizon Pool',
    dimensions: '110 m² water surface',
    aspect: 'Endless Tyrrhenian Blue',
    description: 'Suspended over the natural cliff face, the heated saltwater basin reflects the sky by day and glows with fiber-optic underwater constellation points at dusk.',
    image: IMAGES.pool,
    highlights: ['Zero-edge spillover creating a waterfall cascade', 'Underwater sound transducer system', 'Integrated submerged titanium sunloungers'],
    materials: ['Deep ocean-green quartz mosaic', 'Flamed basalt perimeter', 'Seamless glass balustrades']
  }
];

export const MATERIALS_SPECIMENS: MaterialSpecimen[] = [
  {
    id: 'travertine',
    name: 'ROMAN TRAVERTINE NAVONA',
    origin: 'Tivoli Quarries, Lazio, Italy',
    application: 'Seamless monolithic interior flooring, exterior loggias, bathroom vessels',
    description: 'Unfilled, cross-cut travertine treated with an invisible micro-crystalline sealer, providing a velvety tactile softness that warms under bare feet while preserving the volcanic porous soul of antiquity.',
    textureImage: IMAGES.travertineTexture,
    accentQuote: 'A material that does not age, but deepens its conversation with time and salt air.'
  },
  {
    id: 'walnut',
    name: 'FUMED CANALETTO WALNUT',
    origin: 'Northern Veneto Forest Reserve',
    application: 'Architectural joinery, acoustic wall paneling, custom master suite furnishings',
    description: 'Subjected to a slow natural smoking process to draw deep espresso undertones from the natural sap, finished exclusively with organic beeswax to maintain a matte, breathable organic warmth.',
    textureImage: IMAGES.walnutTexture,
    accentQuote: 'The acoustic warmth of dark wood balances the crisp openness of coastal light.'
  },
  {
    id: 'stone',
    name: 'AMALFI LIMESTONE & BASALT',
    origin: 'Locally quarried cliffside strata',
    application: 'Dry-stacked structural retaining walls, foundation footings, fireplace hearths',
    description: 'Hand-chiseled by third-generation Campanian stonemasons to mirror the wild geology of the cliffs, seamlessly anchoring the contemporary concrete structure to its ancestral bedrock.',
    textureImage: IMAGES.stoneTexture,
    accentQuote: 'The house does not sit upon the rock; it emerges as its natural architectural crest.'
  },
  {
    id: 'metal',
    name: 'BRUSHED GUNMETAL BRONZE',
    origin: 'Artisanal Foundry, Milan',
    application: 'Custom fenestration profiles, bespoke door hardware, luminaire housings',
    description: 'Hand-waxed architectural bronze with a deep living patina that gently registers the coastal marine microclimate, evolving from warm charcoal to subtle burnished gold over decades.',
    textureImage: IMAGES.metalTexture,
    accentQuote: 'A tactile weight in every touchpoint, engineered with watchmaker precision.'
  }
];

export const FLOOR_PLAN_AREAS: FloorPlanArea[] = [
  {
    id: 'fp-1',
    number: '01',
    name: 'Private Arrival Court & Funicular',
    level: 'Upper Belvedere',
    area: '75 m²',
    coords: { x: 18, y: 32 },
    description: 'Gated motor court with private cliffside glass funicular terminal and subterranean vehicle elevator.',
    features: ['Secure biometric portal', 'Fountain court with olive trees', 'Direct elevator access'],
    image: IMAGES.arrival
  },
  {
    id: 'fp-2',
    number: '02',
    name: 'Belvedere Master Suite',
    level: 'Upper Belvedere',
    area: '94 m²',
    coords: { x: 74, y: 28 },
    description: 'Expansive private master sanctuary featuring double walk-in galleries, fireplace, and horizon terrace.',
    features: ['Panoramic 270° sea views', 'Private sunrise terrace', 'Spa ensuite with carved tub'],
    image: IMAGES.masterSuite
  },
  {
    id: 'fp-3',
    number: '03',
    name: 'Guest Belvedere Suites (3 & 4)',
    level: 'Upper Belvedere',
    area: '110 m²',
    coords: { x: 45, y: 24 },
    description: 'Two autonomous en-suite guest quarters with private ocean loggias and acoustically decoupled walls.',
    features: ['Dedicated en-suite travertine baths', 'Private loggias', 'Integrated custom wardrobes'],
    image: IMAGES.residenceExterior
  },
  {
    id: 'fp-4',
    number: '04',
    name: 'The Great Salon & Dining Gallery',
    level: 'Lower Horizon Deck',
    area: '142 m²',
    coords: { x: 50, y: 64 },
    description: 'Triple-aspect living pavilion with 4.2m sliding glazed facades that disappear into concealed wall pockets.',
    features: ['Flush indoor-outdoor floor transition', 'Suspended bronze hearth', 'Formal dining for 16'],
    image: IMAGES.livingRoom
  },
  {
    id: 'fp-5',
    number: '05',
    name: 'Chef & Sommelier Kitchens',
    level: 'Lower Horizon Deck',
    area: '64 m²',
    coords: { x: 26, y: 58 },
    description: 'Dual culinary layout with monolithic Grigio Carnico marble island and concealed secondary prep suite.',
    features: ['Gaggenau 400 Series suite', 'Wine maturation gallery', 'Direct herb garden connection'],
    image: IMAGES.kitchen
  },
  {
    id: 'fp-6',
    number: '06',
    name: 'Cantilevered Horizon Loggia',
    level: 'Lower Horizon Deck',
    area: '140 m²',
    coords: { x: 72, y: 72 },
    description: 'Covered outdoor living room with wood-burning pizza kiln, sunken conversation lounge, and fire pit.',
    features: ['Bioclimatic louvers', 'Sunken fire pit', 'Full alfresco bar'],
    image: IMAGES.terrace
  },
  {
    id: 'fp-7',
    number: '07',
    name: '22m Vanishing-Edge Infinity Pool',
    level: 'Lower Horizon Deck',
    area: '110 m²',
    coords: { x: 52, y: 88 },
    description: 'Suspended over the Amalfi precipice with direct water spillover into the natural landscape below.',
    features: ['Heated saltwater system', 'Submerged loungers', 'Integrated underwater sound'],
    image: IMAGES.pool
  }
];

export const LOCATION_POINTS: LocationPoint[] = [
  {
    id: 'loc-positano',
    name: 'Positano Marina',
    travelTime: '18 MIN',
    mode: 'By Private Riva Tender / 25 Min Car',
    distance: '9.2 km',
    description: 'Vibrant cliffside village with Michelin-starred dining, luxury boutiques, and deep-water anchorage.',
    tag: 'Culture & Dining'
  },
  {
    id: 'loc-amalfi',
    name: 'Amalfi Historic Port',
    travelTime: '24 MIN',
    mode: 'Scenic Coastal Road',
    distance: '14.5 km',
    description: 'Historic maritime republic featuring 9th-century Duomo, artisan paper mills, and superyacht berths.',
    tag: 'Heritage & Marina'
  },
  {
    id: 'loc-ravello',
    name: 'Ravello Hilltop',
    travelTime: '31 MIN',
    mode: 'Private Chauffeur',
    distance: '19.8 km',
    description: 'Romantic clifftop sanctuary renowned for Villa Cimbrone, Wagner concert festivals, and botanical gardens.',
    tag: 'Music & Panorama'
  },
  {
    id: 'loc-capri',
    name: 'Capri Island (Marina Piccola)',
    travelTime: '35 MIN',
    mode: 'Private Motor Yacht',
    distance: '16.4 Nautical Miles',
    description: 'Direct crossing across the Gulf of Salerno to the iconic Faraglioni rocks and luxury beach clubs.',
    tag: 'Island Access'
  },
  {
    id: 'loc-naples',
    name: 'Naples Capodichino Airport',
    travelTime: '1 HR 25 MIN',
    mode: 'Private Chauffeur / 20 Min Heli',
    distance: '62 km',
    description: 'International private aviation terminal with customs clearance and 24-hour executive handling.',
    tag: 'Aviation Gateway'
  }
];

export const SPATIAL_WALKTHROUGH: SpatialWalkthroughStep[] = [
  {
    step: 1,
    phase: 'ARRIVAL',
    title: 'THE CLIFFSIDE THRESHOLD',
    subtitle: 'Ascent Through Ancient Terraces',
    copy: 'A private switchback road carved into limestone leads through century-old lemon orchards, terminating at a discreet stone gatehouse that guards the private promontory.',
    image: IMAGES.arrival,
    elevation: '210m Above Sea Level'
  },
  {
    step: 2,
    phase: 'ENTRANCE',
    title: 'THE REFLECTIVE ATRIUM',
    subtitle: 'Sound of Moving Water & Stone',
    copy: 'Crossing a quiet bridge over a shallow reflecting pool, one enters a double-height rotunda of hand-chiselled local stone that frames the first vertical slice of the Mediterranean.',
    image: IMAGES.residenceExterior,
    elevation: 'Level 02 — Main Entry'
  },
  {
    step: 3,
    phase: 'THE SALONE',
    title: 'THE SUSPENDED GREAT ROOM',
    subtitle: 'Total Transparency to the Horizon',
    copy: 'Stepping down into the main living pavilion, the boundaries of the house dissolve completely. Travertine underfoot extends seamlessly onto the outdoor terrace with zero thresholds.',
    image: IMAGES.livingRoom,
    elevation: 'Level 01 — Horizon Deck'
  },
  {
    step: 4,
    phase: 'TERRACE',
    title: 'THE MONOLITHIC LOGGIA',
    subtitle: 'Open-Air Mediterranean Living',
    copy: 'Under deep cantilevered eaves, the outdoor salon offers shelter from the midday sun while catching the gentle upward thermal breezes from the sea below.',
    image: IMAGES.terrace,
    elevation: 'Level 01 — Alfresco Living'
  },
  {
    step: 5,
    phase: 'HORIZON POOL',
    title: 'THE MIRROR BASIN',
    subtitle: 'Suspended Between Sky & Sea',
    copy: 'The 22-meter infinity pool extends dramatically over the cliff edge. Swimming toward the horizon gives the sensation of floating freely in the Mediterranean sky.',
    image: IMAGES.pool,
    elevation: 'Level 01 — Horizon Edge'
  },
  {
    step: 6,
    phase: 'THE HORIZON',
    title: 'THE ENDLESS BLUE',
    subtitle: 'Unobstructed 270° Tyrrhenian Panorama',
    copy: 'From dawn light washing over the Faraglioni in the west to the golden glow setting behind Positano, Casa Aurelia lives in continuous harmony with the tides of light.',
    image: IMAGES.sunsetAmalfi,
    elevation: 'Panoramic Aspect'
  }
];
