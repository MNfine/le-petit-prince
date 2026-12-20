// src/components/HeroSection.tsx
'use client';

import { useEffect, useState } from 'react';
import MagneticButton from './MagneticButton';
import ParallaxPlanets from './ParallaxPlanets';

export default function HeroSection() {
  // track scroll position for background parallax
  const [scrollY, setScrollY] = useState(0);

  // add window scroll listener
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // fixed star positions to avoid hydration mismatch
  const starPositions = [
    { left: '10%', top: '20%', delay: '0s', duration: '2s' },
    { left: '85%', top: '15%', delay: '0.5s', duration: '2.5s' },
    { left: '25%', top: '80%', delay: '1s', duration: '3s' },
    { left: '70%', top: '70%', delay: '1.5s', duration: '2.2s' },
    { left: '5%',  top: '50%', delay: '0.3s', duration: '2.8s' },
    { left: '90%', top: '40%', delay: '1.2s', duration: '2.6s' },
    { left: '40%', top: '10%', delay: '0.8s', duration: '3.2s' },
    { left: '60%', top: '90%', delay: '2s',   duration: '2.4s' },
    { left: '15%', top: '35%', delay: '0.2s', duration: '2.9s' },
    { left: '95%', top: '25%', delay: '1.8s', duration: '2.1s' },
    { left: '35%', top: '60%', delay: '0.7s', duration: '3.1s' },
    { left: '75%', top: '85%', delay: '1.3s', duration: '2.7s' },
    { left: '20%', top: '45%', delay: '0.1s', duration: '2.3s' },
    { left: '80%', top: '30%', delay: '1.7s', duration: '3.3s' },
    { left: '50%', top: '75%', delay: '0.9s', duration: '2.5s' },
    { left: '30%', top: '18%', delay: '1.4s', duration: '2.8s' },
    { left: '65%', top: '55%', delay: '0.4s', duration: '3.4s' },
    { left: '8%',  top: '65%', delay: '1.9s', duration: '2.2s' },
    { left: '88%', top: '8%',  delay: '0.6s', duration: '2.9s' },
    { left: '45%', top: '82%', delay: '1.1s', duration: '2.6s' },
  ];

  return (
    <>
      {/* Render parallax planets */}
      <ParallaxPlanets />
      {/* Background interactive particles now handled in main layout */}

      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* parallax background image */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out"
          style={{
            backgroundImage: `url('/images/backgrounds/hero-background.jpg')`,
            transform: `translateY(${scrollY * 0.5}px)`,
          }}
        />
        
        {/* dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/20 to-gray-900/80" />
        
        {/* main hero content */}
        <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
          <div className="mb-8 transform hover:scale-105 transition-transform duration-500">
            <h1 className="text-6xl md:text-8xl font-light mb-4 tracking-wider">
              <span className="bg-gradient-to-r from-yellow-300 via-purple-300 to-blue-300 bg-clip-text text-transparent">
                Le Petit Prince
              </span>
            </h1>
            <div className="h-1 w-32 bg-gradient-to-r from-yellow-400 to-purple-400 mx-auto mb-6 rounded-full" />
          </div>
          
          <p className="text-xl md:text-2xl font-light opacity-90 mb-12 leading-relaxed">
            A timeless tale of wonder, friendship, and the magic that lives
            <br />
            in the heart of every dreamer
          </p>
          
          <MagneticButton 
            onClick={() => document.getElementById('section-0')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 whitespace-nowrap cursor-pointer magnetic-button"
            intensity={0.3}
          >
            Begin the Journey
            <i className="ri-arrow-down-line ml-2 group-hover:translate-y-1 transition-transform duration-300" />
          </MagneticButton>
          <a className="block mt-6 text-amber-100 underline underline-offset-8" href="/experience">Explore B-612 in 3D →</a>
        </div>

        {/* bouncing scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse" />
          </div>
        </div>

        {/* floating stars */}
        <div className="floating-stars">
          {starPositions.map((star, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-70 animate-pulse"
              style={{
                left: star.left,
                top: star.top,
                animationDelay: star.delay,
                animationDuration: star.duration,
              }}
            />
          ))}
        </div>
      </section>

      {/* any additional keyframes */}
      <style jsx>{`
        @keyframes fadeIn {
          0% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
          100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
        }
      `}</style>
    </>
  );
}
