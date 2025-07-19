'use client';

import WorldOfAdultsLayout from './components/WorldOfAdultsLayout';
import BackgroundMusic from '../../components/BackgroundMusic';

const content = [
  "The Little Prince found himself in a world of strange creatures—adults. Each adult lived in their own world, on their own tiny planet, following routines that made no sense to the young visitor. In his journey, he encountered six peculiar adults who represented different aspects of grown-up society.",
  
  "Each adult the Little Prince met was trapped in their own circular logic and narrow perspective. None of them seemed to understand what truly mattered in life, and their concerns appeared so trivial compared to the genuine wonders of the universe.",
  
  "With each encounter, the Little Prince grew more perplexed. These grown-ups valued only numbers, possessions, and appearing 'serious.' They missed the magic of roses and sunsets, the wonder of exploring, the joy of friendship. 'Grown-ups are so strange,' thought the Little Prince, his heart yearning for the simplicity of his small asteroid and his beloved rose."
];

export default function WorldOfAdultsChapter() {
  return (
    <>
      <BackgroundMusic src="/audio/the-world-of-adults.mp3" />
      <WorldOfAdultsLayout
        title="The World of Adults"
        subtitle="Where logic obscures what matters most"
        imagePath="/images/illustrations/328.png" // Not directly used but kept for compatibility
        content={content}
        nextChapter="/chapters/the-fox-wisdom"
        prevChapter="/chapters/the-departure"
      />
    </>
  );
}
