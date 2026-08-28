import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-28 text-center sm:px-8">
      <p className="font-mono text-sm text-[var(--color-ink-faint)]">404</p>
      <h1 className="mt-3 text-3xl">That page doesn't exist</h1>
      <p className="mt-3 text-[var(--color-ink-soft)]">
        The document you're looking for isn't here. Head back to the homepage to find your category.
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-md bg-[var(--color-reference)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--color-reference-hover)]"
      >
        Back to home
      </Link>
    </div>
  )
}
