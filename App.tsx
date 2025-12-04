import React, { useState } from 'react';
import { Aurora } from './components/Aurora';
import { ControlPanel } from './components/ControlPanel';

const App: React.FC = () => {
  const [speed, setSpeed] = useState(1);
  const [blurLevel, setBlurLevel] = useState(100);
  const [showControls, setShowControls] = useState(true);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#170F29]">
      {/* The main visual layer */}
      <Aurora speed={speed} blurLevel={blurLevel} />

      {/* Overlay UI */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-8 z-10">
        <header className="flex justify-between items-start">
          <div>
            <h1 className="text-white/90 text-4xl font-light tracking-tighter">Aurora Flow</h1>
            <p className="text-white/50 text-sm mt-2 tracking-wide uppercase">Generative SVG Ambient</p>
          </div>
          <button 
            onClick={() => setShowControls(!showControls)}
            className="pointer-events-auto text-white/50 hover:text-white transition-colors p-2 rounded-full hover:bg-white/10"
          >
            {showControls ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            )}
          </button>
        </header>

        <div className="flex justify-end items-end">
           {showControls && (
             <ControlPanel 
               speed={speed} 
               setSpeed={setSpeed} 
               blurLevel={blurLevel} 
               setBlurLevel={setBlurLevel} 
             />
           )}
        </div>
      </div>
    </div>
  );
};

export default App;