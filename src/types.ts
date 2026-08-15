export interface PropertySpec {
  label: string;
  value: string;
  detail?: string;
  category: 'primary' | 'dimension' | 'systems' | 'grounds';
}

export interface RoomItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  dimensions: string;
  description: string;
  image: string;
  aspect: string;
  highlights: string[];
  materials: string[];
}

export interface MaterialSpecimen {
  id: string;
  name: string;
  origin: string;
  application: string;
  description: string;
  textureImage: string;
  accentQuote?: string;
}

export interface FloorPlanArea {
  id: string;
  number: string;
  name: string;
  level: 'Upper Belvedere' | 'Lower Horizon Deck';
  area: string;
  coords: { x: number; y: number }; // percentage on SVG
  description: string;
  features: string[];
  image: string;
}

export interface LocationPoint {
  id: string;
  name: string;
  travelTime: string;
  mode: string;
  distance: string;
  description: string;
  tag: string;
}

export interface SpatialWalkthroughStep {
  step: number;
  phase: string;
  title: string;
  subtitle: string;
  copy: string;
  image: string;
  elevation: string;
}
