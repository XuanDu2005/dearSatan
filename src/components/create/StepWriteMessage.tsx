import { useState, type ChangeEvent } from 'react';
import { Camera, Plus, Sparkles, Trash2 } from 'lucide-react';
import { INSPIRATION_PROMPTS } from '../../services/templates';
import { compressImageToDataUrl } from '../../services/letterStorage';
import type { PolaroidPhoto } from '../../types/letter';

const MAX_POLAROIDS = 6;

interface StepWriteMessageProps {
  recipientName: string;
  salutation: string;
  message: string;
  senderName: string;
  signOff: string;
  polaroidPhotos: PolaroidPhoto[];
  onChange: (fields: {
    recipientName?: string;
    salutation?: string;
    message?: string;
    senderName?: string;
    signOff?: string;
    polaroidPhotos?: PolaroidPhoto[];
  }) => void;
}

export function StepWriteMessage({
  recipientName,
  salutation,
  message,
  senderName,
  signOff,
  polaroidPhotos,
  onChange,
}: StepWriteMessageProps) {
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  const handlePhotoUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const fileList = event.target.files;
    if (!fileList || fileList.length === 0) return;

    const remainingSlots = MAX_POLAROIDS - polaroidPhotos.length;
    if (remainingSlots <= 0) {
      setUploadError(`Bạn có thể đính kèm tối đa ${MAX_POLAROIDS} ảnh Polaroid.`);
      event.target.value = '';
      return;
    }

    const files = Array.from(fileList).slice(0, remainingSlots);
    const skippedCount = fileList.length - files.length;

    setUploadError(null);
    setIsProcessingImage(true);

    try {
      const compressedUrls = await Promise.all(
        files.map((file) => compressImageToDataUrl(file)),
      );

      const newItems: PolaroidPhoto[] = compressedUrls.map((url, idx) => ({
        id: `photo-${Date.now()}-${idx}`,
        url,
        caption: '',
      }));

      onChange({ polaroidPhotos: [...polaroidPhotos, ...newItems] });

      if (skippedCount > 0) {
        setUploadError(
          `Đã thêm ${files.length} ảnh. Giới hạn tối đa là ${MAX_POLAROIDS} ảnh cho mỗi lá thư.`,
        );
      }
    } catch {
      setUploadError('Không thể xử lý một hoặc nhiều ảnh. Vui lòng thử ảnh khác.');
    } finally {
      setIsProcessingImage(false);
      event.target.value = '';
    }
  };

  const handleUpdateCaption = (id: string, caption: string) => {
    onChange({
      polaroidPhotos: polaroidPhotos.map((photo) =>
        photo.id === id ? { ...photo, caption } : photo,
      ),
    });
  };

  const handleRemovePhoto = (id: string) => {
    setUploadError(null);
    onChange({
      polaroidPhotos: polaroidPhotos.filter((photo) => photo.id !== id),
    });
  };

  const canAddMore = polaroidPhotos.length < MAX_POLAROIDS;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl font-medium text-forest">
          Viết lá thư Giáng sinh của bạn
        </h2>
        <p className="mt-1 text-sm text-forest/65">
          Hãy viết thật tự nhiên—chỉ vài dòng chân thành cũng đủ trở thành món quà khó quên.
        </p>
      </div>

      {/* Inspiration Prompts */}
      <div className="rounded-md border border-gold/45 bg-cream p-4">
        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Bí ý tưởng? Chọn nhanh một gợi ý:
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {INSPIRATION_PROMPTS.map((prompt) => (
            <button
              key={prompt.id}
              type="button"
              onClick={() =>
                onChange({
                  salutation: prompt.salutation,
                  message: prompt.message,
                  signOff: prompt.signOff,
                })
              }
              className="cursor-pointer rounded border border-forest/15 bg-cream-soft px-3 py-1.5 text-xs font-medium text-forest transition-colors hover:border-burgundy hover:text-burgundy"
            >
              {prompt.audience}
            </button>
          ))}
        </div>
      </div>

      {/* Recipient & Salutation */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="recipientName"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest/75"
          >
            Tên người nhận *
          </label>
          <input
            id="recipientName"
            type="text"
            value={recipientName}
            onChange={(e) => onChange({ recipientName: e.target.value })}
            placeholder="Ví dụ: Minh Anh"
            maxLength={50}
            className="mt-1.5 w-full rounded border border-forest/20 bg-cream-soft px-3.5 py-2.5 text-sm text-forest placeholder:text-forest/35 focus:border-burgundy focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="salutation"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest/75"
          >
            Lời chào mở đầu
          </label>
          <input
            id="salutation"
            type="text"
            value={salutation}
            onChange={(e) => onChange({ salutation: e.target.value })}
            placeholder="Ví dụ: Thương gửi Minh Anh,"
            maxLength={60}
            className="mt-1.5 w-full rounded border border-forest/20 bg-cream-soft px-3.5 py-2.5 text-sm text-forest placeholder:text-forest/35 focus:border-burgundy focus:outline-none"
          />
        </div>
      </div>

      {/* Message Body */}
      <div>
        <div className="flex items-center justify-between">
          <label
            htmlFor="letterMessage"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest/75"
          >
            Nội dung lá thư *
          </label>
          <span className="text-[11px] text-forest/50">
            {message.length}/1500
          </span>
        </div>
        <textarea
          id="letterMessage"
          rows={6}
          value={message}
          onChange={(e) => onChange({ message: e.target.value })}
          maxLength={1500}
          placeholder="Kể lại một kỷ niệm đẹp trong năm qua, điều bạn biết ơn ở họ, hoặc một lời chúc ấm áp cho mùa đông này..."
          className="mt-1.5 w-full resize-y rounded border border-forest/20 bg-cream-soft px-3.5 py-3 text-sm leading-relaxed text-forest placeholder:text-forest/35 focus:border-burgundy focus:outline-none"
        />
      </div>

      {/* Sign-off & Sender */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="signOff"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest/75"
          >
            Lời kết thư
          </label>
          <input
            id="signOff"
            type="text"
            value={signOff}
            onChange={(e) => onChange({ signOff: e.target.value })}
            placeholder="Ví dụ: Thương mến"
            maxLength={50}
            className="mt-1.5 w-full rounded border border-forest/20 bg-cream-soft px-3.5 py-2.5 text-sm text-forest placeholder:text-forest/35 focus:border-burgundy focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="senderName"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest/75"
          >
            Tên của bạn *
          </label>
          <input
            id="senderName"
            type="text"
            value={senderName}
            onChange={(e) => onChange({ senderName: e.target.value })}
            placeholder="Ví dụ: Hoàng Nam"
            maxLength={50}
            className="mt-1.5 w-full rounded border border-forest/20 bg-cream-soft px-3.5 py-2.5 text-sm text-forest placeholder:text-forest/35 focus:border-burgundy focus:outline-none"
          />
        </div>
      </div>

      {/* Multiple Polaroid Attachments */}
      <div className="border-t border-forest/10 pt-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="flex items-center gap-2.5">
              <h3 className="font-serif text-xl font-medium text-forest">
                Thêm ảnh kỷ niệm Polaroid (tùy chọn)
              </h3>
              <span className="rounded-full border border-forest/15 bg-cream px-2.5 py-0.5 text-[11px] font-medium text-forest/70">
                {polaroidPhotos.length}/{MAX_POLAROIDS}
              </span>
            </div>
            <p className="mt-1 text-xs text-forest/65">
              Chọn 1 hoặc nhiều ảnh—chúng sẽ xuất hiện trong thư và tự động được treo lên cây thông Noel!
            </p>
          </div>

          <label
            className={`inline-flex items-center gap-2 rounded border px-4 py-2 text-xs font-medium transition-colors ${
              canAddMore
                ? 'cursor-pointer border-forest/25 bg-cream text-forest hover:border-burgundy hover:text-burgundy'
                : 'cursor-not-allowed border-forest/10 bg-cream/50 text-forest/40'
            }`}
          >
            {polaroidPhotos.length > 0 ? (
              <Plus className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Camera className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {isProcessingImage
                ? 'Đang xử lý...'
                : polaroidPhotos.length > 0
                  ? 'Thêm Ảnh Nữa'
                  : 'Tải Ảnh Lên'}
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={!canAddMore || isProcessingImage}
              onChange={handlePhotoUpload}
              className="sr-only"
            />
          </label>
        </div>

        {uploadError && (
          <p className="mt-2.5 text-xs font-medium text-burgundy">
            {uploadError}
          </p>
        )}

        {polaroidPhotos.length > 0 && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {polaroidPhotos.map((photo, index) => (
              <div
                key={photo.id}
                className="group flex flex-col justify-between rounded-md border border-forest/12 bg-cream p-3.5 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-forest/50">
                    <span>Kỷ niệm #{index + 1}</span>
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(photo.id)}
                      aria-label={`Xóa ảnh kỷ niệm ${index + 1}`}
                      className="inline-flex cursor-pointer items-center gap-1 text-burgundy/80 transition-colors hover:text-burgundy"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Xóa
                    </button>
                  </div>

                  <div className="mx-auto mt-2.5 w-full max-w-[190px] -rotate-1 rounded-xs border border-forest/15 bg-white p-2 pb-4 shadow-sm transition-transform group-hover:rotate-0">
                    <img
                      src={photo.url}
                      alt={photo.caption || `Ảnh Polaroid kỷ niệm ${index + 1}`}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </div>

                <div className="mt-3">
                  <label htmlFor={`caption-${photo.id}`} className="sr-only">
                    Chú thích cho ảnh kỷ niệm {index + 1}
                  </label>
                  <input
                    id={`caption-${photo.id}`}
                    type="text"
                    value={photo.caption ?? ''}
                    onChange={(e) => handleUpdateCaption(photo.id, e.target.value)}
                    placeholder="Viết chú thích ngắn..."
                    maxLength={65}
                    className="w-full rounded border border-forest/15 bg-cream-soft px-2.5 py-1.5 text-xs text-forest placeholder:text-forest/35 focus:border-burgundy focus:outline-none"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
