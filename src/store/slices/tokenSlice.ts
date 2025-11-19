import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Token, TokenFilter } from '@/types/token';

interface TokenState {
  tokens: Token[];
  loading: boolean;
  error: string | null;
  filters: TokenFilter;
  connected: boolean;
}

const initialState: TokenState = {
  tokens: [],
  loading: false,
  error: null,
  filters: {
    search: '',
    sortBy: 'marketCap',
    sortOrder: 'desc',
    category: 'all',
  },
  connected: false,
};

const tokenSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      state.tokens = action.payload;
      state.loading = false;
      state.error = null;
    },
    updateToken: (state, action: PayloadAction<Token>) => {
      const index = state.tokens.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.tokens[index] = action.payload;
      } else {
        state.tokens.push(action.payload);
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.loading = false;
    },
    setFilters: (state, action: PayloadAction<Partial<TokenFilter>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setConnected: (state, action: PayloadAction<boolean>) => {
      state.connected = action.payload;
    },
  },
});

export const {
  setTokens,
  updateToken,
  setLoading,
  setError,
  setFilters,
  setConnected,
} = tokenSlice.actions;

export default tokenSlice.reducer;
