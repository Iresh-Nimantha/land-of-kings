'use client';

import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Crown } from 'lucide-react';
import GothicButton from './GothicButton';

const ThreeScene = dynamic(() => import('./ThreeScene'), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

const SCENE_ASSETS = [
  {
    sky: '/sky.mp4',
    castle: '/castle.png',
    fog: '/fog.png',
    forest: '/forest.png',
  },
];

const imgStyle: React.CSSProperties = {
  position: 'absolute',
  top: '50%', left: '50%',
  transform: 'translate3d(-50%, -50%, 0)', // Force GPU hardware acceleration
  width: '100%', height: '100%',
  objectFit: 'cover',
  display: 'block',
  willChange: 'transform',
};

const layerStyle = (h: string, top: string): React.CSSProperties => ({
  position: 'absolute',
  top,
  left: '50%',
  transform: 'translate3d(-50%, 0, 0)', // Force GPU hardware acceleration
  width: '100vw',
  height: h,
  overflow: 'hidden',
  willChange: 'transform',
});

// ─────────────────────────────────────────────────────────────────────────────
export default forwardRef(function Hero(
  { sceneIndex, onNextScene }: { sceneIndex: number; onNextScene: () => void },
  ref
) {
  const skyRef = useRef<HTMLDivElement>(null);
  const castleRef = useRef<HTMLDivElement>(null);
  const forestRef = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);
  const fogRef = useRef<HTMLDivElement>(null);
  const bottomFogRef = useRef<HTMLDivElement>(null);
  const lanternRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useImperativeHandle(ref, () => ({
    animateTransition: () => { onNextScene(); },
  }));

  const assets = SCENE_ASSETS[sceneIndex];

  useEffect(() => {
    const skyNode = skyRef.current;
    const castleNode = castleRef.current;
    const fogNode = fogRef.current;
    const bottomFogNode = bottomFogRef.current;
    const lanternNode = lanternRef.current;

    if (!skyNode || !castleNode || !vignetteRef.current || !fogNode || !lanternNode || !sectionRef.current) return;

    gsap.set(skyNode, { scale: 1.05, opacity: 0 });
    gsap.set(castleNode, { y: 60, opacity: 0, scale: 1.02 });
    gsap.set(vignetteRef.current, { opacity: 0 });
    gsap.set(fogNode, { opacity: 0.2 });
    gsap.set(lanternNode, { opacity: 0 });

    const staggerItems = sectionRef.current.querySelectorAll('.stagger-item');
    if (staggerItems.length > 0) gsap.set(staggerItems, { opacity: 0, y: 20 });

    const tl = gsap.timeline();
    tl.to(skyNode, { scale: 1, opacity: 1, duration: 3, ease: 'power2.out' });
    tl.to(castleNode, { y: 0, opacity: 1, scale: 1, duration: 3, ease: 'power3.out' }, '-=2.4');
    tl.to(vignetteRef.current, { opacity: 1, duration: 2.5, ease: 'power2.inOut' }, '-=2.5');
    tl.to(lanternNode, { opacity: 1, duration: 2, ease: 'power2.out' }, '-=1.5');
    if (staggerItems.length > 0) {
      tl.to(staggerItems, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out' }, '-=0.5');
    }

    // Ambient
    gsap.to(fogNode, { x: '2%', duration: 25, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    if (bottomFogNode) gsap.to(bottomFogNode, { x: '-50%', duration: 30, repeat: -1, ease: 'none' });
    gsap.to(lanternNode, { opacity: 0.7, duration: 1.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    // Scroll parallax
    const sTl = gsap.timeline({
      scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: true },
    });
    sTl.to(skyNode, { y: '10%', ease: 'none' }, 0)
      .to(castleNode, { y: '5%', ease: 'none' }, 0);

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      tl.kill();
      const refs = [skyNode, castleNode, fogNode, bottomFogNode, lanternNode].filter(Boolean);
      if (refs.length) gsap.killTweensOf(refs);
    };
  }, [sceneIndex]);

  // ─── render ───────────────────────────────────────────────────────────────
  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        width: '100vw', height: '100vh',
        overflow: 'hidden',
        background: '#050509',
        fontFamily: 'var(--font-cinzel)',
      }}
    >

      {/* ── Background layers (z 1-4) ──────────────────────────────────────── */}

      {/* Night sky */}
      <div ref={skyRef} style={{ ...layerStyle('115%', '-7%'), zIndex: 1 }}>
        <video src={assets.sky} autoPlay loop muted playsInline style={imgStyle} />
      </div>

      {/* Castle */}
      <div ref={castleRef} style={{ ...layerStyle('110%', '-5%'), zIndex: 1 }}>
        <Image src={assets.castle} alt="Gothic Castle" fill
          referrerPolicy="no-referrer"
          style={{ objectFit: 'cover', objectPosition: 'center center' }} />
      </div>

      {/* Mid fog */}
      <div ref={fogRef} style={{ ...layerStyle('120%', '-8%'), zIndex: 1 }}>
        <Image src={assets.fog} alt="Drifting Fog" fill referrerPolicy="no-referrer" style={imgStyle} />
      </div>

      {/* Lantern glow */}
      <div ref={lanternRef} style={{
        position: 'absolute', bottom: '20%', right: '15%',
        width: '8vw', height: '8vw', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(230,193,92,0.6) 0%, rgba(230,193,92,0.2) 40%, transparent 70%)',
        zIndex: 1, pointerEvents: 'none',
      }} />

      {/* Vignette */}
      <div ref={vignetteRef} style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background: 'radial-gradient(ellipse 85% 85% at 50% 50%, rgba(0,0,0,0.2) 40%, rgba(5,5,12,0.65) 80%, rgba(3,3,10,0.9) 100%)',
      }} />

      {/* Forest */}
      <div ref={forestRef} style={{ ...layerStyle('120%', '-10%'), zIndex: 3 }}>
        <Image src={assets.forest} alt="Foreground Forest Path" fill
          referrerPolicy="no-referrer" style={imgStyle} className="mt-[60px]" />
      </div>

      {/* Bottom fog scroll */}
      <div ref={bottomFogRef} style={{
        position: 'absolute', bottom: 0, left: 0,
        width: '200%', height: '30vh',
        backgroundImage: `url(${assets.fog})`,
        backgroundSize: '50% 100%', backgroundRepeat: 'repeat-x',
        zIndex: 4, pointerEvents: 'none',
        opacity: 0.5, filter: 'blur(20px)',
        maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
      }} />

      {/* ── 3D throne (z 5) ───────────────────────────────────────────────── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 5 }}>
        <ThreeScene />
      </div>

      {/* ── UI overlay (z 20) ─────────────────────────────────────────────── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none' }}>

        {/*
          ┌─────────────────────────────────────────────────────────┐
          │  TITLE BLOCK — absolute, pinned to horizontal center    │
          │  sits just below the navbar (~80px top)                 │
          │  EST. 2026 / LAND OF KINGS / CAFE & RESTAURANT          │
          └─────────────────────────────────────────────────────────┘
        */}
        <div style={{
          position: 'absolute',
          top: 'clamp(80px, 10vh, 110px)',   /* below fixed navbar */
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          whiteSpace: 'nowrap',
        }}>
          {/* EST. 2026 */}
          <div className="stagger-item" style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            marginBottom: '12px',
            fontFamily: 'var(--font-cinzel)',
            fontSize: '10px', letterSpacing: '5px',
            color: '#e6c15c',
            textShadow: '0 2px 4px rgba(0,0,0,0.7)',
          }}>
            <span style={{ fontSize: '8px', color: '#fff2c8' }}>✦</span>
            {/* EST. 2026 */}
            <span style={{ fontSize: '8px', color: '#fff2c8' }}>✦</span>
          </div>

          {/* Main Title */}
          <h1 className="stagger-item" style={{
            margin: '0 0 14px',
            fontFamily: 'var(--font-cinzel)',
            fontSize: 'clamp(42px, 7vw, 72px)',
            fontWeight: 700,
            letterSpacing: '0.07em',
            lineHeight: 1.05,
            background: 'linear-gradient(180deg, #fffae6 0%, #e6c15c 50%, #b38e2d 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 2px 24px rgba(230,193,92,0.45))',
          }}>
            LAND OF KINGS
          </h1>

          {/* ── CAFE & RESTAURANT ── rule */}
          <div className="stagger-item" style={{
            display: 'flex', alignItems: 'center', gap: '14px',
          }}>
            <span style={{
              display: 'inline-block',
              width: 'clamp(40px, 8vw, 72px)', height: '1px',
              background: 'linear-gradient(90deg, transparent, #e6c15c)',
            }} />
            <span style={{
              fontFamily: 'var(--font-cinzel)',
              fontSize: '11px', letterSpacing: '4px',
              color: '#e6c15c',
              textShadow: '0 2px 4px rgba(0,0,0,0.9)',
            }}>
              CAFE &amp; RESTAURANT
            </span>
            <span style={{
              display: 'inline-block',
              width: 'clamp(40px, 8vw, 72px)', height: '1px',
              background: 'linear-gradient(270deg, transparent, #e6c15c)',
            }} />
          </div>
        </div>

        {/*
          ┌─────────────────────────────────────────────────────────┐
          │  BOTTOM STRIP — tagline + description + CTA             │
          │  absolute, pinned to bottom center                      │
          └─────────────────────────────────────────────────────────┘
        */}
        <div style={{
          position: 'absolute',
          bottom: 'clamp(32px, 5vh, 60px)',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          width: 'min(560px, 90vw)',
        }}>
          {/* Tagline */}
          <p className="stagger-item" style={{
            margin: '0 0 10px',
            fontFamily: 'var(--font-cinzel)',
            fontSize: 'clamp(16px, 2.6vw, 22px)',
            fontWeight: 400,
            color: '#ffffff',
            letterSpacing: '0.02em',
            textShadow: '0 2px 10px rgba(0,0,0,0.95)',
          }}>
            Feast Like Royalty Under The Moonlight
          </p>

          {/* Description */}
          <p className="stagger-item" style={{
            margin: '0 0 26px',
            fontFamily: 'var(--font-cinzel)',
            fontSize: '13px',
            fontWeight: 400,
            color: 'rgba(240,236,224,0.78)',
            lineHeight: 1.75,
            letterSpacing: '0.03em',
            textShadow: '0 2px 6px rgba(0,0,0,0.95)',
          }}>
            Step beyond the gates and enter a realm of royal flavors,
            candlelit elegance, and unforgettable dining experiences.
          </p>


        </div>

      </div>{/* /UI overlay */}

    </section>
  );
});