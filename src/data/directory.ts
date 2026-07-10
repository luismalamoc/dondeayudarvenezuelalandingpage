import * as esData from './directory.es'
import * as enData from './directory.en'
import { getUi } from '../i18n/ui'
import { posterSlugs, posterPath as toPosterPath } from '../lib/links'

export type Locale = 'es' | 'en'

export interface AccionRaw {
  title: string
  description: string
  href: string
  instagram?: string
  x?: string
  youtube?: string
  website?: string
  socials?: string[]
  keywords?: string[]
}

export interface PortalRaw {
  tag: string
  title: string
  description: string
  href: string
  grupo?: string
  instagram?: string
  socials?: string[]
  keywords?: string[]
}

export interface PeriodistaRaw extends PortalRaw {
  x?: string
  youtube?: string
  website?: string
}

export type Categoria = 'Acción' | 'Ayuda' | 'Donar' | 'Info' | 'Evitar' | 'Prensa'

export interface DirectoryItem {
  title: string
  description: string
  href: string
  tag?: string
  instagram?: string
  categoria: Categoria
  domain: string
  letter: string
  search: string
  posterPath?: string
}

export interface LocaleContent {
  acciones: readonly AccionRaw[]
  portales: readonly PortalRaw[]
  campanasDeDonacion: readonly PortalRaw[]
  advertencias: readonly PortalRaw[]
  periodismoYVerificacion: readonly PeriodistaRaw[]
  comunicadores: readonly PeriodistaRaw[]
}

const CONTENT: Record<Locale, LocaleContent> = {
  es: esData,
  en: enData,
}

// Garantiza que ambos idiomas describan las mismas organizaciones en el mismo orden.
// Los href y handles son datos anti-fraude compartidos: si se desincronizan, el build falla.
const ARRAY_KEYS = [
  'acciones',
  'portales',
  'campanasDeDonacion',
  'advertencias',
  'periodismoYVerificacion',
  'comunicadores',
] as const

for (const key of ARRAY_KEYS) {
  const es = CONTENT.es[key]
  const en = CONTENT.en[key]
  if (es.length !== en.length) {
    throw new Error(
      `directory: "${key}" tiene ${es.length} ítems en es y ${en.length} en en; deben coincidir.`,
    )
  }
  es.forEach((item, index) => {
    const enItem = en[index]
    if (item.href !== enItem.href) {
      throw new Error(
        `directory: href desincronizado en "${key}"[${index}]: es="${item.href}" en="${enItem.href}".`,
      )
    }
  })
}

export function getContent(locale: Locale): LocaleContent {
  return CONTENT[locale]
}

/**
 * Campañas de donación con afiche imprimible, en orden estable: la acción
 * principal "Dona ahora" (Yummy) seguida de "Otras formas de donar".
 * Fuente única para las páginas póster y sus enlaces desde las tarjetas.
 */
export function getDonationPosterItems(locale: Locale): PortalRaw[] {
  const { acciones, campanasDeDonacion } = CONTENT[locale]
  const dona = acciones[0]
  const donaPoster: PortalRaw = {
    tag: 'Yummy',
    title: dona.title,
    description: dona.description,
    href: dona.href,
    instagram: dona.instagram,
    socials: [dona.x, dona.youtube, dona.website, ...(dona.socials ?? [])].filter(
      (url): url is string => Boolean(url),
    ),
  }
  return [donaPoster, ...campanasDeDonacion]
}

function domainFromHref(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return href
  }
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

function handleFor(instagram?: string): string {
  if (!instagram) return ''
  try {
    return new URL(instagram).pathname.replace(/\/+/g, ' ').trim()
  } catch {
    return ''
  }
}

function socialsFor(item: AccionRaw | PortalRaw): string[] {
  const p = item as Partial<PeriodistaRaw>
  return [p.x, p.instagram, p.youtube, p.website, ...(p.socials ?? [])].filter(
    (url): url is string => Boolean(url),
  )
}

function letterFor(title: string): string {
  const first = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .charAt(0)
    .toUpperCase()
  return /[A-Z]/.test(first) ? first : '#'
}

export function buildDirectory(locale: Locale): DirectoryItem[] {
  const content = CONTENT[locale]
  const categoryLabels = getUi(locale).categoryLabels

  // Mapa href -> ruta del afiche imprimible, desde la fuente única de campañas.
  const posterItems = getDonationPosterItems(locale)
  const posterSlugList = posterSlugs(posterItems.map((item) => item.title))
  const posterByHref = new Map(
    posterItems.map((item, index) => [item.href, toPosterPath(locale, posterSlugList[index])]),
  )

  const groups: Array<{ categoria: Categoria; items: readonly (AccionRaw | PortalRaw)[] }> = [
    { categoria: 'Acción', items: content.acciones },
    { categoria: 'Ayuda', items: content.portales },
    { categoria: 'Donar', items: content.campanasDeDonacion },
    { categoria: 'Evitar', items: content.advertencias },
    { categoria: 'Info', items: content.periodismoYVerificacion },
    { categoria: 'Prensa', items: content.comunicadores },
  ]

  return groups
    .flatMap(({ categoria, items }) =>
      items.map((item): DirectoryItem => {
        const socials = socialsFor(item)
        const tag = 'tag' in item ? item.tag : undefined
        const keywords = 'keywords' in item ? (item.keywords ?? []) : []
        return {
          title: item.title,
          description: item.description,
          href: item.href,
          tag,
          instagram: socials[0],
          categoria,
          domain: domainFromHref(item.href),
          letter: letterFor(item.title),
          posterPath: posterByHref.get(item.href),
          search: normalizeText(
            `${item.title} ${tag ?? ''} ${categoryLabels[categoria]} ${keywords.join(' ')} ${socials.map(handleFor).join(' ')}`,
          ),
        }
      }),
    )
    .sort((a, b) => a.title.localeCompare(b.title, locale, { sensitivity: 'base' }))
}
