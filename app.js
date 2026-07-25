const TOTAL_FRAMES = 238;
const FRAME_PATH_PREFIX = 'frames/frame_';
const FRAME_PATH_SUFFIX = '.png';

const canvas = document.getElementById('solar-canvas');
const ctx = canvas.getContext('2d', { alpha: false });

const images = new Array(TOTAL_FRAMES);
let framesLoaded = 0;
let targetFrame = 0;
let currentFrame = 0;
let lastDrawnIndex = -1;

// Preload all 238 frames
function padIndex(index) {
  return String(index).padStart(4, '0');
}

function getFrameUrl(index) {
  return `${FRAME_PATH_PREFIX}${padIndex(index)}${FRAME_PATH_SUFFIX}`;
}

function preloadFrames() {
  for (let i = 0; i < TOTAL_FRAMES; i++) {
    const img = new Image();
    img.onload = () => {
      framesLoaded++;
      if (i === 0) {
        // Render first frame immediately as soon as ready
        resizeCanvas();
        drawFrame(0);
      }
    };
    img.src = getFrameUrl(i);
    images[i] = img;
  }
}

// Adjust Canvas sizing for High DPI screens
function resizeCanvas() {
  const dpr = Math.max(window.devicePixelRatio || 1, 2);
  const displayWidth = window.innerWidth;
  const displayHeight = window.innerHeight;

  if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
    canvas.width = displayWidth * dpr;
    canvas.height = displayHeight * dpr;
  }

  // Force re-draw after resize
  lastDrawnIndex = -1;
  drawFrame(Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(currentFrame))));
}

function drawFrame(index) {
  if (index === lastDrawnIndex && ctx.canvas.width > 0) return;

  const img = images[index];
  if (!img || !img.complete || img.naturalWidth === 0) return;

  const canvasWidth = canvas.width;
  const canvasHeight = canvas.height;

  // Clear canvas background with deep space black
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, canvasWidth, canvasHeight);

  // Cover aspect ratio algorithm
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

  lastDrawnIndex = index;
}

function updateTargetFrame() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = (document.documentElement.scrollHeight || document.body.scrollHeight) - window.innerHeight;
  const scrollFraction = maxScroll > 0 ? Math.max(0, Math.min(1, scrollTop / maxScroll)) : 0;
  targetFrame = scrollFraction * (TOTAL_FRAMES - 1);
}

function renderLoop() {
  // Smooth Lerp physics for fluid scroll movement
  const diff = targetFrame - currentFrame;
  if (Math.abs(diff) > 0.001) {
    currentFrame += diff * 0.12;
  } else {
    currentFrame = targetFrame;
  }

  const frameToRender = Math.min(
    TOTAL_FRAMES - 1,
    Math.max(0, Math.round(currentFrame))
  );

  drawFrame(frameToRender);
  requestAnimationFrame(renderLoop);
}

// Event Listeners
window.addEventListener('scroll', updateTargetFrame, { passive: true });
window.addEventListener('resize', resizeCanvas);

// Keyboard arrow controls support for convenience
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'PageDown') {
    window.scrollBy({ top: 150, behavior: 'smooth' });
  } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
    window.scrollBy({ top: -150, behavior: 'smooth' });
  }
});

// Initialize
preloadFrames();
updateTargetFrame();
requestAnimationFrame(renderLoop);
