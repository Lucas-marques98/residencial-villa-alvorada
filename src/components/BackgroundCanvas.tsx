import React, { useEffect, useRef } from 'react';

const FRAME_COUNT = 600;

function pad3(num: number): string {
  return String(num).padStart(3, '0');
}

const frameUrls: string[] = [];
for (let i = 1; i <= 300; i++) {
  frameUrls.push(`/Frame2/Frame1/ezgif-frame-${pad3(i)}.jpg`);
}
for (let i = 1; i <= 300; i++) {
  frameUrls.push(`/Frame2/ezgif-frame-${pad3(i)}.jpg`);
}

export const BackgroundCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const images: HTMLImageElement[] = new Array(FRAME_COUNT);
    const loaded: boolean[] = new Array(FRAME_COUNT).fill(false);

    let targetFrame = 0;
    let currentFrame = 0;
    let lastRenderedIndex = -1;
    let animationFrameId: number;

    const drawCoverImage = (img: HTMLImageElement) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;

      const imgRatio = imgWidth / imgHeight;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawWidth: number;
      let drawHeight: number;
      let offsetX: number;
      let offsetY: number;

      if (canvasRatio > imgRatio) {
        drawWidth = canvasWidth;
        drawHeight = canvasWidth / imgRatio;
        offsetX = 0;
        offsetY = (canvasHeight - drawHeight) / 2;
      } else {
        drawWidth = canvasHeight * imgRatio;
        drawHeight = canvasHeight;
        offsetX = (canvasWidth - drawWidth) / 2;
        offsetY = 0;
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const getBestFrame = (index: number): number => {
      if (loaded[index]) return index;
      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        if (index - offset >= 0 && loaded[index - offset]) return index - offset;
        if (index + offset < FRAME_COUNT && loaded[index + offset]) return index + offset;
      }
      return -1;
    };

    const renderFrame = (index: number, force = false) => {
      const bestIndex = getBestFrame(index);
      if (bestIndex < 0) return;
      if (!force && bestIndex === lastRenderedIndex) return;

      const img = images[bestIndex];
      if (img) {
        drawCoverImage(img);
        lastRenderedIndex = bestIndex;
      }
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      renderFrame(Math.round(currentFrame), true);
    };

    const updateScrollTarget = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const fraction = Math.max(0, Math.min(1, scrollTop / maxScroll));
      targetFrame = fraction * (FRAME_COUNT - 1);
    };

    const animate = () => {
      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) > 0.0001) {
        currentFrame += diff * 0.16;
      } else {
        currentFrame = targetFrame;
      }

      const renderIndex = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(currentFrame)));
      renderFrame(renderIndex);

      animationFrameId = requestAnimationFrame(animate);
    };

    const preloadImages = () => {
      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        img.onload = () => {
          loaded[i] = true;
          if (i === 0) {
            renderFrame(0, true);
          }
        };
        img.src = frameUrls[i];
        images[i] = img;
      }
    };

    resizeCanvas();
    updateScrollTarget();
    preloadImages();
    animationFrameId = requestAnimationFrame(animate);

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('touchmove', updateScrollTarget, { passive: true });
    window.addEventListener('resize', resizeCanvas, { passive: true });

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('touchmove', updateScrollTarget);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
    />
  );
};
