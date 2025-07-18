'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import StoryHeading from '../../../components/StoryHeading';
import FallingStars from '../../../components/FallingStars';
import ClientOnlyWrapper from '../../../components/ClientOnlyWrapper';
import ColorRevealCanvas from '../../../components/ColorRevealCanvas';

interface AsteroidB612LayoutProps {
    title: string;
    subtitle: string;
    imagePath: string;
    content: string[];
    nextChapter?: string;
    prevChapter?: string;
    children?: React.ReactNode;
}

export default function AsteroidB612Layout({
    title,
    subtitle,
    imagePath,
    content,
    nextChapter,
    prevChapter = '/',
    children
}: AsteroidB612LayoutProps) {
    const router = useRouter();
    const [isVisible, setIsVisible] = useState(false);
    const [canNavigate, setCanNavigate] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    // Enable next button when scrolled to bottom
    useEffect(() => {
        const handleScroll = () => {
            const bottomReached =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2;
            setCanNavigate(bottomReached);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 text-white relative cursor-none">
            {/* Galaxy Background Effects - Full Screen - Enhanced */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                {/* Base galaxy background with animated gradient - Enhanced with richer colors */}
                <div className="absolute inset-0 bg-gradient-radial from-indigo-950 via-blue-950 to-black" />
                <div className="absolute inset-0 bg-gradient-to-tl from-purple-900/50 via-indigo-900/40 to-transparent animate-pulse" style={{ animationDuration: '12s' }} />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/30 via-transparent to-cyan-900/30 animate-pulse" style={{ animationDuration: '15s', animationDelay: '3s' }} />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-fuchsia-900/20 to-transparent animate-pulse" style={{ animationDuration: '20s', animationDelay: '5s' }} />
                
                {/* Cosmic core with radial glow */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-[150vw] h-[150vh] bg-gradient-radial from-purple-800/30 via-indigo-900/20 to-transparent rounded-full animate-pulse" style={{ animationDuration: '25s' }} />
                </div>
                
                {/* Multi-layer nebula effects with more intensity and variety */}
                <div className="absolute inset-0 opacity-60">
                    <div className="absolute top-0 left-1/4 w-[30rem] h-[30rem] bg-blue-600/40 rounded-full blur-3xl animate-float" style={{ animationDuration: '18s', animationDelay: '0s' }} />
                    <div className="absolute top-1/3 right-1/4 w-[28rem] h-[28rem] bg-purple-600/35 rounded-full blur-3xl animate-float" style={{ animationDuration: '22s', animationDelay: '2s' }} />
                    <div className="absolute bottom-1/4 left-1/3 w-[26rem] h-[26rem] bg-cyan-600/30 rounded-full blur-3xl animate-float" style={{ animationDuration: '19s', animationDelay: '4s' }} />
                    <div className="absolute top-1/2 right-1/5 w-[24rem] h-[24rem] bg-fuchsia-600/25 rounded-full blur-3xl animate-float" style={{ animationDuration: '24s', animationDelay: '6s' }} />
                    <div className="absolute bottom-1/3 left-1/2 w-[32rem] h-[32rem] bg-violet-600/20 rounded-full blur-3xl animate-float" style={{ animationDuration: '28s', animationDelay: '8s' }} />
                </div>
                
                {/* Enhanced Star field with twinkling */}
                <div className="absolute inset-0">
                    {/* Bright stars with enhanced glow */}
                    <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full animate-pulse shadow-lg shadow-white/50" />
                    <div className="absolute top-20 right-20 w-1.5 h-1.5 bg-blue-200 rounded-full animate-pulse shadow-lg shadow-blue-200/50" style={{ animationDelay: '0.5s' }} />
                    <div className="absolute top-1/4 left-1/2 w-1.5 h-1.5 bg-cyan-200 rounded-full animate-pulse shadow-lg shadow-cyan-200/50" style={{ animationDelay: '1s' }} />
                    <div className="absolute bottom-1/4 right-1/3 w-2 h-2 bg-teal-200 rounded-full animate-pulse shadow-lg shadow-teal-200/50" style={{ animationDelay: '1.5s' }} />
                    <div className="absolute bottom-10 left-1/4 w-1.5 h-1.5 bg-white rounded-full animate-pulse shadow-lg shadow-white/50" style={{ animationDelay: '2s' }} />
                </div>
                
                {/* Asteroid-specific elements - small floating rocks and dust */}
                <div className="absolute inset-0 opacity-30">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-1.5 h-1.5 bg-stone-400/50 rounded-sm animate-float-particles"
                            style={{
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 10}s`,
                                animationDuration: `${10 + Math.random() * 20}s`,
                                rotate: `${Math.random() * 360}deg`,
                                filter: 'blur(0.5px)'
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Back button - fixed at top left */}
            <button
                onClick={() => router.push(prevChapter)}
                className="fixed top-8 left-8 z-40 group bg-gradient-to-r from-purple-900/40 to-indigo-900/40 hover:from-purple-700/50 hover:to-indigo-700/50 backdrop-blur-md px-5 py-2.5 rounded-full transition-all duration-500 border border-purple-500/20 shadow-lg shadow-purple-500/20 cursor-none"
            >
                <span className="flex items-center space-x-3">
                    <i className="ri-arrow-left-line text-xl group-hover:-translate-x-1.5 transition-transform duration-500 text-purple-200"></i>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-pink-200 font-medium">Back</span>
                </span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/10 to-fuchsia-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>

            {/* Hero section with reveal effect */}
            <div className="h-screen relative">
                <ClientOnlyWrapper>
                    <ColorRevealCanvas src={imagePath} />
                </ClientOnlyWrapper>
                
                {/* Falling stars effect - Above hero */}
                <div className="absolute inset-0 pointer-events-none z-10">
                    <ClientOnlyWrapper>
                        <FallingStars />
                    </ClientOnlyWrapper>
                </div>
                
                <div className="absolute inset-0 flex items-center justify-center z-20">
                    <div className="max-w-4xl mx-auto px-4 text-center">
                        <StoryHeading subtitle={subtitle}>{title}</StoryHeading>
                    </div>
                </div>
            </div>

            {/* Chapter content - Enhanced with asteroid theme */}
            <div className="max-w-4xl mx-auto px-4 py-16 relative z-10">
                <article 
                    className={`prose prose-lg prose-invert mx-auto transition-all duration-1500 ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{
                        background: 'linear-gradient(135deg, rgba(15, 14, 45, 0.7) 0%, rgba(25, 15, 60, 0.75) 25%, rgba(35, 20, 70, 0.8) 50%, rgba(25, 15, 60, 0.75) 75%, rgba(15, 14, 45, 0.7) 100%)',
                        borderRadius: '32px',
                        padding: '3.5rem',
                        backdropFilter: 'blur(40px)',
                        boxShadow: '0 10px 50px rgba(0, 0, 0, 0.5), inset 0 0 140px rgba(147, 51, 234, 0.25), 0 0 100px rgba(59, 130, 246, 0.2), 0 0 50px rgba(16, 185, 129, 0.15)',
                        border: '1px solid rgba(147, 51, 234, 0.35)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    {/* Add magical content box decorative elements */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
                        <div className="absolute top-[-5%] right-[-5%] w-40 h-40 bg-purple-400/10 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-[-10%] left-[-10%] w-60 h-60 bg-blue-400/10 rounded-full blur-3xl"></div>
                        <div className="absolute top-[30%] left-[-5%] w-32 h-32 bg-teal-400/10 rounded-full blur-2xl"></div>
                        <div className="absolute bottom-[20%] right-[-5%] w-48 h-48 bg-pink-400/10 rounded-full blur-3xl"></div>
                    </div>
                    
                    {content.map((paragraph, index) => (
                        <p 
                            key={index} 
                            className={`leading-relaxed text-lg mb-8 transition-all duration-1000 ease-in-out opacity-0 translate-y-4 animate-fade-in-up`}
                            style={{
                                background: 'linear-gradient(135deg, #a7f3d0 0%, #60a5fa 25%, #c084fc 50%, #f472b6 75%, #fbbf24 100%)',
                                color: 'transparent',
                                WebkitBackgroundClip: 'text',
                                backgroundClip: 'text',
                                fontSize: '1.175rem',
                                fontWeight: '500',
                                lineHeight: '1.9',
                                textShadow: '0 0 25px rgba(167, 243, 208, 0.3)',
                                filter: 'drop-shadow(0 0 15px rgba(167, 243, 208, 0.2))',
                                animationDelay: `${index * 0.15}s`,
                                animationFillMode: 'forwards',
                                letterSpacing: '0.01em'
                            }}
                        >
                            {paragraph}
                        </p>
                    ))}
                    {children}
                </article>

                {/* Next chapter button - fixed at bottom right with scroll detection */}
                {nextChapter && (
                    <button
                        onClick={() => canNavigate && router.push(nextChapter)}
                        disabled={!canNavigate}
                        className={`fixed bottom-8 right-8 z-40 group bg-gradient-to-r from-blue-900/30 to-indigo-900/30 hover:from-blue-700/40 hover:to-indigo-700/40 backdrop-blur-md px-6 py-2.5 rounded-full transition-all duration-500 border border-indigo-500/30 shadow-lg shadow-indigo-500/20 ${
                            !canNavigate
                                ? 'opacity-50 cursor-not-allowed pointer-events-none'
                                : 'cursor-pointer'
                        }`}
                    >
                        <span className="flex items-center space-x-3 relative z-10">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-indigo-200 font-medium">
                                Next Chapter
                            </span>
                            <i className="ri-arrow-right-line text-xl transition-transform duration-300 group-hover:translate-x-1 text-indigo-200" />
                        </span>
                        {/* Hover glow effect */}
                        <div
                            className={`absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/15 to-indigo-500/15 blur-xl opacity-0 transition-opacity duration-500 ${
                                canNavigate ? 'group-hover:opacity-100' : ''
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

                @keyframes float-particles {
                    0%, 100% {
                        transform: translateY(0) translateX(0) scale(1) rotate(0deg);
                        opacity: 0.5;
                    }
                    25% {
                        transform: translateY(-30px) translateX(20px) scale(0.9) rotate(90deg);
                        opacity: 0.7;
                    }
                    50% {
                        transform: translateY(-60px) translateX(-10px) scale(0.8) rotate(180deg);
                        opacity: 0.5;
                    }
                    75% {
                        transform: translateY(-90px) translateX(5px) scale(0.7) rotate(270deg);
                        opacity: 0.3;
                    }
                    100% {
                        transform: translateY(-120px) translateX(0) scale(0.6) rotate(360deg);
                        opacity: 0.1;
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
                    animation: float-particles 15s linear infinite;
                }
            `}</style>
        </div>
    );
}
