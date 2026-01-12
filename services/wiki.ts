
import { SoundItem } from '../types';

export const searchWikiMedia = async (animalName: string): Promise<Partial<SoundItem> | null> => {
  try {
    // البحث عن ملفات صوتية مرتبطة بالاسم
    const wikiEndpoint = `https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${animalName}+sound+filetype:audio&gsrlimit=1&prop=imageinfo&iiprop=url`;
    
    const res = await fetch(wikiEndpoint);
    const data = await res.json();
    
    if (data.query && data.query.pages) {
      const page = Object.values(data.query.pages)[0] as any;
      if (page.imageinfo && page.imageinfo[0]) {
        return {
          url: page.imageinfo[0].url,
          name: animalName
        };
      }
    }
    
    // محاولة ثانية ببحث أوسع عن الصورة إذا لم نجد الصوت
    const imgEndpoint = `https://ar.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages&titles=${animalName}&pithumbsize=600`;
    const imgRes = await fetch(imgEndpoint);
    const imgData = await imgRes.json();
    
    if (imgData.query && imgData.query.pages) {
      const page = Object.values(imgData.query.pages)[0] as any;
      if (page.thumbnail) {
        return {
          image: page.thumbnail.source,
          name: animalName
        };
      }
    }

    return null;
  } catch (error) {
    console.error(`Wiki search failed for ${animalName}:`, error);
    return null;
  }
};
