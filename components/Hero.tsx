'use client';

import { useConnect } from 'wagmi';
import { RocketLaunchIcon, ShieldCheckIcon, TrophyIcon } from '@heroicons/react/24/outline';

export function Hero() {
  const { connect, connectors } = useConnect();

  const handleConnect = () => {
    if (connectors.length > 0) {
      connect({ connector: connectors[0] });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center">
        <h2 className="text-5xl font-bold text-white mb-6">
          Master Trading Strategies Risk-Free
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Practice trading, compete in 1v1 duels, and join tournaments on Abstract Testnet. 
          No real money required - just pure skill and strategy.
        </p>
        
        <button
          onClick={handleConnect}
          className="bg-green-500 text-white px-8 py-4 rounded-lg hover:bg-green-600 transition-colors text-lg font-semibold shadow-lg"
        >
          Get Started Now
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <RocketLaunchIcon className="w-12 h-12 text-green-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold text-white mb-3">Paper Trading</h3>
            <p className="text-gray-300">
              Practice with virtual assets and build confidence without financial risk
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <ShieldCheckIcon className="w-12 h-12 text-blue-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold text-white mb-3">1v1 Duels</h3>
            <p className="text-gray-300">
              Challenge friends to trading competitions with testnet token wagers
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <TrophyIcon className="w-12 h-12 text-yellow-500 mb-4 mx-auto" />
            <h3 className="text-xl font-bold text-white mb-3">Tournaments</h3>
            <p className="text-gray-300">
              Compete in group battles and climb leaderboards for prizes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
