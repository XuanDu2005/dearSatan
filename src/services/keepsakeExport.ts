import type { LetterData, LetterTemplate } from '../types/letter';
import { SEAL_OPTIONS } from './templates';
import { normalizePolaroids } from './letterStorage';

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const paragraph of paragraphs) {
    if (!paragraph.trim()) {
      lines.push('');
      continue;
    }
    const words = paragraph.split(/\s+/);
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
  }

  return lines;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Generates and downloads a high-resolution PNG keepsake card for the opened letter,
 * supporting 1 or multiple attached Polaroid photos.
 */
export async function exportLetterAsKeepsakePng(
  letter: LetterData,
  template: LetterTemplate,
): Promise<void> {
  const photos = normalizePolaroids(letter);
  const photoRows = Math.ceil(photos.length / 2);

  // Measure message height dynamically
  const measureCanvas = document.createElement('canvas');
  const measureCtx = measureCanvas.getContext('2d');
  if (!measureCtx) return;

  const width = 1200;
  const pad = 76;
  const sheetW = width - pad * 2;
  const bodyMaxW = sheetW - 164;

  measureCtx.font = '400 28px Inter, sans-serif';
  const lines = wrapLines(measureCtx, letter.message, bodyMaxW).slice(0, 26);

  let textHeight = 0;
  for (const line of lines) {
    textHeight += line === '' ? 22 : 44;
  }

  const polaroidRowHeight = 365;
  const polaroidSectionHeight =
    photoRows > 0 ? photoRows * polaroidRowHeight + 40 : 0;
  const height = Math.max(
    1180,
    pad * 2 + 300 + textHeight + polaroidSectionHeight + 210,
  );

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Outer backdrop
  ctx.fillStyle = template.palette.primary;
  ctx.fillRect(0, 0, width, height);

  // Stationery Sheet
  const sheetH = height - pad * 2;
  ctx.fillStyle = template.palette.paper;
  ctx.fillRect(pad, pad, sheetW, sheetH);

  // Double hairline border
  ctx.strokeStyle = template.palette.secondary;
  ctx.lineWidth = 3;
  ctx.strokeRect(pad + 22, pad + 22, sheetW - 44, sheetH - 44);

  ctx.strokeStyle = `${template.palette.ink}35`;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(pad + 34, pad + 34, sheetW - 68, sheetH - 68);

  // Header metadata
  ctx.fillStyle = `${template.palette.ink}99`;
  ctx.font = '600 18px Inter, sans-serif';
  ctx.fillText(template.postmark, pad + 82, pad + 102);

  ctx.textAlign = 'right';
  ctx.fillText(`GỬI ${letter.recipientName.toUpperCase()}`, width - pad - 82, pad + 102);
  ctx.textAlign = 'left';

  // Divider
  ctx.strokeStyle = `${template.palette.secondary}88`;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(pad + 82, pad + 128);
  ctx.lineTo(width - pad - 82, pad + 128);
  ctx.stroke();

  // Salutation
  ctx.fillStyle = template.palette.ink;
  ctx.font = 'italic 600 48px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(letter.salutation, pad + 82, pad + 210);

  // Body lines
  ctx.font = '400 28px Inter, sans-serif';
  let cursorY = pad + 276;
  for (const line of lines) {
    if (line === '') {
      cursorY += 22;
      continue;
    }
    ctx.fillStyle = `${template.palette.ink}DD`;
    ctx.fillText(line, pad + 82, cursorY);
    cursorY += 44;
  }

  // Polaroid Collage
  if (photos.length > 0) {
    const loadedImages = await Promise.all(photos.map((p) => loadImage(p.url)));
    const pW = 360;
    const pH = 315;
    const gapX = 56;
    const startY = cursorY + 34;

    for (let i = 0; i < photos.length; i += 1) {
      const img = loadedImages[i];
      if (!img) continue;

      const row = Math.floor(i / 2);
      const col = i % 2;
      const itemsInRow = row === photoRows - 1 && photos.length % 2 === 1 ? 1 : 2;

      const totalRowW = itemsInRow === 1 ? pW : pW * 2 + gapX;
      const rowStartX = (width - totalRowW) / 2;
      const centerX = rowStartX + col * (pW + gapX) + pW / 2;
      const centerY = startY + row * polaroidRowHeight + pH / 2;

      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(i % 2 === 0 ? -0.03 : 0.03);

      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(16, 45, 37, 0.16)';
      ctx.shadowBlur = 20;
      ctx.fillRect(-pW / 2, -pH / 2, pW, pH);

      ctx.shadowBlur = 0;
      ctx.strokeStyle = 'rgba(16, 45, 37, 0.12)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-pW / 2, -pH / 2, pW, pH);

      ctx.drawImage(img, -pW / 2 + 18, -pH / 2 + 18, pW - 36, pH - 86);

      if (photos[i].caption) {
        ctx.fillStyle = '#333333';
        ctx.font = 'italic 500 22px "Cormorant Garamond", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(photos[i].caption!, 0, pH / 2 - 24, pW - 36);
      }

      ctx.restore();
    }
  }

  // Sign-off & Wax Seal Footer
  const footerY = height - pad - 115;
  ctx.textAlign = 'left';
  ctx.fillStyle = template.palette.ink;
  ctx.font = 'italic 600 38px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`${letter.signOff},`, pad + 82, footerY);

  ctx.font = '600 22px Inter, sans-serif';
  ctx.fillStyle = `${template.palette.ink}B8`;
  ctx.fillText(letter.senderName, pad + 82, footerY + 38);

  const seal =
    SEAL_OPTIONS.find((s) => s.id === letter.sealColor) ?? SEAL_OPTIONS[0];
  const sealX = width - pad - 120;
  const sealY = footerY + 4;

  ctx.beginPath();
  ctx.arc(sealX, sealY, 36, 0, Math.PI * 2);
  ctx.fillStyle = seal.hex;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = seal.ringHex;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(sealX, sealY, 25, 0, Math.PI * 2);
  ctx.strokeStyle = '#D8B978';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#D8B978';
  ctx.font = '600 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('★', sealX, sealY + 9);

  // Brand Mark
  ctx.fillStyle = `${template.palette.ink}70`;
  ctx.font = '500 15px Inter, sans-serif';
  ctx.fillText(
    'DEAR SANTA · MỘT LÁ THƯ NHỎ, GÓI TRỌN YÊU THƯƠNG.',
    width / 2,
    height - pad - 44,
  );

  const link = document.createElement('a');
  const safeName = (letter.recipientName || 'friend')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  link.download = `dear-santa-${safeName}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
