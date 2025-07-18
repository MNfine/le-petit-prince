'use client';

import { useEffect, useState } from 'react';

interface ConstellationStar {
  x: number;
  y: number;
  id: number;
}

interface Constellation {
  stars: ConstellationStar[];
  connections: [number, number][];
  name: string;
}

export default function Constellations() {
  const [constellations, setConstellations] = useState<Constellation[]>([]);

  useEffect(() => {
    const createConstellations = () => {
      const newConstellations: Constellation[] = [
        // Little Prince constellation
        {
          name: 'Little Prince',
          stars: [
            { x: 15, y: 20, id: 0 },
            { x: 18, y: 25, id: 1 },
            { x: 12, y: 28, id: 2 },
            { x: 20, y: 30, id: 3 },
            { x: 16, y: 35, id: 4 },
          ],
          connections: [[0, 1], [1, 3], [2, 4], [1, 2], [3, 4]]
        },
        
        // Rose constellation
        {
          name: 'Rose',
          stars: [
            { x: 75, y: 15, id: 0 },
            { x: 78, y: 18, id: 1 },
            { x: 72, y: 18, id: 2 },
            { x: 75, y: 22, id: 3 },
            { x: 75, y: 26, id: 4 },
          ],
          connections: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]]
        },

        // Crown constellation (for the King)
        {
          name: 'Crown',
          stars: [
            { x: 45, y: 70, id: 0 },
            { x: 48, y: 67, id: 1 },
            { x: 51, y: 70, id: 2 },
            { x: 54, y: 67, id: 3 },
            { x: 57, y: 70, id: 4 },
          ],
          connections: [[0, 1], [1, 2], [2, 3], [3, 4]]
        },

        // Airplane constellation 
        {
          name: 'Airplane',
          stars: [
            { x: 25, y: 80, id: 0 },
            { x: 30, y: 82, id: 1 },
            { x: 35, y: 80, id: 2 },
            { x: 28, y: 78, id: 3 },
            { x: 32, y: 85, id: 4 },
          ],
          connections: [[0, 1], [1, 2], [1, 3], [1, 4]]
        }
      ];

      setConstellations(newConstellations);
    };

    createConstellations();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <svg className="w-full h-full opacity-30">
        {constellations.map((constellation, constIndex) => (
          <g key={constIndex}>
            {/* Constellation lines */}
            {constellation.connections.map(([startId, endId], lineIndex) => {
              const startStar = constellation.stars[startId];
              const endStar = constellation.stars[endId];
              return (
                <line
                  key={`line-${constIndex}-${lineIndex}`}
                  x1={`${startStar.x}%`}
                  y1={`${startStar.y}%`}
                  x2={`${endStar.x}%`}
                  y2={`${endStar.y}%`}
                  stroke="rgba(255, 255, 255, 0.3)"
                  strokeWidth="1"
                  className="animate-pulse"
                  style={{
                    animationDuration: '4s',
                    animationDelay: `${lineIndex * 0.5}s`
                  }}
                />
              );
            })}
            
            {/* Constellation stars */}
            {constellation.stars.map((star, starIndex) => (
              <circle
                key={`star-${constIndex}-${starIndex}`}
                cx={`${star.x}%`}
                cy={`${star.y}%`}
                r="2"
                fill="rgba(255, 255, 255, 0.8)"
                className="animate-pulse"
                style={{
                  animationDuration: '3s',
                  animationDelay: `${starIndex * 0.3}s`,
                  filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.8))'
                }}
              />
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
