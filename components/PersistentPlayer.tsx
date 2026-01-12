
import React from 'react';
import { PlayerState } from '../types';

interface PersistentPlayerProps {
  state: PlayerState;
  setState: React.Dispatch<React.SetStateAction<PlayerState>>;
  onTogglePlay: () => void;
  onSkip: (val: number) => void;
  onSeek: (val: number) => void;
}

const PersistentPlayer: React.FC<PersistentPlayerProps> = ({ 
  state, 
  setState, 
  onTogglePlay, 
  onSkip, 
  onSeek 
}) => {
  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min < 10 ? '0' + min : min}:${sec < 10 ? '0' + sec : sec}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    onSeek(pct * state.duration);
  };

  return (
    <div className="fixed bottom-0 left-0 w-full glass-panel p-3 z-50 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-4 justify-between">
        <div className="flex items-center gap-4 order-2 md:order-1">
          <button 
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition text-slate-300" 
            onClick={() => onSkip(-5)}
          >
            <i className="fa-solid fa-rotate-right text-sm"></i>
          </button>
          <button 
            className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg hover:scale-105 transition border-2 border-blue-400" 
            onClick={onTogglePlay}
          >
            <i className={`fa-solid ${state.isPlaying ? 'fa-pause' : 'fa-play pl-1'} text-xl text-white`}></i>
          </button>
          <button 
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition text-slate-300" 
            onClick={() => onSkip(5)}
          >
            <i className="fa-solid fa-rotate-left text-sm"></i>
          </button>
        </div>

        <div className="flex-1 w-full px-4 order-1 md:order-2">
          <div className="flex justify-between text-xs text-slate-400 mb-1 font-mono">
            <span>{formatTime(state.currentTime)}</span>
            <span>{formatTime(state.duration)}</span>
          </div>
          <div 
            className="w-full bg-slate-700 rounded-full h-2 cursor-pointer group relative" 
            onClick={handleProgressClick}
          >
            <div 
              className="bg-blue-500 h-2 rounded-full relative group-hover:bg-blue-400 transition-all duration-100" 
              style={{ width: `${(state.currentTime / (state.duration || 1)) * 100}%` }}
            >
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition"></div>
            </div>
          </div>
          <div className="text-center text-sm text-slate-300 mt-2 font-bold truncate max-w-xs mx-auto">
            {state.currentSound?.name || 'اختر صوتاً للبدء'}
          </div>
        </div>

        <div className="flex items-center gap-4 order-3 md:order-3 w-full md:w-auto justify-center md:justify-end">
          <div className="flex items-center gap-2 group bg-slate-800/50 p-2 rounded-lg border border-slate-700">
            <i className="fa-solid fa-volume-high text-slate-400 text-sm w-4"></i>
            <input 
              type="range" 
              min="0" max="1" step="0.1" 
              value={state.volume} 
              onChange={(e) => setState(prev => ({ ...prev, volume: parseFloat(e.target.value) }))}
              className="w-20 h-1 bg-slate-600 rounded-lg appearance-none cursor-pointer" 
            />
          </div>

          <button 
            className={`${state.isAutoplay ? 'text-green-400' : 'text-slate-400'} hover:text-white transition w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-700`}
            onClick={() => setState(prev => ({ ...prev, isAutoplay: !prev.isAutoplay }))}
            title="تشغيل تلقائي"
          >
            <i className="fa-solid fa-layer-group"></i>
          </button>

          <button 
            className={`${state.isLoop ? 'text-blue-400' : 'text-slate-400'} hover:text-white transition w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-700`}
            onClick={() => setState(prev => ({ ...prev, isLoop: !prev.isLoop }))}
            title="تكرار"
          >
            <i className="fa-solid fa-repeat"></i>
          </button>

          {state.currentSound && (
            <a 
              href={state.currentSound.url}
              download={state.currentSound.name}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg btn-3d flex items-center gap-2"
            >
              <i className="fa-solid fa-download"></i> <span className="hidden sm:inline">تحميل</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default PersistentPlayer;
