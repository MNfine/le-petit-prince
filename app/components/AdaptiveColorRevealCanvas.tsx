'use client';

import { useRef, useEffect } from 'react';

interface AdaptiveColorRevealCanvasProps {
  src: string;
  brushRadius?: number;
}

export default function AdaptiveColorRevealCanvas({
  src,
  brushRadius = 60,
}: AdaptiveColorRevealCanvasProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const colorRef   = useRef<HTMLCanvasElement>(null);
  const grayRef    = useRef<HTMLCanvasElement>(null);
  const mousePos   = useRef({ x: 0, y: 0 });
  const needsDraw  = useRef(false);
  const waves      = useRef<Array<{ start: number; x: number; y: number }>>([]);

  useEffect(() => {
    const wrapper    = wrapperRef.current;
    const colorCanvas = colorRef.current;
    const grayCanvas  = grayRef.current;
    if (!wrapper || !colorCanvas || !grayCanvas) return;

    const colorCtx = colorCanvas.getContext('2d');
    const grayCtx  = grayCanvas.getContext('2d');
    if (!colorCtx || !grayCtx) return;

    const img = new Image();
    img.src = src;

    // Draw initial + on resize
    const drawInitial = () => {
      const cw = wrapper.clientWidth;
      const ch = wrapper.clientHeight;
      colorCanvas.width  = grayCanvas.width  = cw;
      colorCanvas.height = grayCanvas.height = ch;
      colorCtx.clearRect(0, 0, cw, ch);
      grayCtx.clearRect(0, 0, cw, ch);
      colorCtx.drawImage(img, 0, 0, cw, ch);
      // Vẽ ảnh màu lên grayCanvas trước
      grayCtx.drawImage(img, 0, 0, cw, ch);
      // Chuyển sang grayscale bằng xử lý pixel
      try {
        const imageData = grayCtx.getImageData(0, 0, cw, ch);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // Công thức chuyển sang xám: 0.299*r + 0.587*g + 0.114*b
          const gray = 0.299 * r + 0.587 * g + 0.114 * b;
          data[i] = data[i + 1] = data[i + 2] = gray;
        }
        grayCtx.putImageData(imageData, 0, 0);
      } catch (err) {
        // Nếu lỗi (do CORS hoặc trình duyệt), giữ nguyên ảnh màu
      }
    };

    img.onload = drawInitial;
    window.addEventListener('resize', drawInitial);

    // Mouse tracking
    const onMouseMove = (e: MouseEvent) => {
      const rect = wrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mousePos.current = { x, y };
      needsDraw.current = true;
      waves.current.push({ start: performance.now(), x, y });
    };
    wrapper.addEventListener('mousemove', onMouseMove);

    // Touch tracking
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = wrapper.getBoundingClientRect();
        const x = e.touches[0].clientX - rect.left;
        const y = e.touches[0].clientY - rect.top;
        mousePos.current = { x, y };
        needsDraw.current = true;
        waves.current.push({ start: performance.now(), x, y });
      }
    };
    wrapper.addEventListener('touchmove', onTouchMove);

    // Continuous draw loop
    const draw = () => {
      const cw = colorCanvas.width;
      const ch = colorCanvas.height;

      if (needsDraw.current) {
        const { x, y } = mousePos.current;
        grayCtx.save();
        grayCtx.globalCompositeOperation = 'destination-out';

        // Tear-path reveal
        grayCtx.beginPath();
        for (let angle = 0; angle < Math.PI * 2; angle += 0.2) {
          const radius = brushRadius * (0.8 + Math.random() * 0.4);
          const px = x + Math.cos(angle) * radius;
          const py = y + Math.sin(angle) * radius;
          if (angle === 0) grayCtx.moveTo(px, py);
          else {
            const cp1x = x + Math.cos(angle - 0.1) * radius * 1.2;
            const cp1y = y + Math.sin(angle - 0.1) * radius * 1.2;
            grayCtx.quadraticCurveTo(cp1x, cp1y, px, py);
          }
        }
        grayCtx.closePath();

        const mainGrad = grayCtx.createRadialGradient(x, y, 0, x, y, brushRadius);
        mainGrad.addColorStop(0, 'rgba(0,0,0,1)');
        mainGrad.addColorStop(0.3, 'rgba(0,0,0,0.95)');
        mainGrad.addColorStop(0.7, 'rgba(0,0,0,0.3)');
        mainGrad.addColorStop(1, 'rgba(0,0,0,0)');
        grayCtx.fillStyle = mainGrad;
        grayCtx.fill();
        grayCtx.restore();
        needsDraw.current = false;
      }

      // Wave effects
      const now = performance.now();
      const duration = 1000;
      const spread = brushRadius * 1.2;
      const activeWaves: typeof waves.current = [];

      grayCtx.save();
      grayCtx.globalCompositeOperation = 'destination-out';
      waves.current.forEach(({ start, x, y }) => {
        const elapsed = now - start;
        const t = elapsed / duration;
        if (t < 1) {
          const size = brushRadius + t * spread;
          const alpha = (1 - t) * 0.12;
          grayCtx.beginPath();
          for (let angle = 0; angle < Math.PI * 2; angle += 0.3) {
            const noise = Math.sin(angle * 4 + t * Math.PI * 2) * size * 0.1;
            const radius = size + noise;
            const px = x + Math.cos(angle) * radius;
            const py = y + Math.sin(angle) * radius;
            if (angle === 0) grayCtx.moveTo(px, py);
            else {
              const cp1x = x + Math.cos(angle - 0.15) * radius * 1.1;
              const cp1y = y + Math.sin(angle - 0.15) * radius * 1.1;
              grayCtx.quadraticCurveTo(cp1x, cp1y, px, py);
            }
          }
          grayCtx.closePath();
          grayCtx.fillStyle = `rgba(0,0,0,${alpha})`;
          grayCtx.fill();
          activeWaves.push({ start, x, y });
        }
      });
      grayCtx.restore();
      waves.current = activeWaves;

      requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', drawInitial);
      wrapper.removeEventListener('mousemove', onMouseMove);
      wrapper.removeEventListener('touchmove', onTouchMove);
    };
  }, [src, brushRadius]);

  return (
    <div ref={wrapperRef} style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <canvas ref={colorRef} style={{ display: 'block', position: 'absolute', top: 0, left: 0 }} />
      <canvas ref={grayRef}  style={{ display: 'block', position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }} />
    </div>
  );
}
