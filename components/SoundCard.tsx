
import React from 'react';
import { SoundItem } from '../types';

interface SoundCardProps {
  sound: SoundItem;
  onPlay: () => void;
  isActive: boolean;
}

const SoundCard: React.FC<SoundCardProps> = ({ sound, onPlay, isActive }) => {
  return (
    <div className={`group relative bg-slate-800 rounded-2xl overflow-hidden border-4 ${isActive ? 'active-card border-blue-400' : 'border-slate-600'} hover:border-blue-400 transition-all duration-300 shadow-xl hover:shadow-blue-500/20 hover:-translate-y-1`}>
      <div className="relative h-48 overflow-hidden">
        <img 
          src={sound.image || `https://picsum.photos/seed/${sound.id}/600/400`} 
          alt={sound.name} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500" 
        />
      </div>
      <div className={`p-3 bg-gradient-to-t ${sound.color || 'from-slate-700 to-slate-600'} flex justify-between items-center`}>
        <span className="text-xl font-black text-white drop-shadow-md truncate max-w-[150px]">{sound.name}</span>
        <div className="flex gap-2">
          <a 
            href={sound.url} 
            download={sound.name}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/20 hover:bg-white/30 text-white w-8 h-8 rounded-lg flex items-center justify-center transition"
          >
            <i className="fa-solid fa-download text-xs"></i>
          </a>
          <button 
            className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-1.5 rounded-lg flex items-center gap-2 text-sm font-bold shadow-lg btn-3d" 
            onClick={onPlay}
          >
            <i className={`fa-solid ${isActive ? 'fa-pause' : 'fa-play'}`}></i> تشغيل
          </button>
        </div>
      </div>
    </div>
  );
};

export default SoundCard;
