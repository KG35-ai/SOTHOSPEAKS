import React from 'react';
import { useGeminiLive } from './hooks/useGeminiLive';
import { ConnectionState } from './types';
import Visualizer from './components/Visualizer';
import PatternBackground from './components/PatternBackground';

// Icons
const MicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
    <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
    <line x1="12" y1="19" x2="12" y2="23"/>
    <line x1="8" y1="23" x2="16" y2="23"/>
  </svg>
);

const StopIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="6" width="12" height="12" rx="2" ry="2"/>
  </svg>
);

const LoaderIcon = () => (
  <svg className="animate-spin" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
);

const AlertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

export default function App() {
  const { connect, disconnect, connectionState, volume, error } = useGeminiLive();

  const handleToggle = () => {
    if (connectionState === ConnectionState.CONNECTED) {
      disconnect();
    } else {
      connect();
    }
  };

  const isConnected = connectionState === ConnectionState.CONNECTED;
  const isConnecting = connectionState === ConnectionState.CONNECTING;
  const isError = connectionState === ConnectionState.ERROR;

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-between p-6 overflow-hidden">
      <PatternBackground />
      
      {/* Header */}
      <header className="z-10 w-full max-w-md flex flex-col items-center mt-8">
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight mb-2">SothoSpeak</h1>
        <p className="text-center text-gray-600 text-sm">
          Learn Sesotho naturally. Talk to Thabo, your AI tutor.
        </p>
      </header>

      {/* Main Visualizer Area */}
      <main className="z-10 flex-1 flex flex-col items-center justify-center w-full max-w-lg my-8">
        
        {isError && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700 max-w-xs animate-in fade-in slide-in-from-bottom-4">
            <AlertIcon />
            <span className="text-sm font-medium">{error || "Connection failed"}</span>
          </div>
        )}

        <div className="relative">
          <Visualizer volume={volume} isActive={isConnected} />
        </div>
        
        {!isConnected && !isConnecting && !isError && (
          <div className="mt-12 text-center space-y-2 animate-in fade-in zoom-in duration-500 delay-100">
            <p className="text-gray-500 italic">"Dumela! O phela joang?"</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest">Tap mic to start</p>
          </div>
        )}
      </main>

      {/* Controls */}
      <footer className="z-10 w-full max-w-md mb-8 flex flex-col items-center gap-6">
        
        {/* Connection Status Badge */}
        <div className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wider transition-colors duration-300
          ${isConnected ? 'bg-green-100 text-green-700' : 
            isConnecting ? 'bg-yellow-100 text-yellow-700' : 
            isError ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-500'}`}>
          {connectionState === ConnectionState.CONNECTED && "LIVE • CONNECTED"}
          {connectionState === ConnectionState.CONNECTING && "CONNECTING..."}
          {connectionState === ConnectionState.DISCONNECTED && "OFFLINE"}
          {connectionState === ConnectionState.ERROR && "ERROR"}
        </div>

        {/* Main Action Button */}
        <button
          onClick={handleToggle}
          disabled={isConnecting}
          className={`
            group relative flex items-center justify-center w-20 h-20 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none ring-4 ring-offset-2
            ${isConnected 
              ? 'bg-red-500 hover:bg-red-600 text-white ring-red-100 shadow-red-200' 
              : 'bg-orange-600 hover:bg-orange-700 text-white ring-orange-100 shadow-orange-200'}
            ${isConnecting ? 'opacity-80 cursor-not-allowed' : ''}
          `}
          aria-label={isConnected ? "End conversation" : "Start conversation"}
        >
          {isConnecting ? (
            <LoaderIcon />
          ) : isConnected ? (
            <StopIcon />
          ) : (
            <MicIcon />
          )}
          
          {/* Ripple effect hint when idle */}
          {!isConnected && !isConnecting && (
            <span className="absolute inset-0 rounded-full animate-ping bg-orange-500 opacity-20 pointer-events-none"></span>
          )}
        </button>

        <p className="text-xs text-gray-400 text-center max-w-xs">
          Powered by Gemini 2.5 Live API. Requires microphone access.
        </p>
      </footer>
    </div>
  );
}