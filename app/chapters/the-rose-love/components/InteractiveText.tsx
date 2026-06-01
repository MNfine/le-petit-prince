'use client';

import React, { useEffect } from 'react';

interface InteractiveTextProps {
  content: string[];
}

export default function InteractiveText({ content }: InteractiveTextProps) {
  useEffect(() => {
    // trigger a custom event when a line becomes visible to sync with bloom
    const observers: IntersectionObserver[] = [];

    const els = Array.from(document.querySelectorAll('[data-rose-line]')) as HTMLElement[];

    els.forEach((el, idx) => {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // add animate class to play reveal
            entry.target.classList.add('animate-in');
            // dispatch a custom event to notify other components (e.g., BloomingRose)
            window.dispatchEvent(new CustomEvent('rose:line-visible', { detail: { index: idx } }));
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      observer.observe(el);
      observers.push(observer);
    });

    // Fallback: if IntersectionObserver doesn't trigger (e.g., overflow/positioning), animate lines sequentially
    if (els.length > 0) {
      els.forEach((el, idx) => {
        setTimeout(() => {
          if (!el.classList.contains('animate-in')) {
            el.classList.add('animate-in');
            window.dispatchEvent(new CustomEvent('rose:line-visible', { detail: { index: idx } }));
          }
        }, 400 + idx * 300);
      });
    }

    return () => observers.forEach(o => o.disconnect());
  }, []);

  const onClickLine = (e: React.MouseEvent, index: number) => {
    // compute click position to spawn petals
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    window.dispatchEvent(new CustomEvent('rose:spawn-petals', { detail: { index, x, y } }));
  };

  return (
    <div>
        {content.map((paragraph, index) => (
        <p
          key={index}
          data-rose-line
          onClick={(e) => onClickLine(e, index)}
          className="leading-relaxed text-lg mb-8 transition-all duration-1000 ease-in-out cursor-pointer rose-line"
          style={{
            fontSize: '1.175rem',
            fontWeight: 500,
            lineHeight: 1.9,
            letterSpacing: '0.01em'
          }}
        >
          {paragraph.split('').map((ch, i) => (
            <span
              key={i}
              style={{
                display: 'inline-block',
                transition: `all 500ms cubic-bezier(.2,.9,.2,1) ${i * 10 + index * 120}ms`
              }}
              className="rose-char"
            >
              {ch}
            </span>
          ))}
        </p>
      ))}

      <style jsx>{`
        .rose-line { color: transparent; }
        .rose-char {
          transform: translateY(12px);
          opacity: 0;
          will-change: transform, opacity;
          background: linear-gradient(135deg, #fecdd3 0%, #fda4af 25%, #fb7185 50%, #f43f5e 75%, #e11d48 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-shadow: 0 0 18px rgba(244,114,182,0.18);
          -webkit-text-stroke: 0.3px rgba(0,0,0,0.06);
        }

        /* when parent paragraph is visible, animate children in */
        [data-rose-line].animate-in .rose-char {
          transform: translateY(0);
          opacity: 1;
        }

        /* hover / active effect */
        [data-rose-line]:hover .rose-char {
          transform: translateY(-2px) scale(1.01);
          text-shadow: 0 0 26px rgba(244,114,182,0.28);
        }
      `}</style>
    </div>
  );
}
