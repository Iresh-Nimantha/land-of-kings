'use client';

import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import GothicButton from '@/components/GothicButton';
import { Crown, Compass } from 'lucide-react';

export default async function StubPage({ params }: { params: Promise<{ stub: string[] }> }) {
  const resolvedParams = await params;
  const currentStub = resolvedParams.stub?.[0] || '';
  const pageTitle = currentStub
    .replace('-', ' ')
    .toUpperCase();

  return (
    <main className="min-h-screen relative overflow-hidden bg-[#050509] flex flex-col items-center justify-center px-6" style={{ fontFamily: 'var(--font-cinzel), Cinzel, serif' }}>
      <Navbar />

      {/* Cinematic Vignette */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 85% 85% at 50% 50%, rgba(0,0,0,0.2) 40%, rgba(5,5,12,0.8) 80%, rgba(3,3,10,0.95) 100%)',
          zIndex: 1,
        }}
      />

      {/* Ambient Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(230,193,92,0.06) 0%, transparent 70%)',
          zIndex: 1,
        }}
      />

      {/* Medieval Content Card */}
      <div 
        className="relative z-10 flex flex-col items-center text-center max-w-md p-8 md:p-12 border border-[#e6c15c]/20 bg-black/60 backdrop-blur-md"
        style={{
          boxShadow: '0 10px 40px rgba(0,0,0,0.8), inset 0 0 20px rgba(230,193,92,0.05)',
        }}
      >
        {/* Crown Icon */}
        <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-full border border-[#e6c15c]/30 bg-black/40 text-[#e6c15c]">
          <Crown size={28} className="animate-pulse" />
        </div>

        {/* Section Title */}
        <h1 
          className="text-2xl md:text-3xl font-bold tracking-widest mb-4"
          style={{
            background: 'linear-gradient(180deg, #fffae6 0%, #e6c15c 50%, #b38e2d 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 2px 10px rgba(230,193,92,0.2))',
          }}
        >
          {pageTitle || 'CHAMBER'}
        </h1>

        {/* Ornate Divider */}
        <div className="flex items-center gap-3 w-full justify-center mb-6">
          <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#e6c15c]/45" />
          <span className="text-[10px] text-[#e6c15c]/60">✦</span>
          <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#e6c15c]/45" />
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed text-[#f0ece0]/70 mb-8 max-w-sm">
          The royal scrolls for the <span className="text-[#e6c15c]">{pageTitle || 'Chamber'}</span> are currently being written. 
          Return to the main courtyard to explore the manor.
        </p>

        {/* Back Button */}
        <div className="pointer-events-auto">
          <GothicButton
            variant="gold"
            label="RETURN TO COURTYARD"
            icon={<Compass size={16} />}
            onClick={() => { window.location.href = '/'; }}
          />
        </div>
      </div>
    </main>
  );
}
