import { getPrompt } from '../data/prompts.js'

const API_URL = 'https://api.anthropic.com/v1/messages'
const MODEL = 'claude-sonnet-5'

export const MAX_FILE_BYTES = 10 * 1024 * 1024 // 10MB
export const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf']

export const languages = [
  { code: 'en', label: 'English' },
  { code: 'ko', label: '한국어 (Korean)' },
  { code: 'zh', label: '中文 (Mandarin)' },
  { code: 'es', label: 'Español (Spanish)' },
]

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
    throw new Error('That file type isn’t supported. Upload a JPEG, PNG, WEBP, or PDF.')
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new Error('That file is larger than 10MB. Try a single page, or a lower-resolution scan.')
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
