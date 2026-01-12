
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// GamingMonster-Nexus Supabase Connection
// Variables are expected from the environment or injected during deployment
const SUPABASE_URL = (window as any).SUPABASE_URL || process.env.SUPABASE_URL || '';
const SUPABASE_KEY = (window as any).SUPABASE_KEY || process.env.SUPABASE_KEY || '';

export const supabase = (SUPABASE_URL && SUPABASE_KEY) 
  ? createClient(SUPABASE_URL, SUPABASE_KEY) 
  : null;

// Quota Guard: 1GB Limit (Free Tier)
const MAX_QUOTA_BYTES = 1000 * 1024 * 1024; // 1GB
const WARNING_THRESHOLD = 900 * 1024 * 1024; // 900MB

export const checkQuota = async (): Promise<{ current: number, remaining: number, isWarning: boolean }> => {
  if (!supabase) return { current: 0, remaining: 0, isWarning: false };

  const { data, error } = await supabase
    .from('sounds_archive')
    .select('size');

  if (error) return { current: 0, remaining: 0, isWarning: false };

  const totalSize = (data || []).reduce((acc: number, item: any) => acc + (item.size || 0), 0);
  return {
    current: totalSize,
    remaining: MAX_QUOTA_BYTES - totalSize,
    isWarning: totalSize >= WARNING_THRESHOLD
  };
};

export const archiveSound = async (
  name: string, 
  url: string, 
  onStatusChange: (status: any) => void
) => {
  if (!supabase) {
    alert("يرجى ربط Supabase أولاً عبر متغيرات البيئة.");
    return;
  }

  try {
    onStatusChange('downloading');
    
    // 1. Fetch from Wiki
    const response = await fetch(url);
    const blob = await response.blob();
    const fileSize = blob.size;

    // 2. Check Quota Guard
    const quota = await checkQuota();
    if (quota.current + fileSize > MAX_QUOTA_BYTES) {
      onStatusChange('quota_exceeded');
      return;
    }

    onStatusChange('uploading');
    
    // 3. Upload to Storage
    const fileName = `${Date.now()}_${name.replace(/\s+/g, '_')}.ogg`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('animal-sounds')
      .upload(fileName, blob, { contentType: 'audio/ogg', upsert: true });

    if (uploadError) throw uploadError;

    // 4. Get Public URL
    const { data: urlData } = supabase.storage.from('animal-sounds').getPublicUrl(fileName);
    const publicUrl = urlData.publicUrl;

    // 5. Register in Database
    const { error: dbError } = await supabase
      .from('sounds_archive')
      .insert([
        { name, url: publicUrl, original_wiki_url: url, size: fileSize }
      ]);

    if (dbError) throw dbError;

    onStatusChange('success');
  } catch (error) {
    console.error("Archive Engine Error:", error);
    onStatusChange('error');
  }
};
