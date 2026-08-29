const LINES = [{ w: '70%' }, { w: '92%', highlight: true }, { w: '55%' }, { w: '80%' }, { w: '60%', highlight: true }]

export default function DocumentExample({ category }) {
  return (
    <details className="group mt-5 overflow-hidden rounded-lg border border-[var(--color-line)] bg-[var(--color-paper-raised)]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 text-sm font-medium text-[var(--color-reference)] marker:content-none">
        What should this page look like?
        <span aria-hidden="true" className="text-[var(--color-ink-faint)] transition-transform group-open:rotate-180">
          ⌄
        </span>
      </summary>
      <div className="flex flex-col gap-4 border-t border-[var(--color-line)] p-4 sm:flex-row sm:items-center sm:p-5">
        <div className="mx-auto w-full max-w-[200px] shrink-0 rounded-md border border-[var(--color-line)] bg-[var(--color-paper)] p-4">
          <p className="citation text-[10px] text-[var(--color-ink-faint)]">{category.examples[0]}</p>
          <div className="mt-3 space-y-2">
            {LINES.map((line, i) => (
              <div
                key={i}
                className="h-2 rounded-full bg-[var(--color-paper-sunken)]"
                style={{
                  width: line.w,
                  ...(line.highlight ? { background: 'var(--color-highlighter-soft)' } : {}),
                }}
              />
            ))}
          </div>
        </div>
        <p className="text-xs leading-relaxed text-[var(--color-ink-soft)]">
          One page, right-side up, with the text legible — like {category.examples[0]} or {category.examples[1]}.
          No need to include an envelope, a cover letter, or blank pages. If a page has a lot of small print,
          get as close as you can while keeping the whole page in frame.
        </p>
      </div>
    </details>
  )
}
