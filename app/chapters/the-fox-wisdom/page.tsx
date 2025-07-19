'use client';

import FoxWisdomLayout from './components/FoxWisdomLayout';
import BackgroundMusic from '../../components/BackgroundMusic';

const content = [
  "After his encounters with the strange adults on other planets, the Little Prince arrived on Earth and landed in the vast Sahara Desert. Here, his journey of understanding truly began.",
  
  "His first encounter was with a mysterious snake, who spoke of returning to one's origins. Later, upon discovering a garden of thousands of roses just like his own, the Little Prince was deeply saddened, feeling his rose was no longer unique. This moment of despair set the stage for his most profound meeting.",
  
  "It was then he met a fox. Unlike anyone he had encountered before, the fox seemed to understand what truly mattered in life, offering insights that would reshape the Little Prince's perspective.",
  
  "\"One sees clearly only with the heart. What is essential is invisible to the eye,\" the fox told him. This simple yet profound truth would change how the Little Prince saw the world forever.",

  "The fox explained that to know someone or something truly, you must \"tame\" them—create bonds, establish trust, and invest time. \"It is the time you have wasted on your rose that makes your rose so important,\" the fox explained, revealing the unique value born from shared moments.",

  "Through their conversations, the Little Prince began to understand what had made his rose special: the care he had given her, the time they had spent together, the bond they had formed. She wasn't just one rose among thousands; she was unique to him because he had \"tamed\" her.",

  "As they parted ways, the fox gave the Little Prince a final secret: \"You become responsible, forever, for what you have tamed.\" The Little Prince realized that the rose had tamed him as much as he had tamed her, and that they were forever connected by the bonds of love and responsibility. This revelation prepared him for his eventual return home."
];

export default function FoxWisdomChapter() {
  return (
    <>
      <BackgroundMusic src="/audio/the-fox-wisdom.mp3" />
      <FoxWisdomLayout
        title="The Fox's Wisdom"
        subtitle="The secret to seeing what truly matters"
        imagePath="/images/illustrations/The_Fox_Wisdom.png"
        content={content}
        nextChapter="/chapters/return-to-the-star"
        prevChapter="/chapters/the-world-of-adults"
      />
    </>
  );
}
