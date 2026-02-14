'use client';

import { 
  CurrencyDollarIcon, 
  UserGroupIcon, 
  ChartBarSquareIcon,
  ClockIcon 
} from '@heroicons/react/24/outline';

export function Features() {
  const features = [
    {
      icon: CurrencyDollarIcon,
      title: 'Zero Financial Risk',
      description: 'Trade with virtual assets on Abstract Testnet - learn without losing real money',
      color: 'text-green-500',
    },
    {
      icon: UserGroupIcon,
      title: 'Competitive Trading',
      description: 'Challenge others in 1v1 duels or join group tournaments with prize pools',
      color: 'text-blue-500',
    },
    {
      icon: ChartBarSquareIcon,
      title: 'Real-Time Analytics',
      description: 'Track your portfolio performance and analyze trading strategies',
      color: 'text-purple-500',
    },
    {
      icon: ClockIcon,
      title: 'Flexible Competitions',
      description: 'Customize duration, profit goals, and loss limits for each challenge',
      color: 'text-yellow-500',
    },
  ];

  return (
    <div className="bg-gray-800 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-white text-center mb-12">
          Why Choose SimuTrade?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gray-900 p-8 rounded-lg border border-gray-700 hover:border-gray-600 transition-colors"
            >
              <feature.icon className={`w-12 h-12 ${feature.color} mb-4`} />
              <h3 className="text-2xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-300 text-lg">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-900 p-8 rounded-lg border border-gray-700">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">
            Powered by Abstract Global Wallet
          </h3>
          <p className="text-gray-300 text-center max-w-3xl mx-auto">
            Seamless onboarding with social login, email, or passkeys. Your wallet works across 
            all Abstract applications with native account abstraction and gasless transactions.
          </p>
        </div>
      </div>
    </div>
  );
}
