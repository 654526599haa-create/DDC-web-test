import React from 'react';

interface ControlPanelProps {
  speed: number;
  setSpeed: (val: number) => void;
  blurLevel: number;
  setBlurLevel: (val: number) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  speed,
  setSpeed,
  blurLevel,
  setBlurLevel,
}) => {
  return (
    <div className="pointer-events-auto bg-black/20 backdrop-blur-xl border border-white/10 p-6 rounded-2xl w-full max-w-xs shadow-2xl animate-fade-in-up">
      <div className="space-y-6">
        
        {/* Speed Control */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-medium uppercase tracking-wider text-white/70">
            <label htmlFor="speed-slider">Flow Speed</label>
            <span className="text-blue-300">{speed.toFixed(1)}x</span>
          </div>
          <input
            id="speed-slider"
            type="range"
            min="0.1"
            max="3"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/50 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110"
          />
        </div>

        {/* Blur Control */}
        <div className="space-y-2">
           <div className="flex justify-between items-center text-xs font-medium uppercase tracking-wider text-white/70">
            <label htmlFor="blur-slider">Diffusion</label>
            <span className="text-pink-300">{blurLevel}%</span>
          </div>
          <input
            id="blur-slider"
            type="range"
            min="0"
            max="150"
            step="1"
            value={blurLevel}
            onChange={(e) => setBlurLevel(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-pink-500/50 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-pink-500 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110"
          />
        </div>

      </div>
    </div>
  );
};