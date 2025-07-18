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
  // track which story section is currently in view
  const [currentSection, setCurrentSection] = useState(0);

  // data for each story scene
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
      path: "/chapters/the-rose"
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

  // update currentSection based on scroll position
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

  // scroll smoothly to the given section by index
  const scrollToSection = (index: number) => {
    const section = document.getElementById(`section-${index}`);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
