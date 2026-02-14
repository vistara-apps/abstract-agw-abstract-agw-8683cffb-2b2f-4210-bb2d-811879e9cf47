'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Features } from '@/components/Features';
import { Dashboard } from '@/components/Dashboard';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      {!isConnected ? (
        <>
          <Hero />
          <Features />
        </>
      ) : (
        <Dashboard />
      )}
    </div>
  );
}
