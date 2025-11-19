import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { setFilters } from '@/store/slices/tokenSlice';
import { TokenFilter } from '@/types/token';

export const useSortTable = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state: RootState) => state.tokens.filters);

  const handleSort = (sortBy: TokenFilter['sortBy']) => {
    const sortOrder = filters.sortBy === sortBy && filters.sortOrder === 'desc' ? 'asc' : 'desc';
    dispatch(setFilters({ sortBy, sortOrder }));
  };

  return { filters, handleSort };
};
