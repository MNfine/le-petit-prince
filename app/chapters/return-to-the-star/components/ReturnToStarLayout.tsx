'use client';

import React, { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import AdaptiveColorRevealCanvas from '../../../components/AdaptiveColorRevealCanvas';
import StoryHeading from '../../../components/StoryHeading';
import { Caveat, Dancing_Script } from 'next/font/google';
import ClientOnlyWrapper from '../../../components/ClientOnlyWrapper';

// Handwriting style fonts
const caveat = Caveat({ 
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap'
});

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-dancing-script',
  display: 'swap'
});

interface ReturnToStarLayoutProps {
  title: string;
  subtitle: string;
  imagePath: string;
  content: string[];
  nextChapter?: string;
  prevChapter?: string;
  children?: React.ReactNode;
}

export default function ReturnToStarLayout({
  title,
  subtitle,
  imagePath,
  content,
  nextChapter,
  prevChapter = '/',
  children
}: ReturnToStarLayoutProps) {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [canNavigate, setCanNavigate] = useState(false);
  const [showFinalMessage, setShowFinalMessage] = useState(false);
  const [stars, setStars] = useState<{x: number, y: number, size: number, delay: number, duration: number}[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Generate stars
  useEffect(() => {
    const generateStars = () => {
      const newStars = Array.from({ length: 200 }).map(() => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 15,
        duration: Math.random() * 4 + 3
      }));
      setStars(newStars);
    };
    
    generateStars();
  }, []);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
    
    // Show the final message after a delay
    const timer = setTimeout(() => {
      setShowFinalMessage(true);
    }, 8000);
    
    return () => clearTimeout(timer);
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

  const handleNext = () => {
    if (canNavigate && nextChapter) {
      router.push(nextChapter);
    }
  };

  const handlePrev = () => {
    router.push(prevChapter);
  };

  const handleReturnHome = () => {
    router.push('/');
  };

  return (
    <div 
      ref={containerRef}
      className={`min-h-screen bg-black text-white relative ${caveat.variable} ${dancingScript.variable} overflow-hidden`}
    >
      {/* Starry background with shooting stars */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Deep space gradient background */}
        <div className="absolute inset-0 bg-gradient-radial from-purple-950 via-blue-950 to-black" />
        
        {/* Subtle galaxy swirls */}
        <div className="absolute inset-0 bg-gradient-to-tl from-indigo-900/20 via-purple-900/10 to-transparent animate-pulse" style={{ animationDuration: '25s' }} />
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/10 via-transparent to-indigo-900/10 animate-pulse" style={{ animationDuration: '30s', animationDelay: '5s' }} />
        
        {/* Stars background */}
        <div className="absolute inset-0">
          {stars.map((star, i) => (
            <div
              key={i}
              className="absolute rounded-full animate-twinkle"
              style={{
                width: `${star.size}px`,
                height: `${star.size}px`,
                top: `${star.y}%`,
                left: `${star.x}%`,
                backgroundColor: `rgba(255, 255, 255, ${0.5 + Math.random() * 0.5})`,
                boxShadow: `0 0 ${Math.random() * 3 + 1}px rgba(255, 255, 255, ${0.5 + Math.random() * 0.5})`,
                animationDuration: `${star.duration}s`,
                animationDelay: `${star.delay}s`
              }}
            />
          ))}
        </div>
        
        {/* Shooting stars */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div 
            key={i}
            className="absolute w-[2px] h-[2px] bg-white rounded-full animate-shooting-star"
            style={{
              top: `${Math.random() * 70}%`,
              left: `${Math.random() * 100}%`,
              boxShadow: '0 0 4px 2px rgba(255, 255, 255, 0.7)',
              animationDelay: `${i * 7 + Math.random() * 10}s`,
              animationDuration: '4s',
              transform: `rotate(${Math.random() * 45 + 15}deg)`
            }}
          />
        ))}
        
        {/* Distant glowing stars */}
        <div className="absolute inset-0">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i + 'glow'}
              className="absolute rounded-full animate-pulse"
              style={{
                width: `${Math.random() * 6 + 3}px`,
                height: `${Math.random() * 6 + 3}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                backgroundColor: `rgba(${180 + Math.random() * 75}, ${180 + Math.random() * 75}, ${220 + Math.random() * 35}, ${0.3 + Math.random() * 0.3})`,
                boxShadow: `0 0 ${Math.random() * 10 + 5}px ${Math.random() * 4 + 2}px rgba(120, 120, 255, ${0.3 + Math.random() * 0.4})`,
                animationDuration: `${Math.random() * 5 + 3}s`,
                filter: 'blur(1px)'
              }}
            />
          ))}
        </div>
        
        {/* Asteroid silhouette at bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <div 
            className="absolute bottom-0 w-full h-[15vh]" 
            style={{ 
              background: 'linear-gradient(180deg, transparent 0%, rgba(20, 20, 40, 0.6) 70%, rgb(20, 20, 40) 100%)',
              borderTopLeftRadius: '60% 80%',
              borderTopRightRadius: '70% 70%',
              transform: 'scaleX(1.5)',
            }}
          />
        </div>
      </div>

      {/* Back button - fixed at top left matching other chapters */}
      <button
        onClick={handlePrev}
        className="fixed top-8 left-8 z-40 group bg-gradient-to-r from-blue-900/40 to-purple-900/40 hover:from-blue-700/50 hover:to-purple-700/50 backdrop-blur-md px-5 py-2.5 rounded-full transition-all duration-500 border border-blue-500/20 shadow-lg shadow-blue-500/20"
      >
        <span className="flex items-center space-x-3">
          <i className="ri-arrow-left-line text-xl group-hover:-translate-x-1.5 transition-transform duration-500 text-blue-200"></i>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-purple-200 font-medium">Back</span>
        </span>
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </button>

      {/* Home button - fixed at top right */}
      <button
        onClick={handleReturnHome}
        className="fixed top-8 right-8 z-40 group bg-gradient-to-r from-purple-900/40 to-blue-900/40 hover:from-purple-700/50 hover:to-blue-700/50 backdrop-blur-md px-5 py-2.5 rounded-full transition-all duration-500 border border-purple-500/20 shadow-lg shadow-purple-500/20"
      >
        <span className="flex items-center space-x-3">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-200 to-blue-200 font-medium">Home</span>
          <i className="ri-home-4-line text-xl group-hover:translate-y-[-3px] transition-transform duration-500 text-purple-200"></i>
        </span>
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500/10 to-blue-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </button>

      {/* Main Content */}
      <div className={`relative z-20 pt-24 pb-40 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <StoryHeading subtitle={subtitle}>{title}</StoryHeading>
            
            {/* Main Illustration */}
            <div className="my-12 relative group">
              <div className="absolute -inset-2 rounded-lg bg-gradient-to-tr from-blue-400/30 via-purple-400/20 to-cyan-400/20 opacity-40 group-hover:opacity-70 transition-opacity duration-700 blur-md"></div>
              <div className="relative w-full max-w-3xl mx-auto">
                <div 
                  className="relative rounded-lg overflow-hidden shadow-2xl shadow-indigo-900/40 border border-indigo-400/30"
                  style={{ height: "500px" }}
                >
                  <ClientOnlyWrapper>
                    <AdaptiveColorRevealCanvas 
                      src={imagePath} 
                      brushRadius={60}
                    />
                  </ClientOnlyWrapper>
                  
                  {/* Image overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent pointer-events-none"></div>
                  <div className="absolute top-0 left-0 w-full h-full bg-indigo-200/5 mix-blend-overlay pointer-events-none"></div>
                </div>
              </div>
              <p className="mt-6 text-blue-100/80 italic text-center max-w-2xl mx-auto">
                "And at night I love to listen to the stars. It is like five hundred million little bells..."
              </p>
            </div>
            
            {/* Story Content */}
            <div className="prose prose-lg prose-invert mx-auto mt-12">
              {content.map((paragraph, i) => (
                <p 
                  key={i} 
                  className={`${caveat.className} mb-8 leading-relaxed opacity-0 animate-fade-in-up text-lg`}
                  style={{
                    animationDelay: `${1 + i * 0.2}s`,
                    animationFillMode: 'forwards',
                    animationDuration: '1s',
                    background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #7dd3fc 100%)',
                    color: 'transparent',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    fontSize: '1.35rem',
                    fontWeight: '500',
                    letterSpacing: '0.02em',
                    textShadow: '0 0 20px rgba(56, 189, 248, 0.2)',
                    filter: 'drop-shadow(0 2px 4px rgba(56, 189, 248, 0.2))',
                  }}
                >
                  {paragraph}
                </p>
              ))}
              
              {/* Final quotes highlight */}
              <div className="mt-16 space-y-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '2.5s', animationFillMode: 'forwards' }}>
                <blockquote className="p-6 my-6 border-l-4 border-purple-400 bg-gradient-to-r from-blue-900/30 to-purple-800/10 rounded-r-lg">
                  <p className={`${caveat.className} text-xl text-purple-100 leading-relaxed tracking-wide`}>
                    "Look at the sky. Ask yourselves: Has the sheep eaten the flower, or not? And you will see how everything changes..."
                  </p>
                </blockquote>
                
                <blockquote className="p-6 my-6 border-l-4 border-indigo-400 bg-gradient-to-r from-blue-900/30 to-indigo-800/10 rounded-r-lg">
                  <p className={`${caveat.className} text-xl text-indigo-100 leading-relaxed tracking-wide`}>
                    "And when your sorrow is comforted, you will be content that you have known me. You will always be my friend."
                  </p>
                </blockquote>
                
                <blockquote className="p-6 my-6 border-l-4 border-sky-400 bg-gradient-to-r from-blue-900/30 to-sky-800/10 rounded-r-lg">
                  <p className={`${caveat.className} text-xl text-sky-100 leading-relaxed tracking-wide`}>
                    "In one of those stars, I shall be living. In one of them, I shall be laughing. And so it will be as if all the stars were laughing when you look at the sky at night."
                  </p>
                </blockquote>
              </div>
              
              {children}
            </div>
            
            {/* Final farewell message */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: showFinalMessage ? 1 : 0, y: showFinalMessage ? 0 : 20 }}
              transition={{ duration: 1.5, delay: 1 }}
              className="mt-24 text-center"
            >
              <p className={`${dancingScript.className} text-2xl text-blue-200 mb-4`}>The End</p>
              <p className="text-blue-300/70 italic">
                "All grown-ups were once children... but only few of them remember it."
              </p>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Animated Little Prince ascending to stars with magical trail */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
        <motion.div 
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[120px] h-[120px]"
          animate={{ 
            y: [0, -1500],
            x: [0, Math.sin(1) * 100, Math.sin(2) * 100, Math.sin(3) * 100, Math.sin(4) * 100],
            opacity: [0.9, 0],
            rotate: [0, 5, -2, 3, -3, 0]
          }}
          transition={{ 
            duration: 45, 
            ease: "easeInOut",
            delay: 10,
            repeat: Infinity,
            repeatDelay: 30,
            rotate: {
              duration: 12,
              repeat: Infinity,
              repeatType: "mirror"
            }
          }}
        >
          {/* Engine exhaust glow */}
          <div className="absolute w-[120px] h-[50px] left-[calc(50%-30px)] top-[60px] transform -translate-x-1/2 rounded-full bg-gradient-radial from-indigo-400/30 via-blue-500/15 to-transparent blur-lg"></div>
          
          {/* Flight trail effect */}
          <motion.div 
            className="absolute w-[300px] h-[30px] left-[calc(50%-150px)] transform top-[60px] opacity-60"
            animate={{ opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 6, repeat: Infinity, repeatType: "mirror" }}
          >
            {Array.from({ length: 15 }).map((_, i) => (
              <div 
                key={i}
                className="absolute w-2 h-2 rounded-full bg-white"
                style={{ 
                  left: `${i * 20}px`,
                  top: `${Math.sin(i * 0.8) * 5 + 5}px`,
                  boxShadow: '0 0 8px 2px rgba(255, 255, 255, 0.7), 0 0 12px 4px rgba(186, 230, 253, 0.4)',
                  opacity: 1 - (i * 0.06),
                  transform: `scale(${1 - (i * 0.06)})`,
                  filter: `blur(${i * 0.2}px)`
                }}
              />
            ))}
          </motion.div>
          
          {/* Classic vintage airplane silhouette */}
          <div className="w-full h-full relative">
            {/* Airplane body - main fuselage */}
            <div className="absolute w-[80px] h-[20px] bg-gradient-to-r from-indigo-300 to-indigo-400 left-1/2 transform -translate-x-1/2 top-[60px] rounded-l-full rounded-r-lg"></div>
            
            {/* Cockpit with golden glow */}
            <div className="absolute w-[22px] h-[16px] bg-gradient-to-b from-yellow-200 to-indigo-200 left-[calc(50%+12px)] transform -translate-x-1/2 top-[52px] rounded-t-full rounded-b-lg shadow-[0_0_10px_4px_rgba(250,240,190,0.4)]"></div>
            
            {/* Tail wing */}
            <div className="absolute w-[15px] h-[18px] bg-gradient-to-b from-indigo-300 to-indigo-400/90 left-[calc(50%-28px)] transform -translate-x-1/2 top-[50px] rounded-tl-lg" 
                 style={{clipPath: "polygon(0 100%, 100% 100%, 100% 20%, 50% 0%, 0% 60%)"}}></div>
            
            {/* Main wings */}
            <div className="absolute w-[90px] h-[12px] bg-gradient-to-r from-indigo-300 via-indigo-200 to-indigo-400 left-1/2 transform -translate-x-1/2 top-[65px]"
                 style={{clipPath: "polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)"}}></div>
            
            {/* Propeller with animation */}
            <div className="absolute left-[calc(50%+38px)] top-[60px] w-[15px] h-[15px] transform -translate-x-1/2">
              <motion.div 
                className="w-full h-full bg-gradient-to-r from-yellow-100 to-yellow-300/70"
                animate={{ rotateZ: [0, 360] }}
                transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                style={{clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)"}}
              ></motion.div>
            </div>

            {/* Engine exhaust sparkles */}
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={`sparkle-${i}`}
                className="absolute w-[3px] h-[3px] rounded-full bg-white"
                style={{
                  left: `${-15 - (i * 8)}px`,
                  top: `${60 + Math.sin(i * 2.1) * 3}px`,
                  boxShadow: '0 0 4px 2px rgba(255, 255, 255, 0.7), 0 0 8px 3px rgba(186, 230, 253, 0.5)'
                }}
                animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0] }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity, 
                  repeatType: "loop",
                  delay: i * 0.3
                }}
              />
            ))}
            
            {/* Light reflections on metal */}
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={`reflect-${i}`}
                className="absolute rounded-full bg-gradient-radial from-white to-transparent"
                style={{
                  width: `${4 + i * 3}px`,
                  height: `${2 + i * 2}px`,
                  left: `${20 + (i * 25)}px`,
                  top: `${55 + (i % 2 * 10)}px`,
                  opacity: 0.7
                }}
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  repeatType: "mirror",
                  delay: i * 1.2
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        .drop-shadow-glow-blue {
            filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.5));
            text-shadow: 0 0 15px rgba(56, 189, 248, 0.5);
        }
        
        @keyframes twinkle {
          0%, 80%, 100% { opacity: 0.7; transform: scale(1); }
          40% { opacity: 1; transform: scale(1.3); filter: brightness(1.2); }
        }
        .animate-twinkle {
          animation: twinkle var(--duration, 4s) ease-in-out infinite;
          animation-delay: var(--delay, 0s);
        }
        
        @keyframes shooting-star {
          0% {
            transform: translateX(0) translateY(0) rotate(45deg);
            opacity: 1;
            width: 0;
          }
          10% {
            width: 120px;
            opacity: 1;
          }
          100% {
            transform: translateX(250px) translateY(250px) rotate(45deg);
            opacity: 0;
            width: 50px;
          }
        }
        .animate-shooting-star {
          animation: shooting-star 6s ease-out infinite;
          animation-delay: var(--delay, 0s);
          filter: blur(0.5px);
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
        
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
        
        @keyframes float-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        
        .animate-float {
          animation: float-gentle 5s ease-in-out infinite;
        }
        
        @keyframes starry-trail {
          0% { opacity: 0; transform: scale(0); }
          50% { opacity: 0.8; transform: scale(1); }
          100% { opacity: 0; transform: scale(0.5); }
        }
        
        .animate-trail {
          animation: starry-trail 2s ease-out infinite;
        }
      `}</style>
    </div>
  );
}
