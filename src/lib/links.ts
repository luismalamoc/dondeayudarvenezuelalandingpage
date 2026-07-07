interface UtmOptions {
  source?: string
  medium?: string
}

/**
 * Añade parámetros UTM a un enlace saliente para comunicar que el tráfico
 * proviene de este meta-sitio. Deja intactos los enlaces no http(s) (p. ej. mailto)
 * y preserva los parámetros de consulta existentes.
 */
export function withUtm(
  href: string,
  { source = 'dondeayudarvenezuela.com', medium = 'referral' }: UtmOptions = {},
): string {
  try {
    const url = new URL(href)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return href
    url.searchParams.set('utm_source', source)
    url.searchParams.set('utm_medium', medium)
    return url.toString()
  } catch {
    return href
  }
}

/**
 * Genera un identificador de URL estable a partir del título de una campaña.
 * Se usa como base del slug de la página de afiche imprimible.
 */
export function campaignSlug(title: string): string {
  return title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Genera slugs únicos para una lista ordenada de campañas. Dos campañas pueden
 * compartir título (p. ej. "Venezuela Earthquake Relief" de organizaciones
 * distintas); en ese caso se añade un sufijo numérico. Es determinista para un
 * mismo orden de entrada, así que getStaticPaths y las tarjetas producen los
 * mismos slugs. Fuente única de verdad.
 */
export function posterSlugs(titles: readonly string[]): string[] {
  const counts = new Map<string, number>()
  return titles.map((title) => {
    const base = campaignSlug(title)
    const n = counts.get(base) ?? 0
    counts.set(base, n + 1)
    return n === 0 ? base : `${base}-${n + 1}`
  })
}

/**
 * Ruta de la página de afiche imprimible de una campaña, por idioma.
 * es: /imprimir/<slug>/   ·   en: /en/print/<slug>/
 */
export function posterPath(locale: 'es' | 'en', slug: string): string {
  return locale === 'en' ? `/en/print/${slug}/` : `/imprimir/${slug}/`
}
