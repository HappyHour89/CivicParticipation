import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { categories } from '../data/categories.js'
import CategoryCard from '../components/CategoryCard.jsx'

const steps = [
  {
    n: '01',
    title: 'Upload one page',
    body: 'A photo or PDF of the specific form, letter, or notice you\'re stuck on — no account, no case file.',
  },
  {
    n: '02',
    title: 'We find the hard parts',
    body: 'The cross-references, terms of art, and deadlines that are easy to miss on that document type, specifically.',
  },
  {
    n: '03',
    title: 'Get a plain explanation',
    body: 'Next to the original text, in your language, with a practical tip for what to actually do about it.',
  },
]

function HeroDocument() {
  const lines = [
    { w: '86%', highlight: false },
    { w: '64%', highlight: false },
    { w: '92%', highlight: true },
    { w: '48%', highlight: false },
    { w: '78%', highlight: false },
    { w: '58%', highlight: true },
    { w: '70%', highlight: false },
  ]

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-sm rounded-lg border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-6 shadow-[0_30px_60px_-30px_rgba(28,36,34,0.35)]"
    >
      <div className="mb-5 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[var(--color-legal)]" />
        <span className="h-2 w-2 rounded-full bg-[var(--color-taxes)]" />
        <span className="h-2 w-2 rounded-full bg-[var(--color-immigration)]" />
        <span className="citation ml-auto text-[10px] text-[var(--color-ink-faint)]">Part 2, Item 4</span>
      </div>
      <div className="space-y-3">
        {lines.map((line, i) => (
          <div key={i} className="relative h-2.5 overflow-hidden rounded-full bg-[var(--color-paper-sunken)]" style={{ width: line.w }}>
            {line.highlight && (
              <motion.span
                className="absolute inset-0 rounded-full bg-[var(--color-highlighter-soft)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                style={{ transformOrigin: 'left' }}
                transition={{ duration: 0.7, delay: 0.6 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.5 }}
        className="mt-5 rounded-md border border-[var(--color-highlighter-strong)]/40 bg-[var(--color-highlighter-faint)] p-3"
      >
        <p className="text-xs font-semibold text-[var(--color-ink)]">Plain language</p>
        <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-soft)]">
          This line is asking for a date, not a signature — the signature comes later, in Part 8.
        </p>
      </motion.div>
    </div>
  )
}

export default function Home() {
  return (
    <div>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="citation text-xs uppercase tracking-[0.14em] text-[var(--color-ink-faint)]"
          >
            For the paperwork nobody explains
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-4 text-4xl sm:text-5xl"
          >
            You've read the sentence four times and it still doesn't say what it means.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--color-ink-soft)]"
          >
            Immigration petitions, IRS notices, eviction letters, court summonses — they're all written for
            people who already have a lawyer or an accountant on call. Plain Terms reads the page with you and
            says, in plain language, what it's actually asking.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#categories"
              className="rounded-md bg-[var(--color-reference)] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--color-reference-hover)]"
            >
              Find your category
            </a>
            <Link to="/about" className="text-sm font-medium text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]">
              Why we built this →
            </Link>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <HeroDocument />
        </motion.div>
      </section>

      <section id="categories" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="mb-10 max-w-xl">
          <h2 className="text-3xl">Three kinds of documents, each one different</h2>
          <p className="mt-3 text-[var(--color-ink-soft)]">
            Pick the category that matches what's in front of you. Each one has its own upload tool and its own
            written glossary, calibrated to how that kind of document actually confuses people.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {categories.map((c, i) => (
            <CategoryCard key={c.id} category={c} index={i} />
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--color-line)] bg-[var(--color-paper-sunken)]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <h2 className="max-w-lg text-3xl">How it works</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <span className="citation text-sm text-[var(--color-highlighter-strong)]">{s.n}</span>
                <h3 className="mt-2 text-xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-soft)]">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="rounded-lg border border-[var(--color-line)] bg-[var(--color-paper-raised)] p-8 sm:p-10">
          <p className="citation text-xs uppercase tracking-[0.14em] text-[var(--color-ink-faint)]">Our mission</p>
          <h2 className="mt-3 max-w-2xl text-3xl">
            Built by a student who kept watching people avoid politics because the language kept them out.
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--color-ink-soft)]">
            Plain Terms started as a political science project at UC San Diego, on the idea that civic
            participation shouldn't require a law degree to access. Read the full story and what we won't do
            with this tool.
          </p>
          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-reference)]"
          >
            Read our mission
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
