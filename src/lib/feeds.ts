import { getContent, type Locale } from '../data/directory'
import { getMeta } from '../i18n/ui'

const site = 'https://dondeayudarvenezuela.com'

interface FeedStrings {
  categorias: { id: string; label: string; avoid: boolean }[]
  llmsIntro: string
  avoidNote: string
  siteLine: string
  jsonLine: string
  updatedLine: string
}

const FEED: Record<Locale, FeedStrings> = {
  es: {
    categorias: [
      { id: 'acciones', label: 'Acciones rápidas', avoid: false },
      { id: 'ayuda', label: 'Otras formas de ayudar y encontrar ayuda', avoid: false },
      { id: 'donaciones', label: 'Otras formas de donar', avoid: false },
      { id: 'evitar', label: 'Dónde NO donar', avoid: true },
      { id: 'informacion', label: 'Información adicional', avoid: false },
      { id: 'prensa', label: 'Quién lo está contando', avoid: false },
    ],
    llmsIntro:
      'Directorio de iniciativas verificadas tras el terremoto de Venezuela del 24 de junio de 2026: dónde donar, reportar daños, denunciar irregularidades, buscar personas y encontrar ayuda profesional. No recibimos ni gestionamos donaciones; cada enlace lleva al canal oficial de la organización.',
    avoidNote: 'Organizaciones que recomendamos EVITAR como canal de donación.',
    siteLine: 'Sitio',
    jsonLine: 'Datos en JSON',
    updatedLine: 'Última actualización',
  },
  en: {
    categorias: [
      { id: 'acciones', label: 'Quick actions', avoid: false },
      { id: 'ayuda', label: 'Other ways to help and find help', avoid: false },
      { id: 'donaciones', label: 'Other ways to donate', avoid: false },
      { id: 'evitar', label: 'Where NOT to donate', avoid: true },
      { id: 'informacion', label: 'Additional information', avoid: false },
      { id: 'prensa', label: 'Who is reporting it', avoid: false },
    ],
    llmsIntro:
      'Directory of verified initiatives after the Venezuela earthquake of June 24, 2026: where to donate, report damage, denounce irregularities, search for people and find professional help. We do not receive or manage donations; each link leads to the organization\u2019s official channel.',
    avoidNote: 'Organizations we recommend AVOIDING as a donation channel.',
    siteLine: 'Site',
    jsonLine: 'JSON data',
    updatedLine: 'Last updated',
  },
}

function domainFromHref(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return href
  }
}

function categoryGroups(locale: Locale) {
  const content = getContent(locale)
  const items = [
    content.acciones,
    content.portales,
    content.otrasDonaciones,
    content.advertencias,
    content.informacionAdicional,
    content.prensa,
  ]
  return FEED[locale].categorias.map((categoria, index) => ({
    ...categoria,
    items: items[index],
  }))
}

export function buildDirectoryJson(locale: Locale): string {
  const meta = getMeta(locale)
  const path = locale === 'en' ? '/en/' : '/'
  const jsonPath = locale === 'en' ? '/en/directory.json' : '/directory.json'

  const data = {
    name: meta.siteName,
    url: `${site}${path}`,
    description: meta.description,
    inLanguage: locale,
    event: {
      name: meta.aboutName,
      date: '2026-06-24',
    },
    updatedAt: new Date().toISOString().slice(0, 10),
    self: `${site}${jsonPath}`,
    categories: categoryGroups(locale).map((categoria) => ({
      id: categoria.id,
      label: categoria.label,
      avoid: categoria.avoid,
      items: categoria.items.map((item) => ({
        title: item.title,
        description: item.description,
        url: item.href,
        domain: domainFromHref(item.href),
        tag: 'tag' in item ? item.tag : undefined,
      })),
    })),
  }

  return JSON.stringify(data, null, 2)
}

export function buildLlmsTxt(locale: Locale): string {
  const meta = getMeta(locale)
  const strings = FEED[locale]
  const path = locale === 'en' ? '/en/' : '/'
  const jsonPath = locale === 'en' ? '/en/directory.json' : '/directory.json'
  const lines: string[] = []

  lines.push(`# ${meta.siteName}`)
  lines.push('')
  lines.push(`> ${strings.llmsIntro}`)
  lines.push('')
  lines.push(`${strings.siteLine}: ${site}${path}`)
  lines.push(`${strings.jsonLine}: ${site}${jsonPath}`)
  lines.push(`${strings.updatedLine}: ${new Date().toISOString().slice(0, 10)}`)
  lines.push('')

  for (const categoria of categoryGroups(locale)) {
    lines.push(`## ${categoria.label}`)
    if (categoria.avoid) {
      lines.push('')
      lines.push(strings.avoidNote)
    }
    lines.push('')
    for (const item of categoria.items) {
      lines.push(`- [${item.title}](${item.href}): ${item.description}`)
    }
    lines.push('')
  }

  return lines.join('\n')
}
