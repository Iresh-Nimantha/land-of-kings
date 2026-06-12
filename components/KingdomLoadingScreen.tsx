'use client';

import React, { useEffect, useState, useRef } from 'react';
import PremiumCrown from './PremiumCrown';
import './KingdomLoadingScreen.css';

interface KingdomLoadingScreenProps {
  onComplete?: () => void;
}

export default function KingdomLoadingScreen({ onComplete }: KingdomLoadingScreenProps) {
  const [isFading, setIsFading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const particleContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = particleContainerRef.current;
    if (!container) return;

    // Create realistic glowing embers
    const colors = ['#FF7A00', '#FF9500', '#FFB347', '#FFCC00'];

    for (let i = 0; i < 60; i++) {
      const particle = document.createElement('div');
      particle.className = 'ember-particle';

      // Randomize particle properties
      const size = Math.random() * 2 + 1; // 1px to 3px
      const left = Math.random() * 100;
      const duration = Math.random() * 4 + 3; // 3s to 7s
      const delay = Math.random() * 5;
      const blur = Math.random() * 2;

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${left}%`;
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.boxShadow = `0 0 ${size * 3}px ${colors[0]}`;
      particle.style.filter = `blur(${blur}px)`;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${delay}s`;

      container.appendChild(particle);
    }

    // Set loaded after progress completes (4 seconds)
    const loadTimer = setTimeout(() => {
      setIsLoaded(true);
    }, 4000);

    return () => {
      clearTimeout(loadTimer);
      container.innerHTML = '';
    };
  }, []);

  const handleEnterClick = () => {
    setIsFading(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 1000);
  };

  return (
    <div className={`loading-screen ${isFading ? 'fade-out' : ''}`}>
      {/* Background & Ambient Glow */}
      <div className="vignette"></div>
      <div className="ambient-glow"></div>

      {/* Fire Particles */}
      <div ref={particleContainerRef} className="particle-container"></div>

      <div className="content-stack">

        {/* Title */}
        <h1 className="title">The Kingdom Awaits...</h1>

        {/* Ornate Divider */}
        <div className="divider">
          <svg viewBox="0 0 300 20" width="300" height="20">
            {/* Left Line */}
            <line x1="0" y1="10" x2="135" y2="10" stroke="url(#gold-gradient)" strokeWidth="0.5" />
            {/* Center Diamonds */}
            <polygon points="150,2 156,10 150,18 144,10" fill="none" stroke="#C9A84C" strokeWidth="1" />
            <polygon points="150,5 153,10 150,15 147,10" fill="#FFD700" />
            <polygon points="135,10 139,8 143,10 139,12" fill="#C9A84C" />
            <polygon points="165,10 161,8 157,10 161,12" fill="#C9A84C" />
            {/* Right Line */}
            <line x1="165" y1="10" x2="300" y2="10" stroke="url(#gold-gradient)" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Loading Bar or Enter Button */}
        {!isLoaded ? (
          <div className="loading-wrapper">
            <div className="bar-track">
              <div className="bar-fill">
                <div className="bar-flare"></div>
              </div>
            </div>
            <p className="loading-label">ENTERING THE REALM</p>
          </div>
        ) : (
          <button
            onClick={handleEnterClick}
            className="enter-realm-btn"
            style={{
              marginTop: '20px',
              padding: '12px 36px',
              fontFamily: 'var(--font-cinzel), Cinzel, serif',
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '4px',
              color: '#ffe699',
              background: 'linear-gradient(180deg, rgba(138,102,28,0.2) 0%, rgba(216,178,75,0.1) 100%)',
              border: '1px solid #d8b24b',
              borderRadius: '0',
              cursor: 'pointer',
              outline: 'none',
              boxShadow: '0 0 15px rgba(216,178,75,0.2), inset 0 0 10px rgba(216,178,75,0.1)',
              transition: 'all 0.3s ease-in-out',
              animation: 'fadeIn 1s forwards, buttonPulse 2s infinite ease-in-out',
            }}
          >
            ENTER THE REALM
          </button>
        )}

      </div>
    </div>
  );
}