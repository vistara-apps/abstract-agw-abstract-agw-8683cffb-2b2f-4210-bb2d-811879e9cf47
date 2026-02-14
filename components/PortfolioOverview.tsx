'use client';

import { useState } from 'react';
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline';

interface Trade {
  id: string;
  asset: string;
  type: 'buy' | 'sell';
  quantity: number;
  price: number;
  timestamp: string;
  total: number;
}

export function PortfolioOverview() {
  const [virtualBalance] = useState(10000);
  const [profitLoss] = useState(1250.50);
  const [trades] = useState<Trade[]>([
    {
      id: '1',
      asset: 'ETH',
      type: 'buy',
      quantity: 2.5,
      price: 2000,
      timestamp: '2024-01-15 10:30',
      total: 5000,
    },
    {
      id: '2',
      asset: 'BTC',
      type: 'sell',
      quantity: 0.1,
      price: 45000,
      timestamp: '2024-01-15 14:20',
      total: 4500,
    },
  ]);

  const isProfit = profitLoss >= 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-sm mb-2">Virtual Balance</p>
          <p className="text-3xl font-bold text-white">
            ${virtualBalance.toLocaleString()}
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-sm mb-2">Total P/L</p>
          <div className="flex items-center gap-2">
            <p className={`text-3xl font-bold ${isProfit ? 'text-green-500' : 'text-red-500'}`}>
              {isProfit ? '+' : ''}{profitLoss.toFixed(2)}
            </p>
            {isProfit ? (
              <ArrowTrendingUpIcon className="w-6 h-6 text-green-500" />
            ) : (
              <ArrowTrendingDownIcon className="w-6 h-6 text-red-500" />
            )}
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
          <p className="text-gray-400 text-sm mb-2">ROI</p>
          <p className={`text-3xl font-bold ${isProfit ? 'text-green-500' : 'text-red-500'}`}>
            {((profitLoss / virtualBalance) * 100).toFixed(2)}%
          </p>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-700">
          <h3 className="text-xl font-bold text-white">Recent Trades</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Asset</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Quantity</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Price</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Total</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {trades.map((trade) => (
                <tr key={trade.id} className="hover:bg-gray-700">
                  <td className="px-6 py-4 text-white font-semibold">{trade.asset}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      trade.type === 'buy' 
                        ? 'bg-green-500 text-white' 
                        : 'bg-red-500 text-white'
                    }`}>
                      {trade.type.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{trade.quantity}</td>
                  <td className="px-6 py-4 text-gray-300">${trade.price.toLocaleString()}</td>
                  <td className="px-6 py-4 text-white font-semibold">${trade.total.toLocaleString()}</td>
                  <td className="px-6 py-4 text-gray-400 text-sm">{trade.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
