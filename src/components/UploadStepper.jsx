const STEPS = [
  { key: 'upload', label: 'Upload' },
  { key: 'analyzing', label: 'Analyzing' },
  { key: 'results', label: 'Results' },
]

export default function UploadStepper({ current }) {
  const currentIndex = STEPS.findIndex((s) => s.key === current)

  return (
    <ol className="flex items-center" aria-label="Upload progress">
      {STEPS.map((step, i) => {
        const state = i < currentIndex ? 'done' : i === currentIndex ? 'current' : 'upcoming'
        return (
          <li key={step.key} className="flex items-center" aria-current={state === 'current' ? 'step' : undefined}>
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium transition-colors ${
                  state === 'upcoming'
                    ? 'border border-[var(--color-line-strong)] text-[var(--color-ink-faint)]'
                    : 'bg-[var(--color-reference)] text-white'
                }`}
              >
                {state === 'done' ? '✓' : i + 1}
              </span>
              <span
                className={`text-xs font-medium transition-colors ${
                  state === 'upcoming' ? 'text-[var(--color-ink-faint)]' : 'text-[var(--color-ink)]'
                }`}
              >
                {step.label}
              </span>
            </span>
            {i < STEPS.length - 1 && (
              <span aria-hidden="true" className="mx-2 h-px w-6 shrink-0 bg-[var(--color-line-strong)] sm:mx-3 sm:w-10" />
            )}
          </li>
        )
      })}
    </ol>
  )
}
