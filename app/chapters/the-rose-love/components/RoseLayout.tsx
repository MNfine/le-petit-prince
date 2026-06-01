'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ColorRevealCanvas from '../../../components/ColorRevealCanvas';
import StoryHeading from '../../../components/StoryHeading';
import FallingStars from '../../../components/FallingStars';
import ClientOnlyWrapper from '../../../components/ClientOnlyWrapper';
import BloomingRose from './BloomingRose';

interface RoseLayoutProps {
  title: string;
  subtitle: string;
  imagePath: string;
  content: string[];
  nextChapter?: string;
  prevChapter?: string;
  children?: React.ReactNode;
}

export default function RoseLayout({
  title,
  subtitle,
  imagePath,
  content,
  nextChapter,
  prevChapter = '/',
  children
}: RoseLayoutProps) {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [canNavigate, setCanNavigate] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // enable next button only when scrolled to bottom
  useEffect(() => {
    const onScroll = () => {
      const bottomReached =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      setCanNavigate(bottomReached);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white relative cursor-none">
      {/* Rose-specific background - Soft pink and purple gradient overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Base galaxy background with animated gradient - Enhanced with rose tones */}
        <div className="absolute inset-0 bg-gradient-radial from-indigo-950 via-purple-950 to-black" />
        <div className="absolute inset-0 bg-gradient-to-tl from-rose-900/40 via-purple-900/30 to-transparent animate-pulse" style={{ animationDuration: '12s' }} />
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-900/20 via-transparent to-fuchsia-900/20 animate-pulse" style={{ animationDuration: '15s', animationDelay: '3s' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose-900/15 to-transparent animate-pulse" style={{ animationDuration: '20s', animationDelay: '5s' }} />

        {/* Rose-themed cosmic core with radial glow */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-[150vw] h-[150vh] bg-gradient-radial from-pink-800/30 via-purple-900/20 to-transparent rounded-full animate-pulse" style={{ animationDuration: '25s' }} />
        </div>

        {/* Rose-colored nebula effects */}
        <div className="absolute inset-0 opacity-60">
          <div className="absolute top-0 left-1/4 w-[30rem] h-[30rem] bg-pink-600/30 rounded-full blur-3xl animate-float" style={{ animationDuration: '18s', animationDelay: '0s' }} />
          <div className="absolute top-1/3 right-1/4 w-[28rem] h-[28rem] bg-fuchsia-600/25 rounded-full blur-3xl animate-float" style={{ animationDuration: '22s', animationDelay: '2s' }} />
          <div className="absolute bottom-1/4 left-1/3 w-[26rem] h-[26rem] bg-rose-600/20 rounded-full blur-3xl animate-float" style={{ animationDuration: '19s', animationDelay: '4s' }} />
          <div className="absolute top-1/2 right-1/5 w-[24rem] h-[24rem] bg-pink-600/15 rounded-full blur-3xl animate-float" style={{ animationDuration: '24s', animationDelay: '6s' }} />
        </div>

        {/* Enhanced Star field with twinkling - Rose-tinted */}
        <div className="absolute inset-0">
          {/* Bright stars with enhanced glow - Rose colored */}
          <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full animate-pulse shadow-lg shadow-pink-500/50" />
          <div className="absolute top-20 right-20 w-1.5 h-1.5 bg-pink-200 rounded-full animate-pulse shadow-lg shadow-pink-300/50" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1/4 left-1/2 w-1.5 h-1.5 bg-rose-200 rounded-full animate-pulse shadow-lg shadow-rose-300/50" style={{ animationDelay: '1s' }} />
        </div>

        {/* Flower petal particles floating in the background */}
        <div className="absolute inset-0 opacity-30">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-4 bg-pink-300/30 rounded-full rotate-45 animate-petal-float"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${15 + Math.random() * 15}s`,
                filter: 'blur(1px)'
              }}
            />
          ))}
        </div>
      </div>

      {/* Back button - fixed at top left with rose theme */}
      <button
        onClick={() => router.push(prevChapter)}
        className="fixed top-8 left-8 z-40 group bg-gradient-to-r from-rose-900/40 to-purple-900/40 hover:from-rose-700/50 hover:to-purple-700/50 backdrop-blur-md px-5 py-2.5 rounded-full transition-all duration-500 border border-pink-500/20 shadow-lg shadow-rose-500/20 cursor-none"
      >
        <span className="flex items-center space-x-3">
          <i className="ri-arrow-left-line text-xl group-hover:-translate-x-1.5 transition-transform duration-500 text-pink-200"></i>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-200 to-rose-200 font-medium">Back</span>
        </span>
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-500/10 to-pink-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </button>

      {/* Hero section with reveal effect - Position title higher */}
      <div className="h-screen relative">
        <ClientOnlyWrapper>
          <ColorRevealCanvas src={imagePath} />
        </ClientOnlyWrapper>

        {/* Rose-specific animation effects */}
        <div className="absolute inset-0 pointer-events-none z-30">
          <ClientOnlyWrapper>
            <FallingStars />
            <BloomingRose />
          </ClientOnlyWrapper>
        </div>

        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div
            className="max-w-4xl mx-auto px-4 text-center"
            style={{ transform: 'translateY(-150px)' }} // Move title higher
          >
            <StoryHeading subtitle={subtitle}>{title}</StoryHeading>
          </div>
        </div>
      </div>

      {/* Chapter content - Enhanced with rose-themed appearance */}
      <div className="max-w-5xl mx-auto px-4 py-24 relative z-10">
        <article
          className={`prose prose-lg prose-invert mx-auto transition-all duration-1500 min-h-[78vh] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          style={{
            background: 'linear-gradient(135deg, rgba(25, 14, 35, 0.7) 0%, rgba(45, 15, 40, 0.75) 25%, rgba(65, 20, 50, 0.8) 50%, rgba(45, 15, 40, 0.75) 75%, rgba(25, 14, 35, 0.7) 100%)',
            borderRadius: '32px',
            padding: '5rem 4.5rem',
            backdropFilter: 'blur(40px)',
            boxShadow: '0 10px 50px rgba(0, 0, 0, 0.5), inset 0 0 140px rgba(244, 114, 182, 0.25), 0 0 100px rgba(236, 72, 153, 0.2), 0 0 50px rgba(219, 39, 119, 0.15)',
            border: '1px solid rgba(244, 114, 182, 0.35)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Rose-themed content box decorative elements */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            <div className="absolute top-[-5%] right-[-5%] w-40 h-40 bg-pink-400/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-60 h-60 bg-rose-400/10 rounded-full blur-3xl"></div>
            <div className="absolute top-[30%] left-[-5%] w-32 h-32 bg-fuchsia-400/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-[20%] right-[-5%] w-48 h-48 bg-pink-400/10 rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10 space-y-10">
            {content.map((paragraph, index) => (
              <p
                key={index}
                className={`text-[1.18rem] leading-[1.98] tracking-[0.01em] text-rose-100/90 ${index === 0 ? 'first-letter:text-6xl first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1' : ''}`}
                style={{
                  textShadow: '0 0 18px rgba(244, 114, 182, 0.16)',
                  maxWidth: '64ch'
                }}
              >
                {paragraph}
              </p>
            ))}

            <div className="my-4 rounded-2xl border border-rose-400/20 bg-rose-950/20 px-6 py-5 text-rose-100/85 shadow-[0_0_40px_rgba(244,114,182,0.08)]">
              <p className="m-0 text-[1.05rem] leading-[1.9] italic tracking-[0.01em]">
                “What makes the rose unforgettable is not that she is perfect, but that she is singular. The heart gives meaning to the flower, and the flower gives the heart a reason to stay.”
              </p>
            </div>
          </div>
          {children}
        </article>

        {/* Next chapter button - fixed at bottom right */}
        {nextChapter && (
          <button
            onClick={() => canNavigate && router.push(nextChapter)}
            disabled={!canNavigate}
            className={`fixed bottom-8 right-8 z-40 group bg-gradient-to-r from-purple-900/40 to-rose-900/40 hover:from-purple-700/50 hover:to-rose-700/50 backdrop-blur-md px-5 py-2.5 rounded-full transition-all duration-500 border border-pink-500/20 shadow-lg shadow-pink-500/20 ${!canNavigate
                ? 'opacity-50 cursor-not-allowed pointer-events-none'
                : 'cursor-pointer'
              }`}
          >
            <span className="flex items-center space-x-3 relative z-10">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-200 to-pink-200 font-medium">
                Next Chapter
              </span>
              <i className="ri-arrow-right-line text-xl text-pink-200 transition-transform duration-500 group-hover:translate-x-1.5" />
            </span>
            <div
              className={`absolute inset-0 rounded-full bg-gradient-to-r from-pink-500/10 to-rose-500/10 blur-xl opacity-0 transition-opacity duration-500 ${canNavigate ? 'group-hover:opacity-100' : ''
                }`}
            />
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

        @keyframes petal-float {
          0%, 100% {
            transform: translateY(0) translateX(0) rotate(45deg);
            opacity: 0.3;
          }
          25% {
            transform: translateY(-50px) translateX(20px) rotate(90deg);
            opacity: 0.7;
          }
          50% {
            transform: translateY(-100px) translateX(-20px) rotate(180deg);
            opacity: 0.5;
          }
          75% {
            transform: translateY(-150px) translateX(10px) rotate(270deg);
            opacity: 0.2;
          }
          100% {
            transform: translateY(-200px) translateX(0) rotate(360deg);
            opacity: 0;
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

        .animate-petal-float {
          animation: petal-float 20s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
