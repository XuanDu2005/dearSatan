import type { LetterData, LetterTemplate, PolaroidPhoto } from '../types/letter';

export interface OrnamentSlot {
  id: string;
  xPercent: number;
  yPercent: number;
  label: string;
}

export const TREE_ORNAMENT_SLOTS: OrnamentSlot[] = [
  { id: 'slot-1', xPercent: 50, yPercent: 31, label: 'Top Crown' },
  { id: 'slot-2', xPercent: 37, yPercent: 46, label: 'Upper Left' },
  { id: 'slot-3', xPercent: 63, yPercent: 46, label: 'Upper Right' },
  { id: 'slot-4', xPercent: 30, yPercent: 64, label: 'Lower Left' },
  { id: 'slot-5', xPercent: 50, yPercent: 61, label: 'Center Heart' },
  { id: 'slot-6', xPercent: 70, yPercent: 64, label: 'Lower Right' },
];

/**
 * Returns balanced ornament slot positions for 1 to 6 photos so the tree
 * always looks symmetrical regardless of how many memories were attached.
 */
export function getBalancedSlotsForCount(count: number): OrnamentSlot[] {
  if (count <= 1) return [TREE_ORNAMENT_SLOTS[4]]; // Center Heart
  if (count === 2) return [TREE_ORNAMENT_SLOTS[1], TREE_ORNAMENT_SLOTS[2]];
  if (count === 3) {
    return [TREE_ORNAMENT_SLOTS[0], TREE_ORNAMENT_SLOTS[3], TREE_ORNAMENT_SLOTS[5]];
  }
  if (count === 4) {
    return [
      TREE_ORNAMENT_SLOTS[1],
      TREE_ORNAMENT_SLOTS[2],
      TREE_ORNAMENT_SLOTS[3],
      TREE_ORNAMENT_SLOTS[5],
    ];
  }
  if (count === 5) {
    return [
      TREE_ORNAMENT_SLOTS[0],
      TREE_ORNAMENT_SLOTS[1],
      TREE_ORNAMENT_SLOTS[2],
      TREE_ORNAMENT_SLOTS[3],
      TREE_ORNAMENT_SLOTS[5],
    ];
  }
  return TREE_ORNAMENT_SLOTS;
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

export async function exportDecoratedTreePng(
  letter: LetterData,
  template: LetterTemplate,
  placements: Record<string, PolaroidPhoto>,
): Promise<void> {
  const width = 1200;
  const height = 1480;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background night sky
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, '#0C211B');
  bg.addColorStop(0.7, template.palette.primary);
  bg.addColorStop(1, '#122E26');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Double gold border
  ctx.strokeStyle = 'rgba(216, 185, 120, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, width - 84, height - 84);

  // Header
  ctx.fillStyle = '#D8B978';
  ctx.font = '600 18px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`✦ ${template.postmark} ✦`, width / 2, 108);

  ctx.fillStyle = '#FAF3EA';
  ctx.font = 'italic 600 52px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`Cây Thông Kỷ Niệm Của ${letter.recipientName}`, width / 2, 168);

  // Snowy ground hill
  ctx.fillStyle = '#F5ECE0';
  ctx.beginPath();
  ctx.moveTo(42, 1180);
  ctx.quadraticCurveTo(width / 2, 1090, width - 42, 1180);
  ctx.lineTo(width - 42, height - 42);
  ctx.lineTo(42, height - 42);
  ctx.closePath();
  ctx.fill();

  // Tree trunk
  ctx.fillStyle = '#4A2F21';
  ctx.fillRect(width / 2 - 38, 1080, 76, 110);

  // Tree tiers
  const drawTier = (topY: number, baseY: number, halfW: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(width / 2, topY);
    ctx.lineTo(width / 2 - halfW, baseY);
    ctx.lineTo(width / 2 + halfW, baseY);
    ctx.closePath();
    ctx.fill();
  };

  drawTier(250, 520, 170, '#183F33');
  drawTier(410, 730, 250, '#14372D');
  drawTier(580, 930, 320, '#102F26');
  drawTier(760, 1105, 385, '#0D261F');

  // Star at top
  ctx.fillStyle = '#D8B978';
  ctx.beginPath();
  const starX = width / 2;
  const starY = 232;
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 === 0 ? 34 : 15;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const x = starX + Math.cos(angle) * r;
    const y = starY + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();

  // Fairy lights
  const lightCoords = [
    [545, 380], [655, 395], [470, 550], [600, 525], [735, 560],
    [400, 740], [540, 710], [670, 725], [810, 755],
    [335, 955], [485, 920], [620, 945], [755, 925], [875, 975],
  ];
  lightCoords.forEach(([lx, ly], idx) => {
    ctx.beginPath();
    ctx.arc(lx, ly, 8, 0, Math.PI * 2);
    ctx.fillStyle = idx % 3 === 0 ? '#FFE7A0' : idx % 3 === 1 ? '#D8B978' : '#A93F55';
    ctx.fill();
  });

  // Hung Photo Ornaments
  for (const slot of TREE_ORNAMENT_SLOTS) {
    const photo = placements[slot.id];
    if (!photo) continue;

    const cx = (slot.xPercent / 100) * width;
    const cy = 200 + (slot.yPercent / 100) * 960;
    const radius = 64;

    // Hanging ribbon
    ctx.strokeStyle = '#D8B978';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy - radius - 18);
    ctx.lineTo(cx, cy - radius);
    ctx.stroke();

    const img = await loadImage(photo.url);

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = '#FAF3EA';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#D8B978';
    ctx.stroke();
    ctx.clip();

    if (img) {
      const side = radius * 2;
      ctx.drawImage(img, cx - radius, cy - radius, side, side);
    }
    ctx.restore();
  }

  // Footer
  ctx.fillStyle = '#102D25';
  ctx.font = 'italic 600 32px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`Gửi tặng đầy ấm áp từ ${letter.senderName}`, width / 2, 1320);

  ctx.fillStyle = 'rgba(16, 45, 37, 0.6)';
  ctx.font = '600 15px Inter, sans-serif';
  ctx.fillText('DEAR SANTA · MỘT LÁ THƯ NHỎ, GÓI TRỌN YÊU THƯƠNG.', width / 2, 1375);

  const link = document.createElement('a');
  const safeName = (letter.recipientName || 'friend')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');
  link.download = `dear-santa-tree-${safeName}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
