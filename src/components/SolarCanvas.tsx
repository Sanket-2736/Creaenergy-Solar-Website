import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 240; // Total frame count available in /frames
const FRAME_PATH_PREFIX = '/frames/frame_';
const FRAME_PATH_SUFFIX = '.png';

function padIndex(index: number): string {
  return String(index).padStart(4, '0');
}

function getFrameUrl(index: number): string {
  return `${FRAME_PATH_PREFIX}${padIndex(index)}${FRAME_PATH_SUFFIX}`;
}

interface SolarCanvasProps {
  onFrameUpdate?: (frameIndex: number, progress: number) => void;
}

export default function SolarCanvas({ onFrameUpdate }: SolarCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);

  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const targetFrameRef = useRef<number>(0);
  const currentFrameRef = useRef<number>(0);
  const lastDrawnIndexRef = useRef<number>(-1);
  const animationFrameIdRef = useRef<number | null>(null);

  // Preload all frames
  useEffect(() => {
    let count = 0;
    const images: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES);

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = getFrameUrl(i);
      img.onload = () => {
        count++;
        setLoadedCount(count);
        if (i === 0) {
          setIsReady(true);
        }
      };
      img.onerror = () => {
        // Fallback gracefully if any frame fails
        count++;
        setLoadedCount(count);
      };
      images[i] = img;
    }

    imagesRef.current = images;
  }, []);

  // Canvas drawing & animation engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const resizeCanvas = () => {
      const dpr = Math.max(window.devicePixelRatio || 1, 2);
      const displayWidth = window.innerWidth;
      const displayHeight = window.innerHeight;

      if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
        canvas.width = displayWidth * dpr;
        canvas.height = displayHeight * dpr;
      }

      lastDrawnIndexRef.current = -1;
      drawFrame(Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(currentFrameRef.current))));
    };

    const drawFrame = (index: number) => {
      if (index === lastDrawnIndexRef.current && canvas.width > 0) return;

      const img = imagesRef.current[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;

      // Dark space background fallback
      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Cover aspect ratio fitting
      const imgWidth = img.naturalWidth;
      const imgHeight = img.naturalHeight;
      const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);

      const drawWidth = imgWidth * scale;
      const drawHeight = imgHeight * scale;
      const dx = (canvasWidth - drawWidth) / 2;
      const dy = (canvasHeight - drawHeight) / 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, dx, dy, drawWidth, drawHeight);

      lastDrawnIndexRef.current = index;
    };

    const updateTargetFrame = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const maxScroll = (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight;
      const scrollFraction = maxScroll > 0 ? Math.max(0, Math.min(1, scrollTop / maxScroll)) : 0;
      targetFrameRef.current = scrollFraction * (TOTAL_FRAMES - 1);

      if (onFrameUpdate) {
        onFrameUpdate(Math.round(targetFrameRef.current), scrollFraction);
      }
    };

    const renderLoop = () => {
      const diff = targetFrameRef.current - currentFrameRef.current;
      if (Math.abs(diff) > 0.001) {
        currentFrameRef.current += diff * 0.12;
      } else {
        currentFrameRef.current = targetFrameRef.current;
      }

      const frameToRender = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(currentFrameRef.current))
      );

      drawFrame(frameToRender);
      animationFrameIdRef.current = requestAnimationFrame(renderLoop);
    };

    window.addEventListener('scroll', updateTargetFrame, { passive: true });
    window.addEventListener('resize', resizeCanvas);

    resizeCanvas();
    updateTargetFrame();
    animationFrameIdRef.current = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('scroll', updateTargetFrame);
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameIdRef.current !== null) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [isReady, onFrameUpdate]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 object-cover transition-opacity duration-700"
        style={{ opacity: isReady ? 1 : 0 }}
      />
      {loadedCount < TOTAL_FRAMES && (
        <div className="fixed bottom-6 right-6 z-50 bg-black/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-xs font-mono text-gray-300 flex items-center gap-2 shadow-2xl">
          <div className="w-2 h-2 rounded-full bg-[#ccff00] animate-pulse"></div>
          <span>Loading 3D Solar Model ({Math.round((loadedCount / TOTAL_FRAMES) * 100)}%)</span>
        </div>
      )}
    </>
  );
}
