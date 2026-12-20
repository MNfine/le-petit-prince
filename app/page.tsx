// src/pages/page.tsx
'use client';

import { useEffect, useState } from 'react';
import HeroSection from './components/HeroSection';
import StorySection from './components/StorySection';
import NavigationDots from './components/NavigationDots';
import AnimatedStars from './components/AnimatedStars';
import Constellations from './components/Constellations';
import BackgroundMusic from './components/BackgroundMusic';

export default function Home() {
  // Track which story section is currently in view
  const [currentSection, setCurrentSection] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [introStarted, setIntroStarted] = useState(false);

  // Data for each story scene
  const storyScenes = [
    {
      id: 1,
      title: "Asteroid B-612",
      content: "On a tiny asteroid barely larger than a house, the Little Prince lived alone with his unique rose. Each day, he lovingly tended to his small world with unwavering dedication.",
      image: "/images/illustrations/Asteroid_B612.png",
      smallTitle: "Discover the magical world of three tiny volcanoes and one special flower",
      path: "/chapters/asteroid-b612"
    },
    {
      id: 2,
      title: "The Rose's Love",
      content: "Though his rose was sometimes difficult, she was unique in all the universe. The Little Prince learned that it was the time he spent with her that made her so special.",
      image: "/images/illustrations/The_Rose_Love.png",
      smallTitle: "A tale of love, beauty, and the time we give to what matters most",
      path: "/chapters/the-rose-love"
    },
    {
      id: 3,
      title: "The Departure",
      content: "With a heavy heart, understanding he needed to grow, the Little Prince decided to explore other worlds to better understand love and life itself.",
      image: "/images/illustrations/The_Departure.png",
      smallTitle: "Journey through the stars with a flock of wild birds as guides",
      path: "/chapters/the-departure"
    },
    {
      id: 4,
      title: "The World of Adults",
      content: "Through his encounters with the businessman, the conceited man, and the geographer, the Little Prince discovered how strange grown-ups could be.",
      image: "/images/illustrations/328.png",
      smallTitle: "Meet the peculiar inhabitants of these lonely planets",
      path: "/chapters/the-world-of-adults"
    },
    {
      id: 5,
      title: "The Fox's Wisdom",
      content: "On Earth, the fox taught him the secret of invisible bonds and the importance of taming - of creating ties that make someone unique.",
      image: "/images/illustrations/The_Fox_Wisdom.png",
      smallTitle: "Learn the secret of seeing with your heart instead of your eyes",
      path: "/chapters/the-fox-wisdom"
    },
    {
      id: 6,
      title: "Return to the Star",
      content: "Having learned that what is essential is invisible to the eyes, the Little Prince returned to his rose, leaving the pilot with precious memories.",
      image: "/images/illustrations/Return_to_the_Star.png",
      smallTitle: "The bittersweet farewell and the eternal truth about love",
      path: "/chapters/return-to-the-star"
    }
  ];

  // Update currentSection based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.story-section');
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach((section, index) => {
        const htmlSection = section as HTMLElement;
        const sectionTop = htmlSection.offsetTop;
        const sectionBottom = sectionTop + htmlSection.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition <= sectionBottom) {
          setCurrentSection(index + 1);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll smoothly to the given section by index
  const scrollToSection = (index: number) => {
    const section = document.getElementById(`section-${index}`);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // If intro is showing, render overlay with Start button or video
  if (showIntro && !introStarted) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        {/* Galaxy background */}
        <img src="/images/backgrounds/hero-background.jpg" alt="galaxy background" className="absolute inset-0 w-full h-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-transparent opacity-60" />

        {/* Main content in the center of the screen */}
        <div className="relative z-10 flex flex-col items-center justify-center w-full h-full p-4 text-center">
          <h1 className="text-5xl md:text-7xl font-['Georgia'] text-white mb-6 drop-shadow-2xl animate-intro-fade-in" style={{ textShadow: '0 0 15px rgba(255,255,255,0.8)' }}>
            Le Petit Prince
          </h1>
          <p className="text-lg md:text-2xl text-white mb-10 opacity-90 animate-intro-fade-in delay-300 font-['Roboto'] italic">
            A journey among the stars, love, and wisdom
          </p>

          {/* Simple Start button, blue galaxy border */}
          <button
            className="relative px-10 py-5 text-white text-2xl md:text-3xl font-bold rounded-full border-4 border-blue-500 shadow-xl hover:scale-105 transition-transform duration-300 bg-transparent mt-28 animate-intro-glow"
            style={{ boxShadow: '0 0 24px 4px #3b82f6' }}
            onClick={() => setIntroStarted(true)}
          >
            Start Your Adventure
          </button>
          <a href="/experience" className="mt-6 text-amber-100 underline underline-offset-8">
            Explore B-612 in 3D →
          </a>

          <div className="absolute bottom-10 w-full flex justify-center animate-intro-fade-in delay-700">
            <span className="text-white/80 text-base md:text-lg tracking-wide font-['Roboto']">Tap to begin your cosmic journey</span>
          </div>

          {/* Gentle falling star effect */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute bg-white rounded-full animate-intro-falling-star"
                style={{
                  opacity: 0.8,
                  width: 1 + i % 3,
                  height: 1 + i % 3,
                  left: `${(i * 37) % 100}%`,
                  top: `-${i}%`,
                  animationDelay: `${(i * 1.7) % 5}s`,
                  // Sử dụng biến CSS để truyền duration vào keyframe
                  animationDuration: `${5 + (i * 7) % 10}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Styles specific to this intro overlay */}
        <style jsx>{`
          @keyframes intro-fade-in {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-intro-fade-in {
            animation: intro-fade-in 1s ease-out forwards;
          }
          .animate-intro-fade-in.delay-200 { animation-delay: 0.2s; }
          .animate-intro-fade-in.delay-300 { animation-delay: 0.3s; }
          .animate-intro-fade-in.delay-500 { animation-delay: 0.5s; }
          .animate-intro-fade-in.delay-700 { animation-delay: 0.7s; }

          @keyframes intro-falling-star {
            0% { opacity: 0; transform: translateY(0) translateX(0) scale(1) rotate(0); }
            10% { opacity: 1; }
            80% { opacity: 1; }
            100% { opacity: 0; transform: translateY(100vh) translateX(50px) scale(0.7) rotate(360deg); }
          }
          .animate-intro-falling-star {
            animation: intro-falling-star linear infinite;
            opacity: 0.8;
            filter: blur(1px);
          }
        `}</style>
      </div>
    );
  }

  if (showIntro && introStarted) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        <video
          src="/video/intro.mp4"
          autoPlay
          playsInline
          className="w-full h-full object-cover"
          onEnded={() => setShowIntro(false)}
        />
        <button
          className="absolute top-6 right-8 px-6 py-3 text-white text-lg font-bold rounded-full border-2 border-white bg-transparent shadow-lg hover:scale-105 transition-transform duration-300"
          style={{ boxShadow: '0 0 18px 2px #fff, 0 0 8px 2px #fff' }}
          onClick={() => setShowIntro(false)}
        >
          <span className="drop-shadow-glow">Skip Intro</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 min-h-screen overflow-x-hidden" suppressHydrationWarning>
      <BackgroundMusic />
      {/* Hero section includes parallax planets and interactive quotes */}
      <HeroSection />

      {/* Render each story scene */}
      {storyScenes.map((scene, index) => (
        <StorySection
          key={scene.id}
          scene={scene}
          index={index}
          isActive={currentSection === index + 1}
        />
      ))}

      {/* Navigation dots to jump between scenes */}
      <NavigationDots
        total={storyScenes.length}
        current={currentSection}
        onDotClick={scrollToSection}
      />

      {/* Ambient background effects */}
      <AnimatedStars />
      <Constellations />

      {/* Static background layers: nebula, dust, gradient overlay, CSS stars */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="nebula" />
        <div className="space-dust" />
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-transparent to-blue-900/20" />
        <div className="stars-bg" />
      </div>
    </div>
  );
}
