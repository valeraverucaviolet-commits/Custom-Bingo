/**
 * Secure client-side image compression for custom Bingo designs and item icons.
 * Rejects SVG/non-raster formats to prevent script injection and guarantees
 * compact WebP/JPEG data URLs that stay well under Firestore document limits.
 */

const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
]);

export interface CompressOptions {
  maxWidth: number;
  maxHeight: number;
  quality?: number;
  maxChars?: number;
}

export async function compressImageFile(
  file: File,
  options: CompressOptions
): Promise<string> {
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    throw new Error('Please upload a PNG, JPG, WebP, or GIF image.');
  }

  const maxChars = options.maxChars ?? 100000;
  const imgUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not read the selected image.'));
      el.src = imgUrl;
    });

    const scale = Math.min(
      1,
      options.maxWidth / img.naturalWidth,
      options.maxHeight / img.naturalHeight
    );
    const width = Math.max(1, Math.round(img.naturalWidth * scale));
    const height = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas image processing is unavailable in this browser.');
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    // Prefer WebP (preserves transparency with tiny file size), fallback to JPEG
    let quality = options.quality ?? 0.82;
    let dataUrl = canvas.toDataURL('image/webp', quality);
    if (!dataUrl.startsWith('data:image/webp')) {
      dataUrl = canvas.toDataURL('image/jpeg', quality);
    }

    // Step down quality if still above target character ceiling
    while (dataUrl.length > maxChars && quality > 0.35) {
      quality = Number((quality - 0.12).toFixed(2));
      dataUrl = canvas.toDataURL('image/webp', quality);
      if (!dataUrl.startsWith('data:image/webp')) {
        dataUrl = canvas.toDataURL('image/jpeg', quality);
      }
    }

    if (dataUrl.length > maxChars) {
      // One final downscale pass for very complex backgrounds
      const smallCanvas = document.createElement('canvas');
      smallCanvas.width = Math.max(1, Math.round(width * 0.7));
      smallCanvas.height = Math.max(1, Math.round(height * 0.7));
      const sctx = smallCanvas.getContext('2d');
      if (sctx) {
        sctx.drawImage(canvas, 0, 0, smallCanvas.width, smallCanvas.height);
        dataUrl = smallCanvas.toDataURL('image/jpeg', 0.72);
      }
    }

    if (dataUrl.length > 118000) {
      throw new Error('Image is too large even after compression. Try a simpler image.');
    }

    return dataUrl;
  } finally {
    URL.revokeObjectURL(imgUrl);
  }
}

export function labelFromFilename(filename: string): string {
  const noExt = filename.replace(/\.[^.]+$/, '');
  const cleaned = noExt.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!cleaned) return 'Custom Item';
  return cleaned
    .split(' ')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
    .join(' ')
    .slice(0, 40);
}
