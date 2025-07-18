'use client';

import { useEffect, useRef } from 'react';

export default function StoryHeading({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  
  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    // Add sparkle animation
    const createSparkle = () => {
      const sparkle = document.createElement('span');
      sparkle.className = 'absolute inline-block w-1 h-1 bg-white rounded-full opacity-0';
      sparkle.style.left = `${Math.random() * 100}%`;
      sparkle.style.top = `${Math.random() * 100}%`;
      sparkle.style.animation = `sparkle ${1 + Math.random() * 2}s linear forwards`;
      heading.appendChild(sparkle);
      
      setTimeout(() => sparkle.remove(), 2000);
    };

    const interval = setInterval(createSparkle, 300);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <style jsx>{`
        @keyframes sparkle {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
          }
          50% {
            transform: scale(1) rotate(180deg);
            opacity: 0.8;
          }
          100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
          }
        }
        
        @keyframes title-float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes title-glow {
          0%, 100% {
            text-shadow: 0 0 10px rgba(255,255,255,0.8),
                         0 0 20px rgba(255,255,255,0.5),
                         0 0 30px rgba(161,98,255,0.3);
          }
          50% {
            text-shadow: 0 0 15px rgba(255,255,255,0.9),
                         0 0 25px rgba(255,255,255,0.6),
                         0 0 35px rgba(161,98,255,0.4);
          }
        }
      `}</style>
      <h1 
        ref={headingRef}
        className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-300 to-white relative"
        style={{
          fontFamily: 'var(--font-cinzel), serif',
          letterSpacing: '0.05em',
          WebkitTextStroke: '1px rgba(255,255,255,0.1)',
          animation: 'title-float 6s ease-in-out infinite, title-glow 3s ease-in-out infinite'
        }}
      >
        {children}
      </h1>
      {subtitle && (
        <p 
          className="text-xl md:text-2xl text-purple-200 opacity-90 font-light italic mt-4"
          style={{ animation: 'title-float 7s ease-in-out infinite' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
