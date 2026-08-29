import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { getCategory } from '../data/categories.js'
import { getGlossary } from '../data/glossary/index.js'
import NotFound from './NotFound.jsx'

const UNGROUPED = 'General terms'

function groupByForm(entries) {
  const groups = new Map()
  for (const entry of entries) {
    const key = entry.form ?? UNGROUPED
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(entry)
  }
  return [...groups.entries()].sort(([a], [b]) => {
    if (a === UNGROUPED) return 1
    if (b === UNGROUPED) return -1
    return a.localeCompare(b)
  })
}

export default function Glossary() {
  const { categoryId } = useParams()
  const category = getCategory(categoryId)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('form') // 'form' | 'alpha'

  const allEntries = useMemo(() => getGlossary(categoryId), [categoryId])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allEntries
    return allEntries.filter(
      (e) => e.term.toLowerCase().includes(q) || e.definition.toLowerCase().includes(q) || e.form?.toLowerCase().includes(q),
    )
  }, [allEntries, query])

  if (!category) return <NotFound />

  const sorted = sort === 'alpha' ? [...filtered].sort((a, b) => a.term.localeCompare(b.term)) : filtered
  const grouped = sort === 'form' ? groupByForm(sorted) : [[null, sorted]]

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <span
          className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium"
          style={{ background: `var(--color-${category.color}-soft)`, color: `var(--color-${category.color})` }}
        >
          {category.name} glossary
        </span>
        <h1 className="mt-4 text-4xl">{category.glossaryBlurb}</h1>
        <p className="mt-3 text-[var(--color-ink-soft)]">
          Don't need to upload anything to use this — search or browse below. Looking to run an actual document
          through Plain Terms?{' '}
          <Link to={`/${category.id}/upload`} className="font-medium text-[var(--color-reference)] underline underline-offset-2">
            Upload a page instead
          </Link>
          .
        </p>
      </motion.div>

      <div className="sticky top-[73px] z-10 mt-8 flex flex-col gap-3 border-b border-[var(--color-line)] bg-[var(--color-paper)]/95 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div className="relative">
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-ink-faint)]"
          >
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M21 21l-4.3-4.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${category.name.toLowerCase()} terms…`}
            aria-label={`Search ${category.name} glossary`}
            className="w-full rounded-md border border-[var(--color-line)] bg-[var(--color-paper-raised)] py-2 pl-9 pr-3 text-sm outline-none focus-visible:border-[var(--color-reference)] sm:w-72"
          />
        </div>
        <div className="flex items-center gap-1 rounded-md border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-1 text-sm" role="group" aria-label="Sort terms">
          <button
            type="button"
            onClick={() => setSort('form')}
            aria-pressed={sort === 'form'}
            className={`rounded px-3 py-1.5 transition-colors ${sort === 'form' ? 'bg-[var(--color-reference)] text-white' : 'text-[var(--color-ink-soft)]'}`}
          >
            By form
          </button>
          <button
            type="button"
            onClick={() => setSort('alpha')}
            aria-pressed={sort === 'alpha'}
            className={`rounded px-3 py-1.5 transition-colors ${sort === 'alpha' ? 'bg-[var(--color-reference)] text-white' : 'text-[var(--color-ink-soft)]'}`}
          >
            A–Z
          </button>
        </div>
      </div>

      {sorted.length === 0 && (
        <p className="mt-10 text-sm text-[var(--color-ink-soft)]">No terms match "{query}". Try a different word.</p>
      )}

      <div className="mt-6 space-y-10">
        {grouped.map(([groupName, entries]) => (
          <section key={groupName ?? 'all'}>
            {groupName && (
              <h2 className="citation mb-3 text-xs uppercase tracking-wide text-[var(--color-ink-faint)]">{groupName}</h2>
            )}
            <dl className="space-y-4">
              {entries.map((entry) => (
                <motion.div
                  key={entry.term}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35 }}
                  className="rounded-lg border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-5"
                >
                  <dt className="text-lg font-semibold">{entry.term}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-soft)]">{entry.definition}</dd>
                  {entry.example && (
                    <dd className="citation mt-2 text-xs text-[var(--color-ink-faint)]">{entry.example}</dd>
                  )}
                </motion.div>
              ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  )
}
