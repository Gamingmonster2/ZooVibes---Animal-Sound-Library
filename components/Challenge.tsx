
import React, { useState } from 'react';
import { INITIAL_SOUNDS } from '../constants';
import { SoundItem } from '../types';

interface ChallengeProps {
  onPlaySound: (sound: SoundItem) => void;
}

const Challenge: React.FC<ChallengeProps> = ({ onPlaySound }) => {
  const [gameState, setGameState] = useState<'start' | 'active' | 'result'>('start');
  const [challengeSound, setChallengeSound] = useState<SoundItem | null>(null);

  const startChallenge = () => {
    const animalSounds = INITIAL_SOUNDS.filter(s => s.info);
    const randomSound = animalSounds[Math.floor(Math.random() * animalSounds.length)];
    setChallengeSound(randomSound);
    onPlaySound(randomSound);
    setGameState('active');
  };

  const revealAnswer = () => {
    setGameState('result');
  };

  return (
    <div className="relative w-full mb-12 bg-gradient-to-br from-indigo-900 to-purple-900 rounded-2xl shadow-2xl border border-purple-500/30 overflow-hidden transition-all duration-500">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none"></div>
      
      {gameState === 'start' && (
        <div className="p-8 text-center relative z-10">
          <div className="w-20 h-20 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg animate-bounce-slow">
            <i className="fa-solid fa-question text-4xl text-white"></i>
          </div>
          <h2 className="text-3xl font-black text-white mb-2 drop-shadow-md">تحدي الأصوات: خمن الحيوان!</h2>
          <p className="text-purple-200 mb-6 text-lg">استمع للصوت وحاول معرفة صاحبه قبل كشف البطاقة.</p>
          <button onClick={startChallenge} className="bg-white text-purple-900 hover:bg-purple-100 px-8 py-3 rounded-xl font-black text-xl shadow-lg btn-3d transform hover:scale-105 transition">
            <i className="fa-solid fa-play ml-2"></i> ابدأ التحدي
          </button>
        </div>
      )}

      {gameState === 'active' && challengeSound && (
        <div className="p-8 text-center relative z-10">
          <div className="flex flex-col items-center justify-center">
            <div className="w-32 h-32 bg-slate-800 rounded-2xl border-4 border-purple-400 flex items-center justify-center mb-6 shadow-xl relative overflow-hidden">
              <i className="fa-solid fa-music text-5xl text-purple-400 animate-pulse"></i>
              <div className="absolute inset-0 bg-purple-500/20 animate-ping"></div>
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-6">من صاحب هذا الصوت؟</h3>
            
            <div className="flex gap-4 flex-wrap justify-center">
              <button onClick={() => onPlaySound(challengeSound)} className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg btn-3d flex items-center gap-2">
                <i className="fa-solid fa-volume-high"></i> إعادة الصوت
              </button>
              <button onClick={revealAnswer} className="bg-yellow-500 hover:bg-yellow-400 text-purple-900 px-6 py-3 rounded-xl font-bold shadow-lg btn-3d flex items-center gap-2">
                <i className="fa-solid fa-eye"></i> كشف الإجابة
              </button>
            </div>
          </div>
        </div>
      )}

      {gameState === 'result' && challengeSound && (
        <div className="p-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-6 bg-slate-900/50 rounded-xl p-4 border border-purple-500/30">
            <img src={challengeSound.image} alt={challengeSound.name} className="w-32 h-32 object-cover rounded-xl shadow-lg border-2 border-white" />
            <div className="text-center md:text-right flex-1">
              <h3 className="text-xl text-purple-300 font-bold mb-1">الإجابة هي:</h3>
              <h2 className="text-3xl font-black text-white mb-2">{challengeSound.name}</h2>
              <p className="text-slate-300 text-sm bg-slate-800/80 p-2 rounded-lg inline-block">{challengeSound.info?.fact}</p>
            </div>
            <button onClick={startChallenge} className="bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg btn-3d whitespace-nowrap">
              <i className="fa-solid fa-rotate"></i> حيوان آخر
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Challenge;
