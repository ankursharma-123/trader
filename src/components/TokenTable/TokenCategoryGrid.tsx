'use client';

import React, { useState, useEffect } from 'react';
import { formatLargeNumber } from '@/utils/formatters';
import { generateDummyTokens, categorizeDummyTokens } from '@/utils/dummyData';
import { Tooltip } from '@/components/ui/TooltipNew';
import { Popover } from '@/components/ui/PopoverNew';
import { Modal } from '@/components/ui/ModalNew';

interface CategorySectionProps {
  title: string;
  tokens: any[];
  categoryId: string;
  sortBy: string;
  onSortChange: (sortBy: string) => void;
}

const CategorySection: React.FC<CategorySectionProps> = ({ 
  title, 
  tokens,
  categoryId,
  sortBy,
  onSortChange
}) => {
  return (
    <div className="flex-1 min-w-0 bg-[#0a0a0a]">
      {/* Category Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-800">
        <h3 className="text-white font-semibold text-base">{title}</h3>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <Tooltip content="Lightning sort">
            <span className="cursor-pointer hover:text-white">⚡ 0</span>
          </Tooltip>
          
          <Popover
            trigger={<span className="text-blue-500 cursor-pointer hover:text-blue-400">≡</span>}
          >
            <div className="text-white">
              <div className="text-sm font-semibold mb-2">Sort Options</div>
              <button 
                onClick={() => onSortChange('time')}
                className="block w-full text-left px-2 py-1 hover:bg-gray-700 rounded text-xs"
              >
                By Time
              </button>
              <button 
                onClick={() => onSortChange('price')}
                className="block w-full text-left px-2 py-1 hover:bg-gray-700 rounded text-xs"
              >
                By Price
              </button>
              <button 
                onClick={() => onSortChange('change')}
                className="block w-full text-left px-2 py-1 hover:bg-gray-700 rounded text-xs"
              >
                By Change %
              </button>
            </div>
          </Popover>
          
          <span className="text-blue-500">P1</span>
          <span>P2</span>
          <span>P3</span>
          <Tooltip content="Settings">
            <span className="cursor-pointer hover:text-white">⚙</span>
          </Tooltip>
        </div>
      </div>

      {/* Token List */}
      <div className="overflow-y-auto" style={{ maxHeight: 'calc(100vh - 200px)' }}>
        {tokens.length === 0 ? (
          <div className="px-4 py-12 text-center text-gray-500 text-sm">
            No tokens in this category
          </div>
        ) : (
          <div className="divide-y divide-gray-800">
            {tokens.map((token) => (
              <TokenCard key={token.id} token={token} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const TokenCard: React.FC<{ token: any }> = ({ token }) => {
  const [animating, setAnimating] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const isPositive = token.change24h >= 0;
  const changeColor = isPositive ? 'text-green-500' : 'text-red-500';

  // Random animation effect
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setAnimating(true);
        setTimeout(() => setAnimating(false), 500);
      }
    }, 2000 + Math.random() * 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div 
        className={`px-3 py-3 hover:bg-gray-800/30 transition-all duration-300 cursor-pointer ${
          animating ? 'bg-blue-900/10 border-l-2 border-l-blue-500' : ''
        }`}
        onClick={() => setShowModal(true)}
      >
        <div className="flex items-start gap-3">
          {/* Token Image */}
          <div className="relative flex-shrink-0">
            <img 
              src={token.image} 
              alt={token.name}
              className="w-16 h-16 rounded-lg border border-gray-700 object-cover hover:scale-105 transition-transform"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/64';
              }}
            />
            <Tooltip content="Live trading">
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-[#0a0a0a] animate-pulse"></div>
            </Tooltip>
          </div>

          {/* Token Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-1">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-white font-semibold text-sm truncate hover:text-blue-400 transition-colors">
                    {token.symbol}
                  </h4>
                  <span className="text-gray-500 text-xs truncate max-w-[120px]">{token.name}</span>
                  <Tooltip content="Copy address">
                    <span className="text-gray-600 cursor-pointer hover:text-gray-400 transition-colors">📋</span>
                  </Tooltip>
                </div>
                <div className="flex items-center gap-2 mt-1 text-xs flex-wrap">
                  <Tooltip content={`Last update: ${token.time}s ago`}>
                    <span className={`${isPositive ? 'text-green-500' : 'text-orange-500'}`}>
                      {token.time}s
                    </span>
                  </Tooltip>
                  <Tooltip content="View on explorer">
                    <span className="text-gray-600 cursor-pointer hover:text-gray-400 transition-colors">🔗</span>
                  </Tooltip>
                  <Tooltip content="Search">
                    <span className="text-gray-600 cursor-pointer hover:text-gray-400 transition-colors">🔍</span>
                  </Tooltip>
                  <span className="text-gray-500">{token.users} users</span>
                  <span className="text-gray-500">{token.likes} likes</span>
                  <span className="text-gray-500">{token.comments} comments</span>
                  <span className="text-gray-500">⭐ {token.stars}</span>
                </div>
              </div>

              <div className="text-right ml-2 flex-shrink-0">
                <Tooltip content="Market Capitalization">
                  <div className="text-blue-400 text-xs whitespace-nowrap">
                    MC {formatLargeNumber(token.marketCap)}
                  </div>
                </Tooltip>
                <div className="text-white text-sm font-semibold whitespace-nowrap">
                  V ${token.price}
                </div>
              </div>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-3 mt-2 text-xs flex-wrap">
              <Tooltip content="24h price change">
                <span className={`${changeColor} flex items-center gap-1 font-medium`}>
                  {isPositive ? '📈' : '📉'} {Math.abs(token.change24h)}%
                </span>
              </Tooltip>
              <span className={`${token.percentages.p1 > 0 ? 'text-green-500' : 'text-gray-500'} flex items-center gap-1`}>
                ⭐ {token.percentages.p1}%
              </span>
              <span className={token.percentages.p2 > 0 ? 'text-green-500' : 'text-gray-500'}>
                {token.percentages.p2}%
              </span>
              <span className={token.percentages.p3 > 0 ? 'text-green-500' : 'text-gray-500'}>
                💰 {token.percentages.p3}%
              </span>
              <span className={token.percentages.p4 > 0 ? 'text-green-500' : 'text-gray-500'}>
                📊 {token.percentages.p4}%
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between mt-2">
              <div className="text-xs text-gray-500">
                F ≡ 0 TX {token.transactions}
              </div>
              <Tooltip content="Quick trade">
                <button className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-4 py-1 rounded-md text-xs font-medium flex items-center gap-1 transition-all transform hover:scale-105">
                  ⚡ {token.solAmount} SOL
                </button>
              </Tooltip>
            </div>
          </div>
        </div>
      </div>

      {/* Token Detail Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={`${token.symbol} - ${token.name}`}>
        <div className="text-white space-y-4">
          <div className="flex items-center gap-4">
            <img src={token.image} alt={token.name} className="w-20 h-20 rounded-lg" />
            <div>
              <h3 className="text-xl font-bold">{token.symbol}</h3>
              <p className="text-gray-400">{token.name}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-gray-400">Price</div>
              <div className="text-lg font-semibold">${token.price}</div>
            </div>
            <div>
              <div className="text-gray-400">Market Cap</div>
              <div className="text-lg font-semibold">{formatLargeNumber(token.marketCap)}</div>
            </div>
            <div>
              <div className="text-gray-400">24h Change</div>
              <div className={`text-lg font-semibold ${changeColor}`}>{token.change24h}%</div>
            </div>
            <div>
              <div className="text-gray-400">Transactions</div>
              <div className="text-lg font-semibold">{token.transactions}</div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-800">
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors">
              Trade Now
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export const TokenCategoryGrid: React.FC = () => {
  const [categorizedTokens, setCategorizedTokens] = useState<any>({
    newPairs: [],
    finalStretch: [],
    migrated: [],
  });
  const [sortBy, setSortBy] = useState('time');

  // Initial load and periodic updates
  useEffect(() => {
    const updateTokens = () => {
      const tokens = generateDummyTokens();
      const categorized = categorizeDummyTokens(tokens);
      setCategorizedTokens(categorized);
    };

    updateTokens();
    const interval = setInterval(updateTokens, 5000);
    return () => clearInterval(interval);
  }, []);

  // Simulate random token updates
  useEffect(() => {
    const randomUpdate = () => {
      setCategorizedTokens((prev: any) => {
        const categories = ['newPairs', 'finalStretch', 'migrated'];
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        const tokens = prev[randomCategory];
        
        if (tokens.length === 0) return prev;
        
        const randomIndex = Math.floor(Math.random() * tokens.length);
        const updatedTokens = [...tokens];
        updatedTokens[randomIndex] = {
          ...updatedTokens[randomIndex],
          price: (Math.random() * 10).toFixed(4),
          change24h: parseFloat((Math.random() * 200 - 100).toFixed(0)),
          time: Math.floor(Math.random() * 60) + 1,
        };

        return {
          ...prev,
          [randomCategory]: updatedTokens,
        };
      });
    };

    const interval = setInterval(randomUpdate, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleSortChange = (newSortBy: string) => {
    setSortBy(newSortBy);
  };

  return (
    <div className="flex gap-px bg-gray-800 h-full">
      <CategorySection
        title="New Pairs"
        tokens={categorizedTokens.newPairs}
        categoryId="new-pairs"
        sortBy={sortBy}
        onSortChange={handleSortChange}
      />
      
      <CategorySection
        title="Final Stretch"
        tokens={categorizedTokens.finalStretch}
        categoryId="final-stretch"
        sortBy={sortBy}
        onSortChange={handleSortChange}
      />
      
      <CategorySection
        title="Migrated"
        tokens={categorizedTokens.migrated}
        categoryId="migrated"
        sortBy={sortBy}
        onSortChange={handleSortChange}
      />
    </div>
  );
};
