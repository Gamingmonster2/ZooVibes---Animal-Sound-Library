
export interface AnimalInfo {
  desc: string;
  habitat: string;
  diet: string;
  fact: string;
}

export interface SoundItem {
  id: string;
  name: string;
  url: string;
  image?: string;
  info?: AnimalInfo;
  category: 'animal' | 'nature' | 'other';
  color?: string;
  size?: number;
}

export interface PlayerState {
  currentSound: SoundItem | null;
  isPlaying: boolean;
  volume: number;
  isLoop: boolean;
  isAutoplay: boolean;
  currentTime: number;
  duration: number;
}

export type ArchivingStatus = 'idle' | 'downloading' | 'uploading' | 'success' | 'error' | 'quota_exceeded';
