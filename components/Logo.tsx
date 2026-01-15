
import React from 'react';

interface LogoProps {
  variant?: 'default' | 'white' | 'monochrome';
  className?: string;
  showSubtitle?: boolean;
}

const Logo: React.FC<LogoProps> = ({ variant = 'default', className = '', showSubtitle = true }) => {
  const isWhite = variant === 'white';
  const isMonochrome = variant === 'monochrome';

  // Colors exactes de la marca Miguel Carpintero
  const brandBlue = '#0084C8'; 
  const brandGrey = '#6D6E71';

  const iconColor = isWhite || isMonochrome ? 'white' : brandBlue;
  const textColor = isWhite ? 'white' : (isMonochrome ? 'white' : brandGrey);
  const lineColor = isWhite ? 'rgba(255,255,255,0.4)' : (isMonochrome ? 'rgba(255,255,255,0.3)' : brandBlue);
  const subtitleColor = isWhite ? 'rgba(255,255,255,0.8)' : (isMonochrome ? 'rgba(255,255,255,0.6)' : brandGrey);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Icona exacta: Quadrat blau amb triangles blancs (geometria real MC) */}
      <svg width="54" height="54" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
        <rect width="100" height="100" fill={iconColor} />
        {/* Geometria blanca interna fidel al logo real */}
        <path d="M20 75L50 45L80 75H20Z" fill="white" fillOpacity="0.95" />
        <path d="M50 25L80 55V25H50Z" fill="white" fillOpacity="0.95" />
      </svg>

      {/* Text del Logo amb tipografia sans-serif neta */}
      <div className="flex flex-col">
        <span className="text-xl md:text-2xl font-light tracking-tight leading-none" style={{ color: textColor, fontFamily: 'Arial, sans-serif' }}>
          Miguel <span className="font-bold">Carpintero</span>
        </span>
        
        {showSubtitle && (
          <>
            <div className="h-[1px] w-full mt-1.5" style={{ backgroundColor: lineColor }}></div>
            <div className="flex justify-between items-center mt-1">
              <div className="w-1 h-1" style={{ backgroundColor: iconColor }}></div>
              <span className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold" style={{ color: subtitleColor }}>
                Serveis Integrals de la Construcció
              </span>
              <div className="w-1 h-1" style={{ backgroundColor: iconColor }}></div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Logo;
