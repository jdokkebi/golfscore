
import React, { useState } from 'react';
import { Screen } from './types';
import HomeScreen from './screens/HomeScreen';
import ScoreScreen from './screens/ScoreScreen';
import StatsScreen from './screens/StatsScreen';
import ProfileScreen from './screens/ProfileScreen';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);
  const [userName, setUserName] = useState('Gildong Hong');
  const [userEmoji, setUserEmoji] = useState('🏌️‍♂️');

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.HOME:
        return (
          <HomeScreen 
            userName={userName} 
            userEmoji={userEmoji}
            onNavigate={(screen) => setCurrentScreen(screen)} 
          />
        );
      case Screen.SCORE:
        return <ScoreScreen />;
      case Screen.STATS:
        return <StatsScreen />;
      case Screen.PROFILE:
        return (
          <ProfileScreen 
            userName={userName} 
            userEmoji={userEmoji}
            onUpdateProfile={(name, emoji) => {
              setUserName(name);
              setUserEmoji(emoji);
            }} 
          />
        );
      default:
        return <HomeScreen userName={userName} userEmoji={userEmoji} onNavigate={(screen) => setCurrentScreen(screen)} />;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-[#0f172a] shadow-2xl relative overflow-hidden">
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto pb-20">
        {renderScreen()}
      </main>

      {/* Bottom Navigation (Sticky) */}
      <BottomNav 
        currentScreen={currentScreen} 
        onScreenChange={(screen) => setCurrentScreen(screen)} 
      />
    </div>
  );
};

export default App;
