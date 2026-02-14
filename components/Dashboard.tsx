'use client';

import { useState } from 'react';
import { PortfolioOverview } from './PortfolioOverview';
import { TradingInterface } from './TradingInterface';
import { CompetitionHub } from './CompetitionHub';
import { 
  ChartBarIcon, 
  FireIcon, 
  TrophyIcon 
} from '@heroicons/react/24/outline';

type Tab = 'portfolio' | 'trade' | 'compete';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('portfolio');

  const tabs = [
    { id: 'portfolio' as Tab, label: 'Portfolio', icon: ChartBarIcon },
    { id: 'trade' as Tab, label: 'Trade', icon: FireIcon },
    { id: 'compete' as Tab, label: 'Compete', icon: TrophyIcon },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-6">Trading Dashboard</h2>
        
        <div className="flex gap-4 border-b border-gray-700">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'text-green-500 border-b-2 border-green-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8">
        {activeTab === 'portfolio' && <PortfolioOverview />}
        {activeTab === 'trade' && <TradingInterface />}
        {activeTab === 'compete' && <CompetitionHub />}
      </div>
    </div>
  );
}
