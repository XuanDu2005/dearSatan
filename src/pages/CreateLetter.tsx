import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Cloud, Feather, Loader2 } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { SnowfallOverlay } from '../components/common/SnowfallOverlay';
import { StepIndicator } from '../components/create/StepIndicator';
import { StepStyleSeal } from '../components/create/StepStyleSeal';
import { StepWriteMessage } from '../components/create/StepWriteMessage';
import { StepAmbiencePreview } from '../components/create/StepAmbiencePreview';
import { LETTER_TEMPLATES } from '../services/templates';
import { saveLetter } from '../services/letterStorage';
import { christmasAudio } from '../services/christmasAudio';
import { isSupabaseConfigured } from '../services/supabaseClient';
import { useSnowPreference } from '../hooks/useSnowPreference';
import type { CreateLetterDraft, TemplateId } from '../types/letter';

function resolveInitialTemplate(param: string | null): TemplateId {
  const match = LETTER_TEMPLATES.find((t) => t.id === param);
  return match ? match.id : 'evergreen-post';
}

export function CreateLetter() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const cloudEnabled = isSupabaseConfigured();
  const [snowEnabled] = useSnowPreference();

  const [draft, setDraft] = useState<CreateLetterDraft>(() => ({
    templateId: resolveInitialTemplate(searchParams.get('template')),
    sealColor: 'burgundy',
    stampEmblem: 'tree',
    recipientName: '',
    salutation: '',
    message: '',
    senderName: '',
    signOff: 'Thương mến',
    polaroidPhotos: [],
    musicTrack: 'silent-night',
    snowfallEnabled: true,
  }));

  const handleNext = () => {
    setValidationError(null);

    if (step === 2) {
      if (!draft.recipientName.trim()) {
        setValidationError('Vui lòng nhập tên người nhận.');
        return;
      }
      if (!draft.message.trim()) {
        setValidationError('Vui lòng viết vài dòng nội dung cho lá thư.');
        return;
      }
      if (!draft.senderName.trim()) {
        setValidationError('Vui lòng nhập tên của bạn để người nhận biết ai đã gửi.');
        return;
      }
    }

    setStep((prev) => Math.min(3, prev + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setValidationError(null);
    setStep((prev) => Math.max(1, prev - 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateAndSeal = async () => {
    if (isSubmitting) return;
    setValidationError(null);
    if (
      !draft.recipientName.trim() ||
      !draft.message.trim() ||
      !draft.senderName.trim()
    ) {
      setValidationError('Vui lòng nhập tên người nhận, nội dung và tên người gửi.');
      setStep(2);
      return;
    }
    setIsSubmitting(true);
    christmasAudio.stop();

    const cleanedDraft: CreateLetterDraft = {
      ...draft,
      recipientName: draft.recipientName.trim(),
      salutation:
        draft.salutation.trim() || `Thân gửi ${draft.recipientName.trim()},`,
      message: draft.message.trim(),
      senderName: draft.senderName.trim(),
      signOff: draft.signOff.trim() || 'Thương mến',
      polaroidPhotos: (draft.polaroidPhotos ?? []).map((photo) => ({
        ...photo,
        caption: photo.caption?.trim() || undefined,
      })),
    };

    try {
      const saved = await saveLetter(cleanedDraft);
      navigate(`/success?slug=${encodeURIComponent(saved.slug)}`);
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : 'Không thể lưu lá thư lúc này. Vui lòng thử lại.';
      setValidationError(msg);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-cream text-forest">
      <SnowfallOverlay enabled={snowEnabled} />
      <Navbar />
      <main className="flex-1 pt-24 pb-20 sm:pt-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-medium text-forest/70 transition-colors hover:text-burgundy"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Quay lại Trang chủ
            </Link>

            <div className="flex items-center gap-4">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/12 bg-cream-soft px-3 py-1 text-[11px] font-medium text-forest/70"
                title={
                  cloudEnabled
                    ? 'Đã kết nối Supabase Cloud'
                      : 'Chưa cấu hình Supabase — cần kết nối Cloud để tạo và chia sẻ thư'
                }
              >
                {cloudEnabled ? (
                  <>
                    <Cloud className="h-3 w-3 text-forest" aria-hidden="true" />
                    Cloud Sẵn Sàng
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-3 w-3 text-burgundy" aria-hidden="true" />
                    Cloud Chưa Kết Nối
                  </>
                )}
              </span>

              <Link
                to="/letter/sample"
                className="text-xs font-medium text-burgundy hover:underline"
              >
                Mở thử thư mẫu →
              </Link>
            </div>
          </div>

          <div className="mt-5 mb-8">
            <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              <span aria-hidden="true">✦</span>
              <span>Bàn Viết Thư</span>
            </p>
            <h1 className="mt-1.5 font-serif text-4xl font-medium text-forest sm:text-5xl">
              Soạn Lá Thư Giáng Sinh
            </h1>
          </div>

          <StepIndicator
            currentStep={step}
            onStepClick={(targetStep) => {
              if (isSubmitting) return;
              setValidationError(null);
              setStep(targetStep);
            }}
          />

          <div className="rounded-lg border border-forest/12 bg-cream-soft p-6 shadow-[var(--shadow-card)] sm:p-9">
            {step === 1 && (
              <StepStyleSeal
                templateId={draft.templateId}
                sealColor={draft.sealColor}
                stampEmblem={draft.stampEmblem}
                onSelectTemplate={(id) =>
                  setDraft((prev) => ({ ...prev, templateId: id }))
                }
                onSelectSeal={(color) =>
                  setDraft((prev) => ({ ...prev, sealColor: color }))
                }
                onSelectStamp={(emblem) =>
                  setDraft((prev) => ({ ...prev, stampEmblem: emblem }))
                }
              />
            )}

            {step === 2 && (
              <StepWriteMessage
                recipientName={draft.recipientName}
                salutation={draft.salutation}
                message={draft.message}
                senderName={draft.senderName}
                signOff={draft.signOff}
                polaroidPhotos={draft.polaroidPhotos ?? []}
                onChange={(fields) =>
                  setDraft((prev) => ({ ...prev, ...fields }))
                }
              />
            )}

            {step === 3 && (
              <StepAmbiencePreview
                draft={draft}
                onSelectMusic={(track) =>
                  setDraft((prev) => ({ ...prev, musicTrack: track }))
                }
                onToggleSnow={(enabled) =>
                  setDraft((prev) => ({ ...prev, snowfallEnabled: enabled }))
                }
              />
            )}

            {validationError && (
              <p
                role="alert"
                className="mt-6 rounded border border-burgundy/30 bg-burgundy/8 px-4 py-2.5 text-xs font-medium text-burgundy"
              >
                {validationError}
              </p>
            )}

            {/* Wizard Navigation Footer */}
            <div className="mt-8 flex flex-col-reverse justify-between gap-3 border-t border-forest/10 pt-6 sm:flex-row sm:items-center">
              {step > 1 ? (
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleBack}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded border border-forest/20 px-5 py-2.5 text-xs font-medium text-forest transition-colors hover:border-burgundy hover:text-burgundy disabled:opacity-50"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Quay lại bước trước
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded bg-burgundy px-6 py-2.5 text-xs font-medium tracking-wide text-cream transition-colors hover:bg-burgundy-light"
                >
                  Tiếp tục
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={handleCreateAndSeal}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded bg-burgundy px-7 py-3 text-xs font-semibold tracking-wide text-cream shadow-sm transition-colors hover:bg-burgundy-light disabled:cursor-wait disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-gold" aria-hidden="true" />
                      Đang niêm phong lá thư...
                    </>
                  ) : (
                    <>
                      <Feather className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      Niêm Phong &amp; Tạo Link Chia Sẻ
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
