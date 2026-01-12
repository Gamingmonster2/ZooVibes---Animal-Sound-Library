
import React from 'react';
import { SoundItem } from '../types';

interface SoundListProps {
  sounds: SoundItem[];
  onPlay: (sound: SoundItem) => void;
  currentSoundId?: string;
}

const SoundList: React.FC<SoundListProps> = ({ sounds, onPlay, currentSoundId }) => {
  return (
    <div className="bg-slate-800/60 rounded-xl border border-slate-700 p-4 md:p-6 mb-8 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
        <h2 className="text-2xl font-bold text-blue-200">أصوات أخرى</h2>
        <div className="flex-1 bg-gradient-to-l from-transparent to-blue-500/20 h-0.5"></div>
      </div>

      {sounds.map(sound => (
        <div 
          key={sound.id} 
          className={`flex flex-col md:flex-row items-center gap-4 bg-slate-900/50 p-3 rounded-lg mb-3 hover:bg-slate-700/50 transition border ${currentSoundId === sound.id ? 'border-blue-500' : 'border-slate-700/50'}`}
        >
          <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center text-blue-300">
            <i className={`fa-solid ${sound.category === 'nature' ? 'fa-cloud-rain' : 'fa-bell'}`}></i>
          </div>
          <div className="w-full md:w-40 font-bold text-slate-200">{sound.name}</div>
          <div className="hidden md:flex flex-1 items-center gap-1 h-8 opacity-50">
            {Array.from({ length: 12 }).map((_, i) => (
              <div 
                key={i} 
                className="w-1 bg-blue-400" 
                style={{ height: `${Math.random() * 24 + 4}px` }}
              ></div>
            ))}
          </div>
          <div className="text-sm font-mono text-slate-400">00:30</div>
          <div className="flex gap-2 w-full md:w-auto">
            <button 
              className={`w-10 h-10 rounded flex items-center justify-center transition ${currentSoundId === sound.id ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-500'} text-white`} 
              onClick={() => onPlay(sound)}
            >
              <i className={`fa-solid ${currentSoundId === sound.id ? 'fa-pause' : 'fa-play'}`}></i>
            </button>
            <a 
              href={sound.url} 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-700 hover:bg-slate-600 text-white px-3 h-10 rounded flex items-center gap-2 text-sm transition"
            >
              <i className="fa-solid fa-download"></i>
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SoundList;
