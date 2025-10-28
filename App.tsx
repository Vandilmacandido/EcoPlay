
import React, { useState } from 'react';
import type { Screen } from './types';
import HomeScreen from './components/HomeScreen';
import TipsScreen from './components/TipsScreen';
import AboutScreen from './components/AboutScreen';
import { InfoIcon } from './constants';

function App() {
  const [screen, setScreen] = useState<Screen>('home');

  const renderScreen = () => {
    switch (screen) {
      case 'tips':
        return <TipsScreen />;
      case 'about':
        return <AboutScreen goBack={() => setScreen('tips')} />;
      case 'home':
      default:
        return <HomeScreen onStart={() => setScreen('tips')} />;
    }
  };

  return (
    <div className="bg-green-50 min-h-screen font-sans text-gray-800 flex flex-col items-center">
      <div className="w-full max-w-md min-h-screen bg-white shadow-lg flex flex-col relative overflow-hidden">
        <main className="flex-grow p-4 sm:p-6 h-full">
          {renderScreen()}
        </main>
        {screen === 'tips' && (
          <div className="fixed bottom-4 right-4 z-10" style={{ right: 'calc(50% - 224px + 1rem)', bottom: '1rem'}}>
             <button
              onClick={() => setScreen('about')}
              className="bg-yellow-400 p-3 rounded-full shadow-lg text-yellow-900 hover:bg-yellow-300 transition-all transform hover:scale-110 active:scale-95"
              aria-label="Sobre o app"
            >
              <InfoIcon />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
