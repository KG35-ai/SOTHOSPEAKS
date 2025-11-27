import React from 'react';

const PatternBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 opacity-5 pointer-events-none overflow-hidden">
      <svg width="100%" height="100%">
        <defs>
          <pattern id="basotho-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 20 L20 0 L40 20 L20 40 Z" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-900"/>
            <circle cx="20" cy="20" r="4" fill="currentColor" className="text-gray-900"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#basotho-pattern)" />
      </svg>
    </div>
  );
};

export default PatternBackground;