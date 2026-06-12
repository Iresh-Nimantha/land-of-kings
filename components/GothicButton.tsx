import React from 'react';

interface GothicButtonProps {
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  variant?: 'gold' | 'white' | 'crimson';
}

export default function GothicButton({ label, icon, onClick, variant = 'gold' }: GothicButtonProps) {
  const isGold = variant === 'gold';
  const isCrimson = variant === 'crimson';
  
  const baseClasses = `
    relative w-[187px] h-[38px] border-none rounded-sm cursor-pointer
    flex items-center justify-center overflow-hidden transition-all duration-500
    hover:scale-95 active:scale-90
  `;
  
  const goldClasses = `
    bg-gradient-to-r from-[#8a6e2f] via-[#c9a84c] to-[#8a6e2f]
    bg-[length:250%_100%] bg-left hover:bg-right
  `;

  const crimsonClasses = `
    bg-gradient-to-r from-[#4a0000] via-[#9e0000] to-[#4a0000]
    bg-[length:250%_100%] bg-left hover:bg-right
  `;
  
  const whiteClasses = `
    bg-black/60 border border-white/30 hover:border-[#9e0000] hover:bg-black/80
  `;

  const outerClasses = isGold ? goldClasses : isCrimson ? crimsonClasses : whiteClasses;
  const innerBg = (isGold || isCrimson) ? 'bg-black/85' : 'bg-transparent';
  const textColor = isGold ? 'text-[#c9a84c]' : isCrimson ? 'text-[#9e0000]' : 'text-[#fdfcfa]';
  const hoverColor = isCrimson ? 'hover:text-[#ff3333]' : 'hover:text-[#c9a84c]';

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${outerClasses}`}
    >
      <div 
        className={`
          flex items-center justify-center gap-2 w-[178.85px] h-[32px] rounded-sm
          ${innerBg}
          transition-all duration-500
          ${textColor}
          font-cinzel text-xs tracking-[0.25em] uppercase
          ${hoverColor}
        `}
      >
        {icon}
        {label}
      </div>
    </button>
  );
}
