const FRAME_COUNT = 600;
const canvas = document.getElementById('scroll-canvas');
const ctx = canvas.getContext('2d', { alpha: false });

function pad3(num) {
  return String(num).padStart(3, '0');
}

// Generate the 600 frame image URLs:
// Frames 1-300: /Frame2/Frame1/ezgif-frame-001.jpg ... 300.jpg
// Frames 301-600: /Frame2/ezgif-frame-001.jpg ... 300.jpg
const frameUrls = [];
for (let i = 1; i <= 300; i++) {
  frameUrls.push(`/Frame2/Frame1/ezgif-frame-${pad3(i)}.jpg`);
}
for (let i = 1; i <= 300; i++) {
  frameUrls.push(`/Frame2/ezgif-frame-${pad3(i)}.jpg`);
}

const images = new Array(FRAME_COUNT);
const loaded = new Array(FRAME_COUNT).fill(false);

let targetFrame = 0;
let currentFrame = 0;
let lastRenderedIndex = -1;

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  renderFrame(Math.round(currentFrame), true);
}

function drawCoverImage(img) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  
  const canvasWidth = canvas.width;
  const canvasHeight = canvas.height;
  const imgWidth = img.naturalWidth;
  const imgHeight = img.naturalHeight;

  const imgRatio = imgWidth / imgHeight;
  const canvasRatio = canvasWidth / canvasHeight;

  let drawWidth, drawHeight, offsetX, offsetY;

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
}

function getBestFrame(index) {
  if (loaded[index]) return index;
  // Fallback to nearest loaded frame to avoid black screens during initial load
  for (let offset = 1; offset < FRAME_COUNT; offset++) {
    if (index - offset >= 0 && loaded[index - offset]) return index - offset;
    if (index + offset < FRAME_COUNT && loaded[index + offset]) return index + offset;
  }
  return -1;
}

function renderFrame(index, force = false) {
  const bestIndex = getBestFrame(index);
  if (bestIndex < 0) return;
  if (!force && bestIndex === lastRenderedIndex) return;

  const img = images[bestIndex];
  if (img) {
    drawCoverImage(img);
    lastRenderedIndex = bestIndex;
  }
}

function updateScrollTarget() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const fraction = Math.max(0, Math.min(1, scrollTop / maxScroll));
  targetFrame = fraction * (FRAME_COUNT - 1);
}

function animate() {
  const diff = targetFrame - currentFrame;
  if (Math.abs(diff) > 0.0001) {
    currentFrame += diff * 0.14; // Smooth LERP interpolation factor
  } else {
    currentFrame = targetFrame;
  }

  const renderIndex = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(currentFrame)));
  renderFrame(renderIndex);

  requestAnimationFrame(animate);
}

// Preload images efficiently
function preloadImages() {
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
}

// Event Listeners
window.addEventListener('scroll', updateScrollTarget, { passive: true });
window.addEventListener('resize', resizeCanvas, { passive: true });

// Initialize
window.addEventListener('DOMContentLoaded', () => {
  resizeCanvas();
  updateScrollTarget();
  preloadImages();
  requestAnimationFrame(animate);
});
