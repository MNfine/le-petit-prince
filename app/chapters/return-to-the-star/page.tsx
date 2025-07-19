'use client';

import ReturnToStarLayout from './components/ReturnToStarLayout';
import BackgroundMusic from '../../components/BackgroundMusic';

const content = [
  "With his journey through the stars and his time on Earth drawing to a close, the Little Prince knew it was time to return to his asteroid and his beloved rose. The fox's wisdom had changed him forever.",
  
  "\"I have to go back,\" he told the narrator. \"I have responsibilities now. I understand what it means to care for someone.\" The fox had taught him that he was responsible for what he had tamed—and his rose was waiting.",
  
  "Under the starlit desert sky, the Little Prince revealed his plan. He could not take his physical body back with him across the vast distances of space. \"The snake will help me,\" he said, referring to the mysterious snake he had met upon his arrival.",
  
  "\"It only hurts for a moment, like falling. It will look like I'm dying, but it's not true. I will be returning home.\" His voice was calm, accepting the necessity of what must come next.",
  
  "On his last night on Earth, the Little Prince gazed at the stars with the narrator. \"When you look at the sky at night, since I'll be living on one of them, since I'll be laughing on one of them, for you it will be as if all the stars are laughing.\"",
  
  "At sunset the next day, exactly one year after his arrival on Earth, the Little Prince journeyed to the spot where he had first landed. The snake was waiting. With courage and purpose, the Little Prince accepted the snake's bite, falling gently to the sand without a sound.",
  
  "His body vanished as mysteriously as he had appeared, leaving no trace in the desert sand. But the narrator knew he had returned to Asteroid B-612, to tend to his rose and watch his sunsets, to clean his volcanoes and pull the baobab sprouts.",
  
  "And from that night onward, whenever the narrator looked up at the stars, he would wonder: Which one shelters the Little Prince now? Has the sheep eaten the rose or not? For some questions, there are no certain answers—only the wisdom to know what truly matters.",
  
  "\"It is only with the heart that one can see rightly,\" the fox had said. And the narrator's heart could see the Little Prince among the stars, caring for his rose, laughing that clear laugh that had changed his life forever.",
  
  "And so the story of the Little Prince continues—not on the pages of a book, but in the stars above us and in the hearts of all who remember what it means to see with the heart, to take responsibility for what we have tamed, and to never forget the child within."
];

export default function ReturnToStarChapter() {
  return (
    <>
      <BackgroundMusic src="/audio/return-to-the-star.mp3" />
      <ReturnToStarLayout
        title="Return to the Star"
        subtitle="The journey home to what matters most"
        imagePath="/images/illustrations/Return_to_the_Star.png"
        content={content}
        prevChapter="/chapters/the-fox-wisdom"
      />
    </>
  );
}
