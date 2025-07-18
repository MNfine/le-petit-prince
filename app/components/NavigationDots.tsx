'use client';

interface NavigationDotsProps {
  total: number;
  current: number;
  onDotClick: (index: number) => void;
}

export default function NavigationDots({ total, current, onDotClick }: NavigationDotsProps) {
  return (
    <div className="fixed right-6 top-1/2 transform -translate-y-1/2 z-50">
      <div className="flex flex-col space-y-3">
        <div 
          className={`w-3 h-3 rounded-full border-2 transition-all duration-300 cursor-pointer hover:scale-125 ${
            current === 0 
              ? 'bg-purple-400 border-purple-400 shadow-lg shadow-purple-400/50' 
              : 'border-gray-400 hover:border-purple-300'
          }`}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          title="Home"
        />
        
        {[...Array(total)].map((_, index) => (
          <div
            key={index}
            className={`w-3 h-3 rounded-full border-2 transition-all duration-300 cursor-pointer hover:scale-125 ${
              current === index + 1
                ? 'bg-purple-400 border-purple-400 shadow-lg shadow-purple-400/50'
                : 'border-gray-400 hover:border-purple-300'
            }`}
            onClick={() => onDotClick(index)}
            title={`Chapter ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}