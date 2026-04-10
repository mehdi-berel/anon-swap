import { useState, useEffect } from 'react';

interface TokenPriceData {
  price: number;
  change24h: number;
  loading: boolean;
  error: string | null;
}

export function useTokenPrice(tokenId: string | null): TokenPriceData {
  const [data, setData] = useState<TokenPriceData>({
    price: 0,
    change24h: 0,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!tokenId) {
      setData({ price: 0, change24h: 0, loading: false, error: null });
      return;
    }

    const fetchPrice = async () => {
      setData(prev => ({ ...prev, loading: true, error: null }));
      
      try {
        const response = await fetch(`/api/coincap?id=${tokenId}`);
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to fetch price');
        }
        
        const result = await response.json();
        const asset = result.data;
        
        setData({
          price: parseFloat(asset.priceUsd) || 0,
          change24h: parseFloat(asset.changePercent24Hr) || 0,
          loading: false,
          error: null,
        });
      } catch (err) {
        setData(prev => ({
          ...prev,
          loading: false,
          error: err instanceof Error ? err.message : 'Failed to fetch price',
        }));
      }
    };

    fetchPrice();
    const interval = setInterval(fetchPrice, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [tokenId]);

  return data;
}
