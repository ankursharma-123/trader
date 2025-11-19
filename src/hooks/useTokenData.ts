import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { fetchTokens } from '@/services/api';
import { setTokens, setLoading, setError } from '@/store/slices/tokenSlice';
import { UPDATE_INTERVAL } from '@/utils/constants';

export const useTokenData = () => {
  const dispatch = useDispatch();
  const { tokens, loading, error, filters } = useSelector((state: RootState) => state.tokens);

  useEffect(() => {
    const loadTokens = async () => {
      dispatch(setLoading(true));
      try {
        const data = await fetchTokens();
        dispatch(setTokens(data));
      } catch (err) {
        dispatch(setError(err instanceof Error ? err.message : 'Failed to load tokens'));
      }
    };

    loadTokens();
    const interval = setInterval(loadTokens, UPDATE_INTERVAL);

    return () => clearInterval(interval);
  }, [dispatch]);

  const filteredTokens = tokens
    .filter(token => {
      if (filters.search && !token.name.toLowerCase().includes(filters.search.toLowerCase()) &&
          !token.symbol.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      if (filters.minPrice && token.price < filters.minPrice) return false;
      if (filters.maxPrice && token.price > filters.maxPrice) return false;
      if (filters.minVolume && token.volume24h < filters.minVolume) return false;
      return true;
    })
    .sort((a, b) => {
      const sortValue = filters.sortOrder === 'asc' ? 1 : -1;
      return (a[filters.sortBy] - b[filters.sortBy]) * sortValue;
    });

  return { tokens: filteredTokens, loading, error };
};
