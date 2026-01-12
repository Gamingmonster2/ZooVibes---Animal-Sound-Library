
import React, { useEffect, useState } from 'react';
import { archiveSound, checkQuota, supabase } from '../services/supabase';
import { ArchivingStatus } from '../types';

interface WikiFile {
  title: string;
  url: string;
}

const WikiSounds: React.FC = () => {
  const [wikiFiles, setWikiFiles] = useState<WikiFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [archivingStates, setArchivingStates] = useState<Record<string, ArchivingStatus>>({});
  const [quotaInfo, setQuotaInfo] = useState({ current: 0, isWarning: false });

  const refreshQuota = async () => {
    const info = await checkQuota();
    setQuotaInfo({ current: info.current, isWarning: info.isWarning });
  };

  useEffect(() => {
    const fetchWikiSounds = async () => {
      // Use a slightly different endpoint or limit to get more consistent results
      const wikiEndpoint = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=categorymembers&gcmtitle=Category:Animal_sounds&gcmlimit=6&prop=imageinfo&iiprop=url";
      try {
        const res = await fetch(wikiEndpoint);
        const data = await res.json();
        if (data.query && data.query.pages) {
          const files = Object.values(data.query.pages).map((p: any) => ({
            title: p.title.replace('File:', '').replace(/\.[^/.]+$/, "").replace(/_/g, " "),
            url: p.imageinfo?.[0]?.url
          })).filter(f => f.url);
          setWikiFiles(files);
        }
      } catch (err) {
        console.error("Failed fetching Wikipedia sounds", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWikiSounds();
    refreshQuota();
  }, []);

  const handleArchive = async (file: WikiFile) => {
    await archiveSound(file.title, file.url, (status) => {
      setArchivingStates(prev => ({ ...prev, [file.url]: status }));
      if (status === 'success') refreshQuota();
    });
  };

  const getStatusLabel = (status: ArchivingStatus) => {
    switch (status) {
      case 'downloading': return 'جاري السحب...';
      case 'uploading': return 'جاري الرفع...';
      case 'success': return 'تمت الأرشفة!';
      case 'error': return 'فشل الحفظ';
      case 'quota_exceeded': return 'الحصة ممتلئة!';
      default: return 'أرشفة سحابية';
    }
  };

  return (
    <div className="bg-slate-800/40 rounded-xl border border-slate-700 p-4 md:p-6 mb-24 backdrop-blur-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-700 pb-4">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-bold text-green-400">أصوات من ويكيبيديا (مباشر)</h2>
          <div className="hidden md:block flex-1 bg-gradient-to-l from-transparent to-green-500/20 h-0.5 w-32"></div>
        </div>
        
        {supabase && (
          <div className={`text-xs px-3 py-1 rounded-full border ${quotaInfo.isWarning ? 'bg-red-900/20 border-red-500 text-red-300' : 'bg-green-900/20 border-green-500 text-green-300'}`}>
            <i className="fa-solid fa-database ml-1"></i>
            استهلاك الحصة: {(quotaInfo.current / (1024 * 1024)).toFixed(1)}MB / 1000MB
            {quotaInfo.isWarning && " (تحذير: سعة منخفضة)"}
          </div>
        )}
      </div>
      
      {loading ? (
        <div className="col-span-full text-center py-10 text-slate-400">
          <i className="fa-solid fa-circle-notch animate-spin text-3xl mb-3 text-green-500"></i>
          <p>جاري الاتصال بقاعدة بيانات ويكيبيديا...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wikiFiles.map((file, i) => {
            const status = archivingStates[file.url] || 'idle';
            return (
              <div key={i} className="bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-lg flex flex-col">
                <h3 className="text-white font-bold mb-2 text-center truncate" title={file.title}>{file.title}</h3>
                <audio controls className="w-full mb-3 mt-auto dir-ltr" crossOrigin="anonymous">
                  {/* Provide direct src with type hint for better compatibility */}
                  <source src={file.url} type="audio/ogg" />
                  <source src={file.url} type="audio/mpeg" />
                  <source src={file.url} />
                  متصفحك لا يدعم تشغيل هذا الملف.
                </audio>
                <button 
                  disabled={status !== 'idle' && status !== 'error'}
                  onClick={() => handleArchive(file)}
                  className={`w-full py-2 rounded-lg font-bold transition btn-3d flex items-center justify-center gap-2 text-sm 
                    ${status === 'success' ? 'bg-slate-600 text-slate-300' : 'bg-green-600 hover:bg-green-500 text-white'}
                    ${status === 'quota_exceeded' ? 'bg-red-600 text-white' : ''}
                  `}
                >
                  <i className={`fa-solid ${status === 'uploading' ? 'fa-spinner animate-spin' : 'fa-box-archive'}`}></i>
                  {getStatusLabel(status)}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WikiSounds;
