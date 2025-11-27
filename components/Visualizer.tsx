import React from 'react';

interface VisualizerProps {
  volume: number;
  isActive: boolean;
}

const Visualizer: React.FC<VisualizerProps> = ({ volume, isActive }) => {
  // Volume is typically low, e.g., 0.01 to 0.1 for speech. 
  // We amplify it for visual impact.
  const scale = isActive ? 1 + Math.min(volume * 8, 1.5) : 1;
  const colorIntensity = isActive ? Math.min(volume * 10, 1) : 0;

  return (
    <div className="relative flex items-center justify-center w-64 h-64">
      {/* Outer Rings */}
      {isActive && (
        <>
          <div className="absolute inset-0 rounded-full border border-orange-200 opacity-20 animate-[ping_3s_linear_infinite]" />
          <div className="absolute inset-4 rounded-full border border-orange-300 opacity-20 animate-[ping_2s_linear_infinite]" />
        </>
      )}

      {/* Main Orb */}
      <div 
        className="rounded-full shadow-[0_0_60px_rgba(234,88,12,0.4)] transition-all duration-75 ease-out"
        style={{
          width: '8rem',
          height: '8rem',
          transform: `scale(${scale})`,
          background: `radial-gradient(circle at 30% 30%, rgb(251, 146, 60), rgb(194, 65, 12))`,
          opacity: isActive ? 0.9 : 0.4,
        }}
      >
        <div className="absolute inset-0 rounded-full bg-white opacity-10 blur-xl" />
      </div>

      {/* Status Text */}
      <div className="absolute bottom-[-3rem] text-center w-full transition-opacity duration-500">
        <span className={`text-sm font-medium tracking-widest uppercase ${isActive ? 'text-orange-600' : 'text-gray-400'}`}>
          {isActive ? 'Listening...' : 'Ready'}
        </span>
      </div>
    </div>
  );
};

export default Visualizer;