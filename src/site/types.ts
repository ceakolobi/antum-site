export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  benefits: string[];
  priceCents: number;
  priceLabel: string;
  billingCycle: string;
  trialDays: number;
  autoAsaas: boolean;
  active: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface PortfolioProject {
  id: string;
  name: string;
  segment: string;
  summary: string;
  resultMetric: string;
  imageUrl: string;
  liveUrl: string;
  featured: boolean;
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
}
