export type TemplateId = 'evergreen-post' | 'a-very-merry-letter' | 'first-snow';

export type SealColor = 'burgundy' | 'gold' | 'forest';

export type StampEmblem = 'tree' | 'snowflake' | 'star';

export type MusicTrackId = 'silent-night' | 'winter-chimes' | 'none';

export type StorageMode = 'cloud' | 'local';

export interface PolaroidPhoto {
  id: string;
  url: string;
  caption?: string;
}

export interface LetterTemplate {
  id: TemplateId;
  name: string;
  subtitle: string;
  description: string;
  badge: string;
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    paper: string;
    ink: string;
  };
  cardKicker: string;
  cardHeadline: string;
  sampleSalutation: string;
  sampleExcerpt: string;
  sampleSignOff: string;
  postmark: string;
}

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  targetYear: number;
  isChristmasDay: boolean;
}

export interface LetterData {
  id: string;
  slug: string;
  title: string;
  templateId: TemplateId;
  sealColor: SealColor;
  stampEmblem: StampEmblem;
  recipientName: string;
  salutation: string;
  message: string;
  senderName: string;
  signOff: string;
  polaroidPhotos?: PolaroidPhoto[];
  polaroidImage?: string;
  polaroidCaption?: string;
  musicTrack: MusicTrackId;
  snowfallEnabled: boolean;
  createdAt: string;
  reaction?: string;
  replyNote?: string;
  viewCount?: number;
  storageMode?: StorageMode;
}

export type CreateLetterDraft = Omit<
  LetterData,
  | 'id'
  | 'slug'
  | 'title'
  | 'createdAt'
  | 'reaction'
  | 'replyNote'
  | 'viewCount'
  | 'storageMode'
>;

export interface InspirationPrompt {
  id: string;
  audience: string;
  salutation: string;
  message: string;
  signOff: string;
}
