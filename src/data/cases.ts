// Case studies told end to end: from the idea to the shipped product. Shared data + copy per language.
import { Lang } from "../i18n"
import { KILN } from "./kiln"
import { NAU } from "./nau22"

export type Tx = Record<Lang, string>

// A case is a run of spreads: one image beside one short text, like the pages of a printed portfolio.
// In body copy, **text** marks the few words that carry the idea.
export type Specimen = {
  fonts: { family: string; css: string; weight: number; sample: string; size: string; tracking?: string; role: Tx }[]
  colors: { hex: string; name: Tx }[]
}
export type Block = { label: Tx; body: Tx[]; img?: number; links?: boolean; specimen?: Specimen }

export interface CaseCopy {
  title: string
  kicker?: string
  outcome: string
  discipline: string
  facts?: string[]
}

export interface CaseBase {
  id: string
  number: string
  year: string
  image: string
  images: string[]
  ready: boolean
  coverDark?: boolean
  repo?: string
  live?: string
  blocks?: Block[]
  ratio?: string // screenshot aspect ratio, defaults to 16 / 10
  copy: Record<Lang, CaseCopy>
}

export type CaseStudy = Omit<CaseBase, "copy"> & CaseCopy

const BASE: CaseBase[] = [NAU, KILN]

export function getCases(lang: Lang): CaseStudy[] {
  return BASE.map(({ copy, ...rest }) => ({ ...rest, ...copy[lang] }))
}
