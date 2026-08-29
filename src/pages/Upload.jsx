import { useCallback, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { getCategory } from '../data/categories.js'
import {
  ACCEPTED_TYPES,
  MAX_IMAGE_INPUT_BYTES,
  MAX_IMAGE_RAW_BYTES,
  MAX_PDF_RAW_BYTES,
  annotateDocument,
  compressImageToLimit,
  describeUnsupportedFile,
  languages,
} from '../lib/anthropic.js'
import AnnotationCard from '../components/AnnotationCard.jsx'
import DocumentExample from '../components/DocumentExample.jsx'
import UploadStepper from '../components/UploadStepper.jsx'
import NotFound from './NotFound.jsx'

// Includes formats we don't accept (.docx, .heic, …) so they're still
// selectable through the native picker — that's what lets us show a
// specific, helpful message instead of the OS silently graying them out.
const ACCEPT_ATTR = '.jpg,.jpeg,.png,.webp,.pdf,.doc,.docx,.pages,.rtf,.odt,.heic,.heif'
const STATUS = { IDLE: 'idle', ANALYZING: 'analyzing', DONE: 'done', ERROR: 'error' }

function formatSize(bytes) {
  return bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`
}

export default function Upload() {
  const { categoryId } = useParams()
  const category = getCategory(categoryId)

  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [originalSize, setOriginalSize] = useState(null)
  const [compressing, setCompressing] = useState(false)
  const [language, setLanguage] = useState('en')
  const [status, setStatus] = useState(STATUS.IDLE)
  const [error, setError] = useState(null)
  const [results, setResults] = useState(null)
  const [dragActive, setDragActive] = useState(false)
  const inputRef = useRef(null)
  const resultsRef = useRef(null)

  const pickFile = useCallback(async (candidate) => {
    setError(null)
    setResults(null)
    setOriginalSize(null)
    if (!candidate) return
    if (!ACCEPTED_TYPES.includes(candidate.type)) {
      setError(describeUnsupportedFile(candidate))
      return
    }

    const isPdf = candidate.type === 'application/pdf'
    if (isPdf) {
      if (candidate.size > MAX_PDF_RAW_BYTES) {
        setError('That PDF is larger than 20MB. Try a single page, or a lower-resolution scan.')
        return
      }
      setFile(candidate)
      setPreviewUrl(null)
      return
    }

    if (candidate.size > MAX_IMAGE_INPUT_BYTES) {
      setError('That photo is unusually large. Try a screenshot or a lower-resolution photo instead.')
      return
    }

    if (candidate.size <= MAX_IMAGE_RAW_BYTES) {
      setFile(candidate)
      setPreviewUrl(URL.createObjectURL(candidate))
      return
    }

    setCompressing(true)
    try {
      const compressed = await compressImageToLimit(candidate)
      setOriginalSize(candidate.size)
      setFile(compressed)
      setPreviewUrl(URL.createObjectURL(compressed))
    } catch (err) {
      setError(err.message ?? 'That photo could not be resized for upload.')
    } finally {
      setCompressing(false)
    }
  }, [])

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault()
      setDragActive(false)
      pickFile(e.dataTransfer.files?.[0])
    },
    [pickFile],
  )

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault()
      if (!file || !category) return
      setStatus(STATUS.ANALYZING)
      setError(null)
      try {
        const annotations = await annotateDocument({ file, categoryId: category.id, languageCode: language })
        setResults(annotations)
        setStatus(STATUS.DONE)
        requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
      } catch (err) {
        setError(err.message ?? 'Something went wrong analyzing that document.')
        setStatus(STATUS.ERROR)
      }
    },
    [file, category, language],
  )

  const reset = useCallback(() => {
    setFile(null)
    setPreviewUrl(null)
    setOriginalSize(null)
    setResults(null)
    setStatus(STATUS.IDLE)
    setError(null)
    if (inputRef.current) inputRef.current.value = ''
  }, [])

  if (!category) return <NotFound />

  const stepperCurrent = status === STATUS.ANALYZING ? 'analyzing' : status === STATUS.DONE ? 'results' : 'upload'

  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <UploadStepper current={stepperCurrent} />
        <span
          className="mt-6 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium"
          style={{ background: `var(--color-${category.color}-soft)`, color: `var(--color-${category.color})` }}
        >
          {category.name} upload
        </span>
        <h1 className="mt-4 text-4xl">Upload your document</h1>
        <p className="mt-3 max-w-xl text-[var(--color-ink-soft)]">{category.uploadCopy}</p>
        <p className="mt-2 text-xs text-[var(--color-ink-faint)]">
          JPEG, PNG, WEBP, or PDF · one page at a time · photos are resized automatically if they're large, PDFs
          up to 20MB. Nothing you upload is stored — it's used to generate your explanation, then discarded.
        </p>
        <Link
          to={`/${category.id}/glossary`}
          className="mt-2 inline-block text-xs font-medium text-[var(--color-reference)] underline underline-offset-2"
        >
          Prefer to browse terms without uploading? Visit the glossary →
        </Link>
        {status !== STATUS.DONE && <DocumentExample category={category} />}
      </motion.div>

      {status !== STATUS.DONE && (
        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          onSubmit={handleSubmit}
          className="mt-8"
        >
          <div
            onDragOver={(e) => {
              e.preventDefault()
              setDragActive(true)
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            className={`rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
              dragActive ? 'border-[var(--color-reference)] bg-[var(--color-reference-soft)]' : 'border-[var(--color-line-strong)] bg-[var(--color-paper-raised)]'
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              id="file-input"
              accept={ACCEPT_ATTR}
              className="sr-only"
              onChange={(e) => pickFile(e.target.files?.[0])}
            />
            {compressing ? (
              <div className="flex flex-col items-center gap-3">
                <span aria-hidden="true" className="h-6 w-6 animate-spin rounded-full border-2 border-[var(--color-line-strong)] border-t-[var(--color-reference)]" />
                <p className="text-sm font-medium">Resizing your photo…</p>
                <p className="text-xs text-[var(--color-ink-faint)]">Large photos are compressed to fit the upload limit.</p>
              </div>
            ) : file ? (
              <div className="flex flex-col items-center gap-3">
                {previewUrl ? (
                  <img src={previewUrl} alt={`Preview of ${file.name}`} className="max-h-56 rounded-md border border-[var(--color-line)] object-contain" />
                ) : (
                  <div className="citation rounded-md border border-[var(--color-line)] bg-[var(--color-paper-sunken)] px-4 py-3 text-xs">PDF selected</div>
                )}
                <p className="text-sm font-medium">{file.name}</p>
                <p className="text-xs text-[var(--color-ink-faint)]">
                  {originalSize ? (
                    <>
                      Resized from {formatSize(originalSize)} to {formatSize(file.size)} for upload
                    </>
                  ) : (
                    formatSize(file.size)
                  )}
                </p>
                <button type="button" onClick={reset} className="text-xs font-medium text-[var(--color-reference)] underline underline-offset-2">
                  Choose a different file
                </button>
              </div>
            ) : (
              <label htmlFor="file-input" className="flex cursor-pointer flex-col items-center gap-3">
                <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" className="text-[var(--color-ink-faint)]">
                  <path d="M12 16V4m0 0L7 9m5-5l5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 16v3a2 2 0 002 2h12a2 2 0 002-2v-3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
                <span className="text-sm font-medium text-[var(--color-ink)]">
                  Drop a file here, or <span className="text-[var(--color-reference)] underline underline-offset-2">browse</span>
                </span>
                <span className="text-xs text-[var(--color-ink-faint)]">JPEG, PNG, WEBP, or PDF — large photos are resized automatically</span>
              </label>
            )}
          </div>

          <div className="mt-5 flex flex-col gap-2 sm:max-w-xs">
            <label htmlFor="language-select" className="text-sm font-medium">
              Explain results in
            </label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="rounded-md border border-[var(--color-line)] bg-[var(--color-paper-raised)] px-3 py-2 text-sm outline-none focus-visible:border-[var(--color-reference)]"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-md border border-[var(--color-legal)]/30 bg-[var(--color-legal-soft)] px-4 py-3 text-sm text-[var(--color-legal)]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={!file || compressing || status === STATUS.ANALYZING}
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[var(--color-reference)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--color-reference-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === STATUS.ANALYZING ? (
              <>
                <span
                  aria-hidden="true"
                  className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white"
                />
                Reading your document…
              </>
            ) : (
              'Explain this document'
            )}
          </button>
          <p className="mt-2 text-xs text-[var(--color-ink-faint)]" aria-live="polite">
            {status === STATUS.ANALYZING ? 'Analyzing — this usually takes a few seconds.' : ''}
          </p>
        </motion.form>
      )}

      {status === STATUS.DONE && results && (
        <div ref={resultsRef} className="mt-10 scroll-mt-24">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl">What this document says</h2>
            <button type="button" onClick={reset} className="text-sm font-medium text-[var(--color-reference)] underline underline-offset-2">
              Upload another page
            </button>
          </div>
          {results.length === 0 ? (
            <p className="text-sm text-[var(--color-ink-soft)]">
              We didn't find fields to annotate on this page. Try uploading a different page of the document.
            </p>
          ) : (
            <div className="space-y-4">
              {results.map((annotation, i) => (
                <AnnotationCard key={`${annotation.field}-${i}`} annotation={annotation} index={i} />
              ))}
            </div>
          )}
          <p className="mt-8 text-xs text-[var(--color-ink-faint)]">
            This explains what the document says — it isn't legal or tax advice about your specific situation.
          </p>
        </div>
      )}
    </div>
  )
}
