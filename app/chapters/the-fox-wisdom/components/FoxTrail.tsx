'use client';

import { useState, useEffect } from 'react';

interface Position {
  x: number;
  y: number;
}

interface FoxTrailProps {
  maxPrints?: number;
}

export default function FoxTrail({ maxPrints = 10 }: FoxTrailProps) {
  const [mousePosition, setMousePosition] = useState<Position>({ x: 0, y: 0 });
  const [footprints, setFootprints] = useState<Position[]>([]);
  const [lastAddTime, setLastAddTime] = useState(0);
  const printInterval = 600; // ms between prints

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Add footprints based on mouse movement
  useEffect(() => {
    const now = Date.now();
    if (now - lastAddTime > printInterval) {
      // Add new footprint
      setFootprints(prev => {
        const newPrints = [...prev, mousePosition];
        if (newPrints.length > maxPrints) {
          // Remove oldest print if we exceed the limit
          return newPrints.slice(newPrints.length - maxPrints);
        }
        return newPrints;
      });
      setLastAddTime(now);
    }
  }, [mousePosition, maxPrints, lastAddTime]);

  return (
    <div className="fixed inset-0 pointer-events-none z-5">
      {footprints.map((pos, index) => (
        <div 
          key={index} 
          className="absolute"
          style={{ 
            left: `${pos.x}px`, 
            top: `${pos.y}px`,
            opacity: 0.7 - (index / maxPrints) * 0.6, // Fade out older prints
            transition: 'opacity 0.5s ease-out',
            transform: `translateX(-50%) translateY(-50%) rotate(${Math.random() * 30 - 15}deg)`,
          }}
        >
          {/* Fox paw print */}
          <div className="relative w-5 h-7">
            {/* Main pad */}
            <div className="absolute bottom-0 left-1/2 w-3 h-2.5 bg-amber-600/60 rounded-full transform -translate-x-1/2"></div>
            
            {/* Toe pads */}
            <div className="absolute bottom-2 left-1/2 w-1.5 h-1.5 bg-amber-600/60 rounded-full transform -translate-x-2.5"></div>
            <div className="absolute bottom-2 left-1/2 w-1.5 h-1.5 bg-amber-600/60 rounded-full transform -translate-x-0.5"></div>
            <div className="absolute bottom-2 left-1/2 w-1.5 h-1.5 bg-amber-600/60 rounded-full transform translate-x-1.5"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
