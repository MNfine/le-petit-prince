'use client';

import { useEffect, useRef, useState } from 'react';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
  onClick?: () => void;
}

export default function MagneticButton({ 
  children, 
  className = '', 
  intensity = 0.3,
  onClick 
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      
      setMousePosition({ x: deltaX * intensity, y: deltaY * intensity });
    };

    const handleMouseEnter = () => {
      setIsHovered(true);
      document.addEventListener('mousemove', handleMouseMove);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
      setMousePosition({ x: 0, y: 0 });
      document.removeEventListener('mousemove', handleMouseMove);
    };

    button.addEventListener('mouseenter', handleMouseEnter);
    button.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      button.removeEventListener('mouseenter', handleMouseEnter);
      button.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [intensity]);

  return (
    <button
      ref={buttonRef}
      className={`relative transition-all duration-300 ${className}`}
      style={{
        transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
      }}
      onClick={onClick}
    >
      <span 
        className={`block transition-transform duration-300 ${
          isHovered ? 'scale-105' : 'scale-100'
        }`}
      >
        {children}
      </span>
      
      {/* Glow effect on hover */}
      <div 
        className={`absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400/20 to-purple-400/20 transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          filter: 'blur(8px)',
          transform: 'scale(1.2)',
        }}
      />
    </button>
  );
}
