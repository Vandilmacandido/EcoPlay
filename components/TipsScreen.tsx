
import React, { useState, useCallback } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { getRecyclingTip } from '../services/geminiService';
import AnimatedIcon from './AnimatedIcon';
import { IconType } from '../types';
import { FALLBACK_TIPS, ShareIcon, CopyIcon, StarIcon } from '../constants';

const ICON_TYPES = Object.values(IconType);

const TipsScreen: React.FC = () => {
  const [score, setScore] = useLocalStorage<number>('eco-score', 0);
  const [tip, setTip] = useLocalStorage<string>('eco-last-tip', 'Toque em "Nova dica" para começar!');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [iconKey, setIconKey] = useState(0);
  const [currentIcon, setCurrentIcon] = useState<IconType>(() => ICON_TYPES[Math.floor(Math.random() * ICON_TYPES.length)]);
  const [showCopied, setShowCopied] = useState(false);

  const fetchNewTip = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const newTip = await getRecyclingTip();
      setTip(newTip);
      setScore(prevScore => prevScore + 1);
      setCurrentIcon(ICON_TYPES[Math.floor(Math.random() * ICON_TYPES.length)]);
      setIconKey(prevKey => prevKey + 1);
    } catch (err) {
      setError('Oops! Tente novamente mais tarde.');
      const fallbackTip = FALLBACK_TIPS[Math.floor(Math.random() * FALLBACK_TIPS.length)];
      setTip(fallbackTip);
    } finally {
      setIsLoading(false);
    }
  }, [setScore, setTip]);

  const handleShare = async () => {
    const shareData = {
      title: 'EcoPlay Dica de Reciclagem',
      text: `${tip} #EcoPlay #Sustentabilidade`,
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${tip} #EcoPlay`);
        alert('Dica copiada! A função de compartilhar não é suportada neste navegador.');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(tip);
    setShowCopied(true);
    setTimeout(() => setShowCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full text-center">
      <header className="flex justify-between items-center mb-6">
         <h1 className="text-2xl font-black text-green-700">EcoPlay ♻️</h1>
         <div className="flex items-center gap-2 bg-yellow-100 text-yellow-800 font-bold px-4 py-2 rounded-full shadow-sm">
           <StarIcon/>
           <span>{score}</span>
         </div>
      </header>

      <div className="flex-grow flex flex-col items-center justify-center p-4 bg-blue-100 rounded-3xl shadow-inner min-h-[300px] mb-6">
        <div className="mb-4 h-16 w-16 flex items-center justify-center">
          <AnimatedIcon iconType={currentIcon} key={iconKey} />
        </div>
        <div className="relative w-full h-32 flex items-center justify-center">
        {isLoading ? (
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
        ) : (
          <p className="text-xl text-blue-900 font-semibold animate-fade-in px-4">{tip}</p>
        )}
        </div>
         {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
      </div>

      <div className="flex items-center gap-2">
        <button onClick={handleCopy} className="relative flex-shrink-0 bg-gray-200 text-gray-700 p-3 rounded-full hover:bg-gray-300 transition-colors">
          <CopyIcon/>
          {showCopied && <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded">Copiado!</span>}
        </button>
        <button onClick={handleShare} className="flex-shrink-0 bg-gray-200 text-gray-700 p-3 rounded-full hover:bg-gray-300 transition-colors">
          <ShareIcon/>
        </button>
        <button
          onClick={fetchNewTip}
          disabled={isLoading}
          className="flex-grow bg-green-500 text-white font-bold py-4 px-6 rounded-full text-lg shadow-lg hover:bg-green-600 transition-all transform hover:scale-105 active:scale-100 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Gerando...' : 'Nova dica'}
        </button>
      </div>
    </div>
  );
};

export default TipsScreen;
