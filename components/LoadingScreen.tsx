import React from 'react';

interface LoadingScreenProps {
  onCancel: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onCancel }) => {
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden font-serif-tc bg-background-light">
      
      {/* Background Motifs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-10 text-primary/30 rotate-45 animate-pulse">
          <span className="material-icons text-4xl">filter_vintage</span>
        </div>
        <div className="absolute top-1/3 right-20 text-primary/20 -rotate-12">
          <span className="material-icons text-2xl">filter_vintage</span>
        </div>
        <div className="absolute bottom-1/4 left-20 text-primary/40 rotate-90 animate-pulse delay-700">
          <span className="material-icons text-3xl">filter_vintage</span>
        </div>
      </div>

      {/* Central Content */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center w-full">
        
        {/* Animated Bucket */}
        <div className="relative mb-12 flex items-center justify-center">
          <div className="absolute w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
          
          <div className="relative z-20 w-64 h-64 flex items-center justify-center">
             {/* Rings */}
            <div className="absolute inset-0 border-2 border-primary/20 rounded-full scale-110 animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-0 border border-primary/10 rounded-full scale-125 animate-[spin_15s_linear_infinite_reverse]"></div>

            {/* Image Shaking Animation */}
            <div className="transform -rotate-6 animate-[bounce_1s_infinite]">
              <img 
                alt="Bamboo fortune sticks" 
                className="w-48 h-48 object-contain drop-shadow-2xl rounded-xl" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBROeoCGJy2WeOGHPanEIQoD-ztJZ8D_6vBjKKsqacNJwpNvdN6t_y08oXh2INXz8HmPbFOxD7NVyolSUNM2hMCglPiOY9YANBditQ_bqMJkI7X47y1zMAzgQ3PpPWj0zfN-5YyaeJz82pu7cKj4SsfZsifJ8enQ3HNEGdAp0egiQpnXaMARbxLn0TCMXu7WRiu-qhuT0hfg67kwuo1TcQ0CLA27aLPxAlQQhc_otZvQ93GZGDv8zdjoRpjaQjboysXWGnQaaPcp3uE"
              />
            </div>
            
            {/* Particles */}
            <div className="absolute -top-4 right-4 text-primary animate-bounce">
              <span className="material-icons text-xl">spa</span>
            </div>
            <div className="absolute -bottom-2 left-10 text-primary/60">
              <span className="material-icons text-lg">spa</span>
            </div>
          </div>
        </div>

        {/* Text */}
        <div className="space-y-4 max-w-xs">
          <h1 className="text-3xl font-bold text-primary tracking-widest flex items-center justify-center gap-2">
            抽籤中
            <span className="material-icons text-2xl animate-spin">auto_fix_high</span>
          </h1>
          <p className="text-primary/70 text-lg leading-relaxed font-light">
            正在為您祈求今日好運...
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mt-16 w-full max-w-[280px]">
          <div className="relative h-2 bg-primary/10 rounded-full overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-1/3 bg-primary rounded-full animate-[loading_2s_ease-in-out_infinite]"></div>
            <style>{`
              @keyframes loading {
                0% { left: -33%; width: 33%; }
                50% { width: 66%; }
                100% { left: 100%; width: 33%; }
              }
            `}</style>
          </div>
          
          <div className="flex justify-between mt-4 px-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={`text-primary ${i > 3 ? 'opacity-30' : ''}`}>
                <span className="material-icons text-sm">local_florist</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-12 w-full flex flex-col items-center gap-6">
        <div className="px-6 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
          <p className="text-sm text-primary tracking-wide">靈鳥傳信 · 靜候佳音</p>
        </div>
        <button 
          onClick={onCancel}
          className="text-primary/40 text-xs font-light hover:text-primary transition-colors cursor-pointer"
        >
          取消請求
        </button>
      </div>

    </div>
  );
};

export default LoadingScreen;
