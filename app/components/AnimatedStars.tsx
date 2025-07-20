'use client';

import { useEffect, useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  color: string;
}

export default function AnimatedStars() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    // Generate random stars
    const generateStars = () => {
      const newStars: Star[] = [];
      const starCount = 120; 
      
      // Use only light yellow and white tones
      const colors = [
        'rgba(255, 255, 224, 1)',      // Light yellow (lightyellow)
        'rgba(255, 250, 205, 1)',      // Lemon chiffon
        'rgba(255, 248, 220, 1)',      // Cornsilk
        'rgba(255, 255, 240, 1)',      // Ivory
        'rgba(255, 253, 208, 1)',      // Cream
        'rgba(255, 255, 255, 1)',      // Pure white
        'rgba(255, 239, 213, 1)',      // Papaya whip
        'rgba(255, 218, 185, 1)',      // Peach puff (very light)
      ];

      for (let i = 0; i < starCount; i++) {
        newStars.push({
          id: i,
          x: Math.random() * 100, // Percentage
          y: Math.random() * 100, // Percentage
          size: Math.random() * 2.5 + 0.8, // 0.8-3.3px - smaller, more realistic
          opacity: Math.random() * 0.6 + 0.4, // 0.4-1 - brighter
          twinkleSpeed: Math.random() * 2 + 2, // 2-4s - slower, more gentle
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
      
      setStars(newStars);
    };

    generateStars();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {stars.map((star, index) => (
        <div
          key={star.id}
          className="absolute"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          }}
        >
          {/* Main star body */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              backgroundColor: star.color,
              opacity: star.opacity,
              animation: `star-twinkle ${star.twinkleSpeed}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
              boxShadow: `
                0 0 ${star.size * 1}px ${star.color},
                0 0 ${star.size * 2}px ${star.color.replace('1)', '0.7)')},
                0 0 ${star.size * 4}px ${star.color.replace('1)', '0.4)')},
                0 0 ${star.size * 6}px ${star.color.replace('1)', '0.2)')}
              `,
              filter: `brightness(1.3) contrast(1.1)`,
            }}
          />
          
          {/* Vertical ray */}
          <div
            className="absolute"
            style={{
              width: '1px',
              height: `${star.size * 3}px`,
              left: '50%',
              top: '50%',
              background: `linear-gradient(to bottom, transparent, ${star.color.replace('1)', '0.9)')}, transparent)`,
              animation: `star-ray ${star.twinkleSpeed * 1.2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
              transform: 'translate(-50%, -50%)',
            }}
          />
          
          {/* Horizontal ray */}
          <div
            className="absolute"
            style={{
              width: `${star.size * 3}px`,
              height: '1px',
              left: '50%',
              top: '50%',
              background: `linear-gradient(to right, transparent, ${star.color.replace('1)', '0.9)')}, transparent)`,
              animation: `star-ray ${star.twinkleSpeed * 1.2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
              transform: 'translate(-50%, -50%)',
            }}
          />
          
          {/* Diagonal rays for larger stars */}
          {star.size > 2 && (
            <>
              <div
                className="absolute"
                style={{
                  width: '1px',
                  height: `${star.size * 2}px`,
                  left: '50%',
                  top: '50%',
                  background: `linear-gradient(to bottom, transparent, ${star.color.replace('1)', '0.6)')}, transparent)`,
                  animation: `star-ray ${star.twinkleSpeed * 1.5}s ease-in-out infinite`,
                  animationDelay: `${Math.random() * 2.5}s`,
                  transform: 'translate(-50%, -50%) rotate(45deg)',
                }}
              />
              <div
                className="absolute"
                style={{
                  width: '1px',
                  height: `${star.size * 2}px`,
                  left: '50%',
                  top: '50%',
                  background: `linear-gradient(to bottom, transparent, ${star.color.replace('1)', '0.6)')}, transparent)`,
                  animation: `star-ray ${star.twinkleSpeed * 1.5}s ease-in-out infinite`,
                  animationDelay: `${Math.random() * 2.5}s`,
                  transform: 'translate(-50%, -50%) rotate(-45deg)',
                }}
              />
            </>
          )}
        </div>
      ))}
      
      {/* Shooting stars with pale yellow color */}
      <div className="shooting-star yellow-shooting"></div>
      <div className="shooting-star yellow-shooting" style={{ animationDelay: '4s', top: '25%' }}></div>
      <div className="shooting-star yellow-shooting" style={{ animationDelay: '9s', top: '65%' }}></div>
      <div className="shooting-star yellow-shooting" style={{ animationDelay: '15s', top: '45%' }}></div>
    </div>
  );
}
