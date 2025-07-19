'use client';

import RoseLayout from './components/RoseLayout';
import BackgroundMusic from '../../components/BackgroundMusic';

const content = [
  "On a pristine morning on asteroid B-612, when dew still glistened on the golden soil, a curious shoot suddenly burst forth from the parched ground.",

  "The Little Prince bent close, his gaze caught by each unfolding petal, as a delicate fragrance drifted through the silent dawn.",
  
  "Amid the lonely stretch of sand and stars, the very first rose appeared like a miracle, stirring in him a fierce longing to protect and cherish."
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
