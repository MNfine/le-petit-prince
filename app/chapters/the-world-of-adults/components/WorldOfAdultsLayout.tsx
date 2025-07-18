'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import StoryHeading from '../../../components/StoryHeading';
import AdaptiveColorRevealCanvas from '../../../components/AdaptiveColorRevealCanvas';

interface WorldOfAdultsLayoutProps {
    title: string;
    subtitle: string;
    imagePath: string; // Keeping for compatibility
    content: string[];
    nextChapter?: string;
    prevChapter?: string;
    children?: React.ReactNode;
}

export default function WorldOfAdultsLayout({
    title,
    subtitle,
    imagePath, // Not used directly, using predefined images
    content,
    nextChapter,
    prevChapter = '/',
    children
}: WorldOfAdultsLayoutProps) {
    const router = useRouter();
    const [isVisible, setIsVisible] = useState(false);
    const [activeImage, setActiveImage] = useState(0);
    const [canNavigate, setCanNavigate] = useState(false);

    // Character-specific content paired with images
    const characterSections = [
        {
            image: '/images/illustrations/325.png',
            title: 'The King',
            quote: "One must require from each what each can give. Authority rests first on reason. If you ordered your people to jump in the sea, they would revolt.",
            description: "The king believed he ruled over everything, yet his commands only aligned with what was already destined to happen. His authority was an illusion he treasured.",
            imageClass: "max-w-[85%] mx-auto"
        },
        {
            image: '/images/illustrations/326.png',
            title: 'The Vain Man',
            quote: "Admire me, for I am the most handsome, the best-dressed, the richest, and the most intelligent man on this planet!",
            description: "He lived alone on his planet, yet desperately wanted applause and recognition. Any visitor was merely an admirer in his eyes, someone to witness his greatness."
        },
        {
            image: '/images/illustrations/327.png',
            title: 'The Drunkard',
            quote: "I drink to forget that I am ashamed of drinking...",
            description: "Trapped in his circular logic, the drunkard could see no way out of his self-created prison. His solution to his problem was the very source of his shame."
        },
        {
            image: '/images/illustrations/328.png',
            title: 'The Businessman',
            quote: "I own the stars because nobody else has thought of owning them! I count and recount them, it's very difficult, but I'm a serious man!",
            description: "The businessman was absorbed in his calculations, too busy to even look up. Numbers and figures were all that mattered to him, never the beauty of what he claimed to possess."
        },
        {
            image: '/images/illustrations/329.png',
            title: 'The Lamplighter',
            quote: "I follow orders. Light the lamp at night, extinguish it in the morning. But the orders never changed when my planet began spinning faster...",
            description: "Faithfully following outdated instructions on a rapidly spinning planet, the lamplighter never questioned his purpose, even as it consumed his entire existence."
        },
        {
            image: '/images/illustrations/330.png',
            title: 'The Geographer',
            quote: "I record mountains, oceans, cities, and deserts, but I never leave my desk. I'm too important to explore - that's for explorers!",
            description: "The geographer documented worlds he never witnessed firsthand. He considered himself too important to verify anything himself, relying on the accounts of others."
        }
    ];

    useEffect(() => {
        setIsVisible(true);
        window.scrollTo(0, 0);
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
        <div className="min-h-screen bg-gray-900 text-white relative cursor-none overflow-hidden">
            {/* Enhanced World of Adults background - Rich with symbolic elements */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                {/* Enhanced sophisticated gradient background with richer colors */}
                <div className="absolute inset-0 bg-gradient-radial from-gray-800 via-slate-900 to-black" />
                <div className="absolute inset-0 bg-gradient-to-tl from-indigo-800/10 via-slate-800/15 to-transparent animate-pulse" style={{ animationDuration: '15s' }} />
                <div className="absolute inset-0 bg-gradient-to-tr from-slate-800/15 via-transparent to-purple-800/15 animate-pulse" style={{ animationDuration: '18s', animationDelay: '3s' }} />
                <div className="absolute inset-0 bg-gradient-to-b from-blue-900/5 via-transparent to-slate-800/10 animate-pulse" style={{ animationDuration: '20s', animationDelay: '5s' }} />

                {/* Subtle atmospheric fog/clouds */}
                <div className="absolute opacity-30">
                    <div className="absolute top-[10%] left-[5%] w-[40rem] h-[20rem] bg-gradient-radial from-blue-800/5 to-transparent rounded-full blur-3xl"></div>
                    <div className="absolute top-[40%] right-[10%] w-[50rem] h-[25rem] bg-gradient-radial from-purple-900/5 to-transparent rounded-full blur-3xl"></div>
                    <div className="absolute bottom-[15%] left-[25%] w-[60rem] h-[30rem] bg-gradient-radial from-slate-800/5 to-transparent rounded-full blur-3xl"></div>
                </div>

                {/* Subtle starfield with varied star sizes */}
                <div className="absolute inset-0">
                    {Array.from({ length: 30 }).map((_, i) => (
                        <div
                            key={`star-${i}`}
                            className="absolute rounded-full animate-pulse-soft"
                            style={{
                                width: `${Math.random() * 2 + 1}px`,
                                height: `${Math.random() * 2 + 1}px`,
                                top: `${Math.random() * 100}%`,
                                left: `${Math.random() * 100}%`,
                                backgroundColor: `rgba(${220 + Math.random() * 35}, ${220 + Math.random() * 35}, ${230 + Math.random() * 25}, ${0.3 + Math.random() * 0.4})`,
                                boxShadow: `0 0 ${Math.random() * 3 + 1}px rgba(255, 255, 255, ${0.3 + Math.random() * 0.2})`,
                                animationDuration: `${Math.random() * 3 + 2}s`,
                                animationDelay: `${Math.random() * 2}s`
                            }}
                        ></div>
                    ))}
                </div>

                {/* Enhanced grid pattern - More detailed to symbolize structure and order of adult world */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI4MCIgaGVpZ2h0PSI4MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgODAgMTAgTSAwIDQwIEwgODAgNDAgTSAwIDcwIEwgODAgNzAgTSAxMCAwIEwgMTAgODAgTSA0MCAwIEwgNDAgODAgTSA3MCAwIEwgNzAgODAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxNDMsIDE0MywgMTQzLCAwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIiAvPjwvc3ZnPg==')] opacity-40" />

                {/* Floating symbolic elements - Representing adult concerns */}
                <div className="absolute inset-0">
                    {/* Enhanced Clock symbolizing time obsession */}
                    <div className="absolute top-[15%] right-[10%] w-32 h-32 opacity-20 animate-slow-spin">
                        {/* Clock face with improved gradient */}
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-400/10 to-blue-400/5"></div>
                        <div className="absolute inset-0 rounded-full border-2 border-blue-300/20 shadow-inner shadow-blue-300/10"></div>
                        <div className="absolute inset-[5%] rounded-full border border-slate-400/20"></div>

                        {/* Clock hands with better styling */}
                        <div className="absolute top-1/2 left-1/2 h-[45%] w-1 bg-gradient-to-t from-slate-300/60 to-slate-300/20 origin-bottom transform -translate-x-1/2 -rotate-45 rounded-full shadow-lg shadow-slate-400/10"></div>
                        <div className="absolute top-1/2 left-1/2 h-[30%] w-1.5 bg-gradient-to-t from-slate-300/80 to-slate-300/30 origin-bottom transform -translate-x-1/2 rotate-75 rounded-full shadow-lg shadow-slate-400/20"></div>

                        {/* Center point */}
                        <div className="absolute top-1/2 left-1/2 h-3 w-3 bg-gradient-radial from-blue-300/50 to-slate-300/30 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-sm shadow-blue-300/30"></div>

                        {/* Hour markers */}
                        {Array.from({ length: 12 }).map((_, i) => (
                            <div
                                key={`hour-${i}`}
                                className="absolute w-1 h-3 bg-slate-300/40"
                                style={{
                                    transformOrigin: 'bottom center',
                                    top: '4%',
                                    left: 'calc(50% - 0.5px)',
                                    transform: `rotate(${i * 30}deg) translateY(-50%)`
                                }}
                            ></div>
                        ))}

                        {/* Minute markers */}
                        {Array.from({ length: 60 }).map((_, i) => (
                            i % 5 !== 0 ? (
                                <div
                                    key={`minute-${i}`}
                                    className="absolute w-0.5 h-1.5 bg-slate-300/20"
                                    style={{
                                        transformOrigin: 'bottom center',
                                        top: '5%',
                                        left: 'calc(50% - 0.25px)',
                                        transform: `rotate(${i * 6}deg) translateY(-50%)`
                                    }}
                                ></div>
                            ) : null
                        ))}

                        {/* Subtle glow effect */}
                        <div className="absolute inset-0 rounded-full bg-blue-300/5 blur-md"></div>
                    </div>

                    {/* Enhanced Documents symbolizing bureaucracy */}
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div
                            key={`document-${i}`}
                            className="absolute rounded"
                            style={{
                                width: `${Math.random() * 100 + 100}px`,
                                height: `${Math.random() * 60 + 120}px`,
                                top: `${Math.random() * 70 + 10}%`,
                                left: `${Math.random() * 80 + 5}%`,
                                transform: `rotate(${Math.random() * 40 - 20}deg)`,
                                opacity: 0.1 + Math.random() * 0.1,
                                animation: `float ${15 + Math.random() * 10}s ease-in-out infinite`,
                                animationDelay: `${Math.random() * 5}s`,
                                background: `linear-gradient(${Math.random() * 45}deg, rgba(226, 232, 240, 0.08) 0%, rgba(203, 213, 225, 0.06) 100%)`,
                                boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                                border: '1px solid rgba(226, 232, 240, 0.07)'
                            }}
                        >
                            {/* Document header */}
                            <div
                                className="absolute h-6 left-0 right-0 top-0 rounded-t"
                                style={{
                                    background: `rgba(${100 + Math.random() * 50}, ${100 + Math.random() * 50}, ${120 + Math.random() * 50}, 0.1)`
                                }}
                            >
                                {/* Header elements */}
                                <div className="absolute top-1/2 left-3 w-8 h-1.5 bg-white/20 rounded-sm transform -translate-y-1/2"></div>
                                <div className="absolute top-1/2 left-16 w-4 h-1.5 bg-white/15 rounded-sm transform -translate-y-1/2"></div>
                            </div>

                            {/* Document lines - more varied and realistic */}
                            {Array.from({ length: 8 }).map((_, j) => (
                                <div
                                    key={`line-${j}`}
                                    className="absolute h-0.5 rounded-full"
                                    style={{
                                        width: `${Math.random() * 40 + 45}%`,
                                        top: `${j * 10 + 20}%`,
                                        left: `${Math.random() * 5 + 10}%`,
                                        background: `linear-gradient(to right, rgba(226, 232, 240, ${0.15 + Math.random() * 0.1}) 0%, rgba(226, 232, 240, ${0.1 + Math.random() * 0.05}) 80%, rgba(226, 232, 240, 0) 100%)`
                                    }}
                                ></div>
                            ))}

                            {/* Document stamp or seal - appearing randomly on some documents */}
                            {Math.random() > 0.5 && (
                                <div
                                    className="absolute w-10 h-10 rounded-full"
                                    style={{
                                        bottom: `${10 + Math.random() * 20}%`,
                                        right: `${10 + Math.random() * 15}%`,
                                        border: '1px solid rgba(226, 232, 240, 0.2)',
                                        opacity: 0.3,
                                        transform: `rotate(${Math.random() * 20 - 10}deg)`
                                    }}
                                >
                                    <div className="absolute inset-2 border-2 border-slate-300/15 rounded-full"></div>
                                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-300/20"></div>
                                </div>
                            )}

                            {/* Document signature - appearing randomly on some documents */}
                            {Math.random() > 0.4 && (
                                <div
                                    className="absolute h-3"
                                    style={{
                                        width: `${30 + Math.random() * 20}%`,
                                        bottom: `${10 + Math.random() * 10}%`,
                                        left: `${10 + Math.random() * 20}%`,
                                        opacity: 0.2
                                    }}
                                >
                                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-400/30"></div>
                                    <div
                                        className="absolute bottom-0.5 h-2"
                                        style={{
                                            width: '100%',
                                            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,10 C20,5 30,15 50,10 S80,5 100,10' stroke='rgba(203, 213, 225, 0.4)' fill='transparent' stroke-width='1'/%3E%3C/svg%3E")`,
                                            backgroundSize: '100% 100%',
                                            backgroundRepeat: 'no-repeat'
                                        }}
                                    ></div>
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Numbers floating in background symbolizing businessman */}
                    {Array.from({ length: 20 }).map((_, i) => (
                        <div
                            key={`number-${i}`}
                            className="absolute text-gray-400/15 font-mono font-bold animate-float-slow"
                            style={{
                                fontSize: `${Math.random() * 2 + 1}rem`,
                                top: `${Math.random() * 90}%`,
                                left: `${Math.random() * 95}%`,
                                animationDelay: `${Math.random() * 10}s`,
                                animationDuration: `${Math.random() * 20 + 15}s`,
                                opacity: Math.random() * 0.15
                            }}
                        >
                            {Math.floor(Math.random() * 10)}
                        </div>
                    ))}

                    {/* Beautiful, detailed crown symbol for the king */}
                    <div className="absolute top-[25%] left-[15%] w-32 h-24 opacity-30 animate-float-slow" style={{ animationDuration: '25s' }}>
                        {/* Crown outer glow effect */}
                        <div className="absolute inset-0 rounded-md bg-yellow-300/10 blur-xl"></div>

                        {/* Base of the crown - more elegant with better gradient */}
                        <div className="absolute bottom-0 w-full h-6 bg-gradient-to-r from-amber-300/40 via-yellow-400/50 to-amber-300/40 rounded-md shadow-lg shadow-yellow-400/20"></div>
                        <div className="absolute bottom-0 left-1/2 w-[90%] h-4 transform -translate-x-1/2 bg-gradient-to-t from-yellow-400/40 to-transparent rounded-t-lg"></div>

                        {/* Elegant arcs connecting the crown points */}
                        <div className="absolute bottom-[22%] w-full h-4 border-t-2 border-yellow-400/30 rounded-t-full"></div>

                        {/* Main crown points with improved styling and gradients */}
                        <div className="absolute bottom-0 left-[5%] w-3 h-16 bg-gradient-to-t from-yellow-400/50 via-amber-300/40 to-yellow-500/20 rounded-t-lg shadow-md shadow-yellow-500/15"></div>
                        <div className="absolute bottom-0 left-[28%] w-3 h-20 bg-gradient-to-t from-yellow-400/50 via-amber-300/40 to-yellow-500/20 rounded-t-lg shadow-md shadow-yellow-500/15"></div>
                        <div className="absolute bottom-0 left-[50%] w-3 h-16 bg-gradient-to-t from-yellow-400/50 via-amber-300/40 to-yellow-500/20 rounded-t-lg transform -translate-x-1/2 shadow-md shadow-yellow-500/15"></div>
                        <div className="absolute bottom-0 left-[72%] w-3 h-20 bg-gradient-to-t from-yellow-400/50 via-amber-300/40 to-yellow-500/20 rounded-t-lg shadow-md shadow-yellow-500/15"></div>
                        <div className="absolute bottom-0 left-[95%] w-3 h-16 bg-gradient-to-t from-yellow-400/50 via-amber-300/40 to-yellow-500/20 rounded-t-lg transform -translate-x-full shadow-md shadow-yellow-500/15"></div>

                        {/* Crown jewels with better lighting effects */}
                        <div className="absolute bottom-[60%] left-[28%] w-3 h-3 bg-gradient-radial from-red-400/70 to-red-600/40 rounded-full shadow-md shadow-red-400/30">
                            <div className="absolute top-[20%] left-[20%] w-1 h-1 bg-white/40 rounded-full"></div>
                        </div>
                        <div className="absolute bottom-[60%] left-[72%] w-3 h-3 bg-gradient-radial from-blue-400/70 to-blue-600/40 rounded-full shadow-md shadow-blue-400/30">
                            <div className="absolute top-[20%] left-[20%] w-1 h-1 bg-white/40 rounded-full"></div>
                        </div>
                        <div className="absolute bottom-[35%] left-[50%] w-4 h-4 bg-gradient-radial from-emerald-400/70 to-green-600/40 rounded-full transform -translate-x-1/2 shadow-md shadow-green-400/30">
                            <div className="absolute top-[30%] left-[30%] w-1 h-1 bg-white/40 rounded-full"></div>
                        </div>

                        {/* Small decorative elements */}
                        <div className="absolute bottom-[25%] left-[17%] w-1.5 h-1.5 bg-amber-300/60 rounded-full shadow-sm shadow-amber-400/30"></div>
                        <div className="absolute bottom-[25%] left-[83%] w-1.5 h-1.5 bg-amber-300/60 rounded-full shadow-sm shadow-amber-400/30"></div>
                        <div className="absolute bottom-[15%] left-[38%] w-1.5 h-1.5 bg-amber-300/60 rounded-full shadow-sm shadow-amber-400/30"></div>
                        <div className="absolute bottom-[15%] left-[62%] w-1.5 h-1.5 bg-amber-300/60 rounded-full shadow-sm shadow-amber-400/30"></div>

                        {/* Sparkle effects */}
                        {[...Array(5)].map((_, i) => (
                            <div
                                key={`sparkle-${i}`}
                                className="absolute w-0.5 h-0.5 bg-white/80 rounded-full animate-pulse-soft"
                                style={{
                                    top: `${30 + Math.random() * 40}%`,
                                    left: `${10 + Math.random() * 80}%`,
                                    animationDuration: `${1 + Math.random() * 2}s`,
                                    animationDelay: `${Math.random() * 1}s`
                                }}
                            ></div>
                        ))}

                        {/* Enhanced glow effect */}
                        <div className="absolute bottom-0 left-1/2 w-[80%] h-[80%] transform -translate-x-1/2 bg-gradient-radial from-yellow-400/10 to-transparent rounded-t-full blur-md"></div>
                    </div>

                    {/* Enhanced Lamp symbol for the lamplighter */}
                    <div className="absolute bottom-[20%] right-[20%] w-12 h-24 opacity-25 animate-flicker">
                        {/* Lamp pole */}
                        <div className="absolute bottom-0 left-1/2 w-1 h-14 bg-gradient-to-t from-slate-500/60 to-slate-400/50 transform -translate-x-1/2 rounded-sm shadow-sm shadow-slate-400/20"></div>

                        {/* Lamp base */}
                        <div className="absolute bottom-0 left-1/2 w-6 h-2 bg-gradient-to-r from-slate-500/40 via-slate-400/60 to-slate-500/40 transform -translate-x-1/2 rounded-full"></div>

                        {/* Lamp fixture */}
                        <div className="absolute bottom-[58%] left-1/2 w-6 h-4 bg-gradient-to-t from-slate-400/60 to-slate-500/40 transform -translate-x-1/2 rounded-md"></div>

                        {/* Lamp cover */}
                        <div className="absolute bottom-[65%] left-1/2 w-8 h-1 bg-gradient-to-r from-slate-500/30 via-slate-400/50 to-slate-500/30 transform -translate-x-1/2 rounded-full"></div>

                        {/* Lamp light with enhanced glow effects */}
                        <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-radial from-yellow-300/40 to-amber-500/0 rounded-full blur-md"></div>
                        <div className="absolute top-1 left-[25%] right-[25%] h-8 bg-gradient-radial from-yellow-200/30 to-orange-400/0 rounded-full blur-md animate-pulse-soft" style={{ animationDuration: '2s' }}></div>
                        <div className="absolute top-2 left-[35%] right-[35%] h-6 bg-gradient-radial from-yellow-100/20 to-amber-300/0 rounded-full blur-sm animate-pulse-soft" style={{ animationDuration: '1.5s', animationDelay: '0.5s' }}></div>

                        {/* Light rays */}
                        <div className="absolute top-6 left-1/2 w-16 h-16 bg-gradient-radial from-yellow-400/10 to-transparent rounded-full transform -translate-x-1/2 -translate-y-1/2 scale-y-50 blur-md"></div>
                        <div className="absolute top-6 left-1/2 w-24 h-24 bg-gradient-radial from-yellow-300/5 to-transparent rounded-full transform -translate-x-1/2 -translate-y-1/2 scale-y-50 blur-lg"></div>
                    </div>
                </div>

                {/* Subtle planet orbital lines */}
                <div className="absolute inset-0 opacity-10">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div
                            key={`orbit-${i}`}
                            className="absolute rounded-full border border-gray-400/20"
                            style={{
                                width: `${(i + 1) * 35}%`,
                                height: `${(i + 1) * 35}%`,
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)'
                            }}
                        ></div>
                    ))}
                </div>
            </div>

            {/* Back button - fixed at top left with formal theme */}
            <button
                onClick={() => router.push(prevChapter)}
                className="fixed top-8 left-8 z-40 group bg-gradient-to-r from-gray-800/60 to-slate-800/60 hover:from-gray-700/70 hover:to-slate-700/70 backdrop-blur-md px-5 py-2.5 rounded-full transition-all duration-500 border border-gray-500/30 shadow-lg shadow-gray-500/20 cursor-none"
            >
                <span className="flex items-center space-x-3">
                    <i className="ri-arrow-left-line text-xl group-hover:-translate-x-1.5 transition-transform duration-500 text-gray-200"></i>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-white font-medium">Back</span>
                </span>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-gray-500/10 to-slate-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>

            {/* Fixed position "Next Chapter" button - Always same text with scroll detection */}
            {nextChapter && (
                <button
                    onClick={() => canNavigate && router.push(nextChapter)}
                    disabled={!canNavigate}
                    className={`fixed bottom-8 right-8 z-40 group bg-gradient-to-r from-gray-700/60 to-slate-700/60 hover:from-gray-600/70 hover:to-slate-600/70 backdrop-blur-md px-6 py-3 rounded-full transition-all duration-500 border border-gray-500/30 shadow-lg shadow-gray-500/20 ${!canNavigate
                        ? 'opacity-50 cursor-not-allowed pointer-events-none'
                        : 'cursor-pointer'
                        }`}
                >
                    <span className="flex items-center space-x-3">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-white font-medium tracking-wide">
                            Next Chapter
                        </span>
                        <i className="ri-arrow-right-line text-xl group-hover:translate-x-1.5 transition-transform duration-500 text-gray-200"></i>
                    </span>

                    {/* Elegant glow effect on hover - only when can navigate */}
                    <div className={`absolute inset-0 rounded-full bg-gradient-to-r from-gray-500/15 to-slate-500/15 blur-xl opacity-0 transition-opacity duration-500 ${canNavigate ? 'group-hover:opacity-100' : ''
                        }`}></div>
                </button>
            )}

            {/* Title section */}
            <div className="pt-24 pb-8 relative z-10">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="filter drop-shadow-[0_0_15px_rgba(191,219,254,0.5)]">
                            <StoryHeading subtitle={subtitle}>{title}</StoryHeading>
                        </div>
                    </div>

                    <div className="max-w-3xl mx-auto bg-slate-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-500/20">
                        <p className="text-lg leading-relaxed mb-0" style={{
                            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)',
                            color: 'transparent',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            fontSize: '1.25rem',
                            fontWeight: '500',
                            lineHeight: '1.8',
                            textShadow: '0 0 30px rgba(148, 163, 184, 0.4)'
                        }}>
                            {content[0]}
                        </p>
                    </div>
                </div>
            </div>

            {/* Character sections with images */}
            <div className="py-16 relative z-10">
                <div className="container mx-auto px-4">
                    {characterSections.map((section, index) => (
                        <div
                            key={index}
                            className={`mb-32 opacity-0 translate-y-4 animate-fade-in-up`}
                            style={{
                                animationDelay: `${index * 0.3}s`,
                                animationFillMode: 'forwards',
                                animationDuration: '1s'
                            }}
                        >
                            <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16 group hover:scale-[1.01] transition-transform duration-700 ease-out`}>
                                {/* Character Image */}
                                <div className="w-full lg:w-1/2 flex justify-center">
                                    <div className="relative w-full h-[40vh] lg:h-[50vh]">
                                        {/* Frame border */}
                                        <div
                                            className="absolute -inset-2 rounded-2xl border-2 border-gray-600 pointer-events-none"
                                        />
                                        {/* Canvas with reveal effect */}
                                        <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-gray-600">
                                            <AdaptiveColorRevealCanvas
                                                src={section.image}
                                                brushRadius={50}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Character Quote and Description */}
                                <div className="w-full lg:w-1/2 flex flex-col">
                                    <h3 className="text-2xl font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-white">
                                        {section.title}
                                    </h3>

                                    {/* Enhanced Quote in a speech bubble */}
                                    <div className="relative bg-slate-800/70 p-6 rounded-xl mb-6 border border-gray-600/30 group-hover:bg-slate-800/80 group-hover:border-gray-500/50 transition-all duration-700 group-hover:shadow-lg">
                                        <div className="absolute top-6 left-0 w-4 h-4 bg-slate-800/70 border-l border-b border-gray-600/30 transform rotate-45 -translate-x-2 group-hover:bg-slate-800/80 group-hover:border-gray-500/50 transition-all duration-700"></div>

                                        {/* Decorative quote marks */}
                                        <div className="absolute top-2 left-2 text-4xl opacity-10 font-serif text-gray-400 group-hover:opacity-20 transition-opacity duration-700">"</div>
                                        <div className="absolute bottom-0 right-2 text-4xl opacity-10 font-serif text-gray-400 group-hover:opacity-20 transition-opacity duration-700">"</div>

                                        <p className="italic text-lg relative z-10" style={{
                                            background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 50%, #cbd5e1 100%)',
                                            color: 'transparent',
                                            WebkitBackgroundClip: 'text',
                                            backgroundClip: 'text',
                                            fontWeight: '500'
                                        }}>
                                            "{section.quote}"
                                        </p>
                                    </div>

                                    {/* Description */}
                                    <p className="text-gray-300 leading-relaxed">
                                        {section.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Closing paragraph */}
            <div className="py-16 pb-32 relative z-10">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto bg-slate-900/50 backdrop-blur-sm p-8 rounded-xl border border-gray-500/20">
                        <p className="text-lg leading-relaxed mb-0" style={{
                            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)',
                            color: 'transparent',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            fontSize: '1.25rem',
                            fontWeight: '500',
                            lineHeight: '1.8',
                            textShadow: '0 0 30px rgba(148, 163, 184, 0.4)'
                        }}>
                            {content[2]}
                        </p>
                    </div>
                </div>
            </div>

            {/* Optional children content */}
            {children}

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
                
                @keyframes slow-spin {
                    0% {
                        transform: rotate(0deg);
                    }
                    100% {
                        transform: rotate(360deg);
                    }
                }
                
                @keyframes float-slow {
                    0%, 100% {
                        transform: translateY(0) translateX(0) rotate(0deg);
                        opacity: 0.05;
                    }
                    25% {
                        transform: translateY(-10px) translateX(5px) rotate(3deg);
                        opacity: 0.15;
                    }
                    50% {
                        transform: translateY(0) translateX(10px) rotate(0deg);
                        opacity: 0.1;
                    }
                    75% {
                        transform: translateY(10px) translateX(-5px) rotate(-3deg);
                        opacity: 0.15;
                    }
                }
                
                @keyframes flicker {
                    0%, 100% {
                        opacity: 0.18;
                        filter: blur(1px) brightness(0.8);
                    }
                    10% {
                        opacity: 0.25;
                        filter: blur(0.5px) brightness(1.2);
                    }
                    25% {
                        opacity: 0.2;
                        filter: blur(1px) brightness(1);
                    }
                    30% {
                        opacity: 0.3;
                        filter: blur(0) brightness(1.5);
                    }
                    50% {
                        opacity: 0.2;
                        filter: blur(1px) brightness(0.9);
                    }
                    60% {
                        opacity: 0.35;
                        filter: blur(0.5px) brightness(1.3);
                    }
                    75% {
                        opacity: 0.25;
                        filter: blur(0.5px) brightness(1);
                    }
                    85% {
                        opacity: 0.3;
                        filter: blur(0) brightness(1.4);
                    }
                }
                
                @keyframes pulse-soft {
                    0%, 100% {
                        opacity: 0.5;
                        transform: scale(0.98);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.02);
                    }
                }

                .animate-shimmer {
                    animation: shimmer 8s ease-in-out infinite;
                }

                .animate-float {
                    animation: float 20s ease-in-out infinite;
                }
                
                .animate-slow-spin {
                    animation: slow-spin 60s linear infinite;
                }
                
                .animate-float-slow {
                    animation: float-slow 20s ease-in-out infinite;
                }
                
                .animate-flicker {
                    animation: flicker 4s ease-in-out infinite;
                }

                .animate-fade-in-up {
                    animation: fade-in-up 1s ease-out forwards;
                }
                
                .animate-pulse-soft {
                    animation: pulse-soft 2s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
}
