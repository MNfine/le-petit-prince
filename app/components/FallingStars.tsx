'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface Star {
  id: number;
  left: number;
  top: number;
  delay: number;
  duration: number;
  size: number;
  angle: number;
}

function FallingStars() {
  const [stars, setStars] = useState<Star[]>([]);
  const requestRef = useRef<number>(0);
  const previousTimeRef = useRef<number>(0);
  const cleanupTimeRef = useRef<number>(0);

  const createStar = useCallback((): Star => ({
    id: Date.now() + Math.random(),
    left: Math.random() * 100,
    top: Math.random() * -50,
    delay: Math.random() * 2,
    duration: 6 + Math.random() * 4,
    size: 1 + Math.random() * 1.5,
    angle: Math.random() * 45 - 22.5
  }), []);

  const createStars = useCallback(() => {
    const newStars = Array.from({ length: 5 }, createStar);
    setStars(prev => [...prev, ...newStars]);
  }, [createStar]);

  const cleanupStars = useCallback((currentTime: number) => {
    if (currentTime - cleanupTimeRef.current > 1000) { // Cleanup every second
      setStars(prev => prev.filter(star => {
        const timeElapsed = (currentTime - star.id) / 1000;
        return timeElapsed < (star.duration + star.delay);
      }));
      cleanupTimeRef.current = currentTime;
    }
  }, []);

  const animate = useCallback((time: number) => {
    if (previousTimeRef.current !== undefined) {
      const deltaTime = time - previousTimeRef.current;
      
      // Create new stars every 2 seconds
      if (deltaTime > 2000) {
        createStars();
        previousTimeRef.current = time;
      }
      
      // Cleanup old stars
      cleanupStars(time);
    } else {
      previousTimeRef.current = time;
    }
    
    requestRef.current = requestAnimationFrame(animate);
  }, [createStars, cleanupStars]);

  useEffect(() => {
    createStars(); // Initial stars
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [animate, createStars]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            transform: `rotate(${star.angle}deg)`,
            animation: `fall ${star.duration}s linear ${star.delay}s forwards`,
            willChange: 'transform'
          }}
        >
          <div
            className="absolute bg-white rounded-full"
            style={{
              width: `${star.size}px`,
              height: `${star.size}px`,
              boxShadow: `
                0 0 ${star.size * 2}px ${star.size}px rgba(255, 255, 255, 0.8),
                0 0 ${star.size * 4}px ${star.size * 2}px rgba(148, 130, 255, 0.4),
                0 0 ${star.size * 6}px ${star.size * 3}px rgba(103, 80, 255, 0.2)
              `,
              background: 'radial-gradient(circle at center, #fff, rgba(255,255,255,0.8) 50%, rgba(103,80,255,0.2) 100%)'
            }}
          >
            <div 
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.8), transparent)',
                animation: `twinkle ${star.duration * 0.5}s ease-in-out infinite`,
                transform: 'rotate(45deg)'
              }}
            />
          </div>
        </div>
      ))}
      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translate(0, 0) rotate(0deg);
            opacity: 0;
          }
          5% {
            opacity: 1;
          }
          95% {
            opacity: 1;
          }
          100% {
            transform: translate(25vw, 100vh) rotate(15deg);
            opacity: 0;
          }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

export default FallingStars;
