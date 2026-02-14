'use client';

import { useState } from 'react';
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/outline';

interface Asset {
  symbol: string;
  name: string;
  price: number;
  change24h: number;
}

export function TradingInterface() {
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [quantity, setQuantity] = useState('');

  const assets: Asset[] = [
    { symbol: 'ETH', name: 'Ethereum', price: 2000, change24h: 5.2 },
    { symbol: 'BTC', name: 'Bitcoin', price: 45000, change24h: -2.1 },
    { symbol: 'SOL', name: 'Solana', price: 100, change24h: 8.5 },
    { symbol: 'MATIC', name: 'Polygon', price: 0.85, change24h: 3.2 },
  ];

  const handleTrade = () => {
    if (!selectedAsset || !quantity) return;
    
    alert(`${tradeType.toUpperCase()} ${quantity} ${selectedAsset.symbol} at $${selectedAsset.price}`);
    setQuantity('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-gray-800 rounded-lg border border-gray-700 p-6">
        <h3 className="text-xl font-bold text-white mb-6">Available Assets</h3>
        
        <div className="space-y-3">
          {assets.map((asset) => (
            <button
              key={asset.symbol}
              onClick={() => setSelectedAsset(asset)}
              className={`w-full p-4 rounded-lg border transition-colors ${
                selectedAsset?.symbol === asset.symbol
                  ? 'border-green-500 bg-gray-700'
                  : 'border-gray-700 bg-gray-900 hover:bg-gray-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="text-left">
                  <p className="text-white font-bold text-lg">{asset.symbol}</p>
                  <p className="text-gray-400 text-sm">{asset.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-bold text-lg">${asset.price.toLocaleString()}</p>
                  <div className={`flex items-center gap-1 justify-end ${
                    asset.change24h >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {asset.change24h >= 0 ? (
                      <ArrowUpIcon className="w-4 h-4" />
                    ) : (
                      <ArrowDownIcon className="w-4 h-4" />
                    )}
                    <span className="text-sm font-semibold">
                      {Math.abs(asset.change24h)}%
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
        <h3 className="text-xl font-bold text-white mb-6">Place Order</h3>

        {selectedAsset ? (
          <div className="space-y-4">
            <div>
              <p className="text-gray-400 text-sm mb-2">Selected Asset</p>
              <p className="text-white font-bold text-lg">{selectedAsset.symbol}</p>
              <p className="text-gray-300">${selectedAsset.price.toLocaleString()}</p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setTradeType('buy')}
                className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                  tradeType === 'buy'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Buy
              </button>
              <button
                onClick={() => setTradeType('sell')}
                className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                  tradeType === 'sell'
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Sell
              </button>
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Quantity</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="0.00"
                className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500"
              />
            </div>

            {quantity && (
              <div className="bg-gray-900 p-4 rounded-lg">
                <p className="text-gray-400 text-sm mb-1">Total</p>
                <p className="text-white font-bold text-xl">
                  ${(parseFloat(quantity) * selectedAsset.price).toLocaleString()}
                </p>
              </div>
            )}

            <button
              onClick={handleTrade}
              disabled={!quantity}
              className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                quantity
                  ? tradeType === 'buy'
                    ? 'bg-green-500 text-white hover:bg-green-600'
                    : 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              {tradeType === 'buy' ? 'Buy' : 'Sell'} {selectedAsset.symbol}
            </button>
          </div>
        ) : (
          <p className="text-gray-400 text-center py-8">
            Select an asset to start trading
          </p>
        )}
      </div>
    </div>
  );
}
