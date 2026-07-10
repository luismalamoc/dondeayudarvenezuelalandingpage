import type { Categoria, Locale } from '../data/directory'

export type { Locale }

export interface UiStrings {
  htmlLang: string
  ogLocale: string
  ogLocaleAlternate: string
  skipToContent: string
  brand: string
  langSwitchLabel: string
  menuLabel: string
  menuNavLabel: string
  menuHome: string
  menuAbout: string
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
  avoidHeading: string
  avoidSubheading: string
  infoHeading: string
  infoSubheading: string
  pressHeading: string
  pressSubheading: string
  helpGroups: Record<string, string>
  donateGroups: Record<string, string>
  ctaVisit: string
  ctaAvoid: string
  socialWebsite: string
  footerMadeWith: string
  footerHeartSr: string
  footerSeeAbout: string
  backToTop: string
  printButton: string
  posterScanLabel: string
  posterUrlLabel: string
  posterPrintAction: string
  posterAntifraud: string
  posterFooter: string
  posterBack: string
  posterContext: string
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

export interface AboutStrings {
  metaTitle: string
  metaDescription: string
  eyebrow: string
  heading: string
  intro: string
  altBefore: string
  altLink: string
  altAfter: string
  openHeading: string
  openBefore: string
  openLink: string
  openAfter: string
  aiHeading: string
  aiBefore: string
  aiJsonLink: string
  aiMid: string
  aiLlmsLink: string
  aiAfter: string
  contactHeading: string
  contactBefore: string
  contactMid: string
  contactAfter: string
  backHome: string
}

const UI: Record<Locale, UiStrings> = {
  es: {
    htmlLang: 'es',
    ogLocale: 'es_VE',
    ogLocaleAlternate: 'en_US',
    skipToContent: 'Ir al contenido',
    brand: '¿Dónde ayudar a Venezuela?',
    langSwitchLabel: 'Cambiar idioma',
    menuLabel: 'Menú',
    menuNavLabel: 'Secciones',
    menuHome: 'Inicio',
    menuAbout: 'Acerca',
    eyebrowPrefix: 'Meta-sitio del terremoto del 24 de junio de 2026 · ',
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
    helpHeading: 'Plataformas de ayuda',
    donateHeading: 'Elige una causa y dona',
    donateSubheading:
      'Organizaciones y campañas que también reciben donaciones para la emergencia.',
    avoidHeading: 'Dónde NO donar',
    avoidSubheading:
      'Organizaciones que perdieron su independencia. Te recomendamos evitarlas como canal de donación.',
    infoHeading: 'Periodismo y verificación',
    infoSubheading:
      'Organizaciones venezolanas de periodismo independiente y verificación de datos que investigan la emergencia del terremoto, muchas veces frente a la censura. Síguelas en sus canales y redes.',
    pressHeading: 'Quién lo está contando',
    pressSubheading:
      'Periodistas y comunicadores que informan sobre el terremoto y su contexto, muchas veces frente a la censura. Síguelos en sus redes y canales.',
    helpGroups: {
      personas: 'Buscar personas',
      mapas: 'Mapas y reportes',
      acopio: 'Acopio y logística',
      salud: 'Salud y hospitales',
      rescate: 'Rescate',
      mascotas: 'Mascotas',
      servicios: 'Denuncias y ayuda cercana',
      directorios: 'Directorios verificados',
    },
    donateGroups: {
      ninez: 'Niñez',
      comida: 'Comida',
      salud: 'Salud y medicinas',
      rescate: 'Rescate y bomberos',
      fe: 'Iglesia y fe',
      fondos: 'Fondos y ONG',
      mascotas: 'Mascotas',
      vias: 'Otras vías',
    },
    ctaVisit: 'Visitar',
    ctaAvoid: 'Por qué evitarla',
    socialWebsite: 'Sitio web',
    footerMadeWith: 'Hecho con',
    footerHeartSr: 'corazón',
    footerSeeAbout: 'Ver Acerca',
    backToTop: 'Volver arriba',
    printButton: 'Imprimir',
    posterScanLabel: 'Escanea el código para donar',
    posterUrlLabel: 'O visita',
    posterPrintAction: 'Imprimir / Guardar como PDF',
    posterAntifraud: 'Verifica siempre el canal oficial antes de donar.',
    posterFooter: 'Directorio de ayuda tras el terremoto de Venezuela (junio 2026)',
    posterBack: 'Volver al directorio',
    posterContext:
      'El terremoto del 24 de junio golpeó fuerte a Venezuela. Son muchas las familias afectadas y muchas las personas que quieren hacer algo para ayudar.',
    categoryLabels: {
      Acción: 'Acción',
      Ayuda: 'Ayuda',
      Donar: 'Donar',
      Info: 'Investigación',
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
    menuLabel: 'Menu',
    menuNavLabel: 'Sections',
    menuHome: 'Home',
    menuAbout: 'About',
    eyebrowPrefix: 'Meta-site for the June 24, 2026 earthquake · ',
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
    helpHeading: 'Help platforms',
    donateHeading: 'Choose a cause and donate',
    donateSubheading:
      'Organizations and campaigns that are also receiving donations for the emergency.',
    avoidHeading: 'Where NOT to donate',
    avoidSubheading:
      'Organizations that lost their independence. We recommend avoiding them as a donation channel.',
    infoHeading: 'Journalism & fact-checking',
    infoSubheading:
      'Venezuelan independent journalism and fact-checking organizations investigating the earthquake emergency, often in the face of censorship. Follow them on their channels and networks.',
    pressHeading: 'Who is reporting it',
    pressSubheading:
      'Journalists and communicators reporting on the earthquake and its context, often in the face of censorship. Follow them on their networks and channels.',
    helpGroups: {
      personas: 'Find people',
      mapas: 'Maps & reports',
      acopio: 'Aid & logistics',
      salud: 'Health & hospitals',
      rescate: 'Rescue',
      mascotas: 'Pets',
      servicios: 'Reports & local help',
      directorios: 'Verified directories',
    },
    donateGroups: {
      ninez: 'Children',
      comida: 'Food',
      salud: 'Health & medicine',
      rescate: 'Rescue & firefighters',
      fe: 'Church & faith',
      fondos: 'Funds & NGOs',
      mascotas: 'Pets',
      vias: 'Other channels',
    },
    ctaVisit: 'Visit',
    ctaAvoid: 'Why avoid it',
    socialWebsite: 'Website',
    footerMadeWith: 'Made with',
    footerHeartSr: 'heart',
    footerSeeAbout: 'See About',
    backToTop: 'Back to top',
    printButton: 'Print',
    posterScanLabel: 'Scan the code to donate',
    posterUrlLabel: 'Or visit',
    posterPrintAction: 'Print / Save as PDF',
    posterAntifraud: 'Always verify the official channel before donating.',
    posterFooter: 'Aid directory after the Venezuela earthquake (June 2026)',
    posterBack: 'Back to the directory',
    posterContext:
      'The June 24 earthquake hit Venezuela hard. Many families were affected, and many people want to do something to help.',
    categoryLabels: {
      Acción: 'Action',
      Ayuda: 'Help',
      Donar: 'Donate',
      Info: 'Research',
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

const ABOUT: Record<Locale, AboutStrings> = {
  es: {
    metaTitle: 'Acerca · ¿Dónde ayudar a Venezuela?',
    metaDescription:
      'Quién está detrás de este directorio de ayuda para el terremoto de Venezuela de 2026, por qué es de código abierto y cómo colaborar.',
    eyebrow: 'Acerca',
    heading: 'Por qué existe este sitio',
    intro:
      'Me di la tarea de reunir en un solo lugar todas las campañas, organizaciones e iniciativas ciudadanas —y las personas— que están ayudando tras el terremoto del 24 de junio de 2026 en mi país, Venezuela. La idea es simple: que quien quiera ayudar encuentre rápido un canal verificado y que su aporte llegue directo, sin intermediarios y sin caer en fraudes. Este sitio no recibe ni gestiona donaciones; solo enlaza a los canales oficiales de cada organización.',
    altBefore: 'Este sitio también está disponible en su dominio alterno ',
    altLink: 'https://www.wheretohelpvenezuela.com/',
    altAfter: '.',
    openHeading: 'Código abierto y auditable',
    openBefore:
      'Hasta donde he visto, es la única iniciativa de este tipo con el código completamente abierto. Está publicado bajo licencia MIT en ',
    openLink: 'GitHub',
    openAfter:
      ', así que cualquiera puede auditarlo, revisar cómo se construye, proponer mejoras, corregir un dato o sugerir nuevas organizaciones. En un sitio anti-fraude la transparencia es parte del punto: no tienes que confiar en mi palabra, puedes revisar el código.',
    aiHeading: 'Preparado para IA',
    aiBefore:
      'El sitio también está pensado para que lo pueda consumir una inteligencia artificial. Los datos se exponen en formatos abiertos y legibles por máquinas: ',
    aiJsonLink: '/directory.json',
    aiMid: ' reúne todos los enlaces y descripciones, y ',
    aiLlmsLink: '/llms.txt',
    aiAfter:
      ' ofrece un resumen en el formato llmstxt.org. Así, un asistente o modelo de lenguaje puede leer, citar y recomendar estos recursos con datos al día.',
    contactHeading: 'Contacto y colaboración',
    contactBefore:
      'Soy Luis Alamo. Si quieres sumar una organización, reportar un error o colaborar, escríbeme a ',
    contactMid: ' o por ',
    contactAfter: '. Toda ayuda para mantener el directorio preciso y actualizado es bienvenida.',
    backHome: 'Volver al inicio',
  },
  en: {
    metaTitle: 'About · Where to help Venezuela?',
    metaDescription:
      'Who is behind this aid directory for the 2026 Venezuela earthquake, why it is open source and how to collaborate.',
    eyebrow: 'About',
    heading: 'Why this site exists',
    intro:
      'I took on the task of gathering in one place all the campaigns, organizations and citizen initiatives —and the people— helping after the June 24, 2026 earthquake in my country, Venezuela. The idea is simple: that anyone who wants to help quickly finds a verified channel and that their contribution reaches it directly, without middlemen and without falling for fraud. This site does not receive or manage donations; it only links to each organization’s official channels.',
    altBefore: 'This site is also available at its alternate domain ',
    altLink: 'https://www.wheretohelpvenezuela.com/',
    altAfter: '.',
    openHeading: 'Open source and auditable',
    openBefore:
      'As far as I have seen, it is the only initiative of its kind with fully open code. It is published under the MIT license on ',
    openLink: 'GitHub',
    openAfter:
      ', so anyone can audit it, review how it is built, propose improvements, correct a detail or suggest new organizations. On an anti-fraud site, transparency is part of the point: you don’t have to take my word for it, you can review the code.',
    aiHeading: 'AI-friendly',
    aiBefore:
      'The site is also designed to be consumed by artificial intelligence. The data is exposed in open, machine-readable formats: ',
    aiJsonLink: '/en/directory.json',
    aiMid: ' gathers every link and description, and ',
    aiLlmsLink: '/en/llms.txt',
    aiAfter:
      ' offers a summary in the llmstxt.org format. This way, an assistant or language model can read, cite and recommend these resources with up-to-date data.',
    contactHeading: 'Contact and collaboration',
    contactBefore:
      'I’m Luis Alamo. If you want to add an organization, report an error or collaborate, write to me at ',
    contactMid: ' or via ',
    contactAfter: '. Any help to keep the directory accurate and up to date is welcome.',
    backHome: 'Back to home',
  },
}

export function getUi(locale: Locale): UiStrings {
  return UI[locale]
}

export function getMeta(locale: Locale): MetaStrings {
  return META[locale]
}

export function getAbout(locale: Locale): AboutStrings {
  return ABOUT[locale]
}

export function localizedPath(locale: Locale, path = ''): string {
  const clean = path.replace(/^\/+/, '')
  const base = locale === 'en' ? '/en/' : '/'
  return `${base}${clean}`
}

export function aboutPath(locale: Locale): string {
  return locale === 'en' ? '/en/about/' : '/acerca/'
}
