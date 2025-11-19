'use client';

import { TokenCategoryGrid } from '@/components/TokenTable/TokenCategoryGrid';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

export default function Home() {
  return (
    <ErrorBoundary>
      <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col">
        {/* Top Header */}
        <header className="border-b border-gray-800 bg-[#0a0a0a] px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Left Side */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-cyan-400 text-xl">≡</span>
                <h1 className="text-white font-bold text-lg">Pulse</h1>
                <span className="text-yellow-500">🔷</span>
              </div>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-3 text-sm">
              <button className="text-gray-400 hover:text-white">❓</button>
              <button className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 rounded flex items-center gap-2">
                <span>☰</span>
                <span>Display</span>
                <span>▼</span>
              </button>
              <button className="text-gray-400 hover:text-white">🔖</button>
              <button className="text-gray-400 hover:text-white">⊞</button>
              <button className="text-gray-400 hover:text-white">🔊</button>
              <button className="text-gray-400 hover:text-white">⚙️</button>
              <button className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 rounded flex items-center gap-2">
                <span>📺 1</span>
                <span className="text-green-500">≡ 0</span>
                <span>▼</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex-1 overflow-hidden">
          <TokenCategoryGrid />
        </div>

        {/* Bottom Footer */}
        <footer className="border-t border-gray-800 bg-[#0a0a0a] px-4 py-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <button className="text-blue-500 hover:text-blue-400">⊞ PRESET 1</button>
              <button className="bg-gray-800 px-2 py-1 rounded flex items-center gap-1">
                <span>📺 1</span>
                <span className="text-green-500">≡ 0</span>
                <span>▼</span>
              </button>
              <button className="text-gray-400 hover:text-white">⚙️</button>
              <button className="text-gray-400 hover:text-white flex items-center gap-1">
                <span>👛</span>
                <span>Wallet</span>
              </button>
              <button className="text-gray-400 hover:text-white flex items-center gap-1">
                <span>✕</span>
                <span>Twitter</span>
              </button>
              <button className="text-gray-400 hover:text-white flex items-center gap-1">
                <span>🔍</span>
                <span>Discover</span>
              </button>
              <button className="text-gray-400 hover:text-white flex items-center gap-1">
                <span>📊</span>
                <span>Pulse</span>
              </button>
              <button className="text-gray-400 hover:text-white">PnL</button>
            </div>

            <div className="flex items-center gap-4 text-gray-400">
              <span className="flex items-center gap-1">
                <span className="text-red-500">●●</span>
                <span className="text-yellow-500">$88.8K</span>
              </span>
              <span className="text-blue-400">💎 $2881</span>
              <span className="text-green-500">≡ $130.64</span>
              <span>$53.7K</span>
              <span>📊 00:26</span>
              <span>⌚ 0.0:43</span>
              <span className="flex items-center gap-1">
                <span className="text-green-500 animate-pulse">●</span>
                <span>Connection is stable</span>
              </span>
              <button className="hover:text-white">GLOBAL ▼</button>
              <button className="hover:text-white">☰</button>
              <button className="hover:text-white">🔔</button>
              <button className="hover:text-white">⊙</button>
              <button className="hover:text-white">💬</button>
            </div>
          </div>
        </footer>
      </main>
    </ErrorBoundary>
  );
}
