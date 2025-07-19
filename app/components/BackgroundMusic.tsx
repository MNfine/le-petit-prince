"use client";
import { useEffect, useRef } from "react";

interface BackgroundMusicProps {
  src?: string;
}

export default function BackgroundMusic({ src = "/audio/background.mp3" }: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const playMusic = () => {
      audio.volume = 0.5;
      audio.loop = true;
      audio.play().catch(() => {});
      window.removeEventListener("click", playMusic);
      window.removeEventListener("keydown", playMusic);
    };
    audio.play().catch(() => {
      window.addEventListener("click", playMusic);
      window.addEventListener("keydown", playMusic);
    });
    return () => {
      window.removeEventListener("click", playMusic);
      window.removeEventListener("keydown", playMusic);
    };
  }, [src]);

  return (
    <audio ref={audioRef} src={src} preload="auto" style={{ display: "none" }} />
  );
}
