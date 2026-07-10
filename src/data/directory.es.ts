import type { AccionRaw, PortalRaw, PeriodistaRaw } from './directory'

export const acciones = [
  {
    title: 'Dona ahora',
    description:
      'Yummy es la superapp venezolana de transporte y delivery; en la emergencia se volvió la forma más fácil y confiable de donar desde cualquier parte del mundo con tarjeta internacional, cripto o Pago Móvil. Yummy y sus aliados igualan el 25% de cada donación y la convierten en acción directa en el terreno, desde conectividad para rescatistas y damnificados hasta ayuda en las zonas más afectadas. Liderada por su fundador y CEO, Vicente Zavarce.',
    href: 'https://dona.yummyrides.com/',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    x: 'https://x.com/metavarce',
    keywords: ['cripto', 'tarjeta', 'yummy', 'zavarce'],
  },
  {
    title: 'Reportar daños',
    description:
      'Reporta tu edificación con dirección y fotos, y un ingeniero civil o arquitecto voluntario evalúa su habitabilidad (ATC-20 y EMS-98) y te envía un informe. Gratis y sin registro. Iniciativa de Hacha y Machete.',
    href: 'https://www.sismoayudave.com/',
    socials: [
      'https://www.instagram.com/hacha.machete/',
      'https://www.instagram.com/adrireyes.bim/',
    ],
    keywords: ['edificios', 'estructuras', 'ingeniero', 'habitabilidad'],
  },
  {
    title: 'Efecto Red',
    description:
      'Conéctate gratis por WhatsApp con profesionales voluntarios: salud mental, médicos, ingenieros, alojamiento temporal y apoyo a niños, dentro y fuera de Venezuela.',
    href: 'https://efecto-red.com/',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    keywords: ['voluntarios', 'medicos', 'psicologo'],
  },
] satisfies AccionRaw[]

export const portales = [
  {
    tag: 'Personas',
    title: 'Red de Emergencia',
    description:
      'Busca personas desaparecidas, niños encontrados, hospitales y voluntarios. Incluye una guía rápida para la comunidad.',
    href: 'https://redayudavenezuela.com/',
    grupo: 'personas',
    keywords: ['hospitales', 'voluntarios', 'sismo'],
  },
  {
    tag: 'Desaparecidos',
    title: 'Desaparecidos Terremoto Venezuela',
    description:
      'Plataforma ciudadana para buscar personas desaparecidas tras el terremoto. Reporta a alguien con su nombre y última ubicación, o usa el reconocimiento facial para confirmar que una persona está a salvo. No gestiona dinero ni donaciones.',
    href: 'https://desaparecidosterremotovenezuela.com/',
    grupo: 'personas',
    instagram: 'https://www.instagram.com/terremotovenezuelaredes/',
    keywords: ['personas', 'reconocimiento facial', 'sismo'],
  },
  {
    tag: 'Desaparecidos',
    title: 'Venezuela Te Busca',
    description:
      'Registro ciudadano, voluntario y sin fines de lucro para localizar a personas desaparecidas tras el terremoto. Reúne miles de reportes de personas por localizar y ya localizadas, cruzando información de decenas de fuentes y hospitales. No vende ni comparte tus datos.',
    href: 'https://venezuelatebusca.com/',
    grupo: 'personas',
    keywords: ['personas', 'localizar', 'hospitales'],
  },
  {
    tag: 'Mapa ciudadano',
    title: 'terremotoVE',
    description:
      'Mapa colaborativo de Acceso Libre que documenta edificios colapsados y personas desaparecidas tras el terremoto para coordinar a familias, rescatistas y organismos de respuesta. Cualquiera puede reportar en minutos y sin crear cuenta; incluye números de emergencia y un directorio de recursos. Publica nombres y cédulas solo cuando es indispensable y explica en su política de datos cómo protege esa información.',
    href: 'https://terremotove.com/',
    grupo: 'mapas',
    instagram: 'https://x.com/AccesoLibreRed',
    keywords: ['mapa', 'edificios', 'acceso libre'],
  },
  {
    tag: 'Mapa de emergencia',
    title: 'Unidos Venezuela',
    description:
      'Mapa en vivo que reúne reportes de la emergencia tras el terremoto a partir de múltiples fuentes: filtra por tipo y estado, aporta datos y consulta el directorio de recursos. Ofrece una API pública y explica cómo funciona.',
    href: 'https://unidosvenezuela.io/',
    grupo: 'mapas',
    keywords: ['mapa', 'reportes', 'api'],
  },
  {
    tag: 'Mapa de ayuda',
    title: 'Hazlo Hoy — Venezuela Ayuda',
    description:
      'Plataforma comunitaria con un mapa en vivo de la emergencia: busca o reporta desaparecidos, avisa que estás a salvo, reporta edificios dañados, pide ayuda u ofrece tu apoyo y encuentra centros de acopio. Iniciativa ciudadana independiente.',
    href: 'https://terremoto.hazlohoy.org/',
    grupo: 'mapas',
    instagram: 'https://www.instagram.com/terremoto.hazlohoy/',
    keywords: ['mapa', 'edificios', 'desaparecidos'],
  },
  {
    tag: 'Búsqueda unificada',
    title: 'Data Proven — Deep Search',
    description:
      'Búsqueda unificada que consulta a la vez varias apps ciudadanas de desaparecidos y personas encontradas tras el terremoto, estandarizando reportes duplicados o contradictorios. También reúne edificaciones y casos. Esfuerzo ciudadano que conecta iniciativas sin reemplazarlas; cada caso debe confirmarse en campo.',
    href: 'https://venezuela.dataproven.org/',
    grupo: 'personas',
    keywords: ['desaparecidos', 'deep search', 'apps'],
  },
  {
    tag: 'Personas',
    title: 'Venezuela Reporta',
    description:
      'Registro comunitario, gratuito y sin fines de lucro que consolida decenas de miles de reportes de personas desaparecidas, encontradas y hospitalizadas tras el terremoto, cruzando múltiples fuentes y depurando duplicados. Busca por nombre, cédula o zona en un solo buscador. Iniciativa civil independiente, sin afiliación ni financiación política; la información la envía la comunidad y no está verificada.',
    href: 'https://venezuelareporta.org/',
    grupo: 'personas',
    keywords: ['desaparecidos', 'hospitales', 'sismo'],
  },
  {
    tag: 'Centros de acopio',
    title: 'Te Ayudo Venezuela',
    description:
      'App social que reúne cientos de centros de acopio dentro y fuera de Venezuela y muestra en tiempo real qué insumos necesita cada uno. Busca por zona, mira el mapa, contáctalos directamente y accede a recursos de desaparecidos y emergencias. Iniciativa humanitaria que no administra los insumos.',
    href: 'https://teayudovenezuela.org/',
    grupo: 'acopio',
    instagram: 'https://www.instagram.com/sisnova.io/',
    keywords: ['insumos', 'mapa'],
  },
  {
    tag: 'Centros de acopio',
    title: 'Ayuda por Venezuela',
    description:
      'Plataforma ciudadana e informativa, sin fines de lucro, que centraliza cientos de centros de acopio activos tras el terremoto —dentro y fuera de Venezuela— y comunidades que necesitan ayuda. Filtra por estado, país e insumo, ubica el punto más cercano para dejar donaciones o ser voluntario, y registra nuevos puntos. La información la aporta la comunidad y la verifica el equipo voluntario.',
    href: 'https://ayudaparavenezuela.com/',
    grupo: 'acopio',
    keywords: ['insumos', 'voluntarios', 'mapa'],
  },
  {
    tag: 'Donación física',
    title: 'Donamos Venezuela',
    description:
      'Conecta productos donados, personas que pueden trasladarlos y centros que los reciben. Publica lo que tienes o una necesidad, ofrece una ruta de transporte y coordina la entrega; cada donación se revisa y valida. No maneja dinero ni procesa pagos.',
    href: 'https://www.donamosvenezuela.com/',
    grupo: 'acopio',
    instagram: 'https://www.instagram.com/donamosvenezuela/',
    keywords: ['transporte', 'insumos', 'logistica'],
  },
  {
    tag: 'Mano a mano',
    title: 'Da una Mano',
    description:
      'Plataforma que coordina ayuda humanitaria en Venezuela tras el terremoto: conecta a quien necesita con quien puede dar y evita el desperdicio. Publica una solicitud o explora las existentes filtrando por municipio, categoría y estado; ofrece tu ayuda y coordinen la entrega por WhatsApp. No administra dinero ni insumos.',
    href: 'https://daunamano.com/',
    grupo: 'acopio',
    instagram: 'https://www.instagram.com/daunamano.ve/',
    keywords: ['solicitudes', 'insumos', 'whatsapp'],
  },
  {
    tag: 'Coordinación',
    title: 'Ayuda en Camino',
    description:
      'Plataforma donde centros de acopio, refugios y ONG publican sus necesidades en tiempo real. Filtra por zona o tipo de suministro, comprométete a llevar lo que puedas y entrégalo en la dirección exacta.',
    href: 'https://ayudaencamino.com/',
    grupo: 'acopio',
    keywords: ['acopio', 'refugios', 'insumos'],
  },
  {
    tag: 'Insumos',
    title: 'De Mano en Mano',
    description:
      'Herramienta humanitaria sin fines de lucro que muestra en tiempo real los insumos que necesitan hospitales, refugios y comunidades verificados tras el terremoto. Es de solo lectura: revisa qué hace falta en cada punto y, si puedes, llévalo directamente.',
    href: 'https://www.demanoenmanove.org/',
    grupo: 'acopio',
    keywords: ['hospitales', 'refugios', 'suministros'],
  },
  {
    tag: 'Acopios y refugios',
    title: 'AcopioVE',
    description:
      'Mapa colaborativo con más de 600 centros de acopio y refugios temporales tras el terremoto. Ubica el punto más cercano, registra un nuevo centro u ofrece "techo solidario" para hospedar a familias damnificadas. Muestra además la intensidad sísmica sentida por zona.',
    href: 'https://acopiove.org/',
    grupo: 'acopio',
    keywords: ['refugios', 'techo solidario', 'mapa'],
  },
  {
    tag: 'Refugios',
    title: 'Refugios Venezuela',
    description:
      'Directorio de refugios y albergues temporales tras el terremoto: ubica el más cercano, consulta sus necesidades y registra nuevos espacios para acoger a las familias que perdieron su vivienda.',
    href: 'https://refugiosvenezuela.com/',
    grupo: 'acopio',
    keywords: ['albergues', 'damnificados', 'techo'],
  },
  {
    tag: 'Salud mental',
    title: 'Psicólogos Sin Fronteras Venezuela',
    description:
      'PSF Venezuela ofrece asistencia psicosocial gratuita a personas y comunidades afectadas por el terremoto: intervención en crisis, duelo y primeros auxilios psicológicos, también para venezolanos en el exterior.',
    href: 'https://psfvenezuela.wordpress.com/',
    grupo: 'salud',
    instagram: 'https://www.instagram.com/psfvenezuela/',
    keywords: ['duelo', 'terapia', 'psicosocial'],
  },
  {
    tag: 'Telemedicina',
    title: 'SOS UCV — Facultad de Medicina',
    description:
      'Iniciativa de la Facultad de Medicina de la Universidad Central de Venezuela (UCV) con cientos de médicos voluntarios que atienden en línea a ciudadanos en toda Venezuela tras el terremoto. Consultas de atención primaria y orientación médica (síntomas leves, dosis de medicamentos, heridas menores); no atiende emergencias de riesgo vital. Impulsada con la plataforma UMIA.',
    href: 'https://sosucv.umiasalud.com/',
    grupo: 'salud',
    keywords: ['medicos', 'consultas', 'ucv'],
  },
  {
    tag: 'Telemedicina',
    title: 'Reservadoc',
    description:
      'Respuesta médica de emergencia con miles de profesionales voluntarios —médicos, psicólogos, terapeutas y trabajadores sociales, dentro y fuera de Venezuela— que atienden gratis por videollamada tras el terremoto. Conéctate con el primero disponible sin instalar nada y recibe récipe digital si lo necesitas. Para consultas no urgentes; no reemplaza al 171 ni a las emergencias vitales.',
    href: 'https://sos.reservadoc.com/',
    grupo: 'salud',
    keywords: ['medicos', 'psicologo', 'videollamada'],
  },
  {
    tag: 'Hospitales',
    title: 'S.O.S. Hospitales Venezuela',
    description:
      'Red de información hospitalaria de emergencia tras el terremoto. Muestra un ranking, actualizado cada hora, de los insumos más necesitados por los hospitales y conecta con organizaciones que apoyan la respuesta humanitaria. La información pública es de solo lectura; los datos los actualizan colaboradores con código.',
    href: 'https://soshospitalesvzla.org/venezuela-solidaria',
    grupo: 'salud',
    keywords: ['insumos', 'ranking', 'medicinas'],
  },
  {
    tag: 'Hospitales',
    title: 'Hospitales en Venezuela',
    description:
      'Plataforma que centraliza el estado y las necesidades de los hospitales tras el terremoto: qué insumos y medicinas requiere cada centro, para orientar la ayuda directa a donde más hace falta.',
    href: 'https://hospitalesenvenezuela.com/',
    grupo: 'salud',
    keywords: ['insumos', 'medicinas', 'centros de salud'],
  },
  {
    tag: 'Rescate',
    title: 'Venezuela Rescate',
    description:
      'Red ciudadana de los Bomberos USB para reportar, coordinar y asistir en emergencias tras el terremoto: reporta zonas de emergencia (derrumbes, heridos o atrapados), registra o busca personas desaparecidas y encontradas, y consulta el listado consolidado de pacientes hospitalizados por hospital, estado o necesidad de ayuda.',
    href: 'https://venezuelarescate.com/',
    grupo: 'rescate',
    instagram: 'https://www.instagram.com/bomberosusb/',
    keywords: ['bomberos', 'atrapados', 'hospitales'],
  },
  {
    tag: 'Primera línea',
    title: 'Yummy Héroes',
    description:
      'Traslados gratis para quienes están en primera línea: médicos, bomberos, policías, rescatistas, Protección Civil, periodistas y más, con descuento automático de hasta $10.',
    href: 'https://heroes.yummyrides.com/',
    grupo: 'rescate',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    keywords: ['traslados', 'rescatistas', 'bomberos'],
  },
  {
    tag: 'SOS',
    title: 'Yummy SOS',
    description:
      'Plataforma de Yummy para reportar estructuras dañadas y emergencias tras el terremoto: sube fotos y la ubicación para acelerar los rescates y coordinar la respuesta.',
    href: 'https://sos.yummyrides.com/',
    grupo: 'rescate',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    keywords: ['edificios', 'estructuras', 'rescate'],
  },
  {
    tag: 'Mascotas',
    title: 'HuellaScan — S.O.S. Terremoto',
    description:
      'Red de emergencia para reportar y buscar mascotas perdidas o en refugio tras el terremoto. Publica foto, zona y contacto, consulta la galería de casos y el mapa "Se busca". Del servicio de perfiles digitales QR HuellaScan.',
    href: 'https://www.huellascan.com/terremoto',
    grupo: 'mascotas',
    instagram: 'https://instagram.com/huella_scan',
    keywords: ['perros', 'gatos', 'veterinaria'],
  },
  {
    tag: 'Mascotas',
    title: 'Mi Gente Ve — Patitas a Salvo',
    description:
      'Red comunitaria para reencontrar mascotas perdidas, encontradas o con necesidad médica tras el terremoto. Busca por zona en el mapa, reporta casos y accede a un directorio de clínicas veterinarias 24 h y fundaciones de rescate animal.',
    href: 'https://migenteve.com/',
    grupo: 'mascotas',
    keywords: ['perros', 'gatos', 'veterinaria'],
  },
  {
    tag: 'Denuncias',
    title: 'Denuncia Venezuela',
    description:
      'Plataforma ciudadana, independiente y sin fines de lucro para documentar y difundir denuncias durante la emergencia: robos a víctimas, desvío y bloqueo de ayuda humanitaria y abusos de poder. Modera los testimonios y los hace públicos para su revisión.',
    href: 'https://denunciavenezuela.com/',
    grupo: 'servicios',
    keywords: ['ayuda humanitaria', 'abusos', 'corrupcion'],
  },
  {
    tag: 'Cerca de ti',
    title: 'VZLA Ayuda',
    description: 'Pide o brinda ayuda cerca de ti, sin cuentas y al instante.',
    href: 'https://vzlayuda.com/',
    grupo: 'servicios',
    keywords: ['pedir ayuda', 'ofrecer ayuda', 'local'],
  },
  {
    tag: 'Conectividad',
    title: 'Reconecta Venezuela',
    description:
      'Cuando se cae la conexión, coordinar rescates se vuelve casi imposible. Reconecta Venezuela mapea puntos de internet satelital gratuito y teléfonos de emergencia para mantener comunicadas a las comunidades afectadas.',
    href: 'https://www.reconectavenezuela.com/',
    grupo: 'servicios',
    instagram: 'https://www.instagram.com/reconectavenezuela.wifi/',
    keywords: ['internet', 'wifi', 'satelital'],
  },
  {
    tag: 'Donar seguro',
    title: 'Donar Seguro',
    description:
      'Antes de donar, verifica. Directorio curado de organizaciones confiables tras el terremoto, con guías prácticas para no caer en fraudes.',
    href: 'https://donarseguro.com/',
    grupo: 'directorios',
    instagram: 'https://www.instagram.com/ea_fuenmayor/',
    keywords: ['verificadas', 'fraude', 'directorio'],
  },
  {
    tag: 'Guía completa',
    title: 'Apoya Venezuela',
    description:
      'Directorio que recopila recursos verificados tras el terremoto: dónde donar, salud y telemedicina, apoyo psicológico, inspección de estructuras, búsqueda de personas, coordinación de ayuda, mascotas, envío de remesas y voluntariado. Incluye una guía para donar desde España con deducción fiscal.',
    href: 'https://apoyavenezuela.org/',
    grupo: 'directorios',
    instagram: 'https://www.instagram.com/apoyavenezuela.app/',
    keywords: ['directorio', 'remesas', 'voluntariado'],
  },
  {
    tag: 'Directorio de enlaces',
    title: 'SOS Guía',
    description:
      'Directorio que reúne cientos de enlaces tras el terremoto: búsqueda y reporte de personas, hospitales y redes de socorro, donaciones verificadas, sismos y réplicas en vivo, líneas de emergencia y ayuda desde España, Estados Unidos y Colombia. Incluye una guía de supervivencia ante sismos. SOSguia.com redirige a este portal.',
    href: 'https://vzla.invertronico.com/',
    grupo: 'directorios',
    instagram: 'https://www.instagram.com/lnvertronico',
    keywords: ['directorio', 'replicas', 'hospitales'],
  },
  {
    tag: 'Centro de información',
    title: 'VeneConnect',
    description:
      'Espacio creado por venezolanos para mostrar lo bueno del país —empresas, talento, recursos y oportunidades—. Tras el terremoto habilitó un centro de información verificada: las fundaciones que están respondiendo (con su proceso de verificación), los puntos de recolección dentro y fuera del país y una guía de prevención, todo en un solo lugar.',
    href: 'https://www.veneconnect.com/',
    grupo: 'directorios',
    keywords: ['fundaciones', 'verificado', 'recoleccion'],
  },
  {
    tag: 'Telemedicina',
    title: 'LUZ en Venezuela — Salud',
    description:
      'Plataforma sin fines de lucro donde médicos y psiquiatras venezolanos en el exterior atienden gratis y por videollamada a personas en Venezuela tras el terremoto. Verifican las credenciales de cada profesional; el servicio es confidencial y no reemplaza las emergencias vitales.',
    href: 'https://salud.luzenvenezuela.org/',
    grupo: 'salud',
    keywords: ['psiquiatra', 'exterior'],
  },
  {
    tag: 'Mapa de datos',
    title: 'VE360 — Venezuela 360',
    description:
      'Plataforma de datos geoespaciales que documenta las afectaciones del terremoto de junio de 2026 con mapas, StoryMaps y registros de campo —por ejemplo, los urbanismos de la OPPPE en Caraballeda—, para facilitar el acceso público a información georreferenciada de la emergencia.',
    href: 'https://app.venezuela360.org/',
    grupo: 'mapas',
    instagram: 'https://www.instagram.com/ve360_/',
    socials: ['https://x.com/VE360_', 'https://www.youtube.com/@ve3602'],
    keywords: ['geoespacial', 'storymap', 'caraballeda'],
  },
] satisfies PortalRaw[]

export const campanasDeDonacion = [
  {
    tag: 'GlobalGiving',
    title: 'Venezuela Earthquake Relief Fund',
    description:
      'Fondo de GlobalGiving (organización 501(c)(3) con calificación de cuatro estrellas de Charity Navigator) que entrega financiamiento rápido y flexible a organizaciones locales para atención médica de emergencia, búsqueda y rescate, refugio temporal, alimentos, agua potable e insumos de higiene en las comunidades afectadas.',
    href: 'https://www.globalgiving.org/projects/venezuela-earthquake-relief-fund/',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/globalgiving/',
    keywords: ['agua', 'refugio', 'rescate'],
  },
  {
    tag: 'Hogar Bambi',
    title: 'Hogar y cuidado para la niñez huérfana',
    description:
      'Hogar Bambi Venezuela (Caracas) da hogar, educación, atención médica y alimentación a 120 niños y jóvenes huérfanos o en abandono. Con el terremoto agravando la crisis, su labor de protección a la niñez vulnerable es aún más urgente. Proyecto verificado y destacado en GlobalGiving.',
    href: 'https://www.globalgiving.org/projects/integral-support-program-for-children/',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/hogarbambi/',
    keywords: ['caracas', 'orfanato', 'infancia'],
  },
  {
    tag: 'UNICEF',
    title: 'Respuesta de emergencia para la niñez',
    description:
      'UNICEF escaló su respuesta tras los sismos del 24 de junio de 2026: estima 1,8 millones de personas afectadas, 680.000 de ellas niños. Lleva agua potable, salud, nutrición, protección infantil y educación a las familias damnificadas.',
    href: 'https://help.unicef.org/global/venezuela-earthquake',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/unicef/',
    keywords: ['ninez', 'agua', 'nutricion'],
  },
  {
    tag: 'Save the Children',
    title: 'Ayuda para la niñez',
    description:
      'Save the Children liberó 1,5 millones de dólares de su Fondo de Emergencia para la Niñez y trabaja con socios locales en salud, refugio, alimentos y protección infantil. Tiene calificación de 4 estrellas en Charity Navigator y por ahora duplica cada donación que recibe.',
    href: 'https://www.savethechildren.org/us/where-we-work/venezuela',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/savethechildren/',
    keywords: ['ninez', 'refugio', 'igualada'],
  },
  {
    tag: 'Gobierno de Canadá',
    title: 'Cruz Roja Canadiense — Fondo igualado',
    description:
      'Llamado de la Cruz Roja Canadiense por el terremoto: hasta el 14 de julio de 2026 el gobierno de Canadá iguala dólar por dólar cada donación individual, así que cada $1 se convierte en $2 para auxiliar a las personas afectadas. Es la Cruz Roja de Canadá, independiente de la venezolana.',
    href: 'https://www.redcross.ca/how-we-help/current-emergency-responses/venezuela-earthquakes',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/redcrosscanada/',
    keywords: ['igualada', 'canada', 'cruz roja'],
  },
  {
    tag: 'Internet libre',
    title: 'Internet para rescatistas y víctimas',
    description:
      'Campaña de la Asociación Conexión Segura y Libre (VE sin Filtro) para desplegar puntos de conexión a internet y recarga de celulares en Venezuela. Es clave porque el régimen bloquea sitios de internet libre, aislando a quienes coordinan rescates y buscan a sus familiares.',
    href: 'https://www.gofundme.com/f/internet-for-rescuers-and-earthquake-victims-in-venezuela',
    grupo: 'vias',
    instagram: 'https://x.com/conexionsegura',
    socials: [
      'https://x.com/vesinfiltro',
      'https://vesinfiltro.org/',
      'https://www.instagram.com/conexion_segura/',
    ],
    keywords: ['internet', 'conectividad', 'vesinfiltro'],
  },
  {
    tag: 'Bitcoin',
    title: 'Fondo de Emergencia Sismo VZLA 2026',
    description:
      'Dona en Bitcoin, sin bancos ni intermediarios y desde cualquier país: la Academia BTC de la UCAB (Universidad Católica Andrés Bello) abrió este fondo para hacer llegar la ayuda a los afectados por el terremoto de forma rápida y trazable.',
    href: 'https://btc.academiasucab.com/fondo-emergencia-sismo-vzla-2026/',
    grupo: 'vias',
    instagram: 'https://www.instagram.com/academiabtcucab/',
    keywords: ['bitcoin', 'cripto', 'ucab'],
  },
  {
    tag: 'Jesuitas',
    title: 'Fundación Loyola — Atención a emergencias',
    description:
      'Los Jesuitas de México abren sus puertas a Venezuela: la Fundación Loyola apoya a las familias afectadas por los sismos. Las donaciones se canalizan a través de la oficina Unidos en la Misión con el concepto "Emergencia 2026 MX".',
    href: 'https://www.fundacionloyola.mx/atenci%C3%B3n-a-emergencias',
    grupo: 'fe',
    instagram: 'https://www.instagram.com/fundacionloyola/',
    keywords: ['jesuitas', 'mexico', 'familias'],
  },
  {
    tag: 'Prepara Familia',
    title: 'Nutrición y salud infantil',
    description:
      'ONG venezolana que acompaña a niños hospitalizados o con enfermedades crónicas y a sus madres cuidadoras. Ante la emergencia del terremoto está llevando insumos médicos, pañales, toallitas húmedas y artículos de higiene personal y menstrual a los hospitales. Recibe donaciones por PayPal, Pago Móvil y transferencia.',
    href: 'https://preparafamilia.org/como-apoyar/',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/preparafamilia/',
    keywords: ['ninez', 'hospitales', 'paypal'],
  },
  {
    tag: 'Ayuda directa',
    title: 'HEVENF — Help for Venezuela Foundation',
    description:
      'Ayuda que llega y se ve: Help for Venezuela Foundation entrega en Caracas alimentos, insumos médicos, artículos de primera necesidad y colchones a las familias damnificadas por el terremoto. Recauda por GoFundMe.',
    href: 'https://www.gofundme.com/f/donahevenf',
    grupo: 'vias',
    instagram: 'https://www.instagram.com/helpforvenezuelafoundation',
    socials: ['https://www.hevenf.org/es'],
    keywords: ['colchones', 'caracas', 'damnificados'],
  },
  {
    tag: 'Fundana',
    title: 'Emergencia Venezuela',
    description:
      'Campaña de Fundana, fundación venezolana aliada de UNICEF con 34 años protegiendo a niños en situación de abandono o riesgo. Todas las donaciones van directo a Fundana en Venezuela para atender a la niñez vulnerable tras el terremoto.',
    href: 'https://www.gofundme.com/f/fundana-emergencia-venezuela',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/fundana_fundacion/',
    keywords: ['ninez', 'abandono', 'fundacion'],
  },
  {
    tag: 'Desde EE. UU.',
    title: 'Programa de Ayuda Humanitaria para Venezuela',
    description:
      'Organización con sede en Florida (PAHPV) que, en alianza con Locatel, equipa a Bomberos Universitarios y equipos de rescate con suministros médicos entregados directamente en Venezuela. Recibe donaciones desde EE. UU. por Zelle, PayPal y cheque.',
    href: 'https://www.ayudahumanitariavenezuela.org/donar/',
    grupo: 'rescate',
    instagram: 'https://www.instagram.com/ayudahumanitariavzla/',
    keywords: ['estados unidos', 'zelle', 'bomberos'],
  },
  {
    tag: 'Bomberos UCV',
    title: 'Equipos de rescate',
    description:
      'Los bomberos universitarios de la UCV están entre los primeros en entrar a los escombros. Esta campaña de Give Pan de Vida y la UCV Firefighters Foundation compra los equipos de rescate que necesitan, con entrega inmediata en Caracas.',
    href: 'https://donorbox.org/emergency-relief-for-venezuela-s-earthquake-survivors',
    grupo: 'rescate',
    instagram: 'https://www.instagram.com/givepandevida/',
    socials: [
      'https://www.instagram.com/ucvfirefighters/',
      'https://www.instagram.com/bomberosucv/',
    ],
    keywords: ['bomberos', 'ucv', 'caracas'],
  },
  {
    tag: 'Iglesia Católica',
    title: 'Cáritas de Venezuela',
    description:
      'El brazo humanitario de la Iglesia Católica venezolana, con presencia en todo el país. Tras el terremoto lleva alimentos, agua segura, atención en salud y kits de higiene a las familias más vulnerables, llegando incluso a las zonas más aisladas.',
    href: 'https://caritasvenezuela.org/donaciones/',
    grupo: 'fe',
    instagram: 'https://www.instagram.com/caritasdevzla/',
    keywords: ['iglesia', 'alimentos', 'higiene'],
  },
  {
    tag: 'Red Xavier',
    title: 'Emergencias SJ',
    description:
      'Cuatro obras jesuitas —Entreculturas, Alboan, Fe y Alegría y el Servicio Jesuita a Refugiados (JRS)— unidas en una sola respuesta al terremoto: refugio, artículos esenciales, protección y acompañamiento psicosocial para las familias afectadas.',
    href: 'https://emergencias-sj.org/emergencia-venezuela/',
    grupo: 'fe',
    instagram: 'https://www.instagram.com/alboanong/',
    keywords: ['jesuitas', 'refugio', 'psicosocial'],
  },
  {
    tag: 'Cristiana',
    title: "Samaritan's Purse",
    description:
      'Organización cristiana de respuesta a desastres que tras el terremoto aerotransportó insumos a Venezuela e instaló un hospital de campaña en La Guaira, capaz de atender a más de 100 pacientes al día con atención médica y agua potable.',
    href: 'https://www.samaritanspurse.org/article/samaritans-purse-responding-to-venezuela-quakes/',
    grupo: 'fe',
    instagram: 'https://www.instagram.com/samaritanspurse/',
    keywords: ['estados unidos', 'cristiana', 'hospital de campana'],
  },
  {
    tag: 'Iglesia Católica',
    title: 'Catholic Relief Services',
    description:
      'Una de las mayores agencias humanitarias católicas del mundo: es el brazo oficial de ayuda de los obispos de EE. UU. (USCCB) y miembro de Caritas Internationalis. Ya responde al terremoto con ayuda de emergencia para las familias afectadas al oeste de Caracas.',
    href: 'https://www.crs.org/donate/venezuela-earthquake',
    grupo: 'fe',
    instagram: 'https://www.instagram.com/catholicreliefservices/',
    keywords: ['catolica', 'estados unidos', 'caritas'],
  },
  {
    tag: 'Farmacias',
    title: 'Unidos por Venezuela — Farmatodo',
    description:
      'La cadena de farmacias más conocida de Venezuela pone su red de tiendas y logística al servicio de la emergencia: canaliza medicinas e insumos de primera necesidad directo a las personas afectadas por el terremoto.',
    href: 'https://www.farmatodo.com.ve/marcas/unidosporvenezuela',
    grupo: 'salud',
    instagram: 'https://www.instagram.com/farmatodovzla/',
    keywords: ['farmacia', 'medicinas', 'insumos'],
  },
  {
    tag: 'DVC',
    title: 'Dividendo Voluntario para la Comunidad',
    description:
      'Una de las organizaciones sociales con más trayectoria de Venezuela. Canaliza tu aporte hacia educación, salud y medios de vida en las comunidades más golpeadas por el terremoto, donde más se necesita.',
    href: 'https://www.dividendovoluntario.org/dona/',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/dvc_ve/',
    keywords: ['educacion', 'salud', 'comunidades'],
  },
  {
    tag: 'GoFundMe',
    title: 'I Love Venezuela Foundation — Ayuda de emergencia',
    description:
      'I Love Venezuela Foundation (We Love Foundation Inc.) se unió a Global Empowerment Mission para llevar una respuesta a gran escala tras el terremoto: alimentos, agua potable, atención médica, kits de higiene, refugio temporal y apoyo a las familias más vulnerables.',
    href: 'https://www.gofundme.com/f/emergency-relief-for-venezuela-earthquake-victims',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/welove_foundation/',
    keywords: ['agua', 'higiene', 'refugio'],
  },
  {
    tag: 'Healing Venezuela',
    title: 'Emergency Appeal — Earthquake in Venezuela',
    description:
      'Desde el Reino Unido, la organización benéfica Healing Venezuela vuelca su trabajo por la salud venezolana en la emergencia: apoya a hospitales, médicos residentes y servicios de rescate, y compra insumos médicos. Dona en libras por JustGiving.',
    href: 'https://www.justgiving.com/campaign/venezuelaearthquake2026',
    grupo: 'salud',
    instagram: 'https://www.instagram.com/healingvenezuela/',
    keywords: ['reino unido', 'hospitales', 'insumos'],
  },
  {
    tag: 'GEM',
    title: 'Global Empowerment Mission',
    description:
      'Organización 501(c)(3) que, junto a I Love Venezuela, destina una ayuda inicial de 35 millones de dólares: alimentos, agua, higiene, materiales para refugios e insumos médicos para hospitales de las zonas afectadas.',
    href: 'https://www.globalempowermentmission.org/es/mission/venezuela-earthquakes/',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/globalempowermentmission/',
    keywords: ['agua', 'refugio', 'hospitales'],
  },
  {
    tag: 'Sun.Risas',
    title: 'Venezuela Earthquake Relief',
    description:
      'Sun.Risas Inc, organización 501(c)(3) con sede en Doral (Florida), activa su red de respuesta de emergencia tras el terremoto. Junto a aliados y voluntarios locales entrega recursos esenciales y coordina la ayuda para las comunidades más afectadas.',
    href: 'https://fundraise.sunrisas.org/campaign/815513/donate',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/sun.risas/',
    socials: ['https://www.sunrisas.org/'],
    keywords: ['florida', 'recursos', 'comunidades'],
  },
  {
    tag: 'Fondo funerario',
    title: 'PANA Fondo Funerario',
    description:
      'Iniciativa del sector asegurador venezolano para acompañar a las familias en el proceso fúnebre, para que ningún venezolano se quede sin una despedida digna. Aporta en bolívares o dólares vía PagoDirecto.',
    href: 'https://dona.pagodirecto.com/en/donate/panafondofunerario',
    grupo: 'vias',
    instagram: 'https://www.instagram.com/panatech/',
    keywords: ['funerario', 'aseguradoras', 'pagodirecto'],
  },
  {
    tag: 'VACC Foundation',
    title: 'Venezuelan American Chamber of Commerce',
    description:
      'La Cámara de Comercio Venezolano-Americana moviliza a su red de empresas para responder al terremoto. Tu donación financia búsqueda y rescate, asistencia humanitaria, agua potable, insumos médicos y refugio temporal para las comunidades afectadas.',
    href: 'https://donate.stripe.com/eVq14m62u9BRdpm4Xw2sM02',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/venamcham_oficial/',
    keywords: ['rescate', 'agua', 'insumos'],
  },
  {
    tag: 'CADENA',
    title: 'Respuesta a emergencias',
    description:
      'ONG internacional de ayuda humanitaria con oficina en Venezuela y amplia experiencia en sismos y desastres. Ante el terremoto canaliza ayuda directa: rescate, agua segura, alimentos y atención a las familias afectadas.',
    href: 'https://donate.cadena.ngo/campaign/815508/donate',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/cadenainternational/',
    keywords: ['internacional', 'rescate', 'agua'],
  },
  {
    tag: 'Desde Argentina',
    title: 'Red de Ayuda a Venezuela',
    description:
      'Iniciativa de Alianza por Venezuela (organización de venezolanos en Argentina) que articula campañas solidarias para la respuesta al terremoto. Alianza no recibe ni administra donaciones: los fondos se transfieren directamente a las cuentas oficiales de ACNUR para alojamiento temporal, artículos de primera necesidad y protección de las comunidades afectadas.',
    href: 'https://alianzaporvenezuela.org/red-de-ayuda-a-venezuela/',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/alianzaxvenezuela/',
    keywords: ['argentina', 'acnur', 'refugio'],
  },
  {
    tag: 'Colombia',
    title: 'Fundación TAAP',
    description:
      'Fundación colombiana (Bogotá) que desde el primer día coordinó la respuesta ciudadana al terremoto: reconectó a miles de familias con sus desaparecidos, envió misiones médicas a hospitales colapsados y despachó decenas de toneladas de ayuda a Caracas, La Guaira y Caraballeda. Dona en pesos colombianos.',
    href: 'https://donaronline.org/fundacion-taap/nuestra-amistaap',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/fundaciontaap',
    keywords: ['colombia', 'desaparecidos', 'misiones medicas'],
  },
  {
    tag: 'Rescate aéreo',
    title: 'Patrulla Aérea Civil Colombiana',
    description:
      'Organización colombiana sin ánimo de lucro con 60 años llevando atención médica por vía aérea a zonas remotas y víctimas de catástrofes. Moviliza médicos, insumos y ayuda humanitaria a las comunidades afectadas por el terremoto; cada vuelo lleva personal de salud y rescatistas. Dona en pesos colombianos.',
    href: 'https://donaronline.org/patrulla-aerea-civil-colombiana/salvemos-vidas-en-venezuela',
    grupo: 'rescate',
    instagram: 'https://www.instagram.com/patrullaaereacivilcolombia/',
    keywords: ['colombia', 'aereo', 'medicos'],
  },
  {
    tag: 'Naciones Unidas',
    title: 'ONU — Fondo Humanitario para Venezuela',
    description:
      'Campaña de UN Crisis Relief, gestionada por la Oficina de la ONU para la Coordinación de Asuntos Humanitarios (OCHA). Las donaciones van al Fondo Humanitario para Venezuela, que trabaja con decenas de ONG locales y equipos de respuesta para llevar salud, agua segura, alimentos, refugio y educación a las familias afectadas por el terremoto.',
    href: 'https://crisisrelief.un.org/en/donate-venezuela-crisis',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/ocha_venezuela/',
    keywords: ['ocha', 'agua', 'refugio'],
  },
  {
    tag: 'CAF',
    title: 'Fondo Venezuela',
    description:
      'El banco de desarrollo de América Latina y el Caribe abrió un fondo oficial para el terremoto. Canaliza donaciones hacia la atención de la emergencia y la recuperación a largo plazo de las comunidades afectadas en Venezuela.',
    href: 'https://www.caf.com/fondo-venezuela',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/agendacaf/',
    keywords: ['banco', 'recuperacion', 'comunidades'],
  },
  {
    tag: 'Gotas de Esperanza',
    title: 'Llamado urgente por el terremoto',
    description:
      'Campaña de la fundación Gotas de Esperanza Venezuela, con un centro de acopio en Guanare, para llevar ayuda directa a las familias afectadas por el terremoto: agua potable, alimentos, kits de higiene, medicinas y primeros auxilios, y alojamiento temporal para quienes lo perdieron todo.',
    href: 'https://www.gofundme.com/f/llamado-urgente-por-terremoto-para-familias-en-venezuela',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/gotasevzla',
    keywords: ['agua', 'medicinas', 'guanare'],
  },
  {
    tag: 'Médicos Sin Fronteras',
    title: 'MSF — Dona para Venezuela',
    description:
      'Médicos Sin Fronteras prepara y distribuye kits médicos de emergencia desde el terremoto: ocho hospitales de Caracas y La Guaira ya recibieron suministros para unos 4.000 pacientes. Instaló una clínica móvil en La Guaira con médicos y profesionales de salud mental. Dona a través de su oficina en Chile (MSF Sudamérica).',
    href: 'https://www.msf.cl/fondo-de-emergencias-especial/',
    grupo: 'salud',
    instagram: 'https://www.instagram.com/msf_sudamerica/',
    keywords: ['medicos', 'clinica movil', 'chile'],
  },
  {
    tag: 'GoFundMe',
    title: 'VAMA Foundation',
    description:
      'La Venezuelan American Medical Association (VAMA), organización sin fines de lucro 501(c)(3) con sede en Florida, trabaja directamente con médicos y personal de ayuda en el terreno para atender a las víctimas del terremoto. Afirma destinar el 100% de las donaciones a labores de socorro y atención sanitaria; recauda por GoFundMe.',
    href: 'https://www.gofundme.com/f/help-vama',
    grupo: 'salud',
    instagram: 'https://www.instagram.com/vamainfo/',
    socials: ['https://vamainfo.com/'],
    keywords: ['medicos', 'florida', 'sanitaria'],
  },
  {
    tag: 'Salesianos',
    title: 'Misiones Salesianas',
    description:
      'Campaña de Misiones Salesianas (España) por el terremoto. Los Salesianos están en Venezuela desde 1894 y acompañan a las familias, niños y jóvenes afectados: atención a quienes perdieron su vivienda, apoyo educativo y comunitario, entrega de bienes básicos y recuperación de escuelas y parroquias dañadas. Su presencia previa permite identificar rápido dónde es más urgente actuar.',
    href: 'https://misionessalesianas.org/emergencia-terremotos-en-venezuela/',
    grupo: 'fe',
    instagram: 'https://www.instagram.com/misionessalesianas/',
    keywords: ['salesianos', 'espana', 'escuelas'],
  },
  {
    tag: 'Victoria Venezuela',
    title: 'Venezuela Earthquake Relief',
    description:
      'Victoria Venezuela Foundation, organización 501(c)(3) con sede en Weston (Florida), atiende a familias desplazadas en dos centros de apoyo —en Caracas (La Trinidad) y La Guaira (Caraballeda)— con alimentos, agua, insumos médicos, refugio y atención a la niñez. Deducible de impuestos en EE. UU. y procesado por Donorbox.',
    href: 'https://victoriavenezuelafoundation.org/venezuela-earthquake-relief/',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/victoriavenezuelafoundation/',
    keywords: ['florida', 'deducible', 'refugio'],
  },
  {
    tag: 'Niñez',
    title: 'Mamás con VZLA',
    description:
      'Red de madres voluntarias, fundada por Dana Jiménez y constituida como organización sin fines de lucro en Texas, que protege a la niñez de Venezuela tras el terremoto. Con su plataforma NiñosSeguros VE registra, verifica y reunifica de forma segura a niños separados de sus familias. Recauda por GoFundMe para atender a los más vulnerables.',
    href: 'https://www.gofundme.com/f/emergency-fund-to-protect-venezuelas-earthquake-children',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/mamasconvzla/',
    keywords: ['ninez', 'texas', 'reunificacion'],
  },
  {
    tag: 'Comida',
    title: 'Cocinando por Venezuela',
    description:
      'Fundación solidaria nacida tras el terremoto que, desde su cocina en Cumbres de Curumo (Caracas), prepara más de 3.000 comidas diarias para las familias afectadas en La Guaira, San Bernardino, El Junquito y otras zonas. También entrega insumos de primera necesidad y material médico. Recauda por GoFundMe, con un muro de donantes público y transparente.',
    href: 'https://www.gofundme.com/f/ayudanos-a-alimentar-a-mas-de-2000-personas-diarias',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/cocinandoxvzla/',
    socials: ['https://cocinandoporvenezuela.org/'],
    keywords: ['comida', 'caracas', 'insumos'],
  },
  {
    tag: 'Mascotas',
    title: 'Mi Primer Rescate',
    description:
      'Fundación venezolana de rescate animal que cuida a más de 100 perros y gatos rescatados. Las donaciones cubren su alimento y atención médica, aún más urgentes con la crisis que dejó el terremoto. Recauda por GoFundMe.',
    href: 'https://www.gofundme.com/f/support-mi-primer-rescates-100-rescued-pets',
    grupo: 'mascotas',
    instagram: 'https://www.instagram.com/miprimerrescate/',
    keywords: ['perros', 'gatos', 'rescate animal'],
  },
  {
    tag: 'Prótesis',
    title: 'Fundación Juan Pablo Santos',
    description:
      'Fundación de Juan Pablo Santos que, junto a Ortoprotecnica, fabrica y entrega prótesis a personas —incluidos niños— que perdieron sus piernas en el terremoto, para devolverles la movilidad. Dona por PayPal.',
    href: 'https://www.paypal.com/paypalme/fundacionjp2santos',
    grupo: 'salud',
    instagram: 'https://www.instagram.com/fundacionjuanpablo2santos/',
    socials: ['https://www.instagram.com/juanpablo2santos/'],
    keywords: ['protesis', 'movilidad', 'paypal'],
  },
  {
    tag: 'Comida',
    title: 'Donaciones Acaure',
    description:
      'Iniciativa de Acaure que sostiene la entrega de 1.500 kg de proteína a la semana —unas 8.000 porciones— a través de cocinas aliadas, para alimentar a afectados por el terremoto, rescatistas y voluntarios. Dona por transferencia (EUR y otras vías).',
    href: 'https://www.donacionesacaure.com/',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/acaure.ve/',
    keywords: ['proteina', 'cocinas', 'porciones'],
  },
  {
    tag: 'Meals4Hope',
    title: 'SOS Terremoto Venezuela',
    description:
      'Meals4Hope desarrolla programas comunitarios de alimentación y nutrición para niños y familias en comunidades pobres de Venezuela. Ante el terremoto activó su campaña SOS Terremoto para llevar comida y atención a las comunidades afectadas; declara destinar el 96% de las donaciones a sus programas. Dona en línea desde el exterior.',
    href: 'https://sosterremoto.meals4hope.org/',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/meals4hope/',
    keywords: ['nutricion', 'ninez', 'comunidades'],
  },
  {
    tag: 'Alimenta la Solidaridad',
    title: 'Venezuela Nos Necesita',
    description:
      'Alimenta la Solidaridad, red comunitaria venezolana conocida por sus comedores para la niñez, activó su campaña Venezuela Nos Necesita tras el terremoto. A través de sus líderes comunitarios y aliados en el terreno identifica necesidades urgentes y lleva ayuda a las comunidades afectadas. Organización 501(c)(3); tu donación es deducible de impuestos en EE. UU.',
    href: 'https://donate.alimentalasolidaridad.org/campaign/815565/donate',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/alimentalasolidaridad/',
    keywords: ['comedores', 'ninez', 'comunidades'],
  },
  {
    tag: 'The House Project',
    title: 'Venezuela necesita ser luz',
    description:
      'The House Project, organización 501(c)(3) sin fines de lucro, brinda comida nutritiva a niños y familias vulnerables en Maracaibo (Venezuela) —cerca de 3.200 platos al mes— además de proyectos en Colombia, República Dominicana, India y Jordania. Ante el terremoto activó una campaña de ayuda de emergencia para llevar comida, agua potable y kits de higiene a las familias afectadas. Ofrece certificados de donación deducibles en EE. UU.',
    href: 'https://thehouse-project.org/products/support-the-house-project-make-a-difference-today',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/thehouseproject/',
    keywords: ['comedores', 'maracaibo', 'ninez'],
  },
  {
    tag: 'World Central Kitchen',
    title: 'Comidas para Venezuela',
    description:
      'World Central Kitchen (WCK), la organización del chef José Andrés, activó a su equipo de respuesta tras el terremoto y, junto a aliados de larga data en Venezuela, prepara y entrega comidas recién hechas a las familias afectadas. Organización 501(c)(3) con calificación de cuatro estrellas en Charity Navigator y sello Platinum de transparencia de Candid. Tu donación es deducible en EE. UU.',
    href: 'https://donate.wck.org/campaign/815521/donate',
    grupo: 'comida',
    keywords: ['jose andres', 'chef', 'cocina'],
  },
  {
    tag: 'Wayuu Taya',
    title: 'Respuesta de emergencia por el terremoto',
    description:
      'Fondo en GlobalGiving de la Fundación Wayuu Taya, con más de 20 años de trabajo humanitario en Venezuela, junto a CORE, ACCESO, Direct Relief, Food For The Poor y Good Neighbors. Entrega alimentos, agua potable, insumos médicos, refugio y kits de higiene a las familias afectadas. Proyecto verificado por GlobalGiving desde 2021.',
    href: 'https://www.globalgiving.org/projects/venezuela-earthquake-emergency-response/',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/wayuutaya',
    keywords: ['wayuu', 'agua', 'refugio'],
  },
  {
    tag: 'Luchemos por la Vida',
    title: 'Juntos por Venezuela — Reconstruyendo',
    description:
      'Campaña de la Fundación Luchemos por la Vida, organización 501(c)(3) que activa una red bilateral entre Estados Unidos y Venezuela para proteger, alimentar y dar atención médica a niños y personas vulnerables en situación de calle tras el terremoto. Recauda por Zeffy; deducible de impuestos en EE. UU.',
    href: 'https://www.zeffy.com/en-US/donation-form/donate-to-venezuela',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/acluchemosporlavida',
    keywords: ['ninez', 'calle', 'zeffy'],
  },
  {
    tag: 'TECHO',
    title: 'Emergencia Venezuela — TECHO Chile',
    description:
      'TECHO, la reconocida ONG latinoamericana que construye viviendas junto a las comunidades, activó desde Chile su campaña "Contigo donde más se necesite" por el terremoto en Venezuela. Dona en pesos chilenos con tarjeta de crédito/débito o Banco Estado.',
    href: 'https://dona.techochile.org/alcancia/contigo-donde-mas-se-necesite-terremoto-venezuela',
    grupo: 'fondos',
    keywords: ['techo', 'chile', 'vivienda'],
  },
  {
    tag: 'Mercy Chefs',
    title: 'Respuesta al terremoto en Venezuela',
    description:
      'Mercy Chefs, organización cristiana estadounidense de respuesta a desastres (501(c)(3) con calificación de cuatro estrellas en Charity Navigator), está en el terreno en Venezuela junto a aliados locales preparando comidas calientes hechas por chefs para las familias afectadas, rescatistas y voluntarios. Tu donación es deducible de impuestos en EE. UU.',
    href: 'https://give.mercychefs.com/campaign/815706/donate',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/mercychefs/',
    keywords: ['chefs', 'cristiana', 'primeros auxilios'],
  },
  {
    tag: 'ShareTheMeal',
    title: 'WFP — Comidas para las familias',
    description:
      'ShareTheMeal, la app del Programa Mundial de Alimentos de la ONU (WFP), abrió una campaña por el terremoto: con cada aporte el WFP amplía la entrega de raciones de alimentos, cestas con cereales, legumbres y aceite, y comidas calientes en refugios. Ya ha llegado a más de 25.000 personas en el país e instaló el primer centro de alimentación. Dona en la divisa que prefieras.',
    href: 'https://sharethemeal.org/es/campaigns/venezuela1',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/wfp_venezuela/',
    keywords: ['pma', 'raciones', 'onu'],
  },
  {
    tag: 'Más que un Aporte',
    title: 'Más que un Aporte en Acción',
    description:
      'La Fundación Más que un Aporte, organización sin fines de lucro 501(c)(3) con sede en Florida y presencia en más de 60 comunidades venezolanas, moviliza recursos para las familias afectadas por el terremoto. Trabaja junto a aliados y voluntarios para brindar respuesta humanitaria inmediata y acompañar la reconstrucción con esperanza y oportunidades. Recauda por GoFundMe.',
    href: 'https://www.gofundme.com/f/mas-que-un-aporte-en-accion',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/fundacionmasqueunaporte/',
    socials: ['https://www.fundacionmasqueunaporte.org/'],
    keywords: ['florida', 'reconstruccion', 'comunidades'],
  },
  {
    tag: 'Impaktemos',
    title: 'Respuesta Humanitaria · Terremoto Venezuela',
    description:
      'Impaktemos, asociación civil venezolana que impulsa proyectos educativos, activó una respuesta humanitaria al terremoto. Ya atendió las necesidades más urgentes en Caracas, La Guaira y otras comunidades afectadas, con entrega de insumos y acompañamiento a las familias. Recauda por GoFundMe.',
    href: 'https://www.gofundme.com/f/impaktemos-respuesta-humanitaria-terremoto-venezuela-2026',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/impaktemos/',
    socials: ['https://impaktemos.org/'],
    keywords: ['educacion', 'caracas', 'la guaira'],
  },
  {
    tag: 'Calles de Oro',
    title: 'Sembradores de Esperanza',
    description:
      'Con su campaña Sembradores de Esperanza, la fundación venezolana Calles de Oro y Mar de Cristal lleva ayuda a los niños afectados por el terremoto: alimentación, cuidado, formación y atención médica para la niñez en situación de calle, hoy aún más vulnerable. Dona una vez o con una siembra mensual por Stripe (tarjeta, Apple Pay, Google Pay) o Zelle.',
    href: 'https://callesdeoro.org/donacion.php#hacer-donacion',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/accallesdeoro/',
    keywords: ['calle', 'zelle', 'medica'],
  },
] satisfies PortalRaw[]

export const advertencias = [
  {
    tag: 'Evitar',
    title: 'Cruz Roja Venezolana',
    description:
      'Desde agosto de 2023, el Tribunal Supremo de Justicia intervino la Cruz Roja Venezolana, cesó a su directiva y designó una junta reestructuradora. Al perder su independencia frente al régimen, dejó de ser un canal humanitario neutral: te recomendamos no donar a través de ella.',
    href: 'https://lapatilla.com/2023/08/10/ong-ven-intervencion-chavista-de-la-cruz-roja-venezolana-como-un-grave-precedente/',
    socials: ['https://x.com/at_tvzla/status/2072450052396622087'],
    keywords: ['cruz roja', 'intervenida', 'no donar'],
  },
] satisfies PortalRaw[]

export const periodismoYVerificacion = [
  {
    tag: 'Investigación',
    title: 'Armando.info',
    description:
      'Medio venezolano de periodismo de investigación, premiado (Pulitzer y Maria Moors Cabot). Investiga las zonas olvidadas del terremoto y el desvío de la ayuda. El régimen bloquea su sitio; síguelos y apoya su trabajo independiente.',
    href: 'https://armando.info/',
    instagram: 'https://www.instagram.com/armando.info/',
    keywords: ['investigacion', 'pulitzer'],
  },
  {
    tag: 'Verificación',
    title: 'Cazadores de Fake News',
    description:
      'ONG venezolana de verificación e investigación digital (OSINT). Desmiente la desinformación sobre el terremoto —cifras infladas, videos falsos e imágenes creadas con IA— para que decidas y dones con datos reales, no con rumores.',
    href: 'https://www.cazadores.info/',
    instagram: 'https://www.instagram.com/cazamosfakenews/',
    keywords: ['osint', 'desinformacion', 'bulos'],
  },
  {
    tag: 'Periodismo',
    title: 'Efecto Cocuyo',
    description:
      'Medio independiente venezolano que cubre el terremoto con datos verificados frente a la desinformación y el silencio oficial: balance de víctimas, labores de rescate, refugios y servicios afectados.',
    href: 'https://efectococuyo.com/',
    instagram: 'https://www.instagram.com/efecto.cocuyo/',
    youtube: 'https://www.youtube.com/@EfectoCocuyo',
    keywords: ['verificado', 'independiente'],
  },
  {
    tag: 'Análisis',
    title: 'Guacamaya',
    description:
      'Medio venezolano de análisis e investigación. Explica cómo los ciudadanos llenaron el vacío informativo tras el terremoto y contrasta datos ante la falta de cifras oficiales de la emergencia.',
    href: 'https://guacamayave.com/',
    instagram: 'https://www.instagram.com/theguacamayave/',
    x: 'https://x.com/theguacamayave',
    keywords: ['analisis', 'contexto'],
  },
  {
    tag: 'Periodismo',
    title: 'Soy Arepita',
    description:
      'Medio independiente venezolano con boletines que resumen las noticias más importantes del país. Útil para seguir el contexto y la emergencia del terremoto desde el periodismo independiente.',
    href: 'https://www.soyarepita.com/',
    instagram: 'https://www.instagram.com/soyarepita/',
    keywords: ['boletin', 'independiente'],
  },
  {
    tag: 'Análisis',
    title: 'Caracas Chronicles',
    description:
      'Medio independiente que cubre en inglés la realidad venezolana y el terremoto. Una fuente para entender el contexto y contrastar las cifras oficiales de daños y víctimas frente a la propaganda del régimen.',
    href: 'https://www.caracaschronicles.com/',
    instagram: 'https://www.instagram.com/caracaschron/',
    keywords: ['ingles', 'cifras'],
  },
  {
    tag: 'Investigación',
    title: 'Voces VE',
    description:
      'Medio venezolano independiente de investigación que documenta la emergencia del terremoto y la actualidad del país. Síguelos en sus redes para seguir su trabajo periodístico.',
    href: 'https://vocesve.com/',
    instagram: 'https://www.instagram.com/voces.ve/',
    keywords: ['investigacion', 'independiente'],
  },
  {
    tag: 'Investigación',
    title: 'Válvula Política',
    description:
      'Medio venezolano de periodismo e investigación política que cubre la actualidad del país y la emergencia del terremoto. Síguelos en su sitio y redes para su análisis y reportajes.',
    href: 'https://valvulapolitica.com/',
    instagram: 'https://www.instagram.com/valvulapolitica/',
    keywords: ['investigacion', 'politica'],
  },
  {
    tag: 'Investigación',
    title: 'Un Mundo Sin Mordaza',
    description:
      'Organización venezolana de derechos humanos y libertad de expresión que documenta y denuncia la censura y la persecución a voluntarios y prensa durante la emergencia del terremoto. Síguelos en su sitio y redes.',
    href: 'https://sinmordaza.org/',
    instagram: 'https://www.instagram.com/sinmordaza/',
    keywords: ['derechos humanos', 'censura'],
  },
  {
    tag: 'Sociedad civil',
    title: 'Laboratorio de Paz',
    description:
      'Organización venezolana de derechos humanos y análisis que estudia cómo sobrevive la sociedad civil bajo contextos autoritarios; aporta contexto sobre la represión y persecución que enfrentan voluntarios y ONG durante la emergencia. Síguelos en su sitio y redes.',
    href: 'https://labpaz.org/',
    instagram: 'https://www.instagram.com/lab.paz.ve/',
    keywords: ['derechos humanos', 'sociedad civil'],
  },
  {
    tag: 'Análisis',
    title: 'La Gran Aldea',
    description:
      'Medio venezolano independiente de análisis y opinión que cubre la actualidad del país y la emergencia del terremoto. Síguelos en su sitio, Instagram y YouTube.',
    href: 'https://laldea.site/',
    instagram: 'https://www.instagram.com/lagranaldea/',
    youtube: 'https://www.youtube.com/@LaGranAldea',
    keywords: ['analisis', 'opinion'],
  },
  {
    tag: 'Investigación',
    title: 'Ecosistema G',
    description:
      'Medio venezolano independiente de periodismo e investigación que cubre la actualidad del país y la emergencia del terremoto. Síguelos en su sitio y redes.',
    href: 'https://ecosistemag.com/',
    instagram: 'https://www.instagram.com/ecosistemag/',
    keywords: ['investigacion', 'independiente'],
  },
  {
    tag: 'Periodismo',
    title: 'TalCual',
    description:
      'Portal venezolano fundado por Teodoro Petkoff, con más de 26 años de periodismo independiente: actualidad, reportajes, investigación, análisis y opinión sobre el país y la emergencia del terremoto. Síguelos en su sitio y redes.',
    href: 'https://talcualdigital.com/',
    instagram: 'https://www.instagram.com/talcualdigital',
    x: 'https://x.com/DiarioTalCual',
    youtube: 'https://www.youtube.com/channel/UCpdRlyxhhtoPim2VgcSpVNA',
    keywords: ['petkoff', 'independiente'],
  },
  {
    tag: 'Derechos humanos',
    title: 'Provea',
    description:
      'Programa Venezolano de Educación-Acción en Derechos Humanos (Provea), organización que documenta y denuncia violaciones de derechos humanos. Aporta contexto sobre la represión y la situación de las víctimas durante la emergencia del terremoto. Síguelos en X.',
    href: 'https://x.com/_provea',
    x: 'https://x.com/_provea',
    keywords: ['represion', 'victimas'],
  },
  {
    tag: 'Investigación',
    title: 'Runrun.es',
    description:
      'Medio venezolano de periodismo de investigación fundado por Nelson Bocaranda. Cubre la actualidad del país y la emergencia del terremoto con reportajes e investigación. Síguelos en su sitio, X e Instagram.',
    href: 'https://runrun.es/',
    instagram: 'https://www.instagram.com/runrunesweb/',
    x: 'https://x.com/RunRunesWeb',
    keywords: ['bocaranda', 'reportajes'],
  },
  {
    tag: 'Periodismo',
    title: 'Monitoreamos',
    description:
      'Medio digital venezolano que reporta en tiempo real las noticias de Venezuela y la región, incluida la emergencia del terremoto. Síguelos en su sitio y en X.',
    href: 'https://monitoreamos.com/',
    x: 'https://x.com/monitoreamos',
    keywords: ['noticias', 'actualidad'],
  },
  {
    tag: 'Periodismo',
    title: 'Araguaney News',
    description:
      'Medio digital venezolano de actualidad, análisis y opinión, con noticias por región del país. Cubre la emergencia del terremoto y el contexto nacional. Síguelos en su sitio e Instagram.',
    href: 'https://araguaneynews.com/',
    instagram: 'https://www.instagram.com/araguaneynews/',
    keywords: ['noticias', 'regiones', 'diaspora'],
  },
  {
    tag: 'Cobertura en vivo',
    title: 'VPItv',
    description:
      'Canal de televisión digital independiente venezolano que transmite en vivo la cobertura del terremoto y la actualidad del país en YouTube, con presencia también en Instagram.',
    href: 'https://vpitv.com/destacados/vpitv-en-vivo/',
    youtube: 'https://www.youtube.com/@VPITVENVIVO',
    instagram: 'https://www.instagram.com/vpitv',
    keywords: ['television', 'en vivo', 'canal'],
  },
  {
    tag: 'Periodismo ciudadano',
    title: 'ReporteYa',
    description:
      'Red de periodismo ciudadano y alfabetización digital, pionera desde 2010, que documenta y difunde reportes de la emergencia del terremoto en Venezuela. Síguelos en X e Instagram.',
    href: 'https://x.com/ReporteYa',
    x: 'https://x.com/ReporteYa',
    instagram: 'https://www.instagram.com/reporteya/',
    keywords: ['alfabetizacion digital', 'voz ciudadana'],
  },
  {
    tag: 'Podcast',
    title: 'Venezueling',
    description:
      'Podcast independiente de Nicole Kolster y Adriana Núñez que relata desde Venezuela el panorama del país y la emergencia del terremoto, con reportes en el terreno. Escúchalos en Spotify y YouTube y síguelos en Instagram.',
    href: 'https://www.instagram.com/estoesvenezueling/',
    youtube: 'https://www.youtube.com/@estoesvenezueling',
    instagram: 'https://www.instagram.com/estoesvenezueling/',
    socials: ['https://open.spotify.com/show/7qIxrBc4gNjKwITKltsF6l'],
    keywords: ['kolster', 'nunez'],
  },
  {
    tag: 'Medio digital',
    title: 'Caraota Digital',
    description:
      'Medio digital venezolano que informa sobre la actualidad del país y la emergencia del terremoto. Síguelos en Instagram.',
    href: 'https://www.instagram.com/caraotadigital',
    instagram: 'https://www.instagram.com/caraotadigital',
    keywords: ['sucesos', 'actualidad'],
  },
  {
    tag: 'Canal de noticias',
    title: 'NTN24',
    description:
      'Canal internacional de noticias que cubre la actualidad de Venezuela y la emergencia del terremoto. El régimen lo sacó de la televisión por cable en el país; síguelo en su sitio, X e Instagram.',
    href: 'https://www.ntn24.com/',
    x: 'https://x.com/NTN24ve',
    instagram: 'https://www.instagram.com/ntn24ve/',
    keywords: ['canal', 'television'],
  },
  {
    tag: 'Canal',
    title: 'EVTV Miami',
    description:
      'Canal de televisión venezolano con sede en Miami que cubre la actualidad de Venezuela y la emergencia del terremoto. Síguelo en su sitio, X e Instagram.',
    href: 'https://evtv.online/',
    x: 'https://x.com/EVTVMiami',
    instagram: 'https://www.instagram.com/evtvmiami/',
    keywords: ['miami', 'canal'],
  },
] satisfies PeriodistaRaw[]

export const comunicadores = [
  {
    tag: 'Periodista',
    title: 'Germania Rodríguez Poleo',
    description:
      'Periodista venezolano-estadounidense, corresponsal en Miami de The Independent y colaboradora de Caracas Chronicles, con una década cubriendo política y sucesos. Hija de la periodista Patricia Poleo, cubre la crisis de Venezuela y el terremoto.',
    href: 'https://x.com/iamGermania',
    x: 'https://x.com/iamGermania',
    instagram: 'https://www.instagram.com/iamgermania',
    youtube: 'https://www.youtube.com/@iamgermania',
    keywords: ['periodista', 'entrevistas'],
  },
  {
    tag: 'Periodista',
    title: 'Melanio Escobar',
    description:
      'Periodista y activista por la libertad de expresión y los derechos humanos, fundador de la ONG RedesAyuda y director de la radio Humano Derecho. Perseguido por el régimen, cubre el terremoto y la situación de Venezuela.',
    href: 'https://x.com/MelanioBar',
    x: 'https://x.com/MelanioBar',
    instagram: 'https://www.instagram.com/melaniobar',
    youtube: 'https://www.youtube.com/@melaniobar',
    keywords: ['periodista', 'libertad de expresion'],
  },
  {
    tag: 'Periodista',
    title: 'David Placer',
    description:
      'Periodista y escritor venezolano radicado en España, conocido por sus investigaciones sobre el chavismo y la diáspora (autor de «Los brujos de Chávez»). Analiza la actualidad de Venezuela y la emergencia del terremoto en sus redes y su canal de YouTube.',
    href: 'https://x.com/dplacer',
    x: 'https://x.com/dplacer',
    instagram: 'https://www.instagram.com/davidplacer/',
    youtube: 'https://www.youtube.com/@DavidPlacer',
    keywords: ['periodista', 'analisis'],
  },
  {
    tag: 'Periodista',
    title: 'Goizeder Azúa',
    description:
      'Periodista y presentadora venezolana, ex ancla de noticias del canal Televen. Comparte coberturas y análisis sobre la actualidad de Venezuela y la emergencia del terremoto en sus redes y su canal de YouTube.',
    href: 'https://x.com/goiazua',
    x: 'https://x.com/goiazua',
    instagram: 'https://www.instagram.com/goiazua/',
    youtube: 'https://www.youtube.com/@goiazua',
    keywords: ['periodista', 'cobertura'],
  },
  {
    tag: 'Periodista',
    title: 'Sergio Novelli',
    description:
      'Periodista, locutor y presentador venezolano con una larga trayectoria en RCTV y Globovisión, ganador del Premio Ondas. Desde Miami conduce «Al Día con Sergio» en sus plataformas digitales, siguiendo la actualidad de Venezuela y la emergencia del terremoto.',
    href: 'https://x.com/SergioNovelliE',
    x: 'https://x.com/SergioNovelliE',
    instagram: 'https://www.instagram.com/sergionovelli/',
    youtube: 'https://www.youtube.com/@SergioNovelliOficial',
    keywords: ['periodista', 'presentador'],
  },
  {
    tag: 'Periodista',
    title: 'Carla Angola',
    description:
      'Periodista y presentadora venezolana, durante años rostro del programa «Buenas noches» de Globovisión y hoy con base en Miami. El régimen ordenó su captura por su labor crítica. Cubre la actualidad de Venezuela y la emergencia del terremoto.',
    href: 'https://x.com/carlaangola',
    x: 'https://x.com/carlaangola',
    instagram: 'https://www.instagram.com/carlaangola/',
    youtube: 'https://www.youtube.com/@carlaangolaoficial',
    keywords: ['periodista', 'presentadora'],
  },
  {
    tag: 'Periodista',
    title: 'Gladys Rodríguez',
    description:
      'Periodista venezolana con unos 30 años de trayectoria, ex-Globovisión. Hoy conduce «Con Gladys Rodríguez» en TVV Network desde EE. UU., informando sobre la crisis de Venezuela y el terremoto.',
    href: 'https://x.com/rodriguezgladys',
    x: 'https://x.com/rodriguezgladys',
    instagram: 'https://www.instagram.com/rodriguez_gladys/',
    youtube: 'https://www.youtube.com/@gladysrodriguezoficial',
    keywords: ['periodista', 'cobertura'],
  },
  {
    tag: 'Periodista',
    title: 'Maryorin Méndez',
    description:
      'Periodista, cronista y documentalista venezolana con más de dos décadas de trayectoria, enfocada en derechos humanos y en las voces más vulnerables. Reporta sobre la emergencia del terremoto y la actualidad de Venezuela.',
    href: 'https://x.com/maryorinmendez',
    x: 'https://x.com/maryorinmendez',
    instagram: 'https://www.instagram.com/maryorin_mendez/',
    keywords: ['periodista', 'reportera'],
  },
  {
    tag: 'Periodista',
    title: 'César Miguel Rondón',
    description:
      'Uno de los periodistas, locutores y escritores más reconocidos de Venezuela. Informa sobre la actualidad del país y la emergencia del terremoto en X y su canal de YouTube.',
    href: 'https://x.com/cmrondon',
    x: 'https://x.com/cmrondon',
    youtube: 'https://www.youtube.com/cesarmiguelrondonhoy',
    keywords: ['periodista', 'locutor'],
  },
  {
    tag: 'Periodista',
    title: 'Román Camacho',
    description:
      'Periodista de sucesos venezolano radicado en Caracas; ha trabajado en Contrapunto, Unión Radio y como fotógrafo en La Patilla, y ganó el Premio Nacional de Periodismo 2024 (Medio Digital). Detenido por el régimen en 2025, informa en tiempo real sobre la emergencia del terremoto.',
    href: 'https://x.com/rcamachovzla',
    x: 'https://x.com/rcamachovzla',
    instagram: 'https://www.instagram.com/rcamachovzla',
    keywords: ['periodista', 'reportero'],
  },
  {
    tag: 'Periodista',
    title: 'Mariana Atencio',
    description:
      'Periodista venezolana ganadora del premio Peabody y excorresponsal de NBC News, hoy cofundadora de la productora GoLike. Cubre la actualidad de Venezuela y la emergencia del terremoto para una audiencia internacional.',
    href: 'https://x.com/marianaatencio',
    x: 'https://x.com/marianaatencio',
    instagram: 'https://www.instagram.com/marianaatencio/',
    youtube: 'https://www.youtube.com/@Mariana_atencio',
    website: 'https://www.marianaatencio.com/',
    keywords: ['periodista', 'internacional'],
  },
  {
    tag: 'Periodista',
    title: 'Andreína Ramos',
    description:
      'Periodista que reporta sobre la emergencia del terremoto y la actualidad de Venezuela en Instagram y X, y a través de su canal Ponte al Día News en YouTube.',
    href: 'https://x.com/aramoss8',
    x: 'https://x.com/aramoss8',
    instagram: 'https://www.instagram.com/aramos8/',
    youtube: 'https://www.youtube.com/@pontealdianews',
    keywords: ['periodista', 'ponte al dia'],
  },
  {
    tag: 'Periodista',
    title: 'Seir Contreras',
    description:
      'Periodista venezolano que se hizo conocido tras ser despedido de Globovisión en 2023 por confrontar en vivo a un diputado oficialista. Hoy, de forma independiente, cubre la actualidad de Venezuela y la emergencia del terremoto desde el terreno.',
    href: 'https://seircontreras.com/',
    youtube: 'https://www.youtube.com/@seircontreras',
    instagram: 'https://www.instagram.com/seircontreras',
    socials: ['https://www.instagram.com/seirtv_/'],
    keywords: ['periodista', 'comunicador'],
  },
  {
    tag: 'Periodista',
    title: 'Miguel Contigo',
    description:
      'Periodista y comunicador venezolano que cubre la actualidad del país y la emergencia del terremoto en X y su canal de YouTube.',
    href: 'https://x.com/MiguelContigo',
    x: 'https://x.com/MiguelContigo',
    youtube: 'https://www.youtube.com/@MiguelContigo',
    keywords: ['periodista', 'comunicador'],
  },
  {
    tag: 'Fundador de Yummy',
    title: 'Vicente Zavarce',
    description:
      'Fundador y CEO de Yummy, la superapp venezolana. Desde el primer día lidera la respuesta de Yummy en el terremoto —donaciones, conectividad y traslados para rescatistas— y comparte en tiempo real la ayuda en el terreno en X e Instagram.',
    href: 'https://x.com/metavarce',
    x: 'https://x.com/metavarce',
    instagram: 'https://www.instagram.com/vicentezavarce/',
    keywords: ['yummy', 'ceo'],
  },
] satisfies PeriodistaRaw[]
