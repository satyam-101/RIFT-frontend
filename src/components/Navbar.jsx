import { useState } from 'react';

export default function Navbar({ onGoHome }) {
  const [isHome, setIsHome] = useState(true);

  const handleHome = () => {
    if (onGoHome) {
      onGoHome();
    }
    setIsHome(true);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-pharma-border bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div 
          className="flex cursor-pointer items-center gap-3"
          onClick={handleHome}
        >
          <span className="text-3xl">🧬</span>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              Pharma<span className="text-cyan-400">Guard</span>
            </h1>
            <p className="text-xs tracking-wide text-slate-400">
              Pharmacogenomic Risk Prediction System
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          
          
          <button
            onClick={handleHome}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            title="Go to Home"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
