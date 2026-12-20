'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdaptiveColorRevealCanvas from '../../../components/AdaptiveColorRevealCanvas';
import StoryHeading from '../../../components/StoryHeading';
import ClientOnlyWrapper from '../../../components/ClientOnlyWrapper';
import FoxTrail from './FoxTrail';
import DialogPopup from './DialogPopup';
import { snakeDialogues, roseGardenDialogues, foxMeetingDialogues, foxWisdomDialogues } from './dialogData';
import { Caveat, Dancing_Script } from 'next/font/google';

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

interface FoxWisdomLayoutProps {
  title: string;
  subtitle: string;
  imagePath: string;
  content: string[];
  nextChapter?: string;
  prevChapter?: string;
  children?: React.ReactNode;
}

export default function FoxWisdomLayout({
  title,
  subtitle,
  imagePath,
  content,
  nextChapter,
  prevChapter = '/',
  children
}: FoxWisdomLayoutProps) {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [canNavigate, setCanNavigate] = useState(false);
  
  // States for dialog popups
  const [showSnakeDialog, setShowSnakeDialog] = useState(false);
  const [showRoseDialog, setShowRoseDialog] = useState(false);
  const [showFoxDialog, setShowFoxDialog] = useState(false);
  const [showWisdomDialog, setShowWisdomDialog] = useState(false);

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

  const handleNext = () => {
    if (canNavigate && nextChapter) {
      router.push(nextChapter);
    }
  };

  const handlePrev = () => {
    router.push(prevChapter);
  };

  return (
    <div className={`min-h-screen bg-gray-900 text-white relative ${caveat.variable} ${dancingScript.variable}`}>
      {/* Fox Wisdom Background - Earth & Desert Theme */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Base desert background with animated gradient */}
        <div className="absolute inset-0 bg-gradient-radial from-amber-900 via-orange-950 to-gray-950" />
        <div className="absolute inset-0 bg-gradient-to-tl from-amber-800/30 via-orange-900/20 to-transparent animate-pulse" style={{ animationDuration: '15s' }} />
        <div className="absolute inset-0 bg-gradient-to-tr from-yellow-900/20 via-transparent to-amber-800/20 animate-pulse" style={{ animationDuration: '18s', animationDelay: '3s' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-900/10 to-transparent animate-pulse" style={{ animationDuration: '20s', animationDelay: '5s' }} />

        {/* Desert sunset glow */}
        <div className="absolute inset-0 flex items-start justify-center">
          <div className="w-[200vw] h-[50vh] mt-32 bg-gradient-radial from-orange-500/20 via-amber-800/10 to-transparent rounded-full animate-pulse" style={{ animationDuration: '25s' }} />
        </div>

        {/* Desert dunes silhouette at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[30vh]">
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 to-transparent" />
          <div 
            className="absolute bottom-0 w-full h-[20vh]" 
            style={{ 
              background: 'linear-gradient(180deg, transparent 0%, rgba(20, 20, 20, 0.8) 70%, rgb(20, 20, 20) 100%)',
              borderTopLeftRadius: '50% 80%',
              borderTopRightRadius: '40% 60%',
              transform: 'scaleX(1.5)',
            }}
          />
          <div 
            className="absolute bottom-0 left-[20%] w-[60%] h-[15vh]" 
            style={{ 
              background: 'linear-gradient(180deg, transparent 0%, rgba(25, 25, 25, 0.9) 60%, rgb(20, 20, 20) 100%)',
              borderTopLeftRadius: '30% 90%',
              borderTopRightRadius: '70% 50%',
              transform: 'scaleX(1.2)',
            }}
          />
        </div>

        {/* Scattered stars in night sky */}
        <div className="absolute inset-0 top-0 h-[70vh]">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full animate-twinkle"
              style={{
                width: `${Math.random() * 2 + 1}px`,
                height: `${Math.random() * 2 + 1}px`,
                top: `${Math.random() * 60}%`,
                left: `${Math.random() * 100}%`,
                backgroundColor: `rgba(${240 + Math.random() * 15}, ${240 + Math.random() * 15}, ${240 + Math.random() * 15}, ${0.5 + Math.random() * 0.5})`,
                boxShadow: `0 0 ${Math.random() * 3 + 1}px rgba(255, 255, 255, ${0.5 + Math.random() * 0.5})`,
                animationDuration: `${Math.random() * 3 + 2}s`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>

        {/* Desert dust particles */}
        <div className="absolute inset-0 opacity-30">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full animate-float-dust"
              style={{
                width: `${Math.random() * 3 + 1}px`,
                height: `${Math.random() * 3 + 1}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                backgroundColor: `rgba(${180 + Math.random() * 50}, ${150 + Math.random() * 40}, ${100 + Math.random() * 50}, ${0.2 + Math.random() * 0.3})`,
                filter: 'blur(1px)',
                animationDuration: `${15 + Math.random() * 25}s`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>
        
        {/* Fox paw prints in sand - subtle background element */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="absolute opacity-10"
              style={{
                top: `${30 + Math.random() * 60}%`,
                left: `${Math.random() * 90}%`,
                transform: `rotate(${Math.random() * 40 - 20}deg)`
              }}
            >
              {/* Fox paw */}
              <div className="relative w-6 h-8">
                {/* Main pad */}
                <div className="absolute bottom-0 left-1/2 w-4 h-3 bg-amber-700/50 rounded-full transform -translate-x-1/2"></div>
                {/* Toe pads */}
                <div className="absolute bottom-2 left-1/2 w-2 h-2 bg-amber-700/50 rounded-full transform -translate-x-3"></div>
                <div className="absolute bottom-2 left-1/2 w-2 h-2 bg-amber-700/50 rounded-full transform -translate-x-1"></div>
                <div className="absolute bottom-2 left-1/2 w-2 h-2 bg-amber-700/50 rounded-full transform translate-x-1"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Back button - fixed at top left matching other chapters */}
      <button
        onClick={handlePrev}
        className="fixed top-8 left-8 z-40 group bg-gradient-to-r from-amber-900/40 to-orange-900/40 hover:from-amber-700/50 hover:to-orange-700/50 backdrop-blur-md px-5 py-2.5 rounded-full transition-all duration-500 border border-amber-500/20 shadow-lg shadow-amber-500/20 cursor-none"
      >
        <span className="flex items-center space-x-3">
          <i className="ri-arrow-left-line text-xl group-hover:-translate-x-1.5 transition-transform duration-500 text-amber-200"></i>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-200 font-medium">Back</span>
        </span>
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-500/10 to-orange-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </button>

      {/* Next Chapter button with scroll detection - matching other chapters */}
      {nextChapter && (
        <button
          onClick={handleNext}
          disabled={!canNavigate}
          className={`fixed bottom-8 right-8 z-40 group bg-gradient-to-r from-amber-900/40 to-orange-900/40 hover:from-amber-700/50 hover:to-orange-700/50 backdrop-blur-md px-6 py-3 rounded-full transition-all duration-500 border border-amber-500/30 shadow-lg shadow-amber-500/20 ${
            !canNavigate
              ? 'opacity-50 cursor-not-allowed pointer-events-none'
              : 'cursor-pointer'
          }`}
        >
          <span className="flex items-center space-x-3">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-200 font-medium tracking-wide">
              Next Chapter
            </span>
            <i className="ri-arrow-right-line text-xl group-hover:translate-x-1.5 transition-transform duration-500 text-amber-200"></i>
          </span>
          
          {/* Elegant glow effect on hover - only when can navigate */}
          <div className={`absolute inset-0 rounded-full bg-gradient-to-r from-amber-500/15 to-orange-500/15 blur-xl opacity-0 transition-opacity duration-500 ${
            canNavigate ? 'group-hover:opacity-100' : ''
          }`}></div>
        </button>
      )}

      {/* Main Content */}
      <div className={`relative z-20 pt-24 pb-40 transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <StoryHeading subtitle={subtitle}>{title}</StoryHeading>
            
            {/* Story Sequence Images - Snake, Rose Garden, Fox, and Fox Wisdom */}
            <div className="my-12 space-y-24">
              {/* Image 1: Snake */}
              <div className="relative group z-30">
                <h3 className={`${dancingScript.className} text-3xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-100 drop-shadow-glow-amber tracking-wider`}>
                  The Snake in the Desert
                </h3>
                <div className="absolute -inset-2 rounded-lg bg-gradient-to-tr from-sky-300/20 via-blue-200/20 to-cyan-300/20 opacity-40 group-hover:opacity-70 transition-opacity duration-700 blur-md"></div>
                <div className="relative">
                  <div 
                    className="relative w-full max-w-2xl mx-auto rounded-lg overflow-hidden shadow-2xl shadow-blue-900/40 border border-sky-400/30 z-50 cursor-pointer" 
                    style={{ height: "400px" }}
                    onClick={() => setShowSnakeDialog(true)}
                  >
                    <ClientOnlyWrapper>
                      <AdaptiveColorRevealCanvas 
                        src="/images/illustrations/snake.png" 
                        brushRadius={50}
                      />
                    </ClientOnlyWrapper>
                  </div>
                  <div className="absolute -right-24 top-1/2 transform -translate-y-1/2">
                    <button 
                      onClick={() => setShowSnakeDialog(true)}
                      className="group bg-purple-600/90 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-purple-900/50 hover:bg-purple-500 hover:shadow-purple-600/50 transition-all duration-300 border border-purple-300/30 backdrop-blur-sm"
                    >
                      <span className="block relative overflow-hidden">
                        <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">Click to view</span>
                        <span className="absolute top-0 left-0 h-full w-full flex items-center justify-center transform translate-y-full transition-transform duration-300 group-hover:translate-y-0">Conversation</span>
                      </span>
                      <span className="block mt-1 text-xs text-purple-200 opacity-80">The Snake&apos;s Secret</span>
                    </button>
                  </div>
                </div>
                <p className="mt-4 text-amber-100/80 italic text-center">
                  &quot;I can take you farther than any ship could take you...&quot;
                </p>
              </div>
              
              {/* Image 2: Rose Garden */}
              <div className="relative group z-30">
                <h3 className={`${dancingScript.className} text-3xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-100 drop-shadow-glow-amber tracking-wider`}>
                  The Garden of Roses
                </h3>
                <div className="absolute -inset-2 rounded-lg bg-gradient-to-tr from-sky-300/20 via-blue-200/20 to-cyan-300/20 opacity-40 group-hover:opacity-70 transition-opacity duration-700 blur-md"></div>
                <div className="relative">
                  <div 
                    className="relative w-full max-w-2xl mx-auto rounded-lg overflow-hidden shadow-2xl shadow-blue-900/40 border border-sky-400/30 z-50 cursor-pointer" 
                    style={{ height: "400px" }}
                    onClick={() => setShowRoseDialog(true)}
                  >
                    <ClientOnlyWrapper>
                      <AdaptiveColorRevealCanvas 
                        src="/images/illustrations/rose-garden.png" 
                        brushRadius={50}
                      />
                    </ClientOnlyWrapper>
                  </div>
                  <div className="absolute -left-24 top-1/2 transform -translate-y-1/2">
                    <button 
                      onClick={() => setShowRoseDialog(true)}
                      className="group bg-sky-600/90 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-sky-900/50 hover:bg-sky-500 hover:shadow-sky-600/50 transition-all duration-300 border border-sky-300/30 backdrop-blur-sm"
                    >
                      <span className="block relative overflow-hidden">
                        <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">Click to view</span>
                        <span className="absolute top-0 left-0 h-full w-full flex items-center justify-center transform translate-y-full transition-transform duration-300 group-hover:translate-y-0">Conversation</span>
                      </span>
                      <span className="block mt-1 text-xs text-sky-200 opacity-80">The Garden of Roses</span>
                    </button>
                  </div>
                </div>
                <p className="mt-4 text-amber-100/80 italic text-center">
                  &quot;You are not at all like my rose. You are nothing yet...&quot;
                </p>
              </div>
              
              {/* Image 3: Fox */}
              <div className="relative group z-30">
                <h3 className={`${dancingScript.className} text-3xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-100 drop-shadow-glow-amber tracking-wider`}>
                  Meeting the Fox
                </h3>
                <div className="absolute -inset-2 rounded-lg bg-gradient-to-tr from-sky-300/20 via-blue-200/20 to-cyan-300/20 opacity-40 group-hover:opacity-70 transition-opacity duration-700 blur-md"></div>
                <div className="relative">
                  <div 
                    className="relative w-full max-w-2xl mx-auto rounded-lg overflow-hidden shadow-2xl shadow-blue-900/40 border border-sky-400/30 z-50 cursor-pointer" 
                    style={{ height: "400px" }}
                    onClick={() => setShowFoxDialog(true)}
                  >
                    <ClientOnlyWrapper>
                      <AdaptiveColorRevealCanvas 
                        src="/images/illustrations/fox.png" 
                        brushRadius={50}
                      />
                    </ClientOnlyWrapper>
                  </div>
                  <div className="absolute -right-24 top-1/2 transform -translate-y-1/2">
                    <button 
                      onClick={() => setShowFoxDialog(true)}
                      className="group bg-amber-600/90 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-amber-900/50 hover:bg-amber-500 hover:shadow-amber-600/50 transition-all duration-300 border border-amber-300/30 backdrop-blur-sm"
                    >
                      <span className="block relative overflow-hidden">
                        <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">Click to view</span>
                        <span className="absolute top-0 left-0 h-full w-full flex items-center justify-center transform translate-y-full transition-transform duration-300 group-hover:translate-y-0">Conversation</span>
                      </span>
                      <span className="block mt-1 text-xs text-amber-200 opacity-80">The Fox&apos;s Request</span>
                    </button>
                  </div>
                </div>
                <p className="mt-4 text-amber-100/80 italic text-center">
                  &quot;Please... tame me!&quot;
                </p>
              </div>
              
              {/* Image 4: Fox Wisdom - Main image */}
              <div className="relative group z-30">
                <h3 className={`${dancingScript.className} text-3xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-100 drop-shadow-glow-amber tracking-wider`}>
                  The Fox&apos;s Wisdom
                </h3>
                <div className="absolute -inset-4 rounded-xl bg-gradient-to-r from-sky-400 via-blue-300 to-cyan-400 opacity-30 group-hover:opacity-60 transition-opacity duration-700 blur-lg"></div>
                <div className="relative w-full max-w-3xl mx-auto z-40 mt-8 mb-12">
                  
                  {/* Main image container with side buttons */}
                  <div className="relative">
                    <div 
                      className="relative rounded-lg overflow-hidden shadow-2xl shadow-blue-900/40 border border-sky-400/30 z-50 cursor-pointer w-full max-w-2xl mx-auto" 
                      style={{ height: "400px" }}
                      onClick={() => setShowWisdomDialog(true)}
                    >
                      <ClientOnlyWrapper>
                        <AdaptiveColorRevealCanvas 
                          src={imagePath}  
                          brushRadius={50}
                        />
                      </ClientOnlyWrapper>
                      
                      {/* Image overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 to-transparent pointer-events-none"></div>
                      <div className="absolute top-0 left-0 w-full h-full bg-sky-200/5 mix-blend-overlay pointer-events-none"></div>
                    </div>
                    <div className="absolute -left-32 top-1/2 transform -translate-y-1/2">
                      <button 
                        onClick={() => setShowWisdomDialog(true)}
                        className="group bg-blue-600/90 text-white px-6 py-3 rounded-xl font-medium shadow-lg shadow-blue-900/50 hover:bg-blue-500 hover:shadow-blue-600/50 transition-all duration-300 border border-blue-300/30 backdrop-blur-sm w-[150px]"
                      >
                        <span className="block relative overflow-hidden">
                          <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">Click to view</span>
                          <span className="absolute top-0 left-0 h-full w-full flex items-center justify-center transform translate-y-full transition-transform duration-300 group-hover:translate-y-0">Wisdom</span>
                        </span>
                        <span className="block mt-1 text-xs text-blue-200 opacity-80">Essential Truths</span>
                      </button>
                    </div>
                  </div>
                </div>
                <p className="mt-4 text-amber-100/80 italic text-center">
                  &quot;It is only with the heart that one can see rightly. What is essential is invisible to the eye.&quot;
                </p>
              </div>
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
                    background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 50%, #f59e0b 100%)',
                    color: 'transparent',
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    fontSize: '1.35rem',
                    fontWeight: '500',
                    letterSpacing: '0.02em',
                    textShadow: '0 0 20px rgba(245, 158, 11, 0.15)',
                    filter: 'drop-shadow(0 2px 4px rgba(245, 158, 11, 0.15))',
                  }}
                >
                  {paragraph}
                </p>
              ))}
              
              {/* Fox Wisdom Quotes - Highlight the important teachings */}
              <div className="mt-16 space-y-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '2s', animationFillMode: 'forwards' }}>
                <blockquote className="p-6 my-6 border-l-4 border-sky-400 bg-gradient-to-r from-blue-900/30 to-sky-800/10 rounded-r-lg">
                  <p className={`${caveat.className} text-xl text-sky-100 leading-relaxed tracking-wide`}>
                    &quot;One sees clearly only with the heart. What is essential is invisible to the eye.&quot;
                  </p>
                </blockquote>
                
                <blockquote className="p-6 my-6 border-l-4 border-sky-400 bg-gradient-to-r from-blue-900/30 to-sky-800/10 rounded-r-lg">
                  <p className={`${caveat.className} text-xl text-sky-100 leading-relaxed tracking-wide`}>
                    &quot;It is the time you have wasted on your rose that makes your rose so important.&quot;
                  </p>
                </blockquote>
                
                <blockquote className="p-6 my-6 border-l-4 border-sky-400 bg-gradient-to-r from-blue-900/30 to-sky-800/10 rounded-r-lg">
                  <p className={`${caveat.className} text-xl text-sky-100 leading-relaxed tracking-wide`}>
                    &quot;You become responsible, forever, for what you have tamed.&quot;
                  </p>
                </blockquote>
              </div>
              
              {children}
            </div>
          </div>
        </div>
      </div>

      {/* Fox footprints following mouse movements */}
      <div className="z-10 relative">
        <ClientOnlyWrapper>
          <FoxTrail maxPrints={8} />
        </ClientOnlyWrapper>
      </div>

      {/* Dialog Popups */}
      <DialogPopup 
        dialogues={snakeDialogues}
        isOpen={showSnakeDialog}
        onClose={() => setShowSnakeDialog(false)}
      />
      
      <DialogPopup 
        dialogues={roseGardenDialogues}
        isOpen={showRoseDialog}
        onClose={() => setShowRoseDialog(false)}
      />
      
      <DialogPopup 
        dialogues={foxMeetingDialogues}
        isOpen={showFoxDialog}
        onClose={() => setShowFoxDialog(false)}
      />
      
      <DialogPopup 
        dialogues={foxWisdomDialogues}
        isOpen={showWisdomDialog}
        onClose={() => setShowWisdomDialog(false)}
      />

      <style jsx global>{`
        .drop-shadow-glow-amber {
            filter: drop-shadow(0 0 8px rgba(56, 189, 248, 0.5));
            text-shadow: 0 0 15px rgba(56, 189, 248, 0.5);
        }
        
        @keyframes blink {
          0%, 90%, 100% { transform: scaleY(1); }
          95% { transform: scaleY(0.1); }
        }
        .animate-blink {
          animation: blink 4s infinite;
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
        
        @keyframes float-dust {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
          25% { transform: translateY(-20px) translateX(10px); opacity: 0.3; }
          50% { transform: translateY(-35px) translateX(-15px); opacity: 0.5; }
          75% { transform: translateY(-20px) translateX(15px); opacity: 0.3; }
        }
        .animate-float-dust {
          animation: float-dust 20s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
