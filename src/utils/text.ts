import type { PortableTextBlock } from '../types/sanity'

export const normalize = (value: unknown): string =>
  String(value ?? '')
    .replace(/\r\n?/g, '\n')
    .trim()

/** Divide un texto en párrafos usando los saltos de línea. */
export const splitParagraphs = (value: unknown): string[] =>
  normalize(value)
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)

export const portableTextToPlain = (blocks: PortableTextBlock[]): string =>
  blocks
    .map((block) => (block?.children ?? []).map((c) => c?.text ?? '').join(''))
    .join('\n')
