import React, { useState, useEffect } from 'react';
import InputScreen from './components/InputScreen';
import LoadingScreen from './components/LoadingScreen';
import ResultScreen from './components/ResultScreen';
import { ScreenState, UserData, FortuneResult } from './types';
import { generateFortune } from './services/geminiService';

const App: React.FC = () => {
  const [screen, setScreen] = useState<ScreenState>(ScreenState.INPUT);
  const [userData, setUserData] = useState<UserData>({
    birthDate: '',
    birthTime: '4', // Default to 辰時
    category: null,
  });
  const [result, setResult] = useState<FortuneResult | null>(null);
  
  // Try to get key from Environment (Build time) or LocalStorage (Runtime)
  const [apiKey, setApiKey] = useState<string>('');

  useEffect(() => {
    // Priority: 1. Environment Variable, 2. Local Storage
    const envKey = process.env.API_KEY;
    const localKey = localStorage.getItem('gemini_api_key');
    
    if (envKey) {
      setApiKey(envKey);
    } else if (localKey) {
      setApiKey(localKey);
    }
  }, []);

  const handleUpdateApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('gemini_api_key', key);
  };

  const startFortuneTelling = async () => {
    if (!apiKey) {
      alert("請先點擊右上角設定您的 API Key 才能開始抽籤喔！");
      return;
    }

    setScreen(ScreenState.LOADING);
    
    // Minimum loading time for the "ritual" feel (2 seconds)
    const minLoadTime = new Promise(resolve => setTimeout(resolve, 2500));
    
    // API Call
    const apiCall = generateFortune(userData, apiKey);

    try {
      const [_, data] = await Promise.all([minLoadTime, apiCall]);
      setResult(data);
      setScreen(ScreenState.RESULT);
    } catch (error) {
      console.error("Failed to get fortune", error);
      setScreen(ScreenState.INPUT);
      alert("神明忙線中，請稍後再試。");
    }
  };

  const resetApp = () => {
    setResult(null);
    setScreen(ScreenState.INPUT);
    setUserData({
      birthDate: '',
      birthTime: '4',
      category: null,
    });
  };

  const cancelLoading = () => {
    setScreen(ScreenState.INPUT);
  };

  // Status Bar Mockup
  const StatusBar = () => (
    <div className="h-12 flex justify-between items-center px-8 w-full shrink-0 z-20">
      <span className="text-xs font-bold text-gray-700">9:41</span>
      <div className="flex gap-1 text-gray-700">
        <span className="material-icons text-[14px]">signal_cellular_alt</span>
        <span className="material-icons text-[14px]">wifi</span>
        <span className="material-icons text-[14px]">battery_full</span>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-0 sm:p-4">
      <div className="relative w-full max-w-[390px] h-[100dvh] sm:h-[844px] bg-cream sm:rounded-[3rem] shadow-2xl overflow-hidden sm:border-[8px] border-white flex flex-col floral-bg">
        
        {/* Decorative Corners for Desktop/Frame view */}
        <div className="hidden sm:block">
           <div className="absolute top-3 left-3 w-10 h-10 border-t-2 border-l-2 border-primary/40 rounded-tl-md pointer-events-none z-30"></div>
           <div className="absolute top-3 right-3 w-10 h-10 border-t-2 border-r-2 border-primary/40 rounded-tr-md pointer-events-none z-30"></div>
           <div className="absolute bottom-3 left-3 w-10 h-10 border-b-2 border-l-2 border-primary/40 rounded-bl-md pointer-events-none z-30"></div>
           <div className="absolute bottom-3 right-3 w-10 h-10 border-b-2 border-r-2 border-primary/40 rounded-br-md pointer-events-none z-30"></div>
        </div>

        {/* Global Background (Floral) */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden bg-cream">
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,249,240,0.8)_0%,rgba(252,228,236,0.6)_100%)]"></div>
           {/* Only show these specific background images on Input screen, result screen has its own */}
           {screen === ScreenState.INPUT && (
             <>
              <div className="absolute -top-4 -right-8 w-56 h-56 opacity-25">
                <img alt="Flower pattern" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOlJNUMA1Ahi6lQJ1da7SKMpoU5WfF2jJRneR5MeDh2azbKlzEOO_zyX9OEFzmI3j8Cmnro5NlmhH7iMLp7P_5OFcLtXV-68eInN41F30AybkmOkDKiT4_XVJOFtmUFS22_zuQj4wfEn9oGZzbnh1Myp9US4APOHea9SIhpGmJFZ7szlPqyZma0YVT2UBUgyxn0IMNdHdpufcptVwvrmEQWz5bECuvurXNuGB41kPTCn2TsY5-ulkFYR8B7Z4GVaRhxXAeGQnR-V7M"/>
              </div>
              <div className="absolute bottom-24 -left-12 w-48 h-48 opacity-20 rotate-12">
                <img alt="Floral pattern" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB43LXTmbEQz96_NAg5HDtMZG1JHePH2L8zKvtPOYEm52kySVVl0R4e1c6DyKjdI6hq_DgdabO-Tv5rp7IPtmCNVJyhKM1bIgfI3mP48ZdgfGj8NOW9ewWyGuznYOAZabTrvVCx2TDcb6XucpWdTpaMp_i56pQQS61Dt4OQ7U2ICI6QFLuZTtUuSp-P1eGQquRW5ApTR8xcNAgz9vhyDVfp1vdx94nUzd0fqodipyl203EMR5VrDmew-G2fliqflfdVDhAvPIx-agiY"/>
              </div>
             </>
           )}
        </div>

        {/* Status Bar */}
        <StatusBar />

        {/* Content Area */}
        <div className="relative z-10 flex-grow flex flex-col h-full overflow-hidden">
          {screen === ScreenState.INPUT && (
            <InputScreen 
              userData={userData} 
              setUserData={setUserData} 
              onStart={startFortuneTelling}
              apiKey={apiKey}
              onUpdateApiKey={handleUpdateApiKey}
            />
          )}
          
          {screen === ScreenState.LOADING && (
            <LoadingScreen onCancel={cancelLoading} />
          )}

          {screen === ScreenState.RESULT && result && (
            <ResultScreen result={result} onReset={resetApp} />
          )}
        </div>

        {/* iOS Home Indicator Mockup */}
        <div className="h-1.5 w-32 bg-gray-300 rounded-full mx-auto mb-2 shrink-0 z-20 absolute bottom-1 left-1/2 -translate-x-1/2"></div>
      </div>
    </div>
  );
};

export default App;