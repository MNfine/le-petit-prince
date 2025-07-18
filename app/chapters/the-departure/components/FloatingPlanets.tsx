'use client';

import React, { useEffect, useState } from 'react';

interface PlanetProps {
  size: number;
  color: string;
  position: {
    top: string;
    left: string;
  };
  delay: number;
  duration: number;
  hasRings?: boolean;
  hasGlow?: boolean;
  glowColor?: string;
}

export default function FloatingPlanets() {
  // Define various planets with different properties
  const planets: PlanetProps[] = [
    // Large gas giant with rings
    {
      size: 120,
      color: '#7dd3fc', // light blue
      position: { top: '15%', left: '75%' },
      delay: 0,
      duration: 45,
      hasRings: true,
      hasGlow: true,
      glowColor: '#0ea5e9'
    },
    // Smaller terrestrial planet
    {
      size: 60,
      color: '#fecdd3', // pink
      position: { top: '75%', left: '85%' },
      delay: 5,
      duration: 30,
      hasGlow: true,
      glowColor: '#fb7185'
    },
    // Red planet
    {
      size: 85,
      color: '#fca5a5', // red
      position: { top: '40%', left: '90%' },
      delay: 10,
      duration: 50,
      hasGlow: true,
      glowColor: '#ef4444'
    },
    // Small moon-like planet
    {
      size: 30,
      color: '#d4d4d8', // gray
      position: { top: '30%', left: '70%' },
      delay: 7,
      duration: 25,
      hasGlow: false
    },
    // Distant ice planet
    {
      size: 45,
      color: '#bfdbfe', // blue
      position: { top: '60%', left: '65%' },
      delay: 2,
      duration: 35,
      hasGlow: true,
      glowColor: '#3b82f6'
    },
    // Small asteroid
    {
      size: 20,
      color: '#a3a3a3', // darker gray
      position: { top: '85%', left: '70%' },
      delay: 12,
      duration: 20,
      hasGlow: false
    },
    // Giant purple planet
    {
      size: 110,
      color: '#d8b4fe', // purple
      position: { top: '10%', left: '90%' },
      delay: 8,
      duration: 55,
      hasRings: true,
      hasGlow: true,
      glowColor: '#a855f7'
    }
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {planets.map((planet, index) => (
        <div
          key={index}
          className="absolute opacity-60 animate-planet-float"
          style={{
            top: planet.position.top,
            left: planet.position.left,
            animationDelay: `${planet.delay}s`,
            animationDuration: `${planet.duration}s`,
            zIndex: 2
          }}
        >
          {/* Planet glow effect */}
          {planet.hasGlow && (
            <div
              className="absolute rounded-full blur-xl"
              style={{
                width: `${planet.size * 1.5}px`,
                height: `${planet.size * 1.5}px`,
                backgroundColor: planet.glowColor || planet.color,
                opacity: 0.3,
                top: `${-planet.size * 0.25}px`,
                left: `${-planet.size * 0.25}px`
              }}
            />
          )}
          
          {/* Planet body */}
          <div
            className="rounded-full relative"
            style={{
              width: `${planet.size}px`,
              height: `${planet.size}px`,
              background: `radial-gradient(circle at 30% 30%, ${planet.color}, ${adjustColor(planet.color, -30)})`,
              boxShadow: planet.hasGlow ? `0 0 20px 5px ${planet.glowColor || planet.color}40` : 'none'
            }}
          >
            {/* Planet surface details - smoother texture without strange triangles */}
            <div
              className="absolute inset-0 rounded-full opacity-50"
              style={{
                background: `radial-gradient(
                  circle at 50% 50%,
                  transparent 0%,
                  ${adjustColor(planet.color, -15)}80 60%,
                  ${adjustColor(planet.color, -25)}80 100%
                )`,
                mixBlendMode: 'multiply'
              }}
            />
            {/* Subtle surface texture */}
            <div
              className="absolute inset-0 rounded-full opacity-40"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.04' numOctaves='3' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' /%3E%3C/svg%3E")`,
                filter: 'contrast(130%) brightness(120%)',
                mixBlendMode: 'soft-light'
              }}
            />
            
            {/* Planet atmosphere effect */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: `linear-gradient(135deg, ${adjustColor(planet.color, 20)} 0%, transparent 70%)`,
                opacity: 0.6
              }}
            />
          </div>
          
          {/* Planet rings */}
          {planet.hasRings && (
            <div
              className="absolute rounded-full"
              style={{
                width: `${planet.size * 1.8}px`,
                height: `${planet.size * 0.4}px`,
                border: `4px solid ${adjustColor(planet.color, 10)}`,
                borderTop: 'none',
                borderBottom: 'none',
                top: `${planet.size / 2 - (planet.size * 0.4) / 2}px`,
                left: `${-planet.size * 0.4}px`,
                opacity: 0.7,
                transform: 'rotate(-20deg)',
                boxShadow: `0 0 10px ${adjustColor(planet.color, 10)}80`
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

// Helper function to adjust colors brightness
function adjustColor(color: string, amount: number): string {
  const isHex = color.startsWith('#');
  
  if (!isHex) {
    // For named colors, return a simple fallback
    return amount > 0 ? lightenColor(color, amount) : darkenColor(color, Math.abs(amount));
  }
  
  let hex = color.replace('#', '');
  
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  
  // Adjust brightness
  const newR = clamp(r + amount, 0, 255);
  const newG = clamp(g + amount, 0, 255);
  const newB = clamp(b + amount, 0, 255);
  
  return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
}

function clamp(num: number, min: number, max: number): number {
  return Math.min(Math.max(num, min), max);
}

function lightenColor(color: string, amount: number): string {
  // Simple lightening for named colors
  return `${color}`;
}

function darkenColor(color: string, amount: number): string {
  // Simple darkening for named colors
  return `${color}`;
}
