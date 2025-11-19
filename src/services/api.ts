import { Token } from '@/types/token';
import { API_URL } from '@/utils/constants';

// Helper function to categorize tokens based on market data
const categorizeToken = (coin: any, index: number): 'new-pairs' | 'final-stretch' | 'migrated' => {
  const marketCapRank = coin.market_cap_rank || 999;
  const athChange = Math.abs(coin.ath_change_percentage || 0);
  
  // Distribute evenly across categories based on index for demo
  // New Pairs: Lower ranked coins (rank > 50)
  if (marketCapRank > 50) {
    return 'new-pairs';
  }
  
  // Final Stretch: Mid ranked (20-50)
  if (marketCapRank > 20 && marketCapRank <= 50) {
    return 'final-stretch';
  }
  
  // Migrated: Top ranked (1-20)
  return 'migrated';
};

export const fetchTokens = async (): Promise<Token[]> => {
  try {
    const response = await fetch(
      `${API_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=true&price_change_percentage=24h`
    );
    if (!response.ok) {
      throw new Error('Failed to fetch tokens');
    }
    const data = await response.json();
    
    return data.map((coin: any, index: number) => ({
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol.toUpperCase(),
      image: coin.image,
      price: coin.current_price,
      change24h: coin.price_change_percentage_24h || 0,
      volume24h: coin.total_volume,
      marketCap: coin.market_cap,
      high24h: coin.high_24h,
      low24h: coin.low_24h,
      priceChange24h: coin.price_change_24h,
      ath: coin.ath,
      athChangePercentage: coin.ath_change_percentage,
      lastUpdate: Date.now(),
      sparkline: coin.sparkline_in_7d?.price || [],
      category: categorizeToken(coin, index),
    }));
  } catch (error) {
    console.error('Error fetching tokens:', error);
    throw error;
  }
};

export const fetchTokenById = async (id: string): Promise<Token> => {
  try {
    const response = await fetch(`${API_URL}/coins/${id}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch token ${id}`);
    }
    const coin = await response.json();
    
    return {
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol.toUpperCase(),
      image: coin.image?.large || '',
      price: coin.market_data.current_price.usd,
      change24h: coin.market_data.price_change_percentage_24h || 0,
      volume24h: coin.market_data.total_volume.usd,
      marketCap: coin.market_data.market_cap.usd,
      high24h: coin.market_data.high_24h.usd,
      low24h: coin.market_data.low_24h.usd,
      priceChange24h: coin.market_data.price_change_24h,
      ath: coin.market_data.ath.usd,
      athChangePercentage: coin.market_data.ath_change_percentage.usd,
      lastUpdate: Date.now(),
    };
  } catch (error) {
    console.error(`Error fetching token ${id}:`, error);
    throw error;
  }
};
