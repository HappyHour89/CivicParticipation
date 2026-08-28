import { Link } from 'react-router-dom'
import { categories } from '../data/categories.js'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--color-line)] bg-[var(--color-paper-sunken)]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div
          className="mb-10 flex items-start gap-4 rounded-lg border border-[var(--color-line-strong)] bg-[var(--color-paper-raised)] p-5"
          role="note"
        >
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            className="mt-0.5 shrink-0 text-[var(--color-reference)]"
          >
            <path
              d="M12 2l8 4v6c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6l8-4z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="text-sm leading-relaxed text-[var(--color-ink-soft)]">
            <strong className="text-[var(--color-ink)]">We don't keep your documents.</strong> A page you upload
            is sent for analysis, used to generate your plain-language explanation, and then it's gone — nothing
            is stored on our end, and we don't build a profile of you. This tool exists to help you understand a
            hard document, not to hold onto it.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <div className="col-span-2">
            <Link to="/" className="font-serif text-base font-semibold">
              Plain Terms
            </Link>
            <p className="mt-2 max-w-xs text-sm text-[var(--color-ink-soft)]">
              Confusing official documents, explained in plain language — built to make civic and legal paperwork
              a little less of a gatekeeper.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-faint)]">Categories</p>
            <ul className="mt-3 space-y-2 text-sm">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link to={`/${c.id}`} className="text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-faint)]">About</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/about" className="text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]">
                  Our mission
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 text-xs text-[var(--color-ink-faint)]">
          Plain Terms is not legal advice, tax advice, or a substitute for an accredited attorney or preparer.
        </p>
      </div>
    </footer>
  )
}
