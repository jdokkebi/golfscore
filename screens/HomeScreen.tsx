
import React from 'react';
import { Screen } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
  userName: string;
  userEmoji: string;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate, userName, userEmoji }) => {
  const stats = {
    totalRounds: 42,
    totalCourses: 18,
  };

  const recentRound = {
    course: 'Pine Hill Country Club',
    date: '2024.05.20',
    score: 81,
  };

  const bestRound = {
    course: 'Green Valley GC',
    date: '2024.04.12',
    score: 76,
    partners: ['김프로', '최사장', '이대표'],
  };

  return (
    <div className="p-6 space-y-8 bg-[#0f172a] min-h-full">
      {/* Header */}
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-white tracking-tight">Golf Dashboard</h1>
          <p className="text-gray-400 text-sm font-medium italic">Welcome back, {userName} ✨</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-[#1e293b] border border-gray-700 flex items-center justify-center text-2xl shadow-lg">
          {userEmoji}
        </div>
      </header>

      {/* Top Stats Overview */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#1e293b] p-5 rounded-3xl border border-gray-800 shadow-xl flex flex-col items-center justify-center space-y-1">
          <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Total Rounds</span>
          <span className="text-3xl font-black text-white">{stats.totalRounds}</span>
        </div>
        <div className="bg-[#1e293b] p-5 rounded-3xl border border-gray-800 shadow-xl flex flex-col items-center justify-center space-y-1">
          <span className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Courses</span>
          <span className="text-3xl font-black text-[#4ade80]">{stats.totalCourses}</span>
        </div>
      </div>

      {/* Recent Visit Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-200 flex items-center">
            <span className="mr-2">🕒</span> Recent Visit
          </h2>
        </div>
        <div className="bg-[#1e293b] p-5 rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3">
             <span className="bg-green-600/20 text-green-400 text-[10px] font-bold px-2 py-1 rounded-full uppercase">Latest</span>
          </div>
          <p className="text-gray-500 text-xs font-medium mb-1">{recentRound.date}</p>
          <h3 className="text-xl font-bold text-white mb-4 tracking-tight">{recentRound.course}</h3>
          <div className="flex items-end justify-between">
            <div>
               <p className="text-gray-500 text-[10px] uppercase font-bold tracking-tighter">Round Score</p>
               <p className="text-4xl font-black text-[#22d3ee] leading-none italic">{recentRound.score}</p>
            </div>
            <button 
              onClick={() => onNavigate(Screen.STATS)}
              className="bg-white text-[#0f172a] text-xs font-bold py-2.5 px-5 rounded-2xl active:scale-95 transition-transform shadow-lg"
            >
              Details
            </button>
          </div>
        </div>
      </section>

      {/* Best Score Record Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-200 flex items-center">
            <span className="mr-2">🏆</span> Personal Best
          </h2>
        </div>
        <div className="bg-gradient-to-br from-green-600 to-green-900 p-6 rounded-3xl text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 -mr-4 -mt-4">
            <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12l8-8V0H4v4l8 8z" />
              <path d="M12 12l-8 8v4h16v-4l-8-8z" />
            </svg>
          </div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-green-300 text-[10px] font-bold uppercase tracking-widest mb-1 opacity-80">Hall of Fame</p>
                <h3 className="text-xl font-black leading-tight mb-1 italic tracking-tight">{bestRound.course}</h3>
                <p className="text-green-100/60 text-sm">{bestRound.date}</p>
              </div>
              <div className="text-right">
                <p className="text-green-300 text-[10px] uppercase font-bold mb-1 opacity-80">Score</p>
                <p className="text-5xl font-black tracking-tighter italic">{bestRound.score}</p>
              </div>
            </div>
            <div className="pt-3 border-t border-white/10">
              <p className="text-green-300 text-[10px] font-bold uppercase mb-2 opacity-60 tracking-wider">With Partners</p>
              <div className="flex flex-wrap gap-2">
                {bestRound.partners.map((partner, idx) => (
                  <span key={idx} className="bg-white/10 px-2 py-1 rounded-lg text-[10px] font-bold border border-white/5">
                    {partner}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeScreen;
