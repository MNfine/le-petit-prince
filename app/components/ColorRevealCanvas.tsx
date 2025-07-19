'use client';

import { useRef, useEffect } from 'react';

interface ColorRevealCanvasProps {
  src: string;
  brushRadius?: number;
}

export default function ColorRevealCanvas({ src, brushRadius = 60 }: ColorRevealCanvasProps) {
  const colorRef = useRef<HTMLCanvasElement>(null);
  const grayRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const needsDraw = useRef(false);
  const waves = useRef<Array<{ start: number; x: number; y: number }>>([]);

  useEffect(() => {
    const colorCanvas = colorRef.current;
    const grayCanvas = grayRef.current;
    if (!colorCanvas || !grayCanvas) return;

    const colorCtx = colorCanvas.getContext('2d');
    const grayCtx = grayCanvas.getContext('2d');
    if (!colorCtx || !grayCtx) return;

    const img = new Image();
    img.src = src;

    // Vẽ ảnh ban đầu và khi resize
    const drawInitial = () => {
      colorCanvas.width = grayCanvas.width = window.innerWidth;
      colorCanvas.height = grayCanvas.height = window.innerHeight;
      colorCtx.clearRect(0, 0, colorCanvas.width, colorCanvas.height);
      grayCtx.clearRect(0, 0, grayCanvas.width, grayCanvas.height);
      colorCtx.drawImage(img, 0, 0, colorCanvas.width, colorCanvas.height);
      // Vẽ ảnh màu lên grayCanvas trước
      grayCtx.drawImage(img, 0, 0, grayCanvas.width, grayCanvas.height);
      // Chuyển sang grayscale bằng xử lý pixel
      try {
        const imageData = grayCtx.getImageData(0, 0, grayCanvas.width, grayCanvas.height);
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
    img.onerror = () => {
      console.error(`Failed to load image: ${src}`);
    };
    window.addEventListener('resize', drawInitial);

    // Theo dõi chuột
    const onMouseMove = (e: MouseEvent) => {
      const rect = grayCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      mousePos.current = { x, y };
      needsDraw.current = true;
      waves.current.push({ start: performance.now(), x, y });
    };
    window.addEventListener('mousemove', onMouseMove);

    // Touch event support for mobile
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = grayCanvas.getBoundingClientRect();
        const x = e.touches[0].clientX - rect.left;
        const y = e.touches[0].clientY - rect.top;
        mousePos.current = { x, y };
        needsDraw.current = true;
        waves.current.push({ start: performance.now(), x, y });
      }
    };
    window.addEventListener('touchmove', onTouchMove, { passive: false });

    // Vòng vẽ liên tục
    const draw = () => {
      if (needsDraw.current) {
        const { x, y } = mousePos.current;
        grayCtx.save();
        grayCtx.globalCompositeOperation = 'destination-out';
        
        // Tạo đường path không đều cho hiệu ứng xé giấy
        grayCtx.beginPath();
        for (let angle = 0; angle < Math.PI * 2; angle += 0.2) {
          const radius = brushRadius * (0.8 + Math.random() * 0.4);
          const px = x + Math.cos(angle) * radius;
          const py = y + Math.sin(angle) * radius;
          if (angle === 0) {
            grayCtx.moveTo(px, py);
          } else {
            // Thêm điểm control ngẫu nhiên để tạo đường cong tự nhiên
            const cp1x = x + Math.cos(angle - 0.1) * (radius * 1.2);
            const cp1y = y + Math.sin(angle - 0.1) * (radius * 1.2);
            grayCtx.quadraticCurveTo(cp1x, cp1y, px, py);
          }
        }
        grayCtx.closePath();

        // Gradient mềm mại
        const mainGrad = grayCtx.createRadialGradient(x, y, 0, x, y, brushRadius);
        mainGrad.addColorStop(0, 'rgba(0,0,0,1)');
        mainGrad.addColorStop(0.3, 'rgba(0,0,0,0.95)');
        mainGrad.addColorStop(0.7, 'rgba(0,0,0,0.3)');
        mainGrad.addColorStop(1, 'rgba(0,0,0,0)');
        
        grayCtx.fillStyle = mainGrad;
        grayCtx.fill();

        // Thêm các texture nhỏ
        for (let i = 0; i < 6; i++) {
          const angle = Math.random() * Math.PI * 2;
          const distance = Math.random() * brushRadius * 0.9;
          const spotX = x + Math.cos(angle) * distance;
          const spotY = y + Math.sin(angle) * distance;
          
          grayCtx.beginPath();
          const spotPoints = [];
          const numPoints = 8;
          for (let j = 0; j < numPoints; j++) {
            const pointAngle = (j / numPoints) * Math.PI * 2;
            const pointRadius = brushRadius * 0.15 * (0.8 + Math.random() * 0.4);
            spotPoints.push({
              x: spotX + Math.cos(pointAngle) * pointRadius,
              y: spotY + Math.sin(pointAngle) * pointRadius
            });
          }
          
          grayCtx.moveTo(spotPoints[0].x, spotPoints[0].y);
          for (let j = 1; j <= spotPoints.length; j++) {
            const point = spotPoints[j % spotPoints.length];
            const prevPoint = spotPoints[(j - 1) % spotPoints.length];
            const nextPoint = spotPoints[(j + 1) % spotPoints.length];
            
            const cp1x = prevPoint.x + (point.x - prevPoint.x) * 0.5;
            const cp1y = prevPoint.y + (point.y - prevPoint.y) * 0.5;
            const cp2x = point.x + (nextPoint.x - point.x) * 0.5;
            const cp2y = point.y + (nextPoint.y - point.y) * 0.5;
            
            grayCtx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, point.x, point.y);
          }
          
          const spotGrad = grayCtx.createRadialGradient(
            spotX, spotY, 0,
            spotX, spotY, brushRadius * 0.15
          );
          spotGrad.addColorStop(0, 'rgba(0,0,0,0.6)');
          spotGrad.addColorStop(1, 'rgba(0,0,0,0)');
          
          grayCtx.fillStyle = spotGrad;
          grayCtx.fill();
        }
        
        grayCtx.restore();
        needsDraw.current = false;
      }

      // Hiệu ứng sóng mềm mại
      const now = performance.now();
      const duration = 1000;
      const spread = brushRadius * 1.2;
      const newWaves: Array<{ start: number; x: number; y: number }> = [];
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
            if (angle === 0) {
              grayCtx.moveTo(px, py);
            } else {
              const cp1x = x + Math.cos(angle - 0.15) * (radius * 1.1);
              const cp1y = y + Math.sin(angle - 0.15) * (radius * 1.1);
              grayCtx.quadraticCurveTo(cp1x, cp1y, px, py);
            }
          }
          grayCtx.closePath();
          
          grayCtx.fillStyle = `rgba(0,0,0,${alpha})`;
          grayCtx.fill();
          
          newWaves.push({ start, x, y });
        }
      });
      grayCtx.restore();
      waves.current = newWaves;

      requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', drawInitial);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [src, brushRadius]);

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <canvas ref={colorRef} style={{ display: 'block' }} />
      <canvas
        ref={grayRef}
        style={{ position: 'absolute', top: 0, left: 0, display: 'block', pointerEvents: 'none' }}
      />
    </div>
  );
}
