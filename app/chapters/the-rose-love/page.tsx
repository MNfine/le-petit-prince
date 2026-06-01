'use client';

import RoseLayout from './components/RoseLayout';
import BackgroundMusic from '../../components/BackgroundMusic';

const content = [
  "A rose appears on B-612 and slowly opens into the Little Prince's first great attachment. At first it is only a fragile bloom, but its presence immediately changes the quiet of the small planet.",

  "He watches it grow, waters and protects it, and begins to care for it with a seriousness he has never felt before. The rose is delicate, proud, and difficult to understand, yet the Prince keeps returning to her side.",

  "As the flower asks for attention and protection, the Prince learns that love is not simple admiration. It means responsibility, patience, and the willingness to stay with something fragile even when it is hard to understand.",

  "This chapter is the beginning of that lesson. The rose becomes the first being he loves deeply, and the first one he must learn to leave behind."
];

export default function TheRoseChapter() {
  return (
    <>
      <BackgroundMusic src="/audio/the-rose-love.mp3" />
      <RoseLayout
        title="The Rose's Love"
        subtitle="A delicate flower that taught the meaning of love"
        imagePath="/images/illustrations/The_Rose_Love.png"
        content={content}
        nextChapter="/chapters/the-departure"
        prevChapter="/chapters/asteroid-b612"
      />
    </>
  );
}
