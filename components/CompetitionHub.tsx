'use client';

import { useState } from 'react';
import { 
  UserIcon, 
  UserGroupIcon, 
  PlusIcon,
  TrophyIcon 
} from '@heroicons/react/24/outline';

interface Competition {
  id: string;
  type: 'duel' | 'tournament';
  name: string;
  participants: number;
  maxParticipants: number;
  prizePool: number;
  duration: string;
  status: 'open' | 'active' | 'completed';
}

export function CompetitionHub() {
  const [activeMode, setActiveMode] = useState<'duel' | 'tournament'>('duel');
  const [competitions] = useState<Competition[]>([
    {
      id: '1',
      type: 'duel',
      name: 'Quick Duel',
      participants: 1,
      maxParticipants: 2,
      prizePool: 100,
      duration: '1 hour',
      status: 'open',
    },
    {
      id: '2',
      type: 'tournament',
      name: 'Weekend Warriors',
      participants: 8,
      maxParticipants: 20,
      prizePool: 1000,
      duration: '48 hours',
      status: 'active',
    },
  ]);

  const filteredCompetitions = competitions.filter(c => c.type === activeMode);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveMode('duel')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeMode === 'duel'
                ? 'bg-green-500 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <UserIcon className="w-5 h-5" />
            1v1 Duels
          </button>
          <button
            onClick={() => setActiveMode('tournament')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-colors ${
              activeMode === 'tournament'
                ? 'bg-green-500 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            <UserGroupIcon className="w-5 h-5" />
            Tournaments
          </button>
        </div>

        <button className="flex items-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 font-semibold">
          <PlusIcon className="w-5 h-5" />
          Create {activeMode === 'duel' ? 'Duel' : 'Tournament'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredCompetitions.map((comp) => (
          <div
            key={comp.id}
            className="bg-gray-800 rounded-lg border border-gray-700 p-6 hover:border-gray-600 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{comp.name}</h3>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    comp.status === 'open'
                      ? 'bg-green-500 text-white'
                      : comp.status === 'active'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-500 text-white'
                  }`}>
                    {comp.status.toUpperCase()}
                  </span>
                </div>
              </div>
              <TrophyIcon className="w-8 h-8 text-yellow-500" />
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-400">Participants</span>
                <span className="text-white font-semibold">
                  {comp.participants}/{comp.maxParticipants}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Prize Pool</span>
                <span className="text-green-500 font-semibold">
                  {comp.prizePool} Tokens
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Duration</span>
                <span className="text-white font-semibold">{comp.duration}</span>
              </div>
            </div>

            <button
              className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                comp.status === 'open'
                  ? 'bg-green-500 text-white hover:bg-green-600'
                  : comp.status === 'active'
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                  : 'bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}
              disabled={comp.status === 'completed'}
            >
              {comp.status === 'open' ? 'Join Competition' : comp.status === 'active' ? 'View Details' : 'Completed'}
            </button>
          </div>
        ))}
      </div>

      {filteredCompetitions.length === 0 && (
        <div className="bg-gray-800 rounded-lg border border-gray-700 p-12 text-center">
          <p className="text-gray-400 text-lg mb-4">
            No {activeMode === 'duel' ? 'duels' : 'tournaments'} available
          </p>
          <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 font-semibold">
            Create the First One
          </button>
        </div>
      )}
    </div>
  );
}
