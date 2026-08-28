import { immigrationGlossary } from './immigration.js'
import { taxesGlossary } from './taxes.js'
import { legalGlossary } from './legal.js'

export const glossaries = {
  immigration: immigrationGlossary,
  taxes: taxesGlossary,
  legal: legalGlossary,
}

export function getGlossary(categoryId) {
  return glossaries[categoryId] ?? []
}
