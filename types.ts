
export interface Service {
  id: string;
  title: string;
  description: string;
  priceRange: string;
  image: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface QuoteData {
  boatType: 'leisure' | 'fishing' | 'yacht';
  length: number;
  services: string[];
}
