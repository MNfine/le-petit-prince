'use client';

import { useEffect, useRef, useState } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  opacity: number;
  size: number;
  time: number;
  type: 'main' | 'particle' | 'sparkle';
  vx?: number;
  vy?: number;
}

export default function InteractiveParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, prevX: 0, prevY: 0 });
  const trailRef = useRef<TrailPoint[]>([]);
  const animationRef = useRef<number | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      const currentTime = Date.now();
      
      // Update mouse position
      mouseRef.current.prevX = mouseRef.current.x;
      mouseRef.current.prevY = mouseRef.current.y;
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;

      // Calculate movement distance
      const dx = mouseRef.current.x - mouseRef.current.prevX;
      const dy = mouseRef.current.y - mouseRef.current.prevY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      // Add trail points only if mouse is moving
      if (distance > 1) {
        // Create main trail points
        const steps = Math.ceil(distance / 3);
        for (let i = 0; i < steps; i++) {
          const t = i / steps;
          const x = mouseRef.current.prevX + dx * t;
          const y = mouseRef.current.prevY + dy * t;
          
          // Main trail
          trailRef.current.push({
            x: x + (Math.random() - 0.5) * 1,
            y: y + (Math.random() - 0.5) * 1,
            opacity: 0.9,
            size: Math.random() * 2 + 3,
            time: currentTime,
            type: 'main'
          });
          
          // Add floating particles around the trail
          for (let j = 0; j < 2; j++) {
            trailRef.current.push({
              x: x + (Math.random() - 0.5) * 30,
              y: y + (Math.random() - 0.5) * 30,
              opacity: 0.6,
              size: Math.random() * 1 + 1,
              time: currentTime,
              type: 'particle',
              vx: (Math.random() - 0.5) * 2,
              vy: (Math.random() - 0.5) * 2
            });
          }
          
          // Add sparkles
          if (Math.random() < 0.3) {
            trailRef.current.push({
              x: x + (Math.random() - 0.5) * 20,
              y: y + (Math.random() - 0.5) * 20,
              opacity: 1,
              size: Math.random() * 0.5 + 0.5,
              time: currentTime,
              type: 'sparkle'
            });
          }
        }
      }

      // Limit trail length for performance
      if (trailRef.current.length > 200) {
        trailRef.current = trailRef.current.slice(-200);
      }
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const currentTime = Date.now();
      
      // Update and draw trail
      trailRef.current = trailRef.current.filter(point => {
        const age = currentTime - point.time;
        const maxAge = point.type === 'sparkle' ? 800 : 1500;
        
        if (age > maxAge) return false;
        
        // Update particle positions
        if (point.type === 'particle' && point.vx && point.vy) {
          point.x += point.vx;
          point.y += point.vy;
          point.vx *= 0.98; // Friction
          point.vy *= 0.98;
        }
        
        // Smooth fade out over time
        const fadeProgress = age / maxAge;
        point.opacity = (point.type === 'sparkle' ? 1 : 0.9) * Math.pow(1 - fadeProgress, 2);
        
        return true;
      });

      // Separate points by type
      const mainPoints = trailRef.current.filter(p => p.type === 'main');
      const particles = trailRef.current.filter(p => p.type === 'particle');
      const sparkles = trailRef.current.filter(p => p.type === 'sparkle');

      // Draw main trail with flowing energy animation
      if (mainPoints.length > 1) {
        const time = Date.now() * 0.003;
        
        // Create multiple animated segments
        for (let i = 0; i < mainPoints.length - 1; i++) {
          const current = mainPoints[i];
          const next = mainPoints[i + 1];
          
          if (current.opacity <= 0.1) continue;
          
          // Calculate flowing animation offset
          const flowOffset = Math.sin(time + i * 0.5) * 3;
          const pulseIntensity = (Math.sin(time * 2 + i * 0.3) + 1) * 0.5;
          
          // Create gradient for energy flow
          const gradient = ctx.createLinearGradient(
            current.x, current.y, 
            next.x, next.y
          );
          
          // Animated colors
          const baseOpacity = current.opacity * next.opacity;
          const energyOpacity = baseOpacity * (0.5 + pulseIntensity * 0.5);
          
          gradient.addColorStop(0, `rgba(255, 255, 255, ${baseOpacity * 0.3})`);
          gradient.addColorStop(0.3, `rgba(147, 51, 234, ${energyOpacity * 0.8})`);
          gradient.addColorStop(0.7, `rgba(168, 85, 247, ${energyOpacity})`);
          gradient.addColorStop(1, `rgba(255, 255, 255, ${baseOpacity * 0.2})`);
          
          // Draw energy core with glow layers
          for (let layer = 0; layer < 5; layer++) {
            const layerSize = (5 - layer) * 2;
            const layerOpacity = energyOpacity * (0.2 + layer * 0.1);
            
            ctx.save();
            ctx.globalAlpha = layerOpacity;
            ctx.shadowBlur = layerSize * 3;
            ctx.shadowColor = `rgba(147, 51, 234, ${layerOpacity})`;
            ctx.strokeStyle = gradient;
            ctx.lineWidth = layerSize;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            
            // Draw flowing segment
            ctx.beginPath();
            ctx.moveTo(current.x, current.y + flowOffset);
            
            // Control points for smooth curve
            const midX = (current.x + next.x) / 2;
            const midY = (current.y + next.y) / 2 + flowOffset;
            
            ctx.quadraticCurveTo(midX, midY, next.x, next.y + flowOffset);
            ctx.stroke();
            ctx.restore();
          }
          
          // Energy sparks along the trail
          if (Math.random() < 0.4) {
            const sparkX = current.x + (next.x - current.x) * Math.random();
            const sparkY = current.y + (next.y - current.y) * Math.random() + flowOffset;
            
            ctx.save();
            ctx.globalAlpha = energyOpacity;
            ctx.fillStyle = `rgba(255, 255, 255, ${energyOpacity})`;
            ctx.shadowBlur = 8;
            ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
            
            ctx.beginPath();
            ctx.arc(sparkX, sparkY, 1 + Math.random() * 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      // Draw floating particles with enhanced animation
      particles.forEach(particle => {
        const time = Date.now() * 0.002;
        const floatY = Math.sin(time + particle.x * 0.01) * 2;
        const pulseSize = particle.size * (1 + Math.sin(time * 3 + particle.y * 0.01) * 0.3);
        
        ctx.save();
        ctx.globalAlpha = particle.opacity;
        
        // Multi-layer glow effect
        for (let layer = 0; layer < 3; layer++) {
          const layerSize = pulseSize * (1 + layer * 0.5);
          const layerOpacity = particle.opacity * (0.3 - layer * 0.1);
          
          ctx.shadowBlur = 8 + layer * 5;
          ctx.shadowColor = `rgba(147, 51, 234, ${layerOpacity})`;
          ctx.fillStyle = `rgba(168, 85, 247, ${layerOpacity})`;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y + floatY, layerSize, 0, Math.PI * 2);
          ctx.fill();
        }
        
        ctx.restore();
      });

      // Draw sparkles with enhanced cross effect
      sparkles.forEach(sparkle => {
        const time = Date.now() * 0.004;
        const rotation = time + sparkle.x * 0.01;
        const twinkle = Math.sin(time * 4 + sparkle.y * 0.01) * 0.5 + 0.5;
        
        ctx.save();
        ctx.globalAlpha = sparkle.opacity * twinkle;
        ctx.translate(sparkle.x, sparkle.y);
        ctx.rotate(rotation);
        
        // Enhanced sparkle with multiple rays
        const size = sparkle.size * 4;
        ctx.shadowBlur = 20;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        
        // Main cross
        ctx.fillRect(-size/2, -1, size, 2);
        ctx.fillRect(-1, -size/2, 2, size);
        
        // Diagonal rays
        ctx.rotate(Math.PI / 4);
        const smallSize = size * 0.6;
        ctx.fillRect(-smallSize/2, -0.5, smallSize, 1);
        ctx.fillRect(-0.5, -smallSize/2, 1, smallSize);
        
        ctx.restore();
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    // Event listeners
    window.addEventListener('mousemove', handleMouseMove);

    // Start animation
    animate();

    return () => {
      window.removeEventListener('resize', updateCanvasSize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isClient]);

  if (!isClient) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ 
        mixBlendMode: 'screen',
        zIndex: 9999
      }}
    />
  );
}