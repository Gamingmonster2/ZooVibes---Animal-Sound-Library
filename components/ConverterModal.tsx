
import React, { useState } from 'react';
import { SoundItem } from '../types';
import { getAnimalFact } from '../services/gemini';

interface ConverterModalProps {
  onClose: () => void;
  onAddSound: (sound: SoundItem) => void;
}

const ConverterModal: React.FC<ConverterModalProps> = ({ onClose, onAddSound }) => {
  const [step, setStep] = useState<'form' | 'process' | 'success'>('form');
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>(['Initializing conversion engine...']);

  const startConversion = async () => {
    if (!name || !url) return;
    setStep('process');
    
    // Simulate process
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        finish();
      }
      setProgress(p);
      setLogs(prev => [...prev, `Processing frame ${Math.floor(p * 2.4)}...`]);
    }, 300);

    const finish = async () => {
      // Use Gemini to check if it's an animal and get info
      const info = await getAnimalFact(name);
      
      const newSound: SoundItem = {
        id: `custom-${Date.now()}`,
        name,
        url,
        category: 'animal', // default for now
        color: 'from-purple-600 to-indigo-600',
        info: info.desc === 'فشل في جلب المعلومات.' ? undefined : info
      };
      
      onAddSound(newSound);
      setStep('success');
    };
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full md:w-[600px] bg-slate-900 border border-slate-600 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <i className="fa-solid fa-microchip text-blue-500"></i>نظام تحويل الصوت الذكي
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-white"><i className="fa-solid fa-xmark text-xl"></i></button>
        </div>
        
        <div className="p-6 overflow-y-auto">
          {step === 'form' && (
            <div className="space-y-4">
              <div>
                <label className="block text-slate-400 text-sm mb-1">اسم الصوت (مثال: الشمبانزي)</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white focus:border-blue-500 outline-none" 
                  placeholder="مثال: زقزقة العصافير" 
                />
              </div>
              <div>
                <label className="block text-slate-400 text-sm mb-1">رابط الملف الصوتي</label>
                <input 
                  type="text" 
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2 text-white focus:border-blue-500 outline-none dir-ltr" 
                  placeholder="https://example.com/sound.mp3" 
                />
              </div>
              <div className="bg-blue-900/20 border border-blue-500/30 p-3 rounded-lg text-xs text-blue-200 leading-relaxed">
                <i className="fa-solid fa-info-circle ml-1"></i>
                سيقوم النظام تلقائياً بتحليل الاسم عبر <strong>Gemini AI</strong> لتوفير معلومات تعليمية شاملة.
              </div>
              <button 
                onClick={startConversion}
                className="w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white font-bold py-3 rounded-xl shadow-lg btn-3d flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-bolt"></i> بدء التحويل والإضافة
              </button>
            </div>
          )}

          {step === 'process' && (
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-slate-300 mb-1">
                <span>جاري المعالجة والتحليل...</span>
                <span>{Math.floor(progress)}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-4 overflow-hidden border border-slate-700">
                <div 
                  className="bg-blue-500 h-full transition-all duration-300 relative overflow-hidden" 
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-shimmer"></div>
                </div>
              </div>
              <div className="bg-black rounded-lg p-3 font-mono text-xs h-40 overflow-y-auto border border-slate-700 shadow-inner dir-ltr">
                {logs.map((log, i) => (
                  <div key={i} className="text-green-500">{`> ${log}`}</div>
                ))}
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg animate-bounce">
                <i className="fa-solid fa-check text-3xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">تم التحويل بنجاح!</h3>
              <p className="text-slate-400 mb-6">تمت إضافة الصوت وتعزيزه بالذكاء الاصطناعي.</p>
              <button onClick={onClose} className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2 rounded-lg font-bold">إغلاق</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConverterModal;
