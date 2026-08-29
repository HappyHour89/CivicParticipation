import { getPrompt } from '../data/prompts.js'

const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-5'

export const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']

// Real Anthropic API limits (platform.claude.com/docs: vision.md, pdf-support.md):
// images cap at 10MB base64-encoded per image; the whole request body (document +
// prompt text) caps at 32MB. Base64 inflates raw bytes by ~4/3, so we budget against
// the encoded limits directly rather than an arbitrary raw-byte number.
const BASE64_EXPANSION = 4 / 3
export const MAX_IMAGE_ENCODED_BYTES = 10 * 1024 * 1024
export const MAX_IMAGE_RAW_BYTES = Math.floor(MAX_IMAGE_ENCODED_BYTES / BASE64_EXPANSION) // ~7.5MB
export const MAX_IMAGE_INPUT_BYTES = 40 * 1024 * 1024 // sanity ceiling before we even attempt compression
export const MAX_PDF_ENCODED_BYTES = 28 * 1024 * 1024 // headroom under the 32MB request cap for prompt text + JSON
export const MAX_PDF_RAW_BYTES = Math.floor(MAX_PDF_ENCODED_BYTES / BASE64_EXPANSION) // ~21MB

const MAX_IMAGE_DIMENSION = 2000 // stays well under every model's resolution tier; also Anthropic's own guidance for many-image requests

export const languages = [
  { code: 'en', label: 'English' },
  { code: 'ko', label: '한국어 (Korean)' },
  { code: 'zh', label: '中文 (Mandarin)' },
  { code: 'es', label: 'Español (Spanish)' },
]

/**
 * A digital file can mean several things — a native PDF (already supported,
 * and usually gives better results than a photo since there's no blur or
 * lighting to fight), a Word/Pages export (not something Claude's API
 * accepts directly), or an iPhone photo saved as HEIC (not an accepted image
 * type either). Give a specific, actionable message for the two common traps
 * instead of a generic "unsupported file type."
 */
export function describeUnsupportedFile(candidate) {
  const name = candidate?.name?.toLowerCase() ?? ''
  if (/\.(docx?|pages|rtf|odt)$/.test(name)) {
    return 'Word and Pages documents aren’t supported directly. Export or print it to PDF (File → Export → PDF, or File → Print → Save as PDF), then upload that instead.'
  }
  if (/\.(heic|heif)$/.test(name) || candidate?.type === 'image/heic' || candidate?.type === 'image/heif') {
    return 'That looks like an iPhone HEIC photo, which isn’t supported. Take a screenshot of it instead, or switch your camera to Settings → Camera → Formats → “Most Compatible” before photographing.'
  }
  return 'That file type isn’t supported. Upload a JPEG, PNG, WEBP, or PDF.'
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Could not read that image file.'))
    }
    img.src = url
  })
}

function canvasToBlob(canvas, quality) {
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))
}

/**
 * Resizes and recompresses an oversized photo so it fits under Anthropic's
 * 10MB-base64-encoded-per-image limit, instead of just rejecting it — phone
 * photos are the most common reason a file is "too big."  Returns the
 * original file untouched if it's already within budget.
 */
export async function compressImageToLimit(file, maxEncodedBytes = MAX_IMAGE_ENCODED_BYTES) {
  const maxRawBytes = Math.floor(maxEncodedBytes / BASE64_EXPANSION)
  if (file.size <= maxRawBytes) return file

  const img = await loadImage(file)
  const scale = Math.min(1, MAX_IMAGE_DIMENSION / Math.max(img.width, img.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(img.width * scale))
  canvas.height = Math.max(1, Math.round(img.height * scale))
  canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)

  let quality = 0.9
  let blob = await canvasToBlob(canvas, quality)
  while (blob && blob.size > maxRawBytes && quality > 0.4) {
    quality -= 0.15
    blob = await canvasToBlob(canvas, quality)
  }

  if (!blob || blob.size > maxRawBytes) {
    throw new Error(
      'This photo is too large even after compression. Try cropping it to one page, or taking the photo at a lower resolution.',
    )
  }

  return new File([blob], file.name.replace(/\.\w+$/, '.jpg'), { type: 'image/jpeg' })
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result
      const base64 = String(result).split(',')[1]
      resolve(base64)
    }
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

function buildContentBlock(mediaType, base64) {
  if (mediaType === 'application/pdf') {
    return { type: 'document', source: { type: 'base64', media_type: mediaType, data: base64 } }
  }
  return { type: 'image', source: { type: 'base64', media_type: mediaType, data: base64 } }
}

/**
 * Sends the uploaded page directly to the Anthropic API from the browser and
 * parses the strict JSON annotation array back out of the response.
 *
 * This client-only pattern means the API key ships in the bundle — acceptable
 * for this v1 prototype (no backend, no stored data) but not how a production
 * deployment should hold a secret; a thin server proxy is the natural next step.
 */
export async function annotateDocument({ file, categoryId, languageCode }) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
  if (!apiKey) {
    throw new Error(
      'No Anthropic API key is configured for this deployment. Set VITE_ANTHROPIC_API_KEY to enable document analysis.',
    )
  }
  if (!ACCEPTED_TYPES.includes(file.type)) {
    throw new Error(describeUnsupportedFile(file))
  }
  const isPdf = file.type === 'application/pdf'
  if (isPdf && file.size > MAX_PDF_RAW_BYTES) {
    throw new Error('That PDF is larger than 20MB. Try a single page, or a lower-resolution scan.')
  }
  if (!isPdf && file.size > MAX_IMAGE_RAW_BYTES) {
    throw new Error('That photo is too large. Upload it through the picker so it can be resized automatically, or crop it to one page first.')
  }

  const base64 = await fileToBase64(file)
  const languageName = languages.find((l) => l.code === languageCode)?.label ?? 'English'
  const systemPrompt = getPrompt(categoryId)
  const contentBlock = buildContentBlock(file.type, base64)

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 4096,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: [
            contentBlock,
            {
              type: 'text',
              text: `Write every "plain" and "tip" value in ${languageName}. Keep "field" and "original" in the document's original language. Respond with only the JSON array — no other text.`,
            },
          ],
        },
      ],
    }),
  })

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error('This deployment’s API key isn’t valid. That’s a site configuration issue, not something you can fix — let the site owner know.')
    }
    if (response.status === 413) {
      throw new Error('That file is too large for the API to accept. Try a smaller photo or a shorter PDF.')
    }
    if (response.status === 429) {
      throw new Error('Too many requests right now. Wait a moment and try again.')
    }
    if (response.status >= 500) {
      throw new Error('Anthropic’s servers are having trouble right now. Try again in a minute.')
    }
    const body = await response.text().catch(() => '')
    throw new Error(`The document couldn’t be analyzed right now (${response.status}). ${body.slice(0, 200)}`.trim())
  }

  const data = await response.json()
  const text = data?.content?.find((block) => block.type === 'text')?.text ?? ''

  let parsed
  try {
    const jsonMatch = text.match(/\[[\s\S]*\]/)
    parsed = JSON.parse(jsonMatch ? jsonMatch[0] : text)
  } catch {
    throw new Error('We got a response back but couldn’t read it as annotation data. Try again.')
  }

  if (!Array.isArray(parsed)) {
    throw new Error('We got a response back but couldn’t read it as annotation data. Try again.')
  }

  return parsed.map((item) => ({
    field: item.field ?? '',
    original: item.original ?? '',
    plain: item.plain ?? '',
    tip: item.tip ?? '',
    deadline: item.deadline ?? null,
  }))
}
