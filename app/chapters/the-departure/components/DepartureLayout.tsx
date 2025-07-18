'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import StoryHeading from '../../../components/StoryHeading';
import FallingStars from '../../../components/FallingStars';
import ClientOnlyWrapper from '../../../components/ClientOnlyWrapper';
import DepartureEffects from './DepartureEffects';
import FloatingPlanets from './FloatingPlanets';

interface DepartureLayoutProps {
  title: string;
  subtitle: string;
  imagePath: string;
  content: string[];
  nextChapter?: string;
  prevChapter?: string;
  children?: React.ReactNode;
}

export default function DepartureLayout({
  title,
  subtitle,
  imagePath,
  content,
  nextChapter,
  prevChapter = '/',
  children
}: DepartureLayoutProps) {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [canNavigate, setCanNavigate] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Enable next button when scrolled to bottom
  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.innerHeight + window.scrollY;
      const threshold = document.documentElement.scrollHeight - 2;
      setCanNavigate(scrolled >= threshold);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white relative cursor-none overflow-hidden">
      {/* Departure-specific background - Deep blues and purples with stars */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Deep space background with animated gradient */}
        <div className="absolute inset-0 bg-gradient-radial from-blue-950 via-purple-950 to-black" />
        <div className="absolute inset-0 bg-gradient-to-tl from-indigo-900/30 via-violet-900/20 to-transparent animate-pulse" style={{ animationDuration: '15s' }} />
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 via-transparent to-purple-900/20 animate-pulse" style={{ animationDuration: '18s', animationDelay: '3s' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-900/10 to-transparent animate-pulse" style={{ animationDuration: '22s', animationDelay: '5s' }} />

        {/* Cosmic void with radial glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[150vw] h-[150vh] bg-gradient-radial from-blue-800/20 via-indigo-900/15 to-transparent rounded-full animate-pulse" style={{ animationDuration: '30s' }} />
        </div>

        {/* Space nebula effects */}
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-0 left-1/4 w-[30rem] h-[30rem] bg-indigo-600/20 rounded-full blur-3xl animate-float" style={{ animationDuration: '20s', animationDelay: '0s' }} />
          <div className="absolute top-1/3 right-1/4 w-[28rem] h-[28rem] bg-violet-600/20 rounded-full blur-3xl animate-float" style={{ animationDuration: '24s', animationDelay: '2s' }} />
          <div className="absolute bottom-1/4 left-1/3 w-[26rem] h-[26rem] bg-blue-600/15 rounded-full blur-3xl animate-float" style={{ animationDuration: '21s', animationDelay: '4s' }} />
          <div className="absolute top-1/2 right-1/5 w-[24rem] h-[24rem] bg-indigo-600/10 rounded-full blur-3xl animate-float" style={{ animationDuration: '26s', animationDelay: '6s' }} />
        </div>

        {/* Enhanced Star field with twinkling */}
        <div className="absolute inset-0">
          {/* Bright stars with enhanced glow */}
          <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full animate-pulse shadow-lg shadow-blue-500/50" />
          <div className="absolute top-20 right-20 w-1.5 h-1.5 bg-blue-200 rounded-full animate-pulse shadow-lg shadow-blue-300/50" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1/4 left-1/2 w-1.5 h-1.5 bg-indigo-200 rounded-full animate-pulse shadow-lg shadow-indigo-300/50" style={{ animationDelay: '1s' }} />
        </div>

        {/* Small particles floating in the background */}
        <div className="absolute inset-0 opacity-30">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/40 rounded-full animate-float-particles"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${10 + Math.random() * 15}s`,
                filter: 'blur(0.5px)'
              }}
            />
          ))}
        </div>
      </div>

      {/* Back button - fixed at top left with space theme */}
      <button
        onClick={() => router.push(prevChapter)}
        className="fixed top-8 left-8 z-40 group bg-gradient-to-r from-indigo-900/40 to-blue-900/40 hover:from-indigo-700/50 hover:to-blue-700/50 backdrop-blur-md px-5 py-2.5 rounded-full transition-all duration-500 border border-indigo-500/20 shadow-lg shadow-indigo-500/20 cursor-none"
      >
        <span className="flex items-center space-x-3">
          <i className="ri-arrow-left-line text-xl group-hover:-translate-x-1.5 transition-transform duration-500 text-blue-200"></i>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200 font-medium">Back</span>
        </span>
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500/10 to-blue-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </button>

      {/* Hero section with image on left, content on right */}
      <div className="min-h-screen py-24 relative flex items-center">
        {/* Background animation effects */}
        <div className="absolute inset-0 pointer-events-none z-2">
          <ClientOnlyWrapper>
            <FallingStars />
            <DepartureEffects />
            <FloatingPlanets />
          </ClientOnlyWrapper>
        </div>

        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            {/* Left side - Hero image */}
            <div className="w-full lg:w-5/12 relative flex flex-col items-center justify-center py-8 lg:py-0">
              <div className="relative z-10 mx-auto" style={{ maxWidth: '80%', maxHeight: '80vh' }}>
                <div
                  className="rounded-2xl overflow-hidden shadow-2xl shadow-indigo-500/20 border border-indigo-500/30"
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <ClientOnlyWrapper>
                    <img
                      src={imagePath}
                      alt={title}
                      className="max-w-full max-h-[70vh] object-contain"
                      style={{ display: 'block' }}
                    />
                  </ClientOnlyWrapper>
                </div>
                {/* Decorative frame */}
                <div className="absolute border-2 border-indigo-500/20 rounded-3xl z-5 hidden lg:block"
                  style={{ top: '-8px', right: '-8px', bottom: '-8px', left: '-8px' }}>
                  {/* Corner ornaments */}
                  <div className="absolute -top-3 -left-3 w-6 h-6 rounded-full bg-gradient-radial from-blue-300/50 to-indigo-500/30"></div>
                  <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-gradient-radial from-blue-300/50 to-indigo-500/30"></div>
                  <div className="absolute -bottom-3 -left-3 w-6 h-6 rounded-full bg-gradient-radial from-blue-300/50 to-indigo-500/30"></div>
                  <div className="absolute -bottom-3 -right-3 w-6 h-6 rounded-full bg-gradient-radial from-blue-300/50 to-indigo-500/30"></div>
                </div>
              </div>
            </div>

            {/* Right side - Content */}
            <div className="w-full lg:w-7/12 text-center lg:text-left z-20 mt-8 lg:mt-0">
              {/* Title section with decorative elements */}
              <div className="relative mb-12">
                <div className="filter drop-shadow-[0_0_15px_rgba(165,180,252,0.5)] pt-4">
                  <StoryHeading subtitle={subtitle}>{title}</StoryHeading>
                </div>
              </div>

              {/* Initial paragraph preview with gradient styling */}
              <div className="max-w-2xl mx-auto lg:mx-0 bg-slate-900/40 backdrop-blur-sm p-8 rounded-xl border border-indigo-500/20">
                <p className="text-lg leading-relaxed mb-6" style={{
                  background: 'linear-gradient(135deg, #e0f2fe 0%, #bfdbfe 50%, #93c5fd 100%)',
                  color: 'transparent',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  fontSize: '1.25rem',
                  fontWeight: '500',
                  lineHeight: '1.8',
                  textShadow: '0 0 30px rgba(96, 165, 250, 0.4)'
                }}>
                  {content[0]}
                </p>

                {/* Continue reading button */}
                <button
                  onClick={() => document.getElementById('chapter-content')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group bg-gradient-to-r from-blue-900/40 to-indigo-900/40 hover:from-blue-700/50 hover:to-indigo-700/50 backdrop-blur-md px-6 py-3 rounded-full transition-all duration-500 border border-indigo-500/30 shadow-lg shadow-indigo-500/20"
                >
                  <span className="flex items-center space-x-3">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200 font-medium">Continue Reading</span>
                    <i className="ri-arrow-down-line text-xl group-hover:translate-y-1 transition-transform duration-500 text-indigo-200"></i>
                  </span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/10 to-indigo-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter content - Enhanced with space-themed appearance */}
      <div id="chapter-content" className="max-w-4xl mx-auto px-4 py-12 relative z-10">
        {/* Decorative stars in each corner */}
        <div className="absolute -top-6 -left-6 w-16 h-16 opacity-80">
          <div className="w-full h-full rounded-full bg-gradient-radial from-indigo-300/40 via-blue-500/20 to-transparent animate-pulse" style={{ animationDuration: '3s' }}></div>
        </div>
        <div className="absolute -top-6 -right-6 w-12 h-12 opacity-70">
          <div className="w-full h-full rounded-full bg-gradient-radial from-blue-200/30 via-indigo-400/15 to-transparent animate-pulse" style={{ animationDuration: '4s' }}></div>
        </div>
        <div className="absolute -bottom-6 -left-6 w-14 h-14 opacity-75">
          <div className="w-full h-full rounded-full bg-gradient-radial from-violet-300/35 via-indigo-500/15 to-transparent animate-pulse" style={{ animationDuration: '3.5s' }}></div>
        </div>
        <div className="absolute -bottom-6 -right-6 w-16 h-16 opacity-80">
          <div className="w-full h-full rounded-full bg-gradient-radial from-blue-200/40 via-violet-400/10 to-transparent animate-pulse" style={{ animationDuration: '4.5s' }}></div>
        </div>

        <article
          className={`prose prose-lg prose-invert mx-auto transition-all duration-1500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          style={{
            background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.75) 0%, rgba(30, 25, 50, 0.8) 25%, rgba(30, 35, 60, 0.85) 50%, rgba(30, 25, 50, 0.8) 75%, rgba(15, 23, 42, 0.75) 100%)',
            borderRadius: '38px',
            padding: '4rem',
            backdropFilter: 'blur(50px)',
            boxShadow: '0 10px 50px rgba(0, 0, 0, 0.5), inset 0 0 140px rgba(79, 70, 229, 0.3), 0 0 100px rgba(99, 102, 241, 0.25), 0 0 50px rgba(129, 140, 248, 0.2)',
            border: '1px solid rgba(165, 180, 252, 0.4)',
            position: 'relative',
            overflow: 'hidden',
            scrollMarginTop: '2rem'
          }}
        >
          {/* Space-themed content box decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            <div className="absolute top-[-5%] right-[-5%] w-40 h-40 bg-indigo-400/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-60 h-60 bg-blue-400/10 rounded-full blur-3xl"></div>
            <div className="absolute top-[30%] left-[-5%] w-32 h-32 bg-violet-400/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-[20%] right-[-5%] w-48 h-48 bg-indigo-400/10 rounded-full blur-3xl"></div>
          </div>

          {content.map((paragraph, index) => (
            <p
              key={index}
              className={`leading-relaxed text-lg mb-8 transition-all duration-1000 ease-in-out opacity-0 translate-y-4 animate-fade-in-up`}
              style={{
                background: 'linear-gradient(135deg, #e0f2fe 0%, #bfdbfe 15%, #93c5fd 30%, #60a5fa 50%, #3b82f6 70%, #2563eb 85%, #1d4ed8 100%)',
                color: 'transparent',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                fontSize: '1.2rem',
                fontWeight: '500',
                lineHeight: '1.95',
                textShadow: '0 0 30px rgba(96, 165, 250, 0.4)',
                filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.25))',
                animationDelay: `${index * 0.15}s`,
                animationFillMode: 'forwards',
                letterSpacing: '0.015em'
              }}
            >
              {paragraph}
            </p>
          ))}
          {children}
        </article>

        {/* Next Chapter Button */}
        {nextChapter && (
          <button
            onClick={() => canNavigate && router.push(nextChapter)}
            disabled={!canNavigate}
            className={`fixed bottom-8 right-8 z-40 group bg-gradient-to-r from-blue-900/30 to-indigo-900/30 hover:from-blue-700/40 hover:to-indigo-700/40 backdrop-blur-md px-6 py-2.5 rounded-full transition-all duration-500 border border-indigo-500/30 shadow-lg shadow-indigo-500/20 ${!canNavigate ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer'}`}
          >
            <span className="flex items-center space-x-3 relative z-10">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200 font-medium tracking-wide">
                Next Chapter
              </span>
              <i className="ri-arrow-right-line text-xl text-indigo-200 transition-transform duration-500 group-hover:translate-x-1.5" />
            </span>
            <div className={`absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/15 to-indigo-500/15 blur-xl opacity-0 ${canNavigate ? 'group-hover:opacity-100' : ''} transition-opacity duration-500`} />
            <div className="absolute -left-1 -top-1 w-3 h-3 bg-gradient-to-br from-blue-300 to-indigo-300 rounded-full opacity-70" />
          </button>
        )}
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            opacity: 0.3;
            transform: translateY(-10px) scale(1);
          }
          50% {
            opacity: 0.5;
            transform: translateY(0) scale(1.02);
          }
          100% {
            opacity: 0.3;
            transform: translateY(-10px) scale(1);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
            opacity: 0.8;
          }
          25% {
            transform: translateY(-15px) translateX(10px);
            opacity: 1;
          }
          50% {
            transform: translateY(0) translateX(15px);
            opacity: 0.7;
          }
          75% {
            transform: translateY(15px) translateX(-10px);
            opacity: 0.9;
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.6;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.8;
          }
        }
        
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float-particles {
          0%, 100% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-50px) translateX(20px) scale(0.8);
            opacity: 0.7;
          }
          50% {
            transform: translateY(-100px) translateX(-20px) scale(0.6);
            opacity: 0.5;
          }
          75% {
            transform: translateY(-150px) translateX(10px) scale(0.4);
            opacity: 0.2;
          }
          100% {
            transform: translateY(-200px) translateX(0) scale(0.2);
            opacity: 0;
          }
        }
        
        @keyframes planet-float {
          0%, 100% {
            transform: translateY(0) translateX(0) rotate(0deg);
          }
          25% {
            transform: translateY(-18px) translateX(-30px) rotate(1.5deg);
          }
          50% {
            transform: translateY(8px) translateX(-20px) rotate(0deg);
          }
          75% {
            transform: translateY(15px) translateX(-8px) rotate(-1.5deg);
          }
        }

        .animate-shimmer {
          animation: shimmer 8s ease-in-out infinite;
        }

        .animate-float {
          animation: float 20s ease-in-out infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }

        .animate-float-particles {
          animation: float-particles 20s ease-in-out infinite;
        }
        
        .animate-planet-float {
          animation: planet-float 40s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
