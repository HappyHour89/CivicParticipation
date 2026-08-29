import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { getCategory } from '../data/categories.js'
import { getGlossary } from '../data/glossary/index.js'
import NotFound from './NotFound.jsx'

export default function CategoryHub() {
  const { categoryId } = useParams()
  const category = getCategory(categoryId)

  if (!category) return <NotFound />

  const glossary = getGlossary(category.id)

  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium"
        style={{ background: `var(--color-${category.color}-soft)`, color: `var(--color-${category.color})` }}
      >
        {category.name}
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.06 }}
        className="mt-4 text-4xl sm:text-5xl"
      >
        {category.tagline}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.12 }}
        className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-ink-soft)]"
      >
        {category.description}
      </motion.p>

      <motion.ul
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-5 flex flex-wrap gap-2"
      >
        {category.examples.map((ex) => (
          <li
            key={ex}
            className="citation rounded border border-[var(--color-line)] bg-[var(--color-paper-sunken)] px-2.5 py-1 text-xs text-[var(--color-ink-soft)]"
          >
            {ex}
          </li>
        ))}
      </motion.ul>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.26 }}
        className="mt-10 grid gap-5 sm:grid-cols-2"
      >
        <Link
          to={`/${category.id}/upload`}
          className="group rounded-lg border-2 border-[var(--color-reference)] bg-[var(--color-paper-raised)] p-6 transition-shadow hover:shadow-[0_16px_32px_-18px_rgba(28,36,34,0.3)]"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-reference)]">Primary tool</p>
          <h2 className="mt-2 text-2xl">Upload a document</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">{category.uploadCopy}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-reference)]">
            Start upload
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </Link>

        <Link
          to={`/${category.id}/glossary`}
          className="group rounded-lg border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-6 transition-shadow hover:shadow-[0_16px_32px_-18px_rgba(28,36,34,0.3)]"
        >
          <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-faint)]">No upload needed</p>
          <h2 className="mt-2 text-2xl">Browse the glossary</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">
            {category.glossaryBlurb} {glossary.length} terms, written in plain language.
          </p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink)]">
            Read the glossary
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5 }}
        className="mt-14 rounded-lg bg-[var(--color-paper-sunken)] p-6"
      >
        <h2 className="text-base font-semibold">What tends to confuse people in this category</h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">{category.confusionNote}</p>
      </motion.div>
    </div>
  )
}
