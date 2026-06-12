import React, { useId } from 'react';

interface CrownIconProps {
  className?: string;
}

export default function PremiumCrown({
  className = 'w-16 h-16',
}: CrownIconProps) {
  const id = useId();

  const goldId = `royal-gold-${id}`;
  const glowId = `crown-glow-${id}`;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* GOLD GRADIENT (SAFE UNIQUE ID) */}
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7a5a18" />
          <stop offset="25%" stopColor="#d8b24b" />
          <stop offset="50%" stopColor="#fff2b0" />
          <stop offset="75%" stopColor="#d8b24b" />
          <stop offset="100%" stopColor="#7a5a18" />
        </linearGradient>

        {/* STRONG CINEMATIC GLOW */}
        <filter
          id={glowId}
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
          colorInterpolationFilters="sRGB"
        >
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="4"
            floodColor="#C9A84C"
            floodOpacity="0.55"
          />
        </filter>
      </defs>

      <g filter={`url(#${glowId})`} fill={`url(#${goldId})`}>

        {/* CENTER CROSS */}
        <path
          d="M50 10 L50 20 M45 15 L55 15"
          stroke="#e6c46a"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* SYMMETRICAL CROWN BODY */}
        <path d="
          M15 70
          Q20 45 25 35
          L35 55
          L45 25
          L50 55
          L55 25
          L65 55
          L75 35
          Q80 45 85 70
          Z
        " />

        {/* JEWELS */}
        <circle cx="25" cy="35" r="2.5" />
        <circle cx="45" cy="25" r="2.2" />
        <circle cx="55" cy="25" r="2.2" />
        <circle cx="75" cy="35" r="2.5" />

        {/* BASE */}
        <rect x="20" y="73" width="60" height="4" rx="2" />
        <rect x="25" y="80" width="50" height="4" rx="2" />

      </g>
    </svg>
  );
}