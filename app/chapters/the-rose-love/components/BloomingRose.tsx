'use client';

import { useEffect, useState, useRef } from 'react';

interface PetalProps {
  x: number;
  y: number;
  size: number;
  rotation: number;
  delay: number;
  duration: number;
  color: string;
}

export default function BloomingRose() {
  const [petals, setPetals] = useState<PetalProps[]>([]);
  const [isClient, setIsClient] = useState(false);
  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  
  // Initialize on client side
  useEffect(() => {
    setIsClient(true);
    
    // Generate initial petals
    const initialPetals: PetalProps[] = [];
    
    for (let i = 0; i < 15; i++) {
      initialPetals.push(generatePetal());
    }
    
    setPetals(initialPetals);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);
  
  // Generate a new petal
  const generatePetal = (): PetalProps => {
    const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1000;
    const screenHeight = typeof window !== 'undefined' ? window.innerHeight : 800;
    
    // Color variations - realistic rose petal colors
    const colors = [
      'rgba(252, 165, 165, 0.9)', // red-300
      'rgba(244, 114, 182, 0.8)', // pink-400
      'rgba(251, 113, 133, 0.85)', // rose-400
      'rgba(225, 29, 72, 0.7)', // rose-600
      'rgba(253, 164, 175, 0.85)', // rose-300
      'rgba(249, 168, 212, 0.75)', // pink-300
      'rgba(236, 72, 153, 0.7)', // pink-500
    ];
    
    return {
      x: Math.random() * screenWidth,
      y: screenHeight + Math.random() * 100, // Start below screen
      size: 15 + Math.random() * 15,
      rotation: Math.random() * 360,
      delay: Math.random() * 2000,
      duration: 8000 + Math.random() * 7000,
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
      
      // Add new petals occasionally
      if (Math.random() < 0.015) {
        setPetals(prev => [...prev, generatePetal()]);
      }
      
      // Update petals position based on time
      const timeDelta = time - lastTimeRef.current;
      
      if (timeDelta > 100) {
        lastTimeRef.current = time;
        
        setPetals(prev => {
          return prev
            .map(petal => {
              // Move petal up and slightly to the side 
              const speedFactor = 15 / petal.duration; 
              const newY = petal.y - (timeDelta * speedFactor);
              const newX = petal.x + (Math.sin(time / 3000 + petal.delay / 1000) * 1.5);
              const newRotation = petal.rotation + (Math.sin(time / 5000) * 0.5);
              
              return {
                ...petal,
                y: newY,
                x: newX,
                rotation: newRotation
              };
            })
            // Remove petals that have gone off screen
            .filter(petal => petal.y > -100)
            // Limit number of petals for performance
            .slice(-50);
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
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {petals.map((petal, index) => (
        <div
          key={index}
          className="absolute"
          style={{
            left: `${petal.x}px`,
            top: `${petal.y}px`,
            transform: `rotate(${petal.rotation}deg)`,
            transition: 'transform 2.5s cubic-bezier(0.25, 0.1, 0.25, 1)',
            zIndex: 5
          }}
        >
          <div
            className="relative"
            style={{
              width: `${petal.size}px`,
              height: `${petal.size * 1.8}px`,
              background: petal.color,
              borderRadius: '60% 5% 60% 5%', // Rose petal shape
              boxShadow: `0 0 10px ${petal.color.replace(')', ', 0.3)')}`,
              opacity: 0.8,
              filter: 'blur(0.5px)',
              transition: 'all 2.5s ease',
              transformOrigin: 'bottom center',
              backgroundImage: `linear-gradient(${Math.random() * 45}deg, ${petal.color} 0%, ${petal.color.replace(')', ', 0.6)')} 100%)`,
            }}
          >
            <div 
              className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2" 
              style={{
                width: '1px',
                background: `linear-gradient(to bottom, transparent, ${petal.color.replace(')', ', 0.8)')})`
              }}
            ></div>
            
            <div 
              className="absolute inset-0"
              style={{
                borderRadius: '60% 5% 60% 5%',
                background: `radial-gradient(circle at 30% 30%, ${petal.color.replace(')', ', 0.2)')} 0%, transparent 60%)`
              }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}
