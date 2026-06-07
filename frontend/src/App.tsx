import React, { useState } from 'react';
import { GameStateProvider, useGameState } from './context/GameStateContext';
import GameLayout from './layouts/GameLayout';
import Login from './views/Login';
import Registration from './views/Registration';
import Dashboard from './views/Dashboard';
import QuestBoard from './views/QuestBoard';
import CharacterProfile from './views/CharacterProfile';
import Leaderboard from './views/Leaderboard';
import Settings from './views/Settings';

const AppContent: React.FC = () => {
  const { registered, loginHero, isLoading, authError } = useGameState();
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [authView, setAuthView] = useState<'login' | 'register'>('login');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'quests':
        return <QuestBoard />;
      case 'profile':
        return <CharacterProfile />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  // Belum login — tampilkan Login atau Register
  if (!registered) {
    return (
      <div style={{ padding: '24px 0' }}>
        <h1 style={{
          textAlign: 'center',
          marginBottom: '24px',
          fontFamily: 'var(--font-mono)',
          textTransform: 'uppercase',
          textShadow: '2px 2px 0px rgba(0,0,0,0.15)'
        }}>
          🏋️ Pixel Gym Quest 🏋️
        </h1>

        {authView === 'login' ? (
          <Login
            onSwitchToRegister={() => setAuthView('register')}
            onLogin={loginHero}
            isLoading={isLoading}
            error={authError}
          />
        ) : (
          <Registration
            onSwitchToLogin={() => setAuthView('login')}
          />
        )}
      </div>
    );
  }

  return (
    <GameLayout activeView={activeView} setActiveView={setActiveView}>
      {renderView()}
    </GameLayout>
  );
};

export const App: React.FC = () => {
  return (
    <GameStateProvider>
      <AppContent />
    </GameStateProvider>
  );
};

export default App;
