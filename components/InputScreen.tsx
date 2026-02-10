import React, { useState } from 'react';
import { ZODIAC_HOURS, FortuneCategory, UserData } from '../types';

interface InputScreenProps {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  onStart: () => void;
  apiKey: string;
  onUpdateApiKey: (key: string) => void;
}

const InputScreen: React.FC<InputScreenProps> = ({ userData, setUserData, onStart, apiKey, onUpdateApiKey }) => {
  const [showSettings, setShowSettings] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserData(prev => ({ ...prev, birthDate: e.target.value }));
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setUserData(prev => ({ ...prev, birthTime: e.target.value }));
  };

  const handleCategorySelect = (category: FortuneCategory) => {
    setUserData(prev => ({ ...prev, category }));
  };

  const saveKey = () => {
    onUpdateApiKey(tempKey);
    setShowSettings(false);
  };

  const isFormValid = userData.birthDate && userData.category;

  return (
    <div className="relative w-full h-full flex flex-col px-8 pt-6 pb-12">
      {/* Settings Modal */}
      {showSettings && (
        <div className="absolute inset-0 z-50 bg-cream/95 backdrop-blur-md p-8 flex flex-col items-center justify-center animate-fade-in">
          <h3 className="font-serif-tc text-xl font-bold text-primary mb-6 tracking-widest">設定金鑰</h3>
          <p className="text-xs text-gray-500 mb-4 text-center leading-relaxed">
            請輸入 Google Gemini API Key 以啟動神明連線。<br/>您的金鑰僅會儲存在此設備上。
          </p>
          <input 
            type="password" 
            value={tempKey}
            onChange={(e) => setTempKey(e.target.value)}
            placeholder="AIzaSy..."
            className="w-full bg-white border border-primary/30 rounded-lg px-4 py-3 mb-6 focus:ring-2 focus:ring-primary/50 outline-none text-sm font-display"
          />
          <div className="flex gap-3 w-full">
            <button 
              onClick={() => setShowSettings(false)}
              className="flex-1 py-3 text-gray-500 font-bold font-serif-tc hover:bg-gray-100 rounded-lg transition-colors"
            >
              取消
            </button>
            <button 
              onClick={saveKey}
              className="flex-1 py-3 bg-primary text-white font-bold font-serif-tc rounded-lg shadow-md active:scale-95 transition-transform"
            >
              確認儲存
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-8 relative">
        <button 
          onClick={() => setShowSettings(true)}
          className="absolute right-0 top-0 p-2 text-primary/30 hover:text-primary transition-colors"
        >
          <span className="material-icons text-xl">settings</span>
        </button>
        
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4 border border-primary/20 shadow-sm">
          <span className="material-symbols-outlined text-primary text-4xl">storm</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 tracking-widest font-serif-tc">靈籤求緣</h1>
        <div className="flex items-center justify-center gap-2 mt-3">
          <div className="h-[1px] w-8 bg-primary/30"></div>
          <p className="text-primary font-medium text-sm tracking-wider">請輸入您的生辰資料</p>
          <div className="h-[1px] w-8 bg-primary/30"></div>
        </div>
      </div>

      {/* Form */}
      <div className="space-y-8 flex-grow">
        {/* Date Input */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 ml-1">
            <span className="material-symbols-outlined text-primary text-sm">filter_vintage</span>
            <label className="block text-sm font-semibold text-gray-700 tracking-widest font-serif-tc">出生日期</label>
          </div>
          <div className="relative group">
            <input
              type="date"
              value={userData.birthDate}
              onChange={handleDateChange}
              className="w-full bg-white/70 border-b-2 border-primary/20 border-t-0 border-x-0 rounded-none px-4 py-4 text-gray-800 focus:ring-0 focus:border-primary transition-all appearance-none cursor-pointer font-display"
            />
            <span className="material-icons absolute right-2 top-1/2 -translate-y-1/2 text-primary/40 pointer-events-none">calendar_month</span>
          </div>
        </div>

        {/* Time Input */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 ml-1">
            <span className="material-symbols-outlined text-primary text-sm">nest_eco_leaf</span>
            <label className="block text-sm font-semibold text-gray-700 tracking-widest font-serif-tc">出生時辰</label>
          </div>
          <div className="relative group">
            <select
              value={userData.birthTime}
              onChange={handleTimeChange}
              className="w-full bg-white/70 border-b-2 border-primary/20 border-t-0 border-x-0 rounded-none px-4 py-4 text-gray-800 focus:ring-0 focus:border-primary appearance-none cursor-pointer transition-all font-serif-tc"
            >
              {ZODIAC_HOURS.map((hour) => (
                <option key={hour.value} value={hour.value}>
                  {hour.label}
                </option>
              ))}
            </select>
            <span className="material-icons absolute right-2 top-1/2 -translate-y-1/2 text-primary/40 pointer-events-none">expand_more</span>
          </div>
        </div>

        {/* Category Selection */}
        <div className="pt-2">
          <label className="block text-xs font-semibold text-primary text-center mb-5 tracking-widest opacity-80 italic font-serif-tc">〜 擇一所求之事 〜</label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: FortuneCategory.LOVE, icon: 'favorite', label: '姻緣' },
              { id: FortuneCategory.CAREER, icon: 'payments', label: '事業' },
              { id: FortuneCategory.PEACE, icon: 'self_improvement', label: '平安' },
            ].map((item) => {
              const isSelected = userData.category === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleCategorySelect(item.id)}
                  className={`
                    rounded-lg py-4 flex flex-col items-center gap-2 transition-all active:scale-95
                    ${isSelected 
                      ? 'bg-primary text-white shadow-lg ring-1 ring-primary ring-offset-2 ring-offset-cream' 
                      : 'bg-primary/5 border border-primary/20 text-primary hover:bg-primary/10'}
                  `}
                >
                  <span className="material-symbols-outlined text-xl">{item.icon}</span>
                  <span className="text-xs font-bold font-serif-tc">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Start Button */}
      <div className="mt-auto pt-8">
        <div className="relative p-1">
          <div className="absolute inset-0 border border-primary/40 rounded-xl pointer-events-none"></div>
          <button
            onClick={onStart}
            disabled={!isFormValid}
            className={`
              w-full bg-gradient-to-b from-primary to-vintage-red text-white font-bold py-5 rounded-lg text-xl flex items-center justify-center gap-4 shadow-xl active:translate-y-0.5 transition-all tracking-[0.2em] font-serif-tc
              ${!isFormValid ? 'opacity-50 cursor-not-allowed grayscale' : ''}
            `}
          >
            <span className="material-symbols-outlined text-2xl">hardware</span>
            <span>開始抽籤</span>
          </button>
        </div>
        <p className="text-center text-[11px] text-gray-500 mt-6 px-6 leading-relaxed font-serif-tc">
          誠心靜思，祈求指引<br />
          所得籤詩僅供參考，凡事由天亦由人
        </p>
      </div>
    </div>
  );
};

export default InputScreen;