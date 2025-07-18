'use client';

import { useEffect, useState, useRef } from 'react';

interface StarProps {
  x: number;
  y: number;
  size: number;
  speed: number;
  delay: number;
  color: string;
}

export default function DepartureEffects() {
  const [stars, setStars] = useState<StarProps[]>([]);
  const [isClient, setIsClient] = useState(false);
  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  
  // Initialize on client side
  useEffect(() => {
    setIsClient(true);
    
    // Generate initial shooting stars
    const initialStars: StarProps[] = [];
    
    for (let i = 0; i < 10; i++) {
      initialStars.push(generateStar());
    }
    
    setStars(initialStars);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);
  
  // Generate a new star
  const generateStar = (): StarProps => {
    const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1000;
    const screenHeight = typeof window !== 'undefined' ? window.innerHeight : 800;
    
    // Color variations - cool shooting star colors
    const colors = [
      'rgba(255, 255, 255, 0.9)', // white
      'rgba(224, 242, 254, 0.9)', // blue-50
      'rgba(191, 219, 254, 0.8)', // blue-100
      'rgba(147, 197, 253, 0.8)', // blue-200
      'rgba(59, 130, 246, 0.6)',  // blue-500
      'rgba(196, 181, 253, 0.7)', // violet-200
      'rgba(139, 92, 246, 0.6)',  // violet-500
    ];
    
    return {
      x: Math.random() * screenWidth,
      y: -30, // Start above the screen
      size: 1 + Math.random() * 2.5,
      speed: 100 + Math.random() * 300,
      delay: Math.random() * 2000,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  };
  
  // Animation effect
  useEffect(() => {
    if (!isClient) return;
    
    const animate = (time: number) => {
      // First frame, initialize lastTime
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = time;
      }
      
      // Add new stars occasionally
      if (Math.random() < 0.03) {
        setStars(prev => [...prev, generateStar()]);
      }
      
      // Update stars position based on time
      const timeDelta = time - lastTimeRef.current;
      
      if (timeDelta > 16) { // ~60fps
        lastTimeRef.current = time;
        
        setStars(prev => {
          return prev
            .map(star => {
              // Move star down and to the right for a shooting star effect
              const deltaY = (star.speed * timeDelta) / 1000;
              const newY = star.y + deltaY;
              // Diagonal movement for shooting stars
              const newX = star.x + (deltaY * 0.6);
              
              return {
                ...star,
                y: newY,
                x: newX
              };
            })
            // Remove stars that have gone off screen
            .filter(star => star.y < window.innerHeight + 50 && star.x < window.innerWidth + 50)
            // Limit number of stars for performance
            .slice(-40);
        });
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isClient]);
  
  if (!isClient) return null;
  
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[3]">
      {stars.map((star, index) => (
        <div
          key={index}
          className="absolute"
          style={{
            left: `${star.x}px`,
            top: `${star.y}px`,
            zIndex: 3
          }}
        >
          {/* Shooting star effect */}
          <div
            className="relative"
            style={{
              width: `${star.size}px`,
              height: `${star.size * 4}px`,
              background: `linear-gradient(to bottom, ${star.color} 0%, transparent 80%)`,
              borderRadius: '50% 50% 0 0',
              filter: `blur(${star.size/4}px)`,
              transform: 'rotate(30deg)',
              opacity: 0.8
            }}
          >
            {/* Star head glow */}
            <div 
              className="absolute -top-1"
              style={{
                width: `${star.size * 2}px`,
                height: `${star.size * 2}px`,
                background: star.color,
                borderRadius: '50%',
                filter: `blur(${star.size/2}px)`,
                opacity: 0.9
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
