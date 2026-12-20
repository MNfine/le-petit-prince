'use client';

import { useEffect, useState } from 'react';
import '../styles/planet-tooltips.css';

interface Planet {
  name: string;
  size: number;
  gradient: string;
  shadowColor: string;
  speed: number;
  x: number;
  y: number;
}

export default function ParallaxPlanets() {
  const [scrollY, setScrollY] = useState(0);
  const [isClient, setIsClient] = useState(false);

  const planetQuotes = [
    { text: "On ne voit bien qu'avec le cœur", author: "Le Petit Prince" },
    { text: "L'essentiel est invisible pour les yeux", author: "Le Renard" },
    { text: "Il faut des rituels", author: "Le Renard" },
    { text: "Tu deviens responsable pour toujours de ce que tu as apprivoisé", author: "Le Renard" },
    { text: "Les grandes personnes ne comprennent jamais rien toutes seules", author: "Le Petit Prince" },
    { text: "Ma planète est très petite. Elle a besoin d'un ami", author: "Le Petit Prince" },
  ];

  const planets: Planet[] = [
    { name: 'B612', size: 80, gradient: 'from-purple-900 via-violet-600 to-pink-500',   shadowColor: 'rgba(147, 51, 234, 0.8)', speed: 0.1, x: 20, y: 30 },
    { name: '325',   size: 65, gradient: 'from-rose-900 via-pink-600 to-fuchsia-400',     shadowColor: 'rgba(244, 63, 94, 0.8)',   speed: -0.15, x: 75, y: 20 },
    { name: '326',   size: 70, gradient: 'from-orange-900 via-amber-600 to-yellow-400',   shadowColor: 'rgba(251, 146, 60, 0.8)',  speed: 0.18, x: 70, y: 65 },
    { name: '328',    size: 60, gradient: 'from-slate-900 via-blue-800 to-cyan-400',     shadowColor: 'rgba(59, 130, 246, 0.8)',  speed: -0.12, x: 15, y: 75 },
    { name: '329',   size: 55, gradient: 'from-green-900 via-emerald-600 to-lime-400', shadowColor: 'rgba(34, 197, 94, 0.8)',  speed: 0.08,  x: 85, y: 60 },
    { name: 'Earth',         size: 75, gradient: 'from-blue-900 via-cyan-600 to-emerald-400',   shadowColor: 'rgba(6, 182, 212, 0.8)',   speed: 0.13, x: 45, y: 15 },
  ];

  useEffect(() => { setIsClient(true); }, []);
  useEffect(() => {
    if (!isClient) return;
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [isClient]);

  return (
    <div className="fixed inset-0 z-20 overflow-hidden pointer-events-none">
      {planets.map((planet, idx) => {
        const { text, author } = planetQuotes[idx % planetQuotes.length];
        return (
          <div
            key={planet.name}
            className="absolute pointer-events-auto transition-transform duration-1000 ease-out"
            style={{
              left: `${planet.x}%`,
              top: `${planet.y}%`,
              transform: `
                translate(-50%, -50%)
                translateY(${scrollY * Math.abs(planet.speed)}px)
                rotate(${scrollY * (planet.speed < 0 ? -0.15 : 0.1) + (idx * 60)}deg)
              `,
            }}
          >
            <div
              className={`interactive-planet bg-gradient-to-br ${planet.gradient} rounded-full shadow-2xl relative overflow-visible transition-all duration-500 cursor-pointer hover:scale-110`}
              style={{
                width: planet.size,
                height: planet.size,
                boxShadow: `0 0 30px ${planet.shadowColor}, inset -10px -10px 20px rgba(0,0,0,0.2)`,
              }}
              data-quote={text}
              data-author={author}
            >
              {/* planet styling layers */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute inset-0 rounded-full opacity-30">
                <div
                  className="absolute w-full h-full rounded-full"
                  style={{
                    background: `conic-gradient(from 0deg, transparent 0, ${planet.shadowColor} 90deg, transparent 180deg, ${planet.shadowColor} 270deg, transparent 360deg)`,
                    animation: `galaxyRotate ${15 + idx * 5}s ${planet.speed < 0 ? 'reverse' : ''} linear infinite`,
                  }}
                />
              </div>
              {/* Crater container with rotation */}
              <div 
                className="absolute inset-0"
                style={{
                  animation: `galaxyRotate ${20 + idx * 3}s ${planet.speed < 0 ? 'reverse' : ''} linear infinite`,
                  transform: `rotate(${scrollY * (planet.speed < 0 ? -0.15 : 0.1) + (idx * 60)}deg)`
                }}
              >
                <div className="absolute top-2 left-2 w-2 h-2 bg-black/20 rounded-full" />
                <div className="absolute bottom-3 right-2 w-1 h-1 bg-black/30 rounded-full" />
                <div className="absolute top-1/2 left-1 w-1.5 h-1.5 bg-black/25 rounded-full" />
              </div>

              {/* always-visible planet name */}
              <div className="planet-name">{planet.name}</div>

              {/* tooltip inserted into the DOM with counter-rotation to stay upright */}
              <div 
                className={`planet-tooltip ${planet.name === 'Earth' ? 'earth-tooltip' : ''}`}
                style={{
                  transform: planet.name === 'Earth'
                    ? `translateX(-50%) rotate(${-(scrollY * (planet.speed < 0 ? -0.15 : 0.1) + (idx * 60))}deg)`
                    : `rotate(${-(scrollY * (planet.speed < 0 ? -0.15 : 0.1) + (idx * 60))}deg)`
                }}
              >
                <p className="tooltip-text">&quot;{text}&quot;</p>
                <p className="tooltip-author">— {author}</p>
              </div>
            </div>

            {/* optional ring */}
            {idx % 2 === 0 && (
              <div
                className="absolute top-1/2 left-1/2 border-2 border-white/20 rounded-full pointer-events-none"
                style={{
                  width: planet.size * 1.5,
                  height: planet.size * 1.5,
                  transform: 'translate(-50%, -50%) rotateX(60deg)',
                  animation: 'ringRotate 5s linear infinite',
                }}
              />
            )}

            {/* atmosphere glow */}
            <div
              className="absolute top-1/2 left-1/2 rounded-full opacity-30 pointer-events-none"
              style={{
                width: planet.size * 1.3,
                height: planet.size * 1.3,
                transform: 'translate(-50%, -50%)',
                background: `radial-gradient(circle, ${planet.shadowColor} 0%, transparent 70%)`,
                animation: 'atmosphereGlow 4s ease-in-out infinite',
                animationDelay: `${idx * 0.3}s`,
              }}
            />
          </div>
        );
      })}

      <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
        {planets.map((p, i) => {
          const next = planets[(i + 1) % planets.length];
          return (
            <line
              key={i}
              x1={`${p.x}%`} y1={`${p.y}%`}
              x2={`${next.x}%`} y2={`${next.y}%`}
              stroke="white" strokeWidth="1" strokeDasharray="5,5"
              className="animate-pulse"
            />
          );
        })}
      </svg>

      <style jsx>{`
        @keyframes galaxyRotate {
          from { transform: rotate(0deg); } to { transform: rotate(360deg); }
        }
        @keyframes ringRotate {
          from { transform: translate(-50%,-50%) rotateX(60deg) rotateZ(0deg); }
          to   { transform: translate(-50%,-50%) rotateX(60deg) rotateZ(360deg); }
        }
        @keyframes atmosphereGlow {
          0%,100% { opacity: 0.2; transform: translate(-50%,-50%) scale(1); }
          50%     { opacity: 0.4; transform: translate(-50%,-50%) scale(1.1); }
        }
      `}</style>
    </div>
  );
}
