'use client';

import React from 'react';
import { useSortTable } from '@/hooks/useSortTable';

export const TokenTableHeader: React.FC = () => {
  const { filters, handleSort } = useSortTable();

  const HeaderCell: React.FC<{
    label: string;
    sortKey?: typeof filters.sortBy;
  }> = ({ label, sortKey }) => {
    const isActive = sortKey && filters.sortBy === sortKey;
    const icon = isActive ? (filters.sortOrder === 'desc' ? '↓' : '↑') : '';

    return (
      <th
        className={`px-3 py-2 text-left text-xs font-medium text-gray-400 uppercase tracking-wider ${
          sortKey ? 'cursor-pointer hover:text-white' : ''
        }`}
        onClick={() => sortKey && handleSort(sortKey)}
      >
        <div className="flex items-center gap-1">
          <span>{label}</span>
          {sortKey && <span className={isActive ? 'text-blue-500' : 'text-gray-600'}>{icon || '⇅'}</span>}
        </div>
      </th>
    );
  };

  return (
    <thead className="bg-gray-900/50 sticky top-0 z-10">
      <tr>
        <HeaderCell label="#" />
        <HeaderCell label="Name" sortKey="name" />
        <HeaderCell label="Price" sortKey="price" />
        <HeaderCell label="24h %" sortKey="change24h" />
        <HeaderCell label="Chart" />
      </tr>
    </thead>
  );
};
