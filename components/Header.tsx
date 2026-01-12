
import React from 'react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: 'all' | 'animal' | 'nature';
  setActiveCategory: (cat: 'all' | 'animal' | 'nature') => void;
  onOpenConverter: () => void;
}

const Header: React.FC<HeaderProps> = ({ 
  searchQuery, 
  setSearchQuery, 
  activeCategory, 
  setActiveCategory,
  onOpenConverter 
}) => {
  return (
    <header className="relative w-full p-4 md:p-6">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-blue-900 via-blue-700 to-blue-900 shadow-2xl border border-blue-500/30 h-32 md:h-40 flex items-center justify-center mb-6">
        <div className="absolute inset-0 opacity-30 flex items-center justify-center gap-1">
          {[0.1, 0.2, 0.3, 0.4, 0.5, 0.1, 0.2, 0.3, 0.4].map((delay, i) => (
            <div 
              key={i} 
              className="w-1 bg-blue-300 h-8 sound-wave-bar" 
              style={{ animationDelay: `${delay}s`, height: `${Math.random() * 40 + 20}px` }}
            ></div>
          ))}
        </div>
        <h1 className="relative z-10 text-3xl md:text-5xl font-black text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] tracking-wide">
          ZooVibes Sound Library
        </h1>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8 bg-slate-800/50 p-3 rounded-xl border border-slate-700">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <button 
            onClick={() => setActiveCategory('animal')}
            className={`${activeCategory === 'animal' ? 'bg-blue-600' : 'bg-slate-700'} hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-lg whitespace-nowrap btn-3d`}
          >
            أصوات الحيوانات
          </button>
          <button 
            onClick={() => setActiveCategory('nature')}
            className={`${activeCategory === 'nature' ? 'bg-blue-600' : 'bg-slate-700'} hover:bg-blue-500 text-slate-200 px-4 py-2 rounded-lg font-bold text-sm shadow-lg whitespace-nowrap btn-3d`}
          >
            أصوات طبيعية
          </button>
          <button 
            onClick={() => setActiveCategory('all')}
            className={`${activeCategory === 'all' ? 'bg-blue-600' : 'bg-slate-700'} hover:bg-blue-500 text-slate-200 px-4 py-2 rounded-lg font-bold text-sm shadow-lg whitespace-nowrap btn-3d`}
          >
            الكل
          </button>
        </div>

        <div className="relative w-full md:w-96">
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن صوت..." 
            className="w-full bg-slate-100 text-slate-800 rounded-lg py-2 pr-4 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium" 
          />
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500"></i>
        </div>

        <div className="flex gap-3 text-xl items-center">
          <button 
            onClick={onOpenConverter}
            className="bg-slate-700 hover:bg-slate-600 text-white w-10 h-10 rounded-lg flex items-center justify-center transition shadow-lg btn-3d" 
            title="نظام تحويل الأصوات"
          >
            <i className="fa-solid fa-gear"></i>
          </button>
          <i className="fa-solid fa-heart text-red-500 cursor-pointer hover:scale-110 transition"></i>
        </div>
      </div>
    </header>
  );
};

export default Header;
