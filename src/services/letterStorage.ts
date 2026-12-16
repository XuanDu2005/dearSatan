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
import { supabase } from './supabaseClient';

interface SupabaseLetterRow {
  id: string;
  slug: string;
  title: string;
  template: string;
  seal_color: string;
  stamp_emblem: string;
  receiver_name: string;
  salutation: string;
  message: string;
  sender_name: string;
  sign_off: string;
  image_url: string | null;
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

interface SupabaseResponseRow {
  reaction: string | null;
  reply_note: string | null;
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
    slug: 'sample',
    title: `Lá thư Giáng sinh gửi Minh Anh`,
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

function mapRowToLetter(row: SupabaseLetterRow): LetterData {
  const photos = normalizePolaroids({
    polaroidPhotos: row.polaroid_photos,
    polaroidImage: row.polaroid_url,
    polaroidCaption: row.polaroid_caption,
  });

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    templateId: row.template as TemplateId,
    sealColor: row.seal_color as SealColor,
    stampEmblem: row.stamp_emblem as StampEmblem,
    recipientName: row.receiver_name,
    salutation: row.salutation,
    message: row.message,
    senderName: row.sender_name,
    signOff: row.sign_off,
    polaroidPhotos: photos,
    polaroidImage: row.image_url ?? photos[0]?.url,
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
  if (!supabase) {
    throw new Error(
      'Không thể lưu thư vì ứng dụng chưa được kết nối Supabase. Vui lòng thử lại sau.',
    );
  }

  const id = crypto.randomUUID();
  const slug = crypto.randomUUID().replace(/-/g, '').slice(0, 24);
  const inputPhotos = normalizePolaroids({
    polaroidPhotos: draft.polaroidPhotos,
    polaroidImage: draft.polaroidImage,
    polaroidCaption: draft.polaroidCaption,
  });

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
      slug,
      title: `Lá thư Giáng sinh gửi ${draft.recipientName}`,
      template: draft.templateId,
      seal_color: draft.sealColor,
      stamp_emblem: draft.stampEmblem,
      receiver_name: draft.recipientName,
      salutation: draft.salutation,
      message: draft.message,
      sender_name: draft.senderName,
      sign_off: draft.signOff,
      image_url: uploadedPhotos[0]?.url ?? null,
      polaroid_url: uploadedPhotos[0]?.url ?? null,
      polaroid_caption: uploadedPhotos[0]?.caption ?? null,
      polaroid_photos: uploadedPhotos,
      music_track: draft.musicTrack,
      snowfall_enabled: draft.snowfallEnabled,
      is_shared: true,
    })
    .select()
    .single();

  if (error || !data) {
    throw new Error(
      error?.message || 'Không thể lưu thư vào cơ sở dữ liệu.',
    );
  }

  return mapRowToLetter(data as SupabaseLetterRow);
}

export async function getLetterBySlug(
  slug: string,
  templateOverride?: TemplateId | null,
  options?: { trackView?: boolean },
): Promise<LetterData | null> {
  if (slug === 'sample') {
    return getSampleLetter(templateOverride);
  }

  if (!supabase) {
    throw new Error(
      'Không thể tải thư vì ứng dụng chưa được kết nối Supabase.',
    );
  }

  const { data, error } = await supabase
    .from('letters')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    throw new Error(`Không thể tải thư: ${error.message}`);
  }
  if (!data) return null;

  const letter = mapRowToLetter(data as SupabaseLetterRow);
  if (options?.trackView) {
    const { data: viewCount, error: viewError } = await supabase.rpc(
      'increment_letter_view',
      { p_letter_id: letter.id },
    );
    if (viewError) {
      throw new Error(`Không thể ghi nhận lượt mở thư: ${viewError.message}`);
    }
    if (typeof viewCount === 'number') letter.viewCount = viewCount;
  }

  const [{ data: reaction, error: reactionError }, { data: reply, error: replyError }] =
    await Promise.all([
      supabase
        .from('letter_responses')
        .select('reaction')
        .eq('letter_id', letter.id)
        .not('reaction', 'is', null)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase
        .from('letter_responses')
        .select('reply_note')
        .eq('letter_id', letter.id)
        .not('reply_note', 'is', null)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle(),
    ]);

  if (reactionError || replyError) {
    throw new Error(
      `Không thể tải phản hồi của thư: ${reactionError?.message ?? replyError?.message}`,
    );
  }

  letter.reaction = (reaction as SupabaseResponseRow | null)?.reaction ?? undefined;
  letter.replyNote = (reply as SupabaseResponseRow | null)?.reply_note ?? undefined;
  return letter;
}

export async function saveRecipientReply(
  letter: LetterData,
  payload: { reaction?: string; replyNote?: string },
): Promise<LetterData | null> {
  if (letter.slug === 'sample') {
    return {
      ...letter,
      reaction: payload.reaction,
      replyNote: payload.replyNote,
    };
  }

  if (!supabase) {
    throw new Error('Không thể lưu phản hồi vì chưa kết nối Supabase.');
  }

  const { error } = await supabase.from('letter_responses').insert({
    letter_id: letter.id,
    reaction: payload.reaction ?? null,
    reply_note: payload.replyNote ?? null,
  });

  if (error) {
    throw new Error(`Không thể lưu phản hồi: ${error.message}`);
  }

  return {
    ...letter,
    reaction: payload.reaction ?? letter.reaction,
    replyNote: payload.replyNote ?? letter.replyNote,
  };
}

/**
 * Compresses an uploaded photo into a lightweight JPEG data URL before saving
 * to Supabase Storage.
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
