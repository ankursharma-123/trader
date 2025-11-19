'use client';

import React from 'react';

export const TokenTableSkeleton: React.FC = () => {
  return (
    <div className="animate-pulse">
      <div className="bg-gray-900/50 rounded-lg overflow-hidden border border-gray-800">
        <div className="bg-gray-800 h-12" />
        {[...Array(10)].map((_, index) => (
          <div key={index} className="border-b border-gray-800 p-4">
            <div className="flex items-center gap-4">
              <div className="h-4 bg-gray-700 rounded w-8" />
              <div className="h-8 w-8 bg-gray-700 rounded-full" />
              <div className="h-4 bg-gray-700 rounded w-32" />
              <div className="h-4 bg-gray-700 rounded w-24" />
              <div className="h-4 bg-gray-700 rounded w-16" />
              <div className="h-10 bg-gray-700 rounded w-32" />
              <div className="h-4 bg-gray-700 rounded w-24" />
              <div className="h-4 bg-gray-700 rounded w-24" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
