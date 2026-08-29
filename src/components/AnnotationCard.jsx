import { useEffect, useRef } from 'react'
import { animate, createTimeline } from 'animejs'
import { useReducedMotion } from 'motion/react'

/**
 * The signature moment: an amber highlighter sweeps under the original
 * document text, then the plain-language note and tip appear in sequence —
 * built with anime.js per the design brief (Motion owns everything else).
 */
export default function AnnotationCard({ annotation, index }) {
  const highlightRef = useRef(null)
  const noteRef = useRef(null)
  const tipRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    const highlight = highlightRef.current
    const note = noteRef.current
    const tip = tipRef.current
    if (!highlight || !note || !tip) return

    if (prefersReducedMotion) {
      animate([highlight, note, tip], { opacity: 1, scaleX: 1, translateY: 0, duration: 1 })
      return
    }

    const startDelay = index * 160

    const timeline = createTimeline({ defaults: { ease: 'outQuart' } })
    timeline
      .add(highlight, { scaleX: [0, 1], opacity: [0.9, 1], duration: 520 }, startDelay)
      .add(note, { opacity: [0, 1], translateY: [14, 0], duration: 480 }, startDelay + 320)
      .add(tip, { opacity: [0, 1], translateY: [10, 0], duration: 420 }, startDelay + 560)

    return () => timeline.pause()
  }, [index, prefersReducedMotion])

  return (
    <div className="rounded-lg border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-5 sm:p-6">
      {annotation.field && (
        <p className="citation mb-2 text-xs uppercase tracking-wide text-[var(--color-ink-faint)]">{annotation.field}</p>
      )}

      {annotation.deadline && (
        <div className="mb-4 flex items-start gap-2.5 rounded-md border border-[var(--color-legal)]/30 bg-[var(--color-legal-soft)] p-3.5">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-[var(--color-legal)]">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
            <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-legal)]">Deadline</p>
            <p className="mt-0.5 text-sm leading-relaxed text-[var(--color-ink)]">{annotation.deadline}</p>
          </div>
        </div>
      )}

      {annotation.original && (
        <p className="relative inline-block text-base leading-relaxed text-[var(--color-ink)]">
          <span
            ref={highlightRef}
            aria-hidden="true"
            style={{ transformOrigin: 'left center' }}
            className="absolute inset-x-0 bottom-0.5 top-1 -z-10 rounded-sm bg-[var(--color-highlighter-soft)] opacity-0"
          />
          “{annotation.original}”
        </p>
      )}

      <div ref={noteRef} className="mt-3 opacity-0">
        <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{annotation.plain}</p>
      </div>

      {annotation.tip && (
        <div ref={tipRef} className="mt-3 flex items-start gap-2 opacity-0">
          <span className="citation mt-0.5 text-xs text-[var(--color-reference)]">Tip</span>
          <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">{annotation.tip}</p>
        </div>
      )}
    </div>
  )
}
