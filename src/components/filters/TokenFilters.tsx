'use client';

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { setFilters } from '@/store/slices/tokenSlice';

export const TokenFilters: React.FC = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state: RootState) => state.tokens.filters);
  const tokens = useSelector((state: RootState) => state.tokens.tokens);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setFilters({ search: e.target.value }));
  };

  const totalMarketCap = tokens.reduce((sum, token) => sum + token.marketCap, 0);
  const totalVolume = tokens.reduce((sum, token) => sum + token.volume24h, 0);

  // Count by category
  const newPairsCount = tokens.filter(t => t.category === 'new-pairs').length;
  const finalStretchCount = tokens.filter(t => t.category === 'final-stretch').length;
  const migratedCount = tokens.filter(t => t.category === 'migrated').length;

  const formatBigNumber = (num: number) => {
    if (num >= 1e12) return `$${(num / 1e12).toFixed(2)}T`;
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    return `$${num.toFixed(0)}`;
  };

  return (
    <div className="mb-6">
      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-400 mb-1">Total Market Cap</div>
          <div className="text-2xl font-bold text-white">{formatBigNumber(totalMarketCap)}</div>
        </div>
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-400 mb-1">24h Volume</div>
          <div className="text-2xl font-bold text-white">{formatBigNumber(totalVolume)}</div>
        </div>
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-400 mb-1">Total Coins</div>
          <div className="text-2xl font-bold text-white">{tokens.length}</div>
        </div>
      </div>

      {/* Category Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="bg-gradient-to-br from-blue-600/20 to-blue-900/20 border border-blue-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">🚀</span>
            <div className="text-sm text-blue-300">New Pairs</div>
          </div>
          <div className="text-2xl font-bold text-white">{newPairsCount}</div>
        </div>
        <div className="bg-gradient-to-br from-orange-600/20 to-red-900/20 border border-orange-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">🔥</span>
            <div className="text-sm text-orange-300">Final Stretch</div>
          </div>
          <div className="text-2xl font-bold text-white">{finalStretchCount}</div>
        </div>
        <div className="bg-gradient-to-br from-green-600/20 to-emerald-900/20 border border-green-500/30 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">💎</span>
            <div className="text-sm text-green-300">Migrated</div>
          </div>
          <div className="text-2xl font-bold text-white">{migratedCount}</div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
        <div className="relative">
          <input
            type="text"
            value={filters.search}
            onChange={handleSearchChange}
            placeholder="Search tokens by name or symbol..."
            className="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg px-4 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <svg 
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
    </div>
  );
};
