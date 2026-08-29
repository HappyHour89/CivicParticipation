import { Link } from 'react-router-dom'
import { motion } from 'motion/react'

export default function CategoryCard({ category, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/${category.id}`}
        className={`group block h-full rounded-lg border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-6 transition-all hover:-translate-y-1 hover:border-[var(--color-line-strong)] hover:shadow-[0_12px_28px_-16px_rgba(28,36,34,0.25)]`}
      >
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium`}
          style={{
            background: `var(--color-${category.color}-soft)`,
            color: `var(--color-${category.color})`,
          }}
        >
          {category.name}
        </span>
        <h3 className="mt-4 text-xl">{category.tagline}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">{category.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {category.examples.slice(0, 2).map((ex) => (
            <li
              key={ex}
              className="citation rounded border border-[var(--color-line)] bg-[var(--color-paper-sunken)] px-2 py-1 text-xs text-[var(--color-ink-soft)]"
            >
              {ex}
            </li>
          ))}
        </ul>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-reference)]">
          Explore {category.short.toLowerCase()}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </Link>
    </motion.div>
  )
}
