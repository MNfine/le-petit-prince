"use client";
import { useEffect, useRef } from "react";

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    // Try to play after user interaction (for browser autoplay policy)
    const playMusic = () => {
      audio.volume = 0.5;
      audio.loop = true;
      audio.play().catch(() => {});
      window.removeEventListener("click", playMusic);
      window.removeEventListener("keydown", playMusic);
    };
    // Play immediately if allowed
    audio.play().catch(() => {
      // If blocked, wait for user interaction
      window.addEventListener("click", playMusic);
      window.addEventListener("keydown", playMusic);
    });
    return () => {
      window.removeEventListener("click", playMusic);
      window.removeEventListener("keydown", playMusic);
    };
  }, []);

  return (
    <audio ref={audioRef} src="/audio/background.mp3" preload="auto" style={{ display: "none" }} />
  );
}
