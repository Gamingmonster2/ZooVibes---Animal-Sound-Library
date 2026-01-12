
import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { INITIAL_SOUNDS, ANIMAL_DIRECTORY } from './constants';
import { SoundItem, PlayerState } from './types';
import Header from './components/Header';
import Challenge from './components/Challenge';
import SoundCard from './components/SoundCard';
import SoundList from './components/SoundList';
import WikiSounds from './components/WikiSounds';
import PersistentPlayer from './components/PersistentPlayer';
import ConverterModal from './components/ConverterModal';
import InfoPanel from './components/InfoPanel';
import { searchWikiMedia } from './services/wiki';
import { getAnimalFact } from './services/gemini';

const App: React.FC = () => {
  const [sounds, setSounds] = useState<SoundItem[]>(INITIAL_SOUNDS);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'animal' | 'nature'>('all');
  const [isConverterOpen, setIsConverterOpen] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const [playerState, setPlayerState] = useState<PlayerState>({
    currentSound: null,
    isPlaying: false,
    volume: 1,
    isLoop: false,
    isAutoplay: false,
    currentTime: 0,
    duration: 0,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // دالة لاكتشاف حيوان جديد من القائمة الـ 500
  const discoverAnimal = async (name: string) => {
    // إذا كان الحيوان موجوداً بالفعل، لا تفعل شيئاً
    if (sounds.some(s => s.name === name)) return;

    const media = await searchWikiMedia(name);
    if (media && media.url) {
      const fact = await getAnimalFact(name);
      const newSound: SoundItem = {
        id: `discover-${Date.now()}-${name}`,
        name: name,
        url: media.url,
        image: media.image || `https://picsum.photos/seed/${name}/600/400`,
        category: 'animal',
        color: 'from-indigo-600 to-blue-500',
        info: fact
      };
      setSounds(prev => [...prev, newSound]);
    }
  };

  // جلب دفعة جديدة من القائمة الـ 500 عند البحث أو التمرير
  useEffect(() => {
    const discoverBatch = async () => {
      if (searchQuery.length > 1) {
        const matches = ANIMAL_DIRECTORY.filter(name => 
          name.includes(searchQuery) && !sounds.some(s => s.name === name)
        ).slice(0, 3);
        
        for (const name of matches) {
          await discoverAnimal(name);
        }
      }
    };
    discoverBatch();
  }, [searchQuery]);

  const handlePlaySound = useCallback((sound: SoundItem) => {
    setPlayerState(prev => ({
      ...prev,
      currentSound: sound,
      isPlaying: true
    }));
    setShowInfo(!!sound.info);
    if (audioRef.current) audioRef.current.load();
  }, []);

  const filteredSounds = useMemo(() => {
    return sounds.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [sounds, searchQuery, activeCategory]);

  const paginatedSounds = filteredSounds.slice(0, currentPage * itemsPerPage);

  return (
    <div className="min-h-screen pb-40 text-white overflow-x-hidden">
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        onOpenConverter={() => setIsConverterOpen(true)}
      />

      <main className="container mx-auto px-4">
        <Challenge onPlaySound={handlePlaySound} />

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-blue-300">
            المكتبة ({filteredSounds.length} حيوان مكتشف)
          </h2>
          <div className="text-sm text-slate-400">جاري البحث في قائمة الـ 500 حيوان...</div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {paginatedSounds.map(sound => (
            <SoundCard 
              key={sound.id} 
              sound={sound} 
              onPlay={() => handlePlaySound(sound)} 
              isActive={playerState.currentSound?.id === sound.id}
            />
          ))}
        </div>

        {paginatedSounds.length < filteredSounds.length && (
          <div className="flex justify-center mb-12">
            <button 
              onClick={() => setCurrentPage(prev => prev + 1)}
              className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-bold shadow-lg btn-3d"
            >
              عرض المزيد من الحيوانات
            </button>
          </div>
        )}

        <WikiSounds />
      </main>

      <PersistentPlayer 
        state={playerState}
        setState={setPlayerState}
        onTogglePlay={() => setPlayerState(prev => ({ ...prev, isPlaying: !prev.isPlaying }))}
        onSkip={(val) => { if (audioRef.current) audioRef.current.currentTime += val; }}
        onSeek={(val) => { if (audioRef.current) audioRef.current.currentTime = val; }}
      />

      {isConverterOpen && (
        <ConverterModal 
          onClose={() => setIsConverterOpen(false)} 
          onAddSound={(newSound) => setSounds(prev => [newSound, ...prev])}
        />
      )}

      {showInfo && playerState.currentSound?.info && (
        <InfoPanel 
          sound={playerState.currentSound} 
          onClose={() => setShowInfo(false)} 
        />
      )}

      <audio 
        ref={audioRef}
        src={playerState.currentSound?.url || ''}
        onTimeUpdate={() => {
          if (audioRef.current) setPlayerState(prev => ({
            ...prev,
            currentTime: audioRef.current?.currentTime || 0,
            duration: audioRef.current?.duration || 0
          }));
        }}
        onEnded={() => setPlayerState(prev => ({ ...prev, isPlaying: false }))}
        crossOrigin="anonymous"
      />
    </div>
  );
};

export default App;
