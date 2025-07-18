'use client';

import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target && (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        (target.classList && (
          target.classList.contains('cursor-pointer') || 
          target.classList.contains('interactive-planet') ||
          target.closest('.interactive-planet') // Check for parent interactive-planet
        ))
      )) {
        setIsHovering(true);
      }
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
    };

    document.addEventListener('mousemove', updateMousePosition);
    
    // Add event listeners to detect hoverable elements
    const setupHoverListeners = () => {
      const hoverableElements = document.querySelectorAll('button, a, .cursor-pointer, .interactive-planet');
      hoverableElements.forEach((element: Element) => {
        element.removeEventListener('mouseenter', () => setIsHovering(true));
        element.removeEventListener('mouseleave', () => setIsHovering(false));
        
        element.addEventListener('mouseenter', () => setIsHovering(true));
        element.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };
    
    setupHoverListeners();
    const recheckInterval = setInterval(setupHoverListeners, 2000);
    
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseLeave);

    // Hide default cursor only on non-interactive elements
    document.body.style.cursor = 'none';

    return () => {
      document.removeEventListener('mousemove', updateMousePosition);
      clearInterval(recheckInterval);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseLeave);
      document.body.style.cursor = 'auto';
    };
  }, [isClient]);

  if (!isClient) {
    return null;
  }

  return (
    <>
      {/* Main cursor */}
      <div
        className="fixed top-0 left-0 z-[1000] mix-blend-difference pointer-events-none"
        style={{
          transform: `translate(${mousePosition.x - 8}px, ${mousePosition.y - 8}px)`,
          transition: 'transform 0.1s ease-out',
        }}
      >
        <div 
          className={`w-4 h-4 rounded-full bg-white transition-all duration-300 ${
            isHovering ? 'scale-150' : 'scale-100'
          }`}
        />
      </div>

      {/* Trailing cursor */}
      <div
        className="fixed top-0 left-0 z-[900] pointer-events-none"
        style={{
          transform: `translate(${mousePosition.x - 16}px, ${mousePosition.y - 16}px)`,
          transition: 'transform 0.2s ease-out',
        }}
      >
        <div 
          className={`w-8 h-8 rounded-full border border-white/30 transition-all duration-500 ${
            isHovering ? 'scale-200 border-yellow-400/60' : 'scale-100'
          }`}
        />
      </div>

      {/* Particle trail */}
      <div
        className="fixed top-0 left-0 z-[800] pointer-events-none"
        style={{
          transform: `translate(${mousePosition.x - 2}px, ${mousePosition.y - 2}px)`,
          transition: 'transform 0.05s ease-out',
        }}
      >
        <div className="w-1 h-1 rounded-full bg-yellow-400 opacity-60 animate-pulse" />
      </div>
    </>
  );
}
