import type {
  CreateLetterDraft,
  LetterData,
  MusicTrackId,
  PolaroidPhoto,
  SealColor,
  StampEmblem,
  TemplateId,
} from '../types/letter';
import { LETTER_TEMPLATES } from './templates';
import { isSupabaseConfigured, supabase } from './supabaseClient';

const STORAGE_KEY = 'dear_santa_letters_v1';

interface SupabaseLetterRow {
  id: string;
  template_id: string;
  seal_color: string;
  stamp_emblem: string;
  recipient_name: string;
  salutation: string;
  message: string;
  sender_name: string;
  sign_off: string;
  polaroid_url: string | null;
  polaroid_caption: string | null;
  polaroid_photos?: PolaroidPhoto[] | null;
  music_track: string;
  snowfall_enabled: boolean;
  reaction: string | null;
  reply_note: string | null;
  view_count: number;
  created_at: string;
}

const SAMPLE_POLAROID_1 = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320">
  <defs>
    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#193A32"/>
      <stop offset="100%" stop-color="#34505A"/>
    </linearGradient>
  </defs>
  <rect width="400" height="320" fill="url(#g1)"/>
  <circle cx="310" cy="70" r="24" fill="#FAF3EA" opacity="0.9"/>
  <circle cx="90" cy="60" r="2" fill="#D8B978"/>
  <circle cx="160" cy="90" r="2.2" fill="#FAF3EA" opacity="0.8"/>
  <circle cx="240" cy="52" r="1.8" fill="#D8B978"/>
  <path d="M0 245 Q120 215 240 240 T400 230 L400 320 L0 320 Z" fill="#FAF3EA"/>
  <path d="M120 245 L165 130 L210 245 Z" fill="#102D25"/>
  <path d="M165 130 L147 175 Q165 182 183 175 Z" fill="#FAF3EA" opacity="0.85"/>
  <path d="M210 250 L248 155 L286 250 Z" fill="#163C32"/>
  <circle cx="165" cy="126" r="5" fill="#D8B978"/>
</svg>
`)}`;

const SAMPLE_POLAROID_2 = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320">
  <defs>
    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5B2330"/>
      <stop offset="100%" stop-color="#2D151B"/>
    </linearGradient>
  </defs>
  <rect width="400" height="320" fill="url(#g2)"/>
  <circle cx="200" cy="145" r="78" fill="#D8B978" opacity="0.18"/>
  <rect x="135" y="190" width="130" height="70" rx="4" fill="#102D25"/>
  <rect x="155" y="128" width="90" height="72" rx="6" fill="#FAF3EA"/>
  <path d="M175 128 C175 100 185 88 188 78 M205 128 C205 98 216 86 218 74" stroke="#D8B978" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="105" cy="80" r="3" fill="#D8B978"/>
  <circle cx="298" cy="96" r="2.5" fill="#FAF3EA"/>
  <circle cx="320" cy="160" r="2" fill="#D8B978"/>
</svg>
`)}`;

export function normalizePolaroids(letter: {
  polaroidPhotos?: PolaroidPhoto[] | null;
  polaroidImage?: string | null;
  polaroidCaption?: string | null;
}): PolaroidPhoto[] {
  if (Array.isArray(letter.polaroidPhotos) && letter.polaroidPhotos.length > 0) {
    return letter.polaroidPhotos.filter((item) => Boolean(item && item.url));
  }
  if (letter.polaroidImage) {
    return [
      {
        id: 'legacy-1',
        url: letter.polaroidImage,
        caption: letter.polaroidCaption ?? undefined,
      },
    ];
  }
  return [];
}

export function getSampleLetter(templateOverride?: TemplateId | null): LetterData {
  const template =
    LETTER_TEMPLATES.find((item) => item.id === templateOverride) ??
    LETTER_TEMPLATES[0];

  const samplePhotos: PolaroidPhoto[] = [
    {
      id: 'sample-1',
      url: SAMPLE_POLAROID_1,
      caption: 'Đêm tuyết rơi · Tháng 12',
    },
    {
      id: 'sample-2',
      url: SAMPLE_POLAROID_2,
      caption: 'Ly cacao ấm bên cây thông',
    },
  ];

  return {
    id: 'sample',
    templateId: template.id,
    sealColor: 'burgundy',
    stampEmblem: 'tree',
    recipientName: 'Minh Anh',
    salutation: template.sampleSalutation,
    message: `${template.sampleExcerpt}\n\nCảm ơn bạn vì đã khiến năm nay trở nên dịu dàng, rực rỡ và đáng nhớ hơn rất nhiều. Bất cứ khi nào tháng 12 se lạnh ùa về, mong lá thư nhỏ này sẽ nhắc bạn rằng bạn luôn được trân quý.`,
    senderName: 'Hoàng Nam',
    signOff: template.sampleSignOff,
    polaroidPhotos: samplePhotos,
    polaroidImage: samplePhotos[0].url,
    polaroidCaption: samplePhotos[0].caption,
    musicTrack: 'silent-night',
    snowfallEnabled: true,
    createdAt: new Date().toISOString(),
    viewCount: 1,
    storageMode: 'local',
  };
}

function readAllLocalLetters(): Record<string, LetterData> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, LetterData>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeAllLocalLetters(letters: Record<string, LetterData>): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(letters));
  } catch {
    // Ignore quota errors in local cache
  }
}

function generateShortId(): string {
  const alphabet = 'abcdefghjkmnpqrstuvwxyz23456789';
  let result = '';
  for (let i = 0; i < 7; i += 1) {
    result += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return result;
}

function mapRowToLetter(row: SupabaseLetterRow): LetterData {
  const photos = normalizePolaroids({
    polaroidPhotos: row.polaroid_photos,
    polaroidImage: row.polaroid_url,
    polaroidCaption: row.polaroid_caption,
  });

  return {
    id: row.id,
    templateId: row.template_id as TemplateId,
    sealColor: row.seal_color as SealColor,
    stampEmblem: row.stamp_emblem as StampEmblem,
    recipientName: row.recipient_name,
    salutation: row.salutation,
    message: row.message,
    senderName: row.sender_name,
    signOff: row.sign_off,
    polaroidPhotos: photos,
    polaroidImage: photos[0]?.url,
    polaroidCaption: photos[0]?.caption,
    musicTrack: row.music_track as MusicTrackId,
    snowfallEnabled: row.snowfall_enabled,
    reaction: row.reaction ?? undefined,
    replyNote: row.reply_note ?? undefined,
    viewCount: row.view_count,
    createdAt: row.created_at,
    storageMode: 'cloud',
  };
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(',');
  const mimeMatch = header.match(/data:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

async function uploadPolaroidToSupabase(
  letterId: string,
  index: number,
  dataUrl: string,
): Promise<string> {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const blob = dataUrlToBlob(dataUrl);
  const filePath = `letters/${letterId}-${index + 1}.jpg`;

  const { error: uploadError } = await supabase.storage
    .from('polaroids')
    .upload(filePath, blob, {
      contentType: 'image/jpeg',
      upsert: true,
    });

  if (uploadError) {
    throw new Error(`Failed to upload Polaroid photo: ${uploadError.message}`);
  }

  const { data } = supabase.storage.from('polaroids').getPublicUrl(filePath);
  return data.publicUrl;
}

export async function saveLetter(draft: CreateLetterDraft): Promise<LetterData> {
  const allLocal = readAllLocalLetters();
  let id = generateShortId();
  while (allLocal[id] || id === 'sample') {
    id = generateShortId();
  }

  const inputPhotos = normalizePolaroids({
    polaroidPhotos: draft.polaroidPhotos,
    polaroidImage: draft.polaroidImage,
    polaroidCaption: draft.polaroidCaption,
  });

  if (isSupabaseConfigured() && supabase) {
    const uploadedPhotos: PolaroidPhoto[] = [];

    for (let i = 0; i < inputPhotos.length; i += 1) {
      const photo = inputPhotos[i];
      const url = photo.url.startsWith('data:')
        ? await uploadPolaroidToSupabase(id, i, photo.url)
        : photo.url;

      uploadedPhotos.push({
        id: photo.id,
        url,
        caption: photo.caption?.trim() || undefined,
      });
    }

    const { data, error } = await supabase
      .from('letters')
      .insert({
        id,
        template_id: draft.templateId,
        seal_color: draft.sealColor,
        stamp_emblem: draft.stampEmblem,
        recipient_name: draft.recipientName,
        salutation: draft.salutation,
        message: draft.message,
        sender_name: draft.senderName,
        sign_off: draft.signOff,
        polaroid_url: uploadedPhotos[0]?.url ?? null,
        polaroid_caption: uploadedPhotos[0]?.caption ?? null,
        polaroid_photos: uploadedPhotos,
        music_track: draft.musicTrack,
        snowfall_enabled: draft.snowfallEnabled,
      })
      .select()
      .single();

    if (error || !data) {
      throw new Error(
        error?.message || 'Unable to save letter to Supabase.',
      );
    }

    const cloudRecord = mapRowToLetter(data as SupabaseLetterRow);
    allLocal[id] = cloudRecord;
    writeAllLocalLetters(allLocal);
    return cloudRecord;
  }

  const cleanedPhotos = inputPhotos.map((p) => ({
    ...p,
    caption: p.caption?.trim() || undefined,
  }));

  const localRecord: LetterData = {
    ...draft,
    polaroidPhotos: cleanedPhotos,
    polaroidImage: cleanedPhotos[0]?.url,
    polaroidCaption: cleanedPhotos[0]?.caption,
    id,
    createdAt: new Date().toISOString(),
    viewCount: 0,
    storageMode: 'local',
  };

  allLocal[id] = localRecord;
  writeAllLocalLetters(allLocal);
  return localRecord;
}

export async function getLetterById(
  id: string,
  templateOverride?: TemplateId | null,
  options?: { trackView?: boolean },
): Promise<LetterData | null> {
  if (id === 'sample') {
    return getSampleLetter(templateOverride);
  }

  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase
      .from('letters')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (!error && data) {
      const letter = mapRowToLetter(data as SupabaseLetterRow);

      if (options?.trackView) {
        const { data: incrementedCount } = await supabase.rpc(
          'increment_letter_view',
          { letter_id: id },
        );
        if (typeof incrementedCount === 'number') {
          letter.viewCount = incrementedCount;
        }
      }

      return letter;
    }
  }

  const allLocal = readAllLocalLetters();
  const local = allLocal[id];
  if (!local) return null;

  const photos = normalizePolaroids(local);
  const normalizedLocal: LetterData = {
    ...local,
    polaroidPhotos: photos,
    polaroidImage: photos[0]?.url,
    polaroidCaption: photos[0]?.caption,
    storageMode: local.storageMode ?? 'local',
  };

  if (options?.trackView) {
    normalizedLocal.viewCount = (normalizedLocal.viewCount ?? 0) + 1;
    allLocal[id] = normalizedLocal;
    writeAllLocalLetters(allLocal);
  }

  return normalizedLocal;
}

export async function saveRecipientReply(
  id: string,
  payload: { reaction?: string; replyNote?: string },
): Promise<LetterData | null> {
  if (id === 'sample') {
    return {
      ...getSampleLetter(),
      reaction: payload.reaction,
      replyNote: payload.replyNote,
    };
  }

  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase.rpc('submit_letter_reply', {
      letter_id: id,
      new_reaction: payload.reaction ?? null,
      new_reply: payload.replyNote ?? null,
    });

    if (!error && data) {
      return mapRowToLetter(data as SupabaseLetterRow);
    }
  }

  const allLocal = readAllLocalLetters();
  const existing = allLocal[id];
  if (!existing) return null;

  const updated: LetterData = {
    ...existing,
    reaction: payload.reaction ?? existing.reaction,
    replyNote: payload.replyNote ?? existing.replyNote,
  };
  allLocal[id] = updated;
  writeAllLocalLetters(allLocal);
  return updated;
}

/**
 * Compresses an uploaded photo into a lightweight JPEG data URL before saving
 * to Supabase Storage or localStorage.
 */
export function compressImageToDataUrl(
  file: File,
  maxDimension = 880,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image format.'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
