import { useEffect, useState } from 'react';
import { Music, Snowflake, Volume2, VolumeX } from 'lucide-react';
import { LETTER_TEMPLATES, MUSIC_TRACKS } from '../../services/templates';
import { christmasAudio } from '../../services/christmasAudio';
import type { CreateLetterDraft, MusicTrackId } from '../../types/letter';
import { WaxSealBadge } from '../common/WaxSealBadge';

interface StepAmbiencePreviewProps {
  draft: CreateLetterDraft;
  onSelectMusic: (track: MusicTrackId) => void;
  onToggleSnow: (enabled: boolean) => void;
}

export function StepAmbiencePreview({
  draft,
  onSelectMusic,
  onToggleSnow,
}: StepAmbiencePreviewProps) {
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const template =
    LETTER_TEMPLATES.find((t) => t.id === draft.templateId) ??
    LETTER_TEMPLATES[0];

  const photos = draft.polaroidPhotos ?? [];

  useEffect(() => {
    return () => {
      christmasAudio.stop();
    };
  }, []);

  const handleToggleAudioTest = () => {
    if (previewPlaying) {
      christmasAudio.stop();
      setPreviewPlaying(false);
    } else if (draft.musicTrack !== 'none') {
      christmasAudio.start(draft.musicTrack);
      setPreviewPlaying(true);
    }
  };

  const handleTrackChange = (track: MusicTrackId) => {
    onSelectMusic(track);
    if (track === 'none') {
      christmasAudio.stop();
      setPreviewPlaying(false);
    } else if (previewPlaying) {
      christmasAudio.start(track);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-serif text-2xl font-medium text-forest">
          Chọn không khí mùa đông
        </h2>
        <p className="mt-1 text-sm text-forest/65">
          Chọn bản nhạc nền và hiệu ứng tuyết rơi sẽ đón chào người nhận khi họ bóc dấu sáp.
        </p>
      </div>

      {/* Music Selection */}
      <div>
        <div className="flex items-center justify-between gap-4">
          <h3 className="inline-flex items-center gap-2 font-serif text-xl font-medium text-forest">
            <Music className="h-4 w-4 text-burgundy" aria-hidden="true" />
            Nhạc nền mở thư
          </h3>
          {draft.musicTrack !== 'none' && (
            <button
              type="button"
              onClick={handleToggleAudioTest}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-forest/20 bg-cream px-3 py-1.5 text-xs font-medium text-forest transition-colors hover:border-burgundy hover:text-burgundy"
            >
              {previewPlaying ? (
                <>
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                  Dừng nhạc
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Nghe thử
                </>
              )}
            </button>
          )}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {MUSIC_TRACKS.map((track) => {
            const active = draft.musicTrack === track.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => handleTrackChange(track.id)}
                className={`cursor-pointer rounded-md border p-4 text-left transition-all ${
                  active
                    ? 'border-burgundy bg-cream-soft ring-2 ring-burgundy/20'
                    : 'border-forest/12 bg-cream hover:border-gold'
                }`}
              >
                <p className="text-sm font-semibold text-forest">{track.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-forest/65">
                  {track.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Snowfall Toggle */}
      <div className="flex items-center justify-between rounded-md border border-forest/12 bg-cream p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-winter-blue/12 text-winter-blue">
            <Snowflake className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-forest">
              Hiệu ứng tuyết rơi dịu nhẹ
            </p>
            <p className="text-xs text-forest/65">
              Những bông tuyết rơi nhẹ phía sau phong bì và lá thư.
            </p>
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={draft.snowfallEnabled}
          onClick={() => onToggleSnow(!draft.snowfallEnabled)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
            draft.snowfallEnabled ? 'bg-forest' : 'bg-forest/25'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-cream transition-transform ${
              draft.snowfallEnabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {/* Final Mini Stationery Preview */}
      <div className="rounded-md border border-gold/50 bg-cream p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
          Sẵn Sàng Niêm Phong — Xem Trước
        </p>

        <div
          className="mt-3 rounded-md border p-5 shadow-md"
          style={{
            backgroundColor: template.palette.paper,
            borderColor: template.palette.secondary,
            color: template.palette.ink,
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] opacity-65">
                {template.postmark} · GỬI {draft.recipientName || 'NGƯỜI NHẬN'}
              </p>
              <p className="mt-2 font-serif text-2xl font-medium italic">
                {draft.salutation || `Thân gửi ${draft.recipientName || 'Bạn'},`}
              </p>
            </div>
            <WaxSealBadge
              sealColor={draft.sealColor}
              stampEmblem={draft.stampEmblem}
              size="sm"
            />
          </div>

          <p className="mt-3 line-clamp-4 whitespace-pre-line text-sm leading-relaxed opacity-85">
            {draft.message}
          </p>

          {photos.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  className="w-16 rounded-xs border border-black/10 bg-white p-1 pb-2.5 shadow-xs"
                >
                  <img
                    src={photo.url}
                    alt={photo.caption || `Ảnh Polaroid ${idx + 1}`}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              ))}
              <span className="text-xs italic opacity-75">
                + {photos.length} ảnh kỷ niệm Polaroid
              </span>
            </div>
          )}

          <p className="mt-4 font-serif text-lg italic">
            {draft.signOff || 'Thương mến'}, {draft.senderName || 'Bạn'}
          </p>
        </div>
      </div>
    </div>
  );
}
