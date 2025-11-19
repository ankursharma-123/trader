'use client';

import React from 'react';
import { Token } from '@/types/token';
import { formatCurrency } from '@/utils/formatters';
import { SparklineChart } from '@/components/ui/SparklineChart';

interface TokenRowProps {
  token: Token;
  index: number;
}

export const TokenRow: React.FC<TokenRowProps> = ({ token, index }) => {
  const changeColor = token.change24h >= 0 ? '#22c55e' : '#ef4444';
  const changeBgColor = token.change24h >= 0 ? 'bg-green-500/10' : 'bg-red-500/10';
  const changeTextColor = token.change24h >= 0 ? 'text-green-500' : 'text-red-500';

  return (
    <tr className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
      <td className="px-3 py-3 text-gray-400 text-sm">{index + 1}</td>
      
      <td className="px-3 py-3">
        <div className="flex items-center gap-2">
          <img 
            src={token.image} 
            alt={token.name} 
            className="w-6 h-6 rounded-full"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/24';
            }}
          />
          <div>
            <div className="font-medium text-white text-sm">{token.name}</div>
            <div className="text-xs text-gray-400">{token.symbol}</div>
          </div>
        </div>
      </td>
      
      <td className="px-3 py-3 text-white font-medium text-sm">
        {formatCurrency(token.price)}
      </td>
      
      <td className="px-3 py-3">
        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${changeBgColor} ${changeTextColor}`}>
          {token.change24h >= 0 ? '↑' : '↓'} {Math.abs(token.change24h).toFixed(2)}%
        </span>
      </td>
      
      <td className="px-3 py-3">
        {token.sparkline && token.sparkline.length > 0 ? (
          <SparklineChart 
            data={token.sparkline.slice(-24)} 
            color={changeColor}
            width={80}
            height={30}
          />
        ) : (
          <div className="w-[80px] h-[30px]" />
        )}
      </td>
    </tr>
  );
};
