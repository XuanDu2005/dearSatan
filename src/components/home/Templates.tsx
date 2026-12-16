import { useNavigate } from 'react-router-dom';
import { LETTER_TEMPLATES } from '../../services/templates';
import type { TemplateId } from '../../types/letter';
import { TemplatePreviewCard } from '../common/TemplatePreviewCard';

export function Templates() {
  const navigate = useNavigate();

  const handleSelectTemplate = (templateId: TemplateId) => {
    navigate(`/create?template=${templateId}`);
  };

  return (
    <section
      id="templates"
      aria-labelledby="templates-heading"
      className="border-t border-forest/10 bg-cream-warm py-20 text-forest sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-burgundy">
              <span aria-hidden="true">✦</span>
              <span>Tiệm Giấy Thư</span>
            </p>
            <h2
              id="templates-heading"
              className="mt-2 font-serif text-4xl font-medium tracking-tight text-forest sm:text-[2.75rem]"
            >
              Chọn phong cách Giáng sinh của bạn
            </h2>
            <p className="mt-2 text-sm text-forest/65 sm:text-base">
              Ba sắc thái dịu dàng để gói ghém những lời muốn nói.
            </p>
          </div>

          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-forest/50">
            Bộ Sưu Tập Giáng Sinh
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LETTER_TEMPLATES.map((template, index) => (
            <TemplatePreviewCard
              key={template.id}
              template={template}
              onSelect={handleSelectTemplate}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
