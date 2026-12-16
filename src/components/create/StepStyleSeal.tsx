import { Check, Snowflake, Sparkles, Trees } from 'lucide-react';
import {
  LETTER_TEMPLATES,
  SEAL_OPTIONS,
  STAMP_OPTIONS,
} from '../../services/templates';
import type { SealColor, StampEmblem, TemplateId } from '../../types/letter';
import { WaxSealBadge } from '../common/WaxSealBadge';

interface StepStyleSealProps {
  templateId: TemplateId;
  sealColor: SealColor;
  stampEmblem: StampEmblem;
  onSelectTemplate: (id: TemplateId) => void;
  onSelectSeal: (color: SealColor) => void;
  onSelectStamp: (emblem: StampEmblem) => void;
}

export function StepStyleSeal({
  templateId,
  sealColor,
  stampEmblem,
  onSelectTemplate,
  onSelectSeal,
  onSelectStamp,
}: StepStyleSealProps) {
  return (
    <div className="space-y-8">
      {/* 1. Stationery Style */}
      <div>
        <h2 className="font-serif text-2xl font-medium text-forest">
          1. Chọn mẫu giấy thư Giáng sinh
        </h2>
        <p className="mt-1 text-sm text-forest/65">
          Chọn sắc thái mà người nhận sẽ nhìn thấy khi phong bì được mở ra.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {LETTER_TEMPLATES.map((template) => {
            const selected = template.id === templateId;
            return (
              <button
                key={template.id}
                type="button"
                onClick={() => onSelectTemplate(template.id)}
                className={`group relative cursor-pointer overflow-hidden rounded-md border text-left transition-all ${
                  selected
                    ? 'border-burgundy ring-2 ring-burgundy/25 shadow-md'
                    : 'border-forest/12 hover:border-gold'
                }`}
              >
                <div
                  className="flex h-28 items-center justify-center p-4"
                  style={{ backgroundColor: template.palette.primary }}
                >
                  <div
                    className="flex h-full w-full max-w-[120px] items-center justify-center border px-2 text-center"
                    style={{
                      backgroundColor: template.palette.paper,
                      borderColor: template.palette.secondary,
                      color: template.palette.ink,
                    }}
                  >
                    <span className="font-serif text-sm italic">
                      {template.cardHeadline}
                    </span>
                  </div>
                </div>

                <div className="bg-cream-soft p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-serif text-lg font-medium text-forest">
                      {template.name}
                    </span>
                    {selected && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-burgundy text-cream">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-forest/60">
                    {template.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Wax Seal Color & Stamp */}
      <div className="grid gap-6 border-t border-forest/10 pt-6 md:grid-cols-2">
        <div>
          <h3 className="font-serif text-xl font-medium text-forest">
            2. Màu sáp niêm phong
          </h3>
          <div className="mt-3 flex flex-wrap gap-3">
            {SEAL_OPTIONS.map((seal) => {
              const active = seal.id === sealColor;
              return (
                <button
                  key={seal.id}
                  type="button"
                  onClick={() => onSelectSeal(seal.id)}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-md border px-3.5 py-2.5 text-xs font-medium transition-all ${
                    active
                      ? 'border-burgundy bg-cream-soft text-forest ring-2 ring-burgundy/20'
                      : 'border-forest/12 bg-cream text-forest/75 hover:border-gold'
                  }`}
                >
                  <span
                    className="h-4 w-4 rounded-full border border-black/15"
                    style={{ backgroundColor: seal.hex }}
                    aria-hidden="true"
                  />
                  {seal.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="font-serif text-xl font-medium text-forest">
            3. Họa tiết con dấu
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {STAMP_OPTIONS.map((stamp) => {
              const active = stamp.id === stampEmblem;
              return (
                <button
                  key={stamp.id}
                  type="button"
                  onClick={() => onSelectStamp(stamp.id)}
                  className={`flex cursor-pointer items-center gap-2 rounded-md border px-3.5 py-2.5 text-xs font-medium transition-all ${
                    active
                      ? 'border-burgundy bg-cream-soft text-forest ring-2 ring-burgundy/20'
                      : 'border-forest/12 bg-cream text-forest/75 hover:border-gold'
                  }`}
                >
                  {stamp.id === 'tree' && <Trees className="h-3.5 w-3.5 text-forest" />}
                  {stamp.id === 'snowflake' && (
                    <Snowflake className="h-3.5 w-3.5 text-winter-blue" />
                  )}
                  {stamp.id === 'star' && (
                    <Sparkles className="h-3.5 w-3.5 text-gold-dark" />
                  )}
                  {stamp.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Seal Preview Bar */}
      <div className="flex items-center justify-between rounded-md border border-gold/40 bg-cream px-5 py-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy">
            Xem Trước Dấu Sáp
          </p>
          <p className="mt-0.5 text-sm text-forest/75">
            Người nhận sẽ chạm vào dấu sáp này để bóc niêm phong và mở thư.
          </p>
        </div>
        <WaxSealBadge sealColor={sealColor} stampEmblem={stampEmblem} size="md" />
      </div>
    </div>
  );
}
