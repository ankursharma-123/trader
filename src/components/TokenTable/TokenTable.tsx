'use client';

import React from 'react';
import { useTokenData } from '@/hooks/useTokenData';
import { TokenTableHeader } from './TokenTableHeader';
import { TokenRow } from './TokenRow';
import { TokenTableSkeleton } from './TokenTableSkeleton';

export const TokenTable: React.FC = () => {
  const { tokens, loading, error } = useTokenData();

  if (error) {
    return (
      <div className="bg-red-900/20 border border-red-500/50 rounded-lg p-4">
        <p className="text-red-400">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900/50 rounded-lg overflow-hidden border border-gray-800">
      {loading && tokens.length === 0 ? (
        <TokenTableSkeleton />
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <TokenTableHeader />
            <tbody className="divide-y divide-gray-800">
              {tokens.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-gray-400">
                    No tokens found
                  </td>
                </tr>
              ) : (
                tokens.map((token, index) => (
                  <TokenRow key={token.id} token={token} index={index} />
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
