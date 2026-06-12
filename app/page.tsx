'use client';
import { useState, useEffect, useRef } from 'react';
import Hero from '@/components/Hero';
import KingdomLoadingScreen from '@/components/KingdomLoadingScreen';
import Navbar from '@/components/Navbar';

import { Volume2, VolumeX } from 'lucide-react';

// In a real app, this would be imported from a config file
const TOTAL_SCENES = 1;

export default function Page() {
  const [ready, setReady] = useState(false);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const heroRef = useRef(null);

  // Initialize audio on client mount
  useEffect(() => {
    const audio = new Audio('/thunder.MP3');
    audio.loop = true;
    audio.volume = 0.55;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const handleEnterRealm = () => {
    if (audioRef.current) {
      audioRef.current.play().catch((err) => {
        console.warn('Audio playback was blocked or failed:', err);
      });
    }
    setReady(true);
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.muted = false;
        audioRef.current.play().catch(() => {});
        setIsMuted(false);
      } else {
        audioRef.current.muted = true;
        setIsMuted(true);
      }
    }
  };

  return (
    <main className="h-full relative overflow-hidden bg-[#050509]">
      {!ready && <KingdomLoadingScreen onComplete={handleEnterRealm} />}
      {ready && (
        <>
          <Navbar />
          <Hero 
            ref={heroRef}
            sceneIndex={sceneIndex} 
            onNextScene={() => {}}
          />
          {/* Floating Atmospheric Audio Toggle */}
          <button
            onClick={toggleMute}
            className="fixed bottom-6 right-6 z-[99] flex items-center justify-center w-12 h-12 rounded-full border border-[#e6c15c]/40 bg-black/75 text-[#e6c15c] hover:bg-black/90 hover:scale-105 hover:border-[#e6c15c]/80 transition-all duration-300 pointer-events-auto cursor-pointer"
            style={{ boxShadow: '0 0 15px rgba(230,193,92,0.2)' }}
            aria-label="Toggle atmospheric sound"
          >
            {isMuted ? (
              <VolumeX size={20} />
            ) : (
              <div className="relative flex items-center justify-center">
                <Volume2 size={20} />
                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e6c15c] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#e6c15c]"></span>
                </span>
              </div>
            )}
          </button>
        </>
      )}
    </main>
  );
}
