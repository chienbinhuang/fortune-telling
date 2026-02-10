import React from 'react';
import { FortuneResult } from '../types';

interface ResultScreenProps {
  result: FortuneResult;
  onReset: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ result, onReset }) => {

  const handleShare = async () => {
    const shareText = `【靈籤求緣】\n我求到了「${result.fortuneLevel}」！\n${result.number}：${result.title}\n\n${result.poem.join('\n')}\n\n快來看看你的運勢：`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: '靈籤求緣',
          text: shareText,
          url: shareUrl,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        alert('連結與籤詩已複製！快貼上傳給朋友吧！');
      } catch (err) {
        alert('無法複製連結，請手動分享瀏覽器網址。');
      }
    }
  };

  const handleSave = () => {
    alert('請使用手機截圖功能保存您的籤詩結果 📸');
  };

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden bg-background-light shadow-2xl">
      
      {/* Background Decor */}
      <div className="absolute top-[-20px] right-[-20px] w-64 h-64 opacity-40 pointer-events-none z-0">
        <img alt="Floral decoration" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBklmIjKr1eeEU5I72G90wym4jRIu5Vyw_kjnhB831PbvZEk9mXs-pawoYJjA0Tn-FTrRcdhTGXBT2mv_kbEpm9tSDZljnlQ4SPymn9Rwjb77PO5QSQi8JpRfm5ev-NTAfYKayZmRebyFMig_vTh2ZyjEYn_ocHbj5RPof3su7PskjnLYUD0uA2vRSZpgum8g2rfBQoIK2CJZp2Nu9fyIY0vDv1f542GqfbMpLGSX2REacrqMwJsbM0IzWqeoS4gJPeOKYh0xoTO9Ab"/>
      </div>
      <div className="absolute bottom-[10%] left-[-40px] w-56 h-56 opacity-30 pointer-events-none rotate-12 z-0">
        <img alt="Bird decoration" className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBpmiHx_J27SsY9cHNB6RbGKDxL15YWxeP-mhH5FKNksbRSLKQsHQPJ9NqrqxKKJIOsCR7oWiXl11b2Tl8fyd9nGpKtaX90tRG9vLRZwtw27Q-PkLmvYeWPuh2gEnYbdsCqlXC8XHuJpTFt3nppJHa_BME8Uos4W80lHFT88IRSnMV76HAah6witgB4IeBhV_sBuc3p2PXu46KU838UH0M_za_HIcmf6fnfNwPCapXARN2EjMlT4Y7tZYv6sE_L1o0S87SI016N20Q4"/>
      </div>

      {/* Header */}
      <header className="flex justify-between items-center px-6 py-4 z-10">
        <button onClick={onReset} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/60 backdrop-blur-md active:scale-95 transition-transform">
          <span className="material-icons-outlined text-primary">arrow_back_ios_new</span>
        </button>
        <h1 className="font-serif-tc text-xl font-bold text-primary tracking-widest">靈籤結果</h1>
        <button onClick={onReset} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/60 backdrop-blur-md">
          <span className="material-icons-outlined text-primary">history</span>
        </button>
      </header>

      {/* Main Content (Scrollable) */}
      <section className="flex-1 px-6 py-2 flex flex-col items-center justify-start overflow-y-auto z-10 no-scrollbar">
        
        {/* Fortune Paper */}
        <div className="relative w-full max-w-[340px] rounded-sm p-1 my-4 shadow-lg"
             style={{
               backgroundColor: '#fffaf0',
               backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuAhMM7-K-wgw_dT0IzeT5N1hL5cJzTX6nhcmdjeJXTb4ZOFd61NFlNOro6tFOO-8BVgbrQvTqIdcWavjTZOOBnvvjvIL6T2u04fw7pVZ7xOqbi-U5bysKX5QUt5DQU4hyGWL1Y_gnim3uarnQVdU7Amvaa6Dm6NZLWOjki6IjXRDj1gGEc-E4eGaR-26Q7Sns6UJUrS7BQL7gDowBKZGxzypOclnKFZfX7GZ37tRioMPuCz5UEvGeJ9XVS4EFN464hoJvVpexWu4fcn)'
             }}
        >
          <div className="border-2 border-primary outline outline-1 outline-primary outline-offset-4 rounded-sm p-4 flex flex-col items-center relative min-h-[520px] bg-[#fffaf0]/90">
            
            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.03]"
                 style={{ backgroundImage: 'radial-gradient(#d6336c 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }}>
            </div>

            {/* Level Badge */}
            <div className="z-10 bg-primary text-white px-8 py-1.5 rounded-sm text-lg font-serif-tc font-bold tracking-[0.5em] mb-6 shadow-md">
              {result.fortuneLevel}
            </div>

            {/* Stick Details */}
            <div className="flex flex-col items-center mb-6">
              <img alt="Stick head" className="w-14 h-14 object-contain mb-2" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkfRQRbuIcnhdTymQEM4jgaf-YWRA1wzL_pEvpzYWqBOcA9hKMLJWJYr9gBH0S1jrvHLsy3wTU-JMv4uy6Kvk-zJgKKEePJrCHjlgmHyLJLiAkqWw-w-Dh9pxYxraUB9lwczAnVCCHG_KFxBSQuWKtsTy_B0NgSS8Oq-ml6qtyIoahnqvSdTrZ_jo-mc1rY76oAeMyuKa97PH8YXA0XfklHiWrsnBV87ueWhKh17RnwLaTxoONsSkk-YYILsKMn6QJTuH1gEWaRGXK"/>
              <span className="font-serif-tc text-primary text-sm font-bold border-b border-primary/30 pb-1">
                {result.number} ・ {result.title}
              </span>
            </div>

            {/* Vertical Poem */}
            <div className="flex flex-row-reverse justify-center items-stretch gap-6 h-[220px] mb-8 font-serif-tc text-[#3d2a30]">
              {result.poem.map((line, idx) => (
                <p key={idx} className="writing-vertical text-2xl font-bold leading-none tracking-[0.2em]">{line}</p>
              ))}
            </div>

            {/* Divider */}
            <div className="flex items-center gap-2 w-full mb-6 opacity-30">
              <div className="h-[1px] flex-1 bg-primary"></div>
              <span className="material-icons-outlined text-primary text-xs">settings_suggest</span>
              <div className="h-[1px] flex-1 bg-primary"></div>
            </div>

            {/* Meaning */}
            <div className="w-full text-center px-2">
              <h4 className="font-serif-tc text-primary text-xs font-bold mb-2 tracking-widest">【 籤意 】</h4>
              <p className="font-serif-tc text-sm leading-relaxed text-[#7a5a64]">
                「{result.meaning}」
              </p>
            </div>
          </div>
        </div>

        {/* Advice Grid */}
        <div className="w-full grid grid-cols-3 gap-3 mb-10 max-w-[340px]">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 flex flex-col items-center border border-primary/10 shadow-sm">
            <span className="material-symbols-outlined text-primary mb-1">favorite</span>
            <span className="font-serif-tc text-[10px] opacity-60">姻緣</span>
            <span className="font-serif-tc text-sm font-bold text-center">{result.loveAdvice}</span>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 flex flex-col items-center border border-primary/10 shadow-sm">
            <span className="material-symbols-outlined text-primary mb-1">trending_up</span>
            <span className="font-serif-tc text-[10px] opacity-60">事業</span>
            <span className="font-serif-tc text-sm font-bold text-center">{result.careerAdvice}</span>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 flex flex-col items-center border border-primary/10 shadow-sm">
            <span className="material-symbols-outlined text-primary mb-1">account_balance_wallet</span>
            <span className="font-serif-tc text-[10px] opacity-60">財運</span>
            <span className="font-serif-tc text-sm font-bold text-center">{result.wealthAdvice}</span>
          </div>
        </div>
      </section>

      {/* Footer Actions */}
      <footer className="px-8 pb-10 pt-4 bg-gradient-to-t from-background-light via-background-light to-transparent z-20">
        <div className="flex flex-col gap-3">
          <button 
            onClick={handleSave}
            className="w-full bg-primary text-white font-serif-tc font-bold py-4 rounded-full shadow-lg shadow-primary/30 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <span className="material-icons-outlined">save_alt</span>
            儲存結果
          </button>
          <div className="flex gap-3">
            <button 
              onClick={handleShare}
              className="flex-1 bg-white border-2 border-primary/20 text-primary font-serif-tc font-bold py-4 rounded-full flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
            >
              <span className="material-icons-outlined text-xl">share</span>
              分享好友
            </button>
            <button 
              onClick={onReset}
              className="w-14 h-14 bg-white border-2 border-primary/20 text-primary rounded-full flex items-center justify-center active:scale-[0.98] transition-transform"
            >
              <span className="material-icons-outlined">refresh</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ResultScreen;