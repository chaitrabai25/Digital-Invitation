/**
 * Clean inline SVG fallback data URI used when an external image fails to load.
 */
export const FALLBACK_IMAGE_SVG =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#6B1232"/>
        <stop offset="100%" stop-color="#3E081C"/>
      </linearGradient>
    </defs>
    <rect width="600" height="750" fill="url(#bg)"/>
    <rect x="24" y="24" width="552" height="702" rx="260" fill="none" stroke="#C49A3E" stroke-width="2" opacity="0.65"/>
    <circle cx="300" cy="340" r="64" fill="none" stroke="#E6CA82" stroke-width="2" opacity="0.8"/>
    <path d="M300 296 C318 320 330 340 300 384 C270 340 282 320 300 296 Z" fill="#E6CA82" opacity="0.75"/>
    <text x="300" y="455" text-anchor="middle" fill="#E6CA82" font-family="Georgia, serif" font-size="24" letter-spacing="3">ROYAL INVITATION</text>
  </svg>
`);

/**
 * Attaches graceful fallback SVG on image error without infinite loops.
 */
export function handleImageError(event) {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  img.src = FALLBACK_IMAGE_SVG;
}

/**
 * Reads a local image File via FileReader and compresses it via canvas
 * to keep localStorage footprint small.
 */
export function compressImageFile(file, maxWidth = 900, quality = 0.8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetWidth = Math.round(img.width * scale);
        const targetHeight = Math.round(img.height * scale);

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        const compressed = canvas.toDataURL('image/jpeg', quality);
        resolve(compressed);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
