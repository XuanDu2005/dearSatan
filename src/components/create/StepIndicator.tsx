import { Check } from 'lucide-react';

interface WizardStep {
  number: number;
  label: string;
}

const STEPS: WizardStep[] = [
  { number: 1, label: 'Mẫu thư & Dấu sáp' },
  { number: 2, label: 'Viết thư & Polaroid' },
  { number: 3, label: 'Không khí & Gửi' },
];

interface StepIndicatorProps {
  currentStep: number;
  onStepClick?: (step: number) => void;
}

export function StepIndicator({ currentStep, onStepClick }: StepIndicatorProps) {
  return (
    <nav aria-label="Các bước viết thư" className="mb-8">
      <ol className="grid grid-cols-3 gap-2 sm:gap-4">
        {STEPS.map((step) => {
          const isCompleted = step.number < currentStep;
          const isActive = step.number === currentStep;
          const canNavigate = Boolean(onStepClick && step.number < currentStep);

          return (
            <li key={step.number}>
              <button
                type="button"
                disabled={!canNavigate}
                onClick={() => canNavigate && onStepClick?.(step.number)}
                className={`flex w-full items-center gap-2 rounded-md border px-2.5 py-2.5 text-left transition-colors sm:gap-2.5 sm:px-4 ${
                  isActive
                    ? 'border-burgundy bg-cream-soft text-forest shadow-xs'
                    : isCompleted
                      ? 'cursor-pointer border-gold/60 bg-cream-soft/80 text-forest hover:border-burgundy/40'
                      : 'cursor-default border-forest/10 bg-cream-warm/45 text-forest/45'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                    isActive
                      ? 'bg-burgundy text-cream'
                      : isCompleted
                        ? 'bg-forest text-gold'
                        : 'bg-forest/10 text-forest/50'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    step.number
                  )}
                </span>
                <span className="truncate text-[11px] font-medium sm:text-sm">
                  {step.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
