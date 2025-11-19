export interface Token {
  id: string;
  name: string;
  symbol: string;
  image: string;
  price: number;
  change24h: number;
  volume24h: number;
  marketCap: number;
  high24h: number;
  low24h: number;
  priceChange24h: number;
  ath: number;
  athChangePercentage: number;
  lastUpdate: number;
  sparkline?: number[];
  category?: 'new-pairs' | 'final-stretch' | 'migrated';
}

export interface TokenFilter {
  search: string;
  minPrice?: number;
  maxPrice?: number;
  minVolume?: number;
  sortBy: 'name' | 'price' | 'change24h' | 'volume24h' | 'marketCap';
  sortOrder: 'asc' | 'desc';
  category?: 'new-pairs' | 'final-stretch' | 'migrated' | 'all';
}

export interface TokenCategory {
  id: 'new-pairs' | 'final-stretch' | 'migrated';
  label: string;
  description: string;
  color: string;
}
