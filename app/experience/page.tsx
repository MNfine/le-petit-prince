"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./sky.css";
import { chapters, adults, foxLines } from "./story";
export default function Experience() {
  const ref = useRef<HTMLCanvasElement>(null),
    audio = useRef<HTMLAudioElement>(null);
  const [chapter, setChapter] = useState(0),
    [moves, setMoves] = useState([0, 0, 0, 0, 0, 0]),
    [sound, setSound] = useState(false),
    [failed, setFailed] = useState(false),
    [error, setError] = useState(false);
  const [slug, art, label, title, story] = chapters[chapter];
  const [count, water, flight, adult, day, stars] = moves;
  const actions = [
    "☼　Sunset " + (count + 1) + " / 44",
    water === 0
      ? "Water the rose"
      : water === 1
        ? "Place the glass"
        : "Lift the glass",
    flight ? "Look back" : "Fly farther",
    "Next planet · " + (adult + 1) + " / 6",
    day === 3 ? "Meet again" : "Return tomorrow",
    stars ? "Back to the sand" : "Join the stars",
  ];
  function act() {
    setMoves((old) =>
      old.map((v, i) =>
        i !== chapter
          ? v
          : i === 1 && v === 2
            ? 1
            : (v + 1) % [44, 3, 2, 6, 4, 2][i],
      ),
    );
  }
  useEffect(() => {
    const read = () =>
      setChapter(Math.max(0, Math.min(5, Math.round(scrollY / innerHeight))));
    read();
    window.addEventListener("scroll", read);
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);
  useEffect(() => {
    const a = audio.current!;
    if (!sound) {
      a.pause();
      return;
    }
    let active = true;
    a.volume = 0.38;
    a.play().catch(() => {
      if (active) {
        setError(true);
        setSound(false);
      }
    });
    return () => {
      active = false;
    };
  }, [sound, slug]);
  useEffect(() => {
    if (failed) return;
    let alive = true,
      dispose: (() => void) | undefined;
    import("./world")
      .then(({ buildWorld }) => {
        if (alive && ref.current)
          dispose = buildWorld(ref.current, () => setFailed(true));
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
      dispose?.();
    };
  }, [failed]);
  function go(i: number) {
    if (i === 0 && chapter === 5) setMoves([0, 0, 0, 0, 0, 0]);
    window.scrollTo({
      top: innerHeight * i,
      behavior:
        Math.abs(i - chapter) > 1 ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
    });
  }
  const palette = [
    "#965575",
    "#962e52",
    "#515488",
    "#313456",
    "#cb783e",
    "#383563",
  ][chapter];
  const description = [
    story,
    water === 2
      ? "Under the glass, the wind could no longer reach her. Outside, the stars were coming out."
      : water
        ? "A drop of water slipped from one open petal to the next."
        : story,
    flight
      ? "Home was a speck of light now. The sky ahead was full of strange little worlds."
      : story,
    adults[adult][1],
    foxLines[day],
    stars
      ? "Which star was his? The pilot never knew. So he listened to them all."
      : story,
  ][chapter];
  return (
    <main className="orbit" style={{ height: "calc(500vh + 100dvh)" }}>
      {chapters.map(([key])=><div key={key} className="stop" aria-hidden="true"/>)}
      <div
        className="firmament"
        data-scene={chapter}
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 77% 54%, hsl(" +
            (19 + ((count * 7) % 44)) +
            " 86% 65% / " +
            [0.62, 0.4, 0.26, 0.12, 0.8, 0.09][chapter] +
            "),transparent 42%),linear-gradient(155deg,#080e26 10%,#233459 48%," +
            palette +
            " 82%," +
            palette +
            ")",
        }}
      >
        {chapter !== 3 && chapter !== 5 && (
          <div className="solar" style={{ top: 26 + (count % 11) * 3 + "%" }} />
        )}
        {failed ? (
          <div
            className="poster"
            style={{
              backgroundImage:
                "linear-gradient(#060d2344,#060d23ac),url(/images/illustrations/" +
                (chapter === 3 ? 325 + adult : art) +
                ".png)",
            }}
          />
        ) : (
          <canvas
            ref={ref}
            data-moves={moves.join(",")}
            aria-label={title + " in 3D"}
          />
        )}
        <header>
          <Link href="/">←　Le Petit Prince</Link>
          <button
            aria-pressed={sound}
            onClick={() => {
              setError(false);
              setSound(!sound);
            }}
          >
            {error ? "Retry audio" : sound ? "Ⅱ　Sound on" : "♪　Sound off"}
          </button>
        </header>
        <audio
          ref={audio}
          loop
          preload="none"
          src={"/audio/" + slug + ".mp3"}
        />
        <article aria-live="polite">
          <small>
            0{chapter + 1}　✦　{chapter === 3 ? adults[adult][0] : label}
          </small>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="links">
            <button onClick={() => go((chapter + 1) % 6)}>
              {chapter === 5 ? "Begin again　↺" : "Continue　↓"}
            </button>
            <Link href={"/chapters/" + slug}>Read chapter ↗</Link>
          </div>
        </article>
        <footer>
          <nav aria-label="Chapters">
            {chapters.map((p, i) => (
              <button
                key={p[0]}
                title={p[3]}
                aria-label={p[3]}
                aria-current={chapter === i ? "step" : undefined}
                onClick={() => go(i)}
              >
                {chapter === i ? "✦" : "○"}
              </button>
            ))}
          </nav>
          {!failed && (
            <span>
              {
                [
                  "↔　Drag to rotate",
                  "↔　Drag to rotate",
                  "Follow the flock",
                  "325 — 330",
                  "Day " + (day + 1),
                  "✦",
                ][chapter]
              }
            </span>
          )}
          <button className="sunset" onClick={act}>
            {actions[chapter]}
          </button>
        </footer>
      </div>
    </main>
  );
}
