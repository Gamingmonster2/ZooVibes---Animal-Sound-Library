
import React from 'react';
import { SoundItem } from '../types';

interface InfoPanelProps {
  sound: SoundItem;
  onClose: () => void;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ sound, onClose }) => {
  if (!sound.info) return null;

  return (
    <div className="fixed bottom-28 right-4 md:right-8 z-40 w-[90%] md:w-96 transform transition-all duration-500">
      <div className="glass-card rounded-2xl p-5 shadow-2xl border-l-4 border-blue-500 relative animate-in slide-in-from-bottom">
        <button onClick={onClose} className="absolute top-2 left-2 text-slate-400 hover:text-white transition">
          <i className="fa-solid fa-xmark"></i>
        </button>
        
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white">
            <i className="fa-solid fa-lightbulb"></i>
          </div>
          <h3 className="text-xl font-bold text-white">{sound.name}</h3>
        </div>
        
        <div className="space-y-2 text-sm text-slate-200">
          <p><span className="text-blue-400 font-bold ml-1">الوصف:</span> {sound.info.desc}</p>
          <p><span className="text-green-400 font-bold ml-1">الموطن:</span> {sound.info.habitat}</p>
          <p><span className="text-orange-400 font-bold ml-1">الغذاء:</span> {sound.info.diet}</p>
          <div className="mt-3 bg-slate-800/50 p-2 rounded-lg border border-slate-600/50">
            <span className="text-yellow-400 font-bold"><i className="fa-solid fa-star text-xs"></i> هل تعلم؟</span>
            <p className="text-xs mt-1 text-slate-300 leading-relaxed">{sound.info.fact}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoPanel;
