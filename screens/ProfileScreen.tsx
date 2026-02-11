
import React, { useState, useEffect } from 'react';

interface ProfileScreenProps {
  userName: string;
  userEmoji: string;
  onUpdateProfile: (name: string, emoji: string) => void;
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ userName, userEmoji, onUpdateProfile }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: userName,
    emoji: userEmoji,
    bio: 'Pro Golfer / Enthusiast'
  });

  // 편집 중인 임시 상태
  const [tempProfile, setTempProfile] = useState({ ...profile });

  // 외부 상태 변경 시 동기화
  useEffect(() => {
    setProfile(prev => ({ ...prev, name: userName, emoji: userEmoji }));
    setTempProfile(prev => ({ ...prev, name: userName, emoji: userEmoji }));
  }, [userName, userEmoji]);

  const handleSave = () => {
    setProfile({ ...tempProfile });
    onUpdateProfile(tempProfile.name, tempProfile.emoji);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempProfile({ ...profile });
    setIsEditing(false);
  };

  return (
    <div className="p-6 bg-[#0f172a] min-h-full text-white">
      {/* Profile Header Section */}
      <div className="flex flex-col items-center mb-8 relative">
        <div className="relative group">
          <div className="w-28 h-28 rounded-full bg-[#1e293b] border-4 border-[#4ade80] shadow-2xl flex items-center justify-center text-5xl mb-4 transition-transform group-hover:scale-105">
            {isEditing ? (
              <input
                type="text"
                value={tempProfile.emoji}
                onChange={(e) => setTempProfile({ ...tempProfile, emoji: e.target.value.slice(0, 2) })}
                className="w-full h-full bg-transparent text-center focus:outline-none cursor-pointer"
                title="Emoji Picker"
              />
            ) : (
              profile.emoji
            )}
          </div>
          {isEditing && (
            <div className="absolute bottom-6 right-0 bg-green-600 p-1.5 rounded-full border-2 border-[#0f172a]">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </div>
          )}
        </div>

        {isEditing ? (
          <div className="w-full max-w-[200px] space-y-2 mt-2">
            <input
              type="text"
              value={tempProfile.name}
              onChange={(e) => setTempProfile({ ...tempProfile, name: e.target.value })}
              className="w-full bg-[#1e293b] border border-gray-700 rounded-lg px-3 py-1.5 text-center text-lg font-bold focus:ring-2 focus:ring-green-500 outline-none"
              placeholder="이름 입력"
            />
            <input
              type="text"
              value={tempProfile.bio}
              onChange={(e) => setTempProfile({ ...tempProfile, bio: e.target.value })}
              className="w-full bg-[#1e293b] border border-gray-700 rounded-lg px-3 py-1 text-center text-sm text-gray-400 focus:ring-2 focus:ring-green-500 outline-none"
              placeholder="한줄 소개"
            />
            <div className="flex space-x-2 pt-2">
              <button 
                onClick={handleSave}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white text-xs font-bold py-2 rounded-lg transition-colors"
              >
                저장
              </button>
              <button 
                onClick={handleCancel}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white text-xs font-bold py-2 rounded-lg transition-colors"
              >
                취소
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-black text-white tracking-tight">{profile.name}</h2>
            <p className="text-gray-400 font-medium mb-4 italic">{profile.bio}</p>
            <button 
              onClick={() => setIsEditing(true)}
              className="bg-[#1e293b] border border-gray-700 text-gray-300 text-xs font-bold px-4 py-1.5 rounded-full hover:bg-gray-800 transition-colors flex items-center space-x-1"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              <span>프로필 수정</span>
            </button>
          </>
        )}
      </div>

      <div className="space-y-4">
        <section className="bg-[#1e293b] rounded-3xl border border-gray-800 p-2 overflow-hidden shadow-xl">
          <div className="flex items-center p-4 hover:bg-gray-800/50 rounded-2xl cursor-pointer group transition-colors">
            <div className="w-10 h-10 bg-blue-900/30 text-blue-400 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-200">Google Sheets Sync</p>
              <p className="text-[11px] text-gray-500 font-medium uppercase tracking-tighter">Database Management</p>
            </div>
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>

          <div className="flex items-center p-4 hover:bg-gray-800/50 rounded-2xl cursor-pointer group transition-colors">
            <div className="w-10 h-10 bg-yellow-900/30 text-yellow-500 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.703 2.703 0 01-3 0 2.703 2.703 0 01-3 0 2.703 2.703 0 01-3 0 2.701 2.701 0 01-1.5-.454M9 16v2m3-2v4m3-4v-2M9 11V9a2 2 0 012-2h2a2 2 0 012 2v2m-6 0h6" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-200">Trophies & Milestones</p>
              <p className="text-[11px] text-gray-500 font-medium uppercase tracking-tighter">Achievements</p>
            </div>
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>

          <div className="flex items-center p-4 hover:bg-gray-800/50 rounded-2xl cursor-pointer group transition-colors">
            <div className="w-10 h-10 bg-purple-900/30 text-purple-400 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-bold text-gray-200">App Settings</p>
              <p className="text-[11px] text-gray-500 font-medium uppercase tracking-tighter">Preferences</p>
            </div>
            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </section>

        <section className="bg-gray-900/40 p-5 rounded-2xl border border-gray-800/50">
          <p className="text-[10px] text-gray-500 font-bold uppercase mb-3 tracking-widest">Technical Status</p>
          <div className="text-xs text-gray-400 space-y-2 font-medium">
            <div className="flex justify-between">
              <span>Cloud Sync</span>
              <span className="text-green-500">Online</span>
            </div>
            <div className="flex justify-between">
              <span>Database</span>
              <span className="text-blue-400">Google Sheets</span>
            </div>
            <div className="flex justify-between">
              <span>Version</span>
              <span>v2.5.0-flash</span>
            </div>
          </div>
        </section>

        <button className="w-full text-red-500 font-black text-sm uppercase tracking-widest py-6 hover:text-red-400 transition-colors">
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default ProfileScreen;
