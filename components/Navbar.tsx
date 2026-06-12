'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import GothicButton from './GothicButton';
import { Crown, Menu, X } from 'lucide-react';

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { title: 'HOME', path: '/' },
    { title: 'OUR STORY', path: '/our-story' },
    { title: 'ROYAL MENU', path: '/royal-menu' },
    { title: 'EVENTS', path: '/events' },
    { title: 'GALLERY', path: '/gallery' },
    { title: 'CONTACT', path: '/contact' },
  ];

  // Prevent scroll when mobile menu is open
  if (typeof window !== 'undefined') {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-transparent">
        
        {/* Fading Bottom Border ("Merging from left and right") */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#c9a84c]/40 to-transparent" />

        {/* Main Container */}
        <div 
          className="max-w-[1800px] mx-auto px-6 lg:px-20 h-[83px] flex items-center justify-between"
          style={{ fontFamily: 'var(--font-cinzel)'}}
        >

          {/* Logo (Scaled Up) */}
          <Link href="/" className="flex items-center z-50" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="relative w-[180px] lg:w-[220px] h-[120px] lg:h-[150px]">
              <Image
                src="/landLogo.png"
                alt="Land of Kings Logo"
                fill
                className="object-contain drop-shadow-lg"
                priority
              />
            </div>
          </Link>

          {/* DESKTOP: Menu (Larger Text, Centered) */}
          <div className="hidden lg:flex items-center gap-12 text-[14px] tracking-widest uppercase text-[#f0ece0] absolute left-1/2 -translate-x-1/2 drop-shadow-md">
            {menuItems.map((item) => {
              const isActive = pathname === item.path;

              return (
                <Link
                  key={item.title}
                  href={item.path}
                  className={`transition-all duration-300 hover:text-[#c9a84c] hover:scale-105 ${
                    isActive ? 'text-[#c9a84c]' : ''
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </div>

          {/* DESKTOP: CTA Button */}
          <div className="hidden lg:block flex-shrink-0">
            <GothicButton 
              variant="gold"
              label="RESERVE TABLE"
              icon={<Crown size={18} />}
              onClick={() => { window.location.href = '/reserve'; }}
            />
          </div>

          {/* MOBILE: Hamburger Toggle Button */}
          <button 
            className="lg:hidden z-50 text-[#c9a84c] p-2 hover:bg-[#c9a84c]/10 rounded-full transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>
      </nav>

      {/* MOBILE: Sidebar Overlay & Panel */}
      <div 
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {/* Dark Blurred Backdrop */}
        <div 
          className="absolute inset-0 bg-black/70 backdrop-blur-md"
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Sliding Sidebar Panel */}
        <div 
          className={`absolute top-0 right-0 w-[75vw] sm:w-[350px] h-full bg-[#050509] border-l border-[#c9a84c]/20 shadow-[-10px_0_30px_rgba(0,0,0,0.8)] flex flex-col pt-[120px] px-8 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{ fontFamily: 'var(--font-cinzel)'}}
        >
          {/* Mobile Links */}
          <div className="flex flex-col gap-6 text-[15px] tracking-[0.2em] uppercase text-[#f0ece0]">
            {menuItems.map((item) => {
              const isActive = pathname === item.path;

              return (
                <Link
                  key={item.title}
                  href={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`border-b border-[#c9a84c]/10 pb-4 transition-colors duration-300 hover:text-[#c9a84c] ${
                    isActive ? 'text-[#c9a84c]' : ''
                  }`}
                >
                  {item.title}
                </Link>
              );
            })}
          </div>

          {/* Mobile CTA Button */}
          <div className="mt-10 flex justify-start">
            <GothicButton 
              variant="gold"
              label="RESERVE TABLE"
              icon={<Crown size={16} />}
              onClick={() => { 
                setIsMobileMenuOpen(false);
                window.location.href = '/reserve'; 
              }}
            />
          </div>
          
          {/* Ornate bottom accent for sidebar */}
          <div className="mt-auto mb-8 flex justify-center opacity-50">
            <Crown size={24} className="text-[#c9a84c]" />
          </div>
        </div>
      </div>
    </>
  );
}