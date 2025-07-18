'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface StoryScene {
  id: number;
  title: string;
  content: string;
  image: string;
  smallTitle: string;
  path: string;  // Thêm path cho routing
}

interface StorySectionProps {
  scene: StoryScene;
  index: number;
  isActive: boolean;
}

export default function StorySection({ scene, index, isActive }: StorySectionProps) {
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [stars, setStars] = useState<Array<{left: string, top: string, delay: string, duration: string}>>([]);

  useEffect(() => {
    // Generate stars only on client-side to avoid hydration mismatch
    const generatedStars = [...Array(5)].map(() => ({
      left: `${20 + Math.random() * 60}%`,
      top: `${20 + Math.random() * 60}%`,
      delay: `${Math.random() * 3}s`,
      duration: `${3 + Math.random() * 2}s`
    }));
    setStars(generatedStars);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById(`section-${index}`);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [index]);

  const isEven = index % 2 === 0;

  return (
    <section
      id={`section-${index}`}
      className={`story-section relative min-h-screen flex items-center py-20 ${
        isActive ? 'z-10' : 'z-0'
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/50 to-gray-800/50"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className={`grid lg:grid-cols-2 gap-12 items-center ${isEven ? '' : 'lg:grid-flow-col-dense'}`}>
          
          <div className={`${isEven ? 'lg:order-1' : 'lg:order-2'} ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <span className="text-purple-400 text-lg font-medium">Chapter {scene.id}</span>
                <div className="h-px bg-gradient-to-r from-purple-400 to-transparent flex-1"></div>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-light text-white leading-tight">
                {scene.title}
              </h2>
              
              <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
                {scene.content}
              </p>
              
              <div className="pt-4">
                <button 
                  onClick={() => router.push(scene.path)}
                  className="inline-flex items-center text-purple-300 hover:text-purple-200 transition-colors duration-300 cursor-pointer group"
                >
                  <span className="mr-2">Discover more</span>
                  <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform duration-300"></i>
                </button>
              </div>
            </div>
          </div>

          <div className={`${isEven ? 'lg:order-2' : 'lg:order-1'} ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src={scene.image}
                  alt={scene.title}
                  width={600}
                  height={400}
                  className="w-full h-96 object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent"></div>
                
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-3">
                    <p className="text-purple-300 text-sm font-medium hover:text-purple-200 transition-colors cursor-pointer">{scene.smallTitle}</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/10 to-blue-600/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-300/40 rounded-full animate-pulse"
            style={{
              left: star.left,
              top: star.top,
              animationDelay: star.delay,
              animationDuration: star.duration
            }}
          />
        ))}
      </div>
    </section>
  );
}