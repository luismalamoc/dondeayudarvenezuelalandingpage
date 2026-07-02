import type { Categoria, Locale } from '../data/directory'

export type { Locale }

export interface UiStrings {
  htmlLang: string
  ogLocale: string
  ogLocaleAlternate: string
  skipToContent: string
  brand: string
  langSwitchLabel: string
  eyebrowPrefix: string
  eyebrowLink: string
  h1: string
  intro: string
  directoryButton: string
  directoryButtonShort: string
  searchPlaceholder: string
  searchSrLabel: string
  close: string
  dialogLabel: string
  alphabetNavLabel: string
  jumpToPrefix: string
  resultSingular: string
  resultPlural: string
  resultsForPrefix: string
  resultsForSuffix: string
  emptyState: string
  showMoreLabel: string
  hide: string
  helpHeading: string
  donateHeading: string
  donateSubheading: string
  donateDisclaimerBefore: string
  donateDisclaimerLink: string
  donateDisclaimerAfter: string
  avoidHeading: string
  avoidSubheading: string
  infoHeading: string
  infoSubheading: string
  pressHeading: string
  pressSubheading: string
  ctaVisit: string
  ctaAvoid: string
  socialWebsite: string
  footerMadeWith: string
  footerHeartSr: string
  footerAudit: string
  footerGithub: string
  footerContact: string
  footerContactAlt: string
  categoryLabels: Record<Categoria, string>
}

export interface MetaStrings {
  title: string
  description: string
  siteName: string
  ogImageAlt: string
  aboutName: string
  aboutDescription: string
}

const UI: Record<Locale, UiStrings> = {
  es: {
    htmlLang: 'es',
    ogLocale: 'es_VE',
    ogLocaleAlternate: 'en_US',
    skipToContent: 'Ir al contenido',
    brand: '¿Dónde ayudar a Venezuela?',
    langSwitchLabel: 'Cambiar idioma',
    eyebrowPrefix: 'Meta-sitio · Terremoto 24 de junio de 2026 · ',
    eyebrowLink: 'Ver detalles',
    h1: 'Unimos esfuerzos para ayudar a Venezuela',
    intro:
      'Un directorio de iniciativas verificadas que ya reciben ayuda tras el terremoto. Tú eliges dónde colaborar y tu aporte llega directo a cada organización.',
    directoryButton: 'Directorio',
    directoryButtonShort: 'A-Z',
    searchPlaceholder: 'Buscar…',
    searchSrLabel: 'Buscar por título',
    close: 'Cerrar',
    dialogLabel: 'Directorio de ayuda de la A a la Z',
    alphabetNavLabel: 'Índice alfabético',
    jumpToPrefix: 'Ir a ',
    resultSingular: 'resultado',
    resultPlural: 'resultados',
    resultsForPrefix: ' para «',
    resultsForSuffix: '»',
    emptyState: 'No encontramos resultados. Prueba con otro término.',
    showMoreLabel: 'Ver más',
    hide: 'Ocultar',
    helpHeading: 'Otras formas de ayudar y encontrar ayuda',
    donateHeading: 'Otras formas de donar',
    donateSubheading:
      'Organizaciones y campañas que también reciben donaciones para la emergencia.',
    donateDisclaimerBefore:
      'No recibimos ni gestionamos donaciones. El botón de donar te lleva al canal oficial de cada organización y te mostramos el dominio real antes de que salgas. Para ver qué trampas evitar antes de transferir, lee ',
    donateDisclaimerLink: 'cómo donar sin caer en fraude',
    donateDisclaimerAfter: '.',
    avoidHeading: 'Dónde NO donar',
    avoidSubheading:
      'Organizaciones que perdieron su independencia. Te recomendamos evitarlas como canal de donación.',
    infoHeading: 'Información adicional',
    infoSubheading:
      'Fuentes para verificar organizaciones, contrastar las cifras del terremoto y seguir la actividad sísmica: organismos oficiales, periodismo independiente, derechos humanos e internet libre.',
    pressHeading: 'Quién lo está contando',
    pressSubheading:
      'Periodistas y comunicadores que informan sobre el terremoto y su contexto, muchas veces frente a la censura. Síguelos en sus redes y canales.',
    ctaVisit: 'Visitar',
    ctaAvoid: 'Por qué evitarla',
    socialWebsite: 'Sitio web',
    footerMadeWith: 'Hecho con',
    footerHeartSr: 'corazón',
    footerAudit: '. Puedes auditar el código fuente, es un proyecto open source en ',
    footerGithub: 'GitHub',
    footerContact: ', o escribe a ',
    footerContactAlt: ' o por ',
    categoryLabels: {
      Acción: 'Acción',
      Ayuda: 'Ayuda',
      Donar: 'Donar',
      Info: 'Info',
      Evitar: 'Evitar',
      Prensa: 'Prensa',
    },
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    ogLocaleAlternate: 'es_VE',
    skipToContent: 'Skip to content',
    brand: 'Where to help Venezuela?',
    langSwitchLabel: 'Change language',
    eyebrowPrefix: 'Meta-site · June 24, 2026 earthquake · ',
    eyebrowLink: 'See details',
    h1: 'Joining forces to help Venezuela',
    intro:
      'A directory of verified initiatives already receiving aid after the earthquake. You choose where to help and your contribution reaches each organization directly.',
    directoryButton: 'Directory',
    directoryButtonShort: 'A-Z',
    searchPlaceholder: 'Search…',
    searchSrLabel: 'Search by title',
    close: 'Close',
    dialogLabel: 'Aid directory from A to Z',
    alphabetNavLabel: 'Alphabetical index',
    jumpToPrefix: 'Go to ',
    resultSingular: 'result',
    resultPlural: 'results',
    resultsForPrefix: ' for “',
    resultsForSuffix: '”',
    emptyState: 'No results found. Try another term.',
    showMoreLabel: 'Show more',
    hide: 'Hide',
    helpHeading: 'Other ways to help and find help',
    donateHeading: 'Other ways to donate',
    donateSubheading:
      'Organizations and campaigns that are also receiving donations for the emergency.',
    donateDisclaimerBefore:
      'We do not receive or manage donations. The donate button takes you to each organization\u2019s official channel and we show you the real domain before you leave. To learn which traps to avoid before transferring, read ',
    donateDisclaimerLink: 'how to donate without falling for fraud',
    donateDisclaimerAfter: '.',
    avoidHeading: 'Where NOT to donate',
    avoidSubheading:
      'Organizations that lost their independence. We recommend avoiding them as a donation channel.',
    infoHeading: 'Additional information',
    infoSubheading:
      'Sources to verify organizations, contrast the earthquake figures and follow seismic activity: official bodies, independent journalism, human rights and free internet.',
    pressHeading: 'Who is reporting it',
    pressSubheading:
      'Journalists and communicators reporting on the earthquake and its context, often in the face of censorship. Follow them on their networks and channels.',
    ctaVisit: 'Visit',
    ctaAvoid: 'Why avoid it',
    socialWebsite: 'Website',
    footerMadeWith: 'Made with',
    footerHeartSr: 'heart',
    footerAudit: '. You can audit the source code, it is an open source project on ',
    footerGithub: 'GitHub',
    footerContact: ', or write to ',
    footerContactAlt: ' or via ',
    categoryLabels: {
      Acción: 'Action',
      Ayuda: 'Help',
      Donar: 'Donate',
      Info: 'Info',
      Evitar: 'Avoid',
      Prensa: 'Press',
    },
  },
}

const META: Record<Locale, MetaStrings> = {
  es: {
    title: '¿Dónde ayudar a Venezuela? — Terremoto 2026: dónde donar, reportar y denunciar',
    description:
      'Directorio que reúne las plataformas activas tras el terremoto de Venezuela (junio 2026): dónde donar, reportar daños, denunciar irregularidades, buscar personas y encontrar ayuda profesional.',
    siteName: '¿Dónde ayudar a Venezuela?',
    ogImageAlt: '¿Dónde ayudar a Venezuela? Directorio de ayuda tras el terremoto de 2026',
    aboutName: 'Terremoto de Venezuela 2026',
    aboutDescription:
      'Terremoto ocurrido el 24 de junio de 2026 en Venezuela y la respuesta ciudadana para ayudar a las personas afectadas.',
  },
  en: {
    title: 'Where to help Venezuela? — 2026 Earthquake: where to donate, report and denounce',
    description:
      'A directory that gathers the active platforms after the Venezuela earthquake (June 2026): where to donate, report damage, denounce irregularities, search for people and find professional help.',
    siteName: 'Where to help Venezuela?',
    ogImageAlt: 'Where to help Venezuela? Aid directory after the 2026 earthquake',
    aboutName: '2026 Venezuela earthquake',
    aboutDescription:
      'Earthquake that occurred on June 24, 2026 in Venezuela and the citizen response to help the people affected.',
  },
}

export function getUi(locale: Locale): UiStrings {
  return UI[locale]
}

export function getMeta(locale: Locale): MetaStrings {
  return META[locale]
}

export function localizedPath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+/, '')
  const base = locale === 'en' ? '/en/' : '/'
  return `${base}${clean}`
}
