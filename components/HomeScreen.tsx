
import React from 'react';

interface HomeScreenProps {
  onStart: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in p-4">
      <div className="bg-yellow-200 p-8 rounded-full mb-8 animate-float">
        <span className="text-8xl">♻️</span>
      </div>
      <h1 className="text-4xl sm:text-5xl font-black text-green-700 mb-2">
        EcoPlay
      </h1>
      <p className="text-lg text-green-600 mb-12">Dicas para um mundo mais verde</p>
      <button
        onClick={onStart}
        className="w-full max-w-xs bg-green-500 text-white font-bold py-4 px-8 rounded-full text-2xl shadow-lg hover:bg-green-600 transition-all transform hover:scale-105 active:scale-100"
      >
        Começar
      </button>
    </div>
  );
};

export default HomeScreen;
