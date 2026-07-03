import type { AccionRaw, PortalRaw, PeriodistaRaw } from './directory'

export const acciones = [
  {
    title: 'Donar',
    description:
      'Aporta con Pago Móvil, tarjeta internacional o cripto. Yummy y aliados igualan el 25%.',
    href: 'https://dona.yummyrides.com/',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    keywords: ['cripto', 'tarjeta', 'yummy'],
  },
  {
    title: 'Reportar daños',
    description: 'Sube fotos y ubicación de estructuras dañadas para acelerar rescates.',
    href: 'https://sos.yummyrides.com/',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    keywords: ['edificios', 'estructuras', 'rescate'],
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
    keywords: ['hospitales', 'voluntarios', 'sismo'],
  },
  {
    tag: 'Desaparecidos',
    title: 'Desaparecidos Terremoto Venezuela',
    description:
      'Plataforma ciudadana para buscar personas desaparecidas tras el terremoto. Reporta a alguien con su nombre y última ubicación, o usa el reconocimiento facial para confirmar que una persona está a salvo. No gestiona dinero ni donaciones.',
    href: 'https://desaparecidosterremotovenezuela.com/',
    instagram: 'https://www.instagram.com/terremotovenezuelaredes/',
    keywords: ['personas', 'reconocimiento facial', 'sismo'],
  },
  {
    tag: 'Denuncias',
    title: 'Denuncia Venezuela',
    description:
      'Plataforma ciudadana, independiente y sin fines de lucro para documentar y difundir denuncias durante la emergencia: robos a víctimas, desvío y bloqueo de ayuda humanitaria y abusos de poder. Modera los testimonios y los hace públicos para su revisión.',
    href: 'https://denunciavenezuela.com/',
    keywords: ['ayuda humanitaria', 'abusos', 'corrupcion'],
  },
  {
    tag: 'Salud mental',
    title: 'Psicólogos Sin Fronteras Venezuela',
    description:
      'PSF Venezuela ofrece asistencia psicosocial gratuita a personas y comunidades afectadas por el terremoto: intervención en crisis, duelo y primeros auxilios psicológicos, también para venezolanos en el exterior.',
    href: 'https://psfvenezuela.wordpress.com/',
    instagram: 'https://www.instagram.com/psfvenezuela/',
    keywords: ['duelo', 'terapia', 'psicosocial'],
  },
  {
    tag: 'Salud mental',
    title: 'Contigo Venezuela',
    description:
      'Red de más de 340 terapeutas voluntarios de Venezuela, Latinoamérica y España que brindan acompañamiento emocional gratuito y confidencial tras el terremoto, por WhatsApp, Zoom o llamada. Completa un formulario y te contactan en menos de 48 horas; sin costo ni crear cuenta. También ofrece telemedicina. No sustituye a los servicios de emergencia.',
    href: 'https://contigo-venezuela.netlify.app/',
    keywords: ['salud mental', 'terapeutas', 'telemedicina'],
  },
  {
    tag: 'Cerca de ti',
    title: 'VZLA Ayuda',
    description: 'Pide o brinda ayuda cerca de ti, sin cuentas y al instante.',
    href: 'https://vzlayuda.com/',
    keywords: ['pedir ayuda', 'ofrecer ayuda', 'local'],
  },
  {
    tag: 'Conectividad',
    title: 'Reconecta Venezuela',
    description:
      'Mapa de puntos de internet satelital gratuito y teléfonos de emergencia para coordinar la ayuda.',
    href: 'https://www.reconectavenezuela.com/',
    instagram: 'https://www.instagram.com/reconectavenezuela.wifi/',
    keywords: ['internet', 'wifi', 'satelital'],
  },
  {
    tag: 'Coordinación',
    title: 'Ayuda en Camino',
    description:
      'Plataforma donde centros de acopio, refugios y ONG publican sus necesidades en tiempo real. Filtra por zona o tipo de suministro, comprométete a llevar lo que puedas y entrégalo en la dirección exacta.',
    href: 'https://ayudaencamino.com/',
    keywords: ['acopio', 'refugios', 'insumos'],
  },
  {
    tag: 'Mano a mano',
    title: 'Da una Mano',
    description:
      'Plataforma que coordina ayuda humanitaria en Venezuela tras el terremoto: conecta a quien necesita con quien puede dar y evita el desperdicio. Publica una solicitud o explora las existentes filtrando por municipio, categoría y estado; ofrece tu ayuda y coordinen la entrega por WhatsApp. No administra dinero ni insumos.',
    href: 'https://daunamano.com/',
    instagram: 'https://www.instagram.com/daunamano.ve/',
    keywords: ['solicitudes', 'insumos', 'whatsapp'],
  },
  {
    tag: 'Centros de acopio',
    title: 'Te Ayudo Venezuela',
    description:
      'App social que reúne cientos de centros de acopio dentro y fuera de Venezuela y muestra en tiempo real qué insumos necesita cada uno. Busca por zona, mira el mapa, contáctalos directamente y accede a recursos de desaparecidos y emergencias. Iniciativa humanitaria que no administra los insumos.',
    href: 'https://teayudovenezuela.org/',
    instagram: 'https://www.instagram.com/sisnova.io/',
    keywords: ['insumos', 'mapa'],
  },
  {
    tag: 'Donación física',
    title: 'Donamos Venezuela',
    description:
      'Conecta productos donados, personas que pueden trasladarlos y centros que los reciben. Publica lo que tienes o una necesidad, ofrece una ruta de transporte y coordina la entrega; cada donación se revisa y valida. No maneja dinero ni procesa pagos.',
    href: 'https://www.donamosvenezuela.com/',
    instagram: 'https://www.instagram.com/donamosvenezuela/',
    keywords: ['transporte', 'insumos', 'logistica'],
  },
  {
    tag: 'Mapa de ayuda',
    title: 'Hazlo Hoy — Venezuela Ayuda',
    description:
      'Plataforma comunitaria con un mapa en vivo de la emergencia: busca o reporta desaparecidos, avisa que estás a salvo, reporta edificios dañados, pide ayuda u ofrece tu apoyo y encuentra centros de acopio. Iniciativa ciudadana independiente.',
    href: 'https://terremoto.hazlohoy.org/',
    instagram: 'https://www.instagram.com/terremoto.hazlohoy/',
    keywords: ['mapa', 'edificios', 'desaparecidos'],
  },
  {
    tag: 'Donar seguro',
    title: 'Donar Seguro',
    description:
      'Directorio curado de organizaciones verificadas para donar tras el terremoto, con guías para evitar fraudes.',
    href: 'https://donarseguro.com/',
    instagram: 'https://www.instagram.com/ea_fuenmayor/',
    keywords: ['verificadas', 'fraude', 'directorio'],
  },
  {
    tag: 'Guía completa',
    title: 'Apoya Venezuela',
    description:
      'Directorio que recopila recursos verificados tras el terremoto: dónde donar, salud y telemedicina, apoyo psicológico, inspección de estructuras, búsqueda de personas, coordinación de ayuda, mascotas, envío de remesas y voluntariado. Incluye una guía para donar desde España con deducción fiscal.',
    href: 'https://apoyavenezuela.org/',
    instagram: 'https://www.instagram.com/apoyavenezuela.app/',
    keywords: ['directorio', 'remesas', 'voluntariado'],
  },
  {
    tag: 'Directorio de enlaces',
    title: 'SOS Guía',
    description:
      'Directorio que reúne cientos de enlaces tras el terremoto: búsqueda y reporte de personas, hospitales y redes de socorro, donaciones verificadas, sismos y réplicas en vivo, líneas de emergencia y ayuda desde España, Estados Unidos y Colombia. Incluye una guía de supervivencia ante sismos. SOSguia.com redirige a este portal.',
    href: 'https://vzla.invertronico.com/',
    instagram: 'https://www.instagram.com/lnvertronico',
    keywords: ['directorio', 'replicas', 'hospitales'],
  },
  {
    tag: 'Mapa ciudadano',
    title: 'terremotoVE',
    description:
      'Mapa colaborativo de Acceso Libre que documenta edificios colapsados y personas desaparecidas tras el terremoto para coordinar a familias, rescatistas y organismos de respuesta. Cualquiera puede reportar en minutos y sin crear cuenta; incluye números de emergencia y un directorio de recursos. Publica nombres y cédulas solo cuando es indispensable y explica en su política de datos cómo protege esa información.',
    href: 'https://terremotove.com/',
    instagram: 'https://x.com/AccesoLibreRed',
    keywords: ['mapa', 'edificios', 'acceso libre'],
  },
  {
    tag: 'Mapa de emergencia',
    title: 'Unidos Venezuela',
    description:
      'Mapa en vivo que reúne reportes de la emergencia tras el terremoto a partir de múltiples fuentes: filtra por tipo y estado, aporta datos y consulta el directorio de recursos. Ofrece una API pública y explica cómo funciona.',
    href: 'https://unidosvenezuela.io/',
    keywords: ['mapa', 'reportes', 'api'],
  },
  {
    tag: 'Edificios',
    title: 'Data Proven — Edificios',
    description:
      'Directorio ciudadano que centraliza los reportes de edificios afectados por el terremoto: última señal de vida, personas asociadas, eventos recientes y qué se necesita (maquinaria, rescatistas, insumos) en cada lugar. Incluye un mapa colaborativo. Cada caso debe confirmarse en campo.',
    href: 'https://venezuela.dataproven.org/edificios',
    keywords: ['rescatistas', 'maquinaria', 'mapa'],
  },
  {
    tag: 'Evaluación estructural',
    title: 'SismoAyuda VE',
    description:
      'Plataforma de evaluación estructural tras el terremoto: reporta tu edificación con dirección y fotos de los daños, y un ingeniero civil o arquitecto voluntario la revisa según estándares ATC-20 y EMS-98 y te envía por correo un informe de habitabilidad. Gratuito y sin registro; también permite reportar daños en el servicio de agua. Iniciativa de Hacha y Machete. Es una orientación preliminar, no sustituye la inspección oficial presencial.',
    href: 'https://www.sismoayudave.com/',
    socials: [
      'https://www.instagram.com/hacha.machete/',
      'https://www.instagram.com/adrireyes.bim/',
    ],
    keywords: ['ingeniero', 'habitabilidad', 'agua'],
  },
  {
    tag: 'Acopios y refugios',
    title: 'AcopioVE',
    description:
      'Mapa colaborativo con más de 600 centros de acopio y refugios temporales tras el terremoto. Ubica el punto más cercano, registra un nuevo centro u ofrece "techo solidario" para hospedar a familias damnificadas. Muestra además la intensidad sísmica sentida por zona.',
    href: 'https://acopiove.org/',
    keywords: ['refugios', 'techo solidario', 'mapa'],
  },
  {
    tag: 'Desaparecidos',
    title: 'Venezuela Te Busca',
    description:
      'Registro ciudadano, voluntario y sin fines de lucro para localizar a personas desaparecidas tras el terremoto. Reúne miles de reportes de personas por localizar y ya localizadas, cruzando información de decenas de fuentes y hospitales. No vende ni comparte tus datos.',
    href: 'https://venezuelatebusca.com/',
    keywords: ['personas', 'localizar', 'hospitales'],
  },
  {
    tag: 'Mascotas',
    title: 'HuellaScan — S.O.S. Terremoto',
    description:
      'Red de emergencia para reportar y buscar mascotas perdidas o en refugio tras el terremoto. Publica foto, zona y contacto, consulta la galería de casos y el mapa "Se busca". Del servicio de perfiles digitales QR HuellaScan.',
    href: 'https://www.huellascan.com/terremoto',
    instagram: 'https://instagram.com/huella_scan',
    keywords: ['perros', 'gatos', 'veterinaria'],
  },
  {
    tag: 'Mascotas',
    title: 'Mi Gente Ve — Patitas a Salvo',
    description:
      'Red comunitaria para reencontrar mascotas perdidas, encontradas o con necesidad médica tras el terremoto. Busca por zona en el mapa, reporta casos y accede a un directorio de clínicas veterinarias 24 h y fundaciones de rescate animal.',
    href: 'https://migenteve.com/',
    keywords: ['perros', 'gatos', 'veterinaria'],
  },
  {
    tag: 'Insumos',
    title: 'De Mano en Mano',
    description:
      'Herramienta humanitaria sin fines de lucro que muestra en tiempo real los insumos que necesitan hospitales, refugios y comunidades verificados tras el terremoto. Es de solo lectura: revisa qué hace falta en cada punto y, si puedes, llévalo directamente.',
    href: 'https://www.demanoenmanove.org/',
    keywords: ['hospitales', 'refugios', 'suministros'],
  },
  {
    tag: 'Hospitales',
    title: 'S.O.S. Hospitales Venezuela',
    description:
      'Red de información hospitalaria de emergencia tras el terremoto. Muestra un ranking, actualizado cada hora, de los insumos más necesitados por los hospitales y conecta con organizaciones que apoyan la respuesta humanitaria. La información pública es de solo lectura; los datos los actualizan colaboradores con código.',
    href: 'https://soshospitalesvzla.org/venezuela-solidaria',
    keywords: ['insumos', 'ranking', 'medicinas'],
  },
  {
    tag: 'Primera línea',
    title: 'Yummy Héroes',
    description:
      'Traslados gratis para quienes están en primera línea: médicos, bomberos, policías, rescatistas, Protección Civil, periodistas y más, con descuento automático de hasta $10.',
    href: 'https://heroes.yummyrides.com/',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    keywords: ['traslados', 'rescatistas', 'bomberos'],
  },
  {
    tag: 'Telemedicina',
    title: 'SOS UCV — Facultad de Medicina',
    description:
      'Iniciativa de la Facultad de Medicina de la Universidad Central de Venezuela (UCV) con cientos de médicos voluntarios que atienden en línea a ciudadanos en toda Venezuela tras el terremoto. Consultas de atención primaria y orientación médica (síntomas leves, dosis de medicamentos, heridas menores); no atiende emergencias de riesgo vital. Impulsada con la plataforma UMIA.',
    href: 'https://sosucv.umiasalud.com/',
    keywords: ['medicos', 'consultas', 'ucv'],
  },
  {
    tag: 'Rescate',
    title: 'Venezuela Rescate',
    description:
      'Red ciudadana de los Bomberos USB para reportar, coordinar y asistir en emergencias tras el terremoto: reporta zonas de emergencia (derrumbes, heridos o atrapados), registra o busca personas desaparecidas y encontradas, y consulta el listado consolidado de pacientes hospitalizados por hospital, estado o necesidad de ayuda.',
    href: 'https://venezuelarescate.com/',
    instagram: 'https://www.instagram.com/bomberosusb/',
    keywords: ['bomberos', 'atrapados', 'hospitales'],
  },
] satisfies PortalRaw[]

export const otrasDonaciones = [
  {
    tag: 'GlobalGiving',
    title: 'Venezuela Earthquake Relief Fund',
    description:
      'Fondo de GlobalGiving (organización 501(c)(3) con calificación de cuatro estrellas de Charity Navigator) que entrega financiamiento rápido y flexible a organizaciones locales para atención médica de emergencia, búsqueda y rescate, refugio temporal, alimentos, agua potable e insumos de higiene en las comunidades afectadas.',
    href: 'https://www.globalgiving.org/projects/venezuela-earthquake-relief-fund/',
    instagram: 'https://www.instagram.com/globalgiving/',
    keywords: ['agua', 'refugio', 'rescate'],
  },
  {
    tag: 'Hogar Bambi',
    title: 'Cuidado integral para 120 niños',
    description:
      'Hogar Bambi Venezuela (Caracas) da hogar, educación, atención médica y alimentación a 120 niños y jóvenes huérfanos o en abandono. Con el terremoto agravando la crisis, su labor de protección a la niñez vulnerable es aún más urgente. Proyecto verificado y destacado en GlobalGiving.',
    href: 'https://www.globalgiving.org/projects/integral-support-program-for-children/',
    instagram: 'https://www.instagram.com/hogarbambi/',
    keywords: ['ninez', 'huerfanos', 'caracas'],
  },
  {
    tag: 'UNICEF',
    title: 'Respuesta de emergencia para la niñez',
    description:
      'UNICEF escaló su respuesta tras los sismos del 24 de junio de 2026: estima 1,8 millones de personas afectadas, 680.000 de ellas niños. Lleva agua potable, salud, nutrición, protección infantil y educación a las familias damnificadas.',
    href: 'https://help.unicef.org/global/venezuela-earthquake',
    instagram: 'https://www.instagram.com/unicef/',
    keywords: ['ninez', 'agua', 'nutricion'],
  },
  {
    tag: 'Save the Children',
    title: 'Ayuda para la niñez',
    description:
      'Save the Children liberó 1,5 millones de dólares de su Fondo de Emergencia para la Niñez y trabaja con socios locales en salud, refugio, alimentos y protección infantil. Tiene calificación de 4 estrellas en Charity Navigator y por ahora duplica cada donación que recibe.',
    href: 'https://www.savethechildren.org/us/where-we-work/venezuela',
    instagram: 'https://www.instagram.com/savethechildren/',
    keywords: ['ninez', 'refugio', 'igualada'],
  },
  {
    tag: 'Gobierno de Canadá',
    title: 'Cruz Roja Canadiense — Fondo igualado',
    description:
      'Llamado de la Cruz Roja Canadiense por el terremoto: hasta el 14 de julio de 2026 el gobierno de Canadá iguala dólar por dólar cada donación individual, así que cada $1 se convierte en $2 para auxiliar a las personas afectadas. Es la Cruz Roja de Canadá, independiente de la venezolana.',
    href: 'https://www.redcross.ca/how-we-help/current-emergency-responses/venezuela-earthquakes',
    instagram: 'https://www.instagram.com/redcrosscanada/',
    keywords: ['igualada', 'canada', 'cruz roja'],
  },
  {
    tag: 'Cruz Roja Española',
    title: 'Cruz Roja Española — Ayuda terremoto Venezuela',
    description:
      'Campaña de la Cruz Roja Española para el terremoto de Venezuela 2026: canaliza donaciones para asistencia humanitaria a las personas afectadas. Es la Cruz Roja de España, independiente de la venezolana.',
    href: 'https://www2.cruzroja.es/-/ayuda-terremoto-venezuela-2026',
    instagram: 'https://www.instagram.com/cruzrojaesp/',
    socials: ['https://x.com/CruzRojaEsp'],
    keywords: ['espana', 'cruz roja', 'humanitaria'],
  },
  {
    tag: 'Topos',
    title: 'Brigada de Rescate Topos Tlaltelolco',
    description:
      'Brigada mexicana de voluntarios, reconocida internacionalmente por su labor de búsqueda y rescate en terremotos. Las donaciones financian capacitación, herramientas para estructuras colapsadas y unidades caninas; no reciben apoyo gubernamental ni hacen colectas en la calle.',
    href: 'https://topos.mx/donar',
    instagram: 'https://www.instagram.com/topos.mx/',
    keywords: ['mexico', 'rescate', 'caninos'],
  },
  {
    tag: 'Internet libre',
    title: 'Internet para rescatistas y víctimas',
    description:
      'Campaña de la Asociación Conexión Segura y Libre (VE sin Filtro) para desplegar puntos de conexión a internet y recarga de celulares en Venezuela. Es clave porque el régimen bloquea sitios de internet libre, aislando a quienes coordinan rescates y buscan a sus familiares.',
    href: 'https://www.gofundme.com/f/internet-for-rescuers-and-earthquake-victims-in-venezuela',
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
      'Fondo en Bitcoin de la Academia BTC de la UCAB (Universidad Católica Andrés Bello) para canalizar ayuda a los afectados por el terremoto, aprovechando una vía de donación rápida y sin intermediarios bancarios.',
    href: 'https://btc.academiasucab.com/fondo-emergencia-sismo-vzla-2026/',
    instagram: 'https://www.instagram.com/academiabtcucab/',
    keywords: ['bitcoin', 'cripto', 'ucab'],
  },
  {
    tag: 'Jesuitas',
    title: 'Fundación Loyola — Atención a emergencias',
    description:
      'Campaña de la Fundación Loyola, obra de los Jesuitas de México, para apoyar a las familias afectadas por los sismos en Venezuela. Las donaciones se canalizan a través de la oficina Unidos en la Misión con el concepto "Emergencia 2026 MX".',
    href: 'https://www.fundacionloyola.mx/atenci%C3%B3n-a-emergencias',
    instagram: 'https://www.instagram.com/fundacionloyola/',
    keywords: ['jesuitas', 'mexico', 'familias'],
  },
  {
    tag: 'Prepara Familia',
    title: 'Nutrición y salud infantil',
    description:
      'ONG venezolana que acompaña a niños hospitalizados o con enfermedades crónicas y a sus madres cuidadoras. Ante la emergencia del terremoto está llevando insumos médicos, pañales, toallitas húmedas y artículos de higiene personal y menstrual a los hospitales. Recibe donaciones por PayPal, Pago Móvil y transferencia.',
    href: 'https://preparafamilia.org/como-apoyar/',
    instagram: 'https://www.instagram.com/preparafamilia/',
    keywords: ['ninez', 'hospitales', 'paypal'],
  },
  {
    tag: 'Fundana',
    title: 'Emergencia Venezuela',
    description:
      'Campaña de Fundana, fundación venezolana que protege y cuida a niños en situación de abandono o riesgo. Ante la emergencia del terremoto recauda fondos para atender a la niñez vulnerable bajo su resguardo.',
    href: 'https://www.gofundme.com/f/fundana-emergencia-venezuela',
    instagram: 'https://www.instagram.com/fundana_fundacion/',
    keywords: ['ninez', 'abandono', 'fundacion'],
  },
  {
    tag: 'Desde EE. UU.',
    title: 'Programa de Ayuda Humanitaria para Venezuela',
    description:
      'Organización con sede en Florida (PAHPV) que, en alianza con Locatel, equipa a Bomberos Universitarios y equipos de rescate con suministros médicos entregados directamente en Venezuela. Recibe donaciones desde EE. UU. por Zelle, PayPal y cheque.',
    href: 'https://www.ayudahumanitariavenezuela.org/donar/',
    instagram: 'https://www.instagram.com/ayudahumanitariavzla/',
    keywords: ['estados unidos', 'zelle', 'bomberos'],
  },
  {
    tag: 'Bomberos UCV',
    title: 'Equipos de rescate',
    description:
      'Campaña de Give Pan de Vida y la UCV Firefighters Foundation para comprar equipos de rescate de entrega inmediata en Caracas.',
    href: 'https://donorbox.org/emergency-relief-for-venezuela-s-earthquake-survivors',
    instagram: 'https://www.instagram.com/givepandevida/',
    socials: ['https://www.instagram.com/ucvfirefighters/'],
    keywords: ['bomberos', 'ucv', 'caracas'],
  },
  {
    tag: 'Iglesia Católica',
    title: 'Cáritas de Venezuela',
    description:
      'Ayuda humanitaria a las familias más vulnerables: alimentos, agua segura, salud y kits de higiene en todo el país.',
    href: 'https://caritasvenezuela.org/donaciones/',
    instagram: 'https://www.instagram.com/caritasdevzla/',
    keywords: ['iglesia', 'alimentos', 'higiene'],
  },
  {
    tag: 'Red Xavier',
    title: 'Emergencias SJ',
    description:
      'Respuesta de Entreculturas, Alboan, Fe y Alegría y JRS: refugio, artículos esenciales, protección y apoyo psicosocial.',
    href: 'https://emergencias-sj.org/emergencia-venezuela/',
    instagram: 'https://www.instagram.com/alboanong/',
    keywords: ['jesuitas', 'refugio', 'psicosocial'],
  },
  {
    tag: 'Avalada por EE. UU.',
    title: "Samaritan's Purse",
    description:
      'Organización autorizada por el Departamento de Estado de EE. UU. para responder a la emergencia por los terremotos en Venezuela.',
    href: 'https://www.samaritanspurse.org/article/samaritans-purse-responding-to-venezuela-quakes/',
    instagram: 'https://www.instagram.com/samaritanspurse/',
    keywords: ['estados unidos', 'cristiana', 'departamento de estado'],
  },
  {
    tag: 'Avalada por EE. UU.',
    title: 'Catholic Relief Services',
    description:
      'Organización autorizada por el Departamento de Estado de EE. UU. para recibir donaciones destinadas a Venezuela.',
    href: 'https://www.crs.org/donate/venezuela-earthquake',
    instagram: 'https://www.instagram.com/catholicreliefservices/',
    keywords: ['catolica', 'estados unidos', 'departamento de estado'],
  },
  {
    tag: 'Farmacias',
    title: 'Unidos por Venezuela — Farmatodo',
    description:
      'Campaña de Farmatodo para canalizar medicinas e insumos de primera necesidad hacia las personas afectadas.',
    href: 'https://www.farmatodo.com.ve/marcas/unidosporvenezuela',
    instagram: 'https://www.instagram.com/farmatodovzla/',
    keywords: ['farmacia', 'medicinas', 'insumos'],
  },
  {
    tag: 'United Way',
    title: 'United Way — Disaster Response',
    description:
      'Fondo de respuesta a desastres de United Way para llevar ayuda y recursos a las comunidades afectadas.',
    href: 'https://support.unitedway.org/page/disaster?Term=Graphic+%28static%29%2COrganic%2CDisaster%E2%80%8B%2C20%25+%28New%29%E2%80%8B%2CResponse+%28Community+Resiliency%29%2CSingular%2CCommunity+Resiliency%2CStock%2CDelivering+Help+and+Hope+to+Our+Neighbors%E2%80%8B%2CStrengthening+Communities+Through+Connection',
    instagram: 'https://www.instagram.com/unitedway/',
    keywords: ['desastres', 'comunidades', 'fondo'],
  },
  {
    tag: 'DVC',
    title: 'Dividendo Voluntario para la Comunidad',
    description:
      'Aportes para educación, salud y medios de vida en comunidades vulnerables, destinados a donde más se necesitan.',
    href: 'https://www.dividendovoluntario.org/dona/',
    instagram: 'https://www.instagram.com/dvc_ve/',
    keywords: ['educacion', 'salud', 'comunidades'],
  },
  {
    tag: 'GoFundMe',
    title: 'I Love Venezuela Foundation — Ayuda de emergencia',
    description:
      'Campaña de I Love Venezuela Foundation (We Love Foundation Inc.) junto a Global Empowerment Mission: alimentos, agua potable, atención médica, kits de higiene, refugio temporal y apoyo a familias vulnerables.',
    href: 'https://www.gofundme.com/f/emergency-relief-for-venezuela-earthquake-victims',
    instagram: 'https://www.instagram.com/welove_foundation/',
    keywords: ['agua', 'higiene', 'refugio'],
  },
  {
    tag: 'Healing Venezuela',
    title: 'Emergency Appeal — Earthquake in Venezuela',
    description:
      'Campaña en JustGiving de Healing Venezuela, organización benéfica del Reino Unido, para apoyar hospitales, médicos residentes y servicios de rescate, y comprar insumos médicos.',
    href: 'https://www.justgiving.com/campaign/venezuelaearthquake2026',
    instagram: 'https://www.instagram.com/healingvenezuela/',
    keywords: ['reino unido', 'hospitales', 'insumos'],
  },
  {
    tag: 'GEM',
    title: 'Global Empowerment Mission',
    description:
      'Organización 501(c)(3) que, junto a I Love Venezuela, destina una ayuda inicial de 35 millones de dólares: alimentos, agua, higiene, materiales para refugios e insumos médicos para hospitales de las zonas afectadas.',
    href: 'https://www.globalempowermentmission.org/es/mission/venezuela-earthquakes/',
    instagram: 'https://www.instagram.com/globalempowermentmission/',
    keywords: ['agua', 'refugio', 'hospitales'],
  },
  {
    tag: 'World Central Kitchen',
    title: 'Comidas para sobrevivientes',
    description:
      'World Central Kitchen lleva comidas calientes a la primera línea de los desastres. Esta campaña cuenta con un aporte igualado por Endemol Shine Boomdog, que duplica cada donación.',
    href: 'https://donate.wck.org/team/835442',
    instagram: 'https://www.instagram.com/wckitchen/',
    keywords: ['comida', 'igualada', 'cocina'],
  },
  {
    tag: 'Sun.Risas',
    title: 'Venezuela Earthquake Relief',
    description:
      'Sun.Risas Inc, organización 501(c)(3) con sede en Doral (Florida), activa su red de respuesta de emergencia tras el terremoto. Junto a aliados y voluntarios locales entrega recursos esenciales y coordina la ayuda para las comunidades más afectadas.',
    href: 'https://fundraise.sunrisas.org/campaign/815513/donate',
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
    instagram: 'https://www.instagram.com/panatech/',
    keywords: ['funerario', 'aseguradoras', 'pagodirecto'],
  },
  {
    tag: 'VACC Foundation',
    title: 'Venezuelan American Chamber of Commerce',
    description:
      'Las comunidades afectadas por el terremoto en Venezuela necesitan ayuda urgente. Tu donación apoyará operaciones de búsqueda y rescate, asistencia humanitaria, agua potable, insumos médicos, refugio temporal y otros recursos esenciales.',
    href: 'https://donate.stripe.com/eVq14m62u9BRdpm4Xw2sM02',
    instagram: 'https://www.instagram.com/venamcham_oficial/',
    keywords: ['rescate', 'agua', 'insumos'],
  },
  {
    tag: 'CADENA',
    title: 'Respuesta a emergencias',
    description:
      'ONG internacional de ayuda humanitaria con oficina en Venezuela y amplia experiencia en sismos y desastres. Ante el terremoto canaliza ayuda directa: rescate, agua segura, alimentos y atención a las familias afectadas.',
    href: 'https://donate.cadena.ngo/campaign/815508/donate',
    instagram: 'https://www.instagram.com/cadenainternational/',
    keywords: ['internacional', 'rescate', 'agua'],
  },
  {
    tag: 'Desde Argentina',
    title: 'Red de Ayuda a Venezuela',
    description:
      'Iniciativa de Alianza por Venezuela (organización de venezolanos en Argentina) que articula campañas solidarias para la respuesta al terremoto. Alianza no recibe ni administra donaciones: los fondos se transfieren directamente a las cuentas oficiales de ACNUR para alojamiento temporal, artículos de primera necesidad y protección de las comunidades afectadas.',
    href: 'https://alianzaporvenezuela.org/red-de-ayuda-a-venezuela/',
    instagram: 'https://www.instagram.com/alianzaxvenezuela/',
    keywords: ['argentina', 'acnur', 'refugio'],
  },
  {
    tag: 'Educación',
    title: 'FIFA Global Citizen Education Fund',
    description:
      'Fondo de educación de FIFA y Global Citizen, con Shakira como portavoz, que asignó 500.000 dólares para reincorporar a las aulas a niños en Venezuela cuya escolaridad se interrumpió por los sismos. Súmate al llamado para apoyar a estudiantes y docentes en la reconstrucción.',
    href: 'https://www.globalcitizen.org/es/connect/join-shakiras-call/',
    keywords: ['educacion', 'ninez', 'shakira'],
  },
  {
    tag: 'Rescate USAR',
    title: 'Bomberos de Chile',
    description:
      'Los Bomberos de Chile son 100% voluntarios y su equipo USAR BoCH está desplegado en Venezuela: tras el terremoto localizaron con vida a personas atrapadas bajo los escombros. Equipar a un bombero es costoso y en buena parte lo financian ellos mismos; tu aporte ayuda a sostener esa labor.',
    href: 'https://donarabomberos.cl/',
    instagram: 'https://www.instagram.com/bomberoschileoficial/',
    keywords: ['chile', 'rescate', 'usar'],
  },
  {
    tag: 'Rescate USAR',
    title: 'Bomberos GIRECAN',
    description:
      'Grupo Internacional de Rescate ante Catástrofes Naturales (España), equipo USAR ligero con unidad canina K9 que se desplegó en Venezuela tras el terremoto. Se financia con colaboraciones privadas: tu aporte por Bizum o transferencia ayuda a costear herramientas, transporte y material canino para poder activarse en las primeras horas, que son vitales.',
    href: 'https://bomberosgirecan.es/colabora/',
    instagram: 'https://www.instagram.com/bomberos_girecan/',
    keywords: ['espana', 'canino', 'bizum'],
  },
  {
    tag: 'Colombia',
    title: 'Fundación TAAP',
    description:
      'Fundación colombiana (Bogotá) que desde el primer día coordinó la respuesta ciudadana al terremoto: reconectó a miles de familias con sus desaparecidos, envió misiones médicas a hospitales colapsados y despachó decenas de toneladas de ayuda a Caracas, La Guaira y Caraballeda. Dona en pesos colombianos.',
    href: 'https://donaronline.org/fundacion-taap/nuestra-amistaap',
    instagram: 'https://www.instagram.com/fundaciontaap',
    keywords: ['colombia', 'desaparecidos', 'misiones medicas'],
  },
  {
    tag: 'Rescate aéreo',
    title: 'Patrulla Aérea Civil Colombiana',
    description:
      'Organización colombiana sin ánimo de lucro con 60 años llevando atención médica por vía aérea a zonas remotas y víctimas de catástrofes. Moviliza médicos, insumos y ayuda humanitaria a las comunidades afectadas por el terremoto; cada vuelo lleva personal de salud y rescatistas. Dona en pesos colombianos.',
    href: 'https://donaronline.org/patrulla-aerea-civil-colombiana/salvemos-vidas-en-venezuela',
    instagram: 'https://www.instagram.com/patrullaaereacivilcolombia/',
    keywords: ['colombia', 'aereo', 'medicos'],
  },
  {
    tag: 'Naciones Unidas',
    title: 'ONU — Fondo Humanitario para Venezuela',
    description:
      'Campaña de UN Crisis Relief, gestionada por la Oficina de la ONU para la Coordinación de Asuntos Humanitarios (OCHA). Las donaciones van al Fondo Humanitario para Venezuela, que trabaja con decenas de ONG locales y equipos de respuesta para llevar salud, agua segura, alimentos, refugio y educación a las familias afectadas por el terremoto.',
    href: 'https://crisisrelief.un.org/en/donate-venezuela-crisis',
    instagram: 'https://www.instagram.com/ocha_venezuela/',
    keywords: ['ocha', 'agua', 'refugio'],
  },
  {
    tag: 'CAF',
    title: 'Fondo Venezuela',
    description:
      'Fondo de la CAF (Banco de Desarrollo de América Latina y el Caribe) para canalizar donaciones hacia la atención de la emergencia por el terremoto y la recuperación de las comunidades afectadas en Venezuela.',
    href: 'https://www.caf.com/fondo-venezuela',
    instagram: 'https://www.instagram.com/agendacaf/',
    keywords: ['banco', 'recuperacion', 'comunidades'],
  },
  {
    tag: 'Gotas de Esperanza',
    title: 'Llamado urgente por el terremoto',
    description:
      'Campaña de la fundación Gotas de Esperanza Venezuela, con un centro de acopio en Guanare, para llevar ayuda directa a las familias afectadas por el terremoto: agua potable, alimentos, kits de higiene, medicinas y primeros auxilios, y alojamiento temporal para quienes lo perdieron todo.',
    href: 'https://www.gofundme.com/f/llamado-urgente-por-terremoto-para-familias-en-venezuela',
    instagram: 'https://www.instagram.com/gotasevzla',
    keywords: ['agua', 'medicinas', 'guanare'],
  },
  {
    tag: 'Rescate USAR',
    title: 'Serve On',
    description:
      'Organización benéfica británica de búsqueda y rescate, formada por voluntarios, desplegada en Venezuela tras el terremoto. Su equipo usa equipos acústicos y perros de búsqueda para localizar a personas atrapadas bajo los escombros. Se sostiene íntegramente con donaciones del público.',
    href: 'https://www.serveon.org.uk/',
    instagram: 'https://www.instagram.com/serveon_uk/',
    keywords: ['reino unido', 'rescate', 'perros'],
  },
  {
    tag: 'Médicos Sin Fronteras',
    title: 'MSF — Dona para Venezuela',
    description:
      'Médicos Sin Fronteras prepara y distribuye kits médicos de emergencia desde el terremoto: ocho hospitales de Caracas y La Guaira ya recibieron suministros para unos 4.000 pacientes. Instaló una clínica móvil en La Guaira con médicos y profesionales de salud mental. Dona a través de su oficina en Chile (MSF Sudamérica).',
    href: 'https://www.msf.cl/fondo-de-emergencias-especial/',
    instagram: 'https://www.instagram.com/msf_sudamerica/',
    keywords: ['medicos', 'clinica movil', 'chile'],
  },
  {
    tag: 'GoFundMe',
    title: 'VAMA Foundation',
    description:
      'La Venezuelan American Medical Association (VAMA), organización sin fines de lucro 501(c)(3) con sede en Florida, trabaja directamente con médicos y personal de ayuda en el terreno para atender a las víctimas del terremoto. Afirma destinar el 100% de las donaciones a labores de socorro y atención sanitaria; recauda por GoFundMe.',
    href: 'https://www.gofundme.com/f/help-vama',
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
    instagram: 'https://www.instagram.com/misionessalesianas/',
    keywords: ['salesianos', 'espana', 'escuelas'],
  },
  {
    tag: 'Victoria Venezuela',
    title: 'Venezuela Earthquake Relief',
    description:
      'Victoria Venezuela Foundation, organización 501(c)(3) con sede en Weston (Florida), tiene a su propio equipo en el terreno entregando ayuda directa a las familias desplazadas junto a socios locales de confianza: alimentos, agua, insumos médicos y refugio. Las donaciones son deducibles de impuestos en EE. UU. y se procesan por Donorbox.',
    href: 'https://victoriavenezuelafoundation.org/venezuela-earthquake-relief/',
    instagram: 'https://www.instagram.com/victoriavenezuelafoundation/',
    keywords: ['florida', 'deducible', 'refugio'],
  },
  {
    tag: 'Niñez',
    title: 'Mamás con VZLA',
    description:
      'Red de madres voluntarias, fundada por Dana Jiménez y constituida como organización sin fines de lucro en Texas, que protege a la niñez de Venezuela tras el terremoto. Con su plataforma NiñosSeguros VE registra, verifica y reunifica de forma segura a niños separados de sus familias. Recauda por GoFundMe para atender a los más vulnerables.',
    href: 'https://www.gofundme.com/f/emergency-fund-to-protect-venezuelas-earthquake-children',
    instagram: 'https://www.instagram.com/mamasconvzla/',
    keywords: ['ninez', 'texas', 'reunificacion'],
  },
  {
    tag: 'Comida',
    title: 'Cocinando por Venezuela',
    description:
      'Fundación solidaria nacida tras el terremoto que, desde su cocina en Cumbres de Curumo (Caracas), prepara más de 3.000 comidas diarias para las familias afectadas en La Guaira, San Bernardino, El Junquito y otras zonas. También entrega insumos de primera necesidad y material médico. Recauda por GoFundMe, con un muro de donantes público y transparente.',
    href: 'https://www.gofundme.com/f/ayudanos-a-alimentar-a-mas-de-2000-personas-diarias',
    instagram: 'https://www.instagram.com/cocinandoxvzla/',
    keywords: ['comida', 'caracas', 'insumos'],
  },
  {
    tag: 'Mascotas',
    title: 'Mi Primer Rescate',
    description:
      'Fundación venezolana de rescate animal que cuida a más de 100 perros y gatos rescatados. Las donaciones cubren su alimento y atención médica, aún más urgentes con la crisis que dejó el terremoto. Recauda por GoFundMe.',
    href: 'https://www.gofundme.com/f/support-mi-primer-rescates-100-rescued-pets',
    instagram: 'https://www.instagram.com/miprimerrescate/',
    keywords: ['perros', 'gatos', 'rescate animal'],
  },
  {
    tag: 'Prótesis',
    title: 'Fundación Juan Pablo Santos',
    description:
      'Fundación de Juan Pablo Santos que, junto a Ortoprotecnica, fabrica y entrega prótesis a personas —incluidos niños— que perdieron sus piernas en el terremoto, para devolverles la movilidad. Dona por PayPal.',
    href: 'https://www.paypal.com/paypalme/fundacionjp2santos',
    instagram: 'https://www.instagram.com/fundacionjuanpablo2santos/',
    socials: ['https://www.instagram.com/juanpablo2santos/'],
    keywords: ['protesis', 'movilidad', 'paypal'],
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

export const informacionAdicional = [
  {
    tag: 'Internet Society',
    title: 'La conectividad como salvavidas',
    description:
      'Internet Society analiza cómo el terremoto dañó la ya deteriorada infraestructura de internet del país —incluida la ruptura de un cable submarino— y por qué la conectividad es vital para coordinar rescates, ubicar personas y distribuir ayuda. Detalla el trabajo de su socio Colnodo y del Capítulo Venezuela para restablecer redes con paneles solares y conexión satelital.',
    href: 'https://www.internetsociety.org/blog/2026/07/connectivity-is-a-lifeline-in-venezuelas-humanitarian-emergency/',
    socials: ['https://x.com/internetsociety'],
    keywords: ['internet', 'cable submarino', 'conectividad'],
  },
  {
    tag: 'Bomberos de Quito',
    title: 'Misión humanitaria en Venezuela',
    description:
      'El equipo USAR ECU-01 del Cuerpo de Bomberos de Quito cumplió una misión humanitaria de siete días en el estado La Guaira tras el terremoto: operaciones de búsqueda y rescate junto a las comunidades afectadas. En rueda de prensa presentaron el informe de labores antes de regresar a Ecuador.',
    href: 'https://x.com/BomberosQuito/status/2073097749797433836',
    socials: [
      'https://x.com/BomberosQuito',
      'https://x.com/BomberosQuito/status/2072803864592429128',
    ],
    keywords: ['ecuador', 'bomberos', 'rescate'],
  },
  {
    tag: 'U.S. Department of State',
    title: 'Responding to Venezuela Earthquakes',
    description:
      'Guía oficial del Departamento de Estado de EE. UU.: cómo donar de forma segura, evitar estafas, organizaciones aliadas y asistencia consular para estadounidenses.',
    href: 'https://www.state.gov/responding-to-venezuela-earthquakes',
    instagram: 'https://www.instagram.com/statedept/',
    keywords: ['estados unidos', 'estafas', 'consular'],
  },
  {
    tag: 'Periodismo',
    title: 'Armando.info — Viaje al epicentro del olvido',
    description:
      'Reportaje de Armando.info, medio de investigación venezolano premiado (Pulitzer y Maria Moors Cabot), sobre las zonas olvidadas del terremoto. El régimen bloquea su sitio, así que también tiene un espejo; puedes apoyar su trabajo independiente.',
    href: 'https://armando.info/viaje-al-epicentro-del-olvido/',
    instagram: 'https://www.instagram.com/armando.info/',
    keywords: ['periodismo', 'investigacion', 'olvido'],
  },
  {
    tag: 'NASA',
    title: 'Mapas satelitales del terremoto',
    description:
      'Portal de Earthdata GIS de la NASA con imágenes y datos satelitales del terremoto. Con la misión NISAR mapean cómo los sismos desplazaron la superficie del terreno, información clave para los equipos de respuesta y científicos.',
    href: 'https://gis.earthdata.nasa.gov/portal/home/group.html?sortField=added&sortOrder=desc&id=4d46fcec8d7e459da094129317ab78dd#content',
    instagram: 'https://www.instagram.com/nasa/',
    socials: ['https://x.com/nasa_es/status/2071979575274353127'],
    keywords: ['satelital', 'nisar', 'cientifico'],
  },
  {
    tag: 'Cartografía',
    title: 'MapAction',
    description:
      'Organización benéfica de cartografía humanitaria. A petición de la ONU (UNDAC) envió cartógrafos hispanohablantes a Venezuela para producir mapas del terremoto —densidad de población, daños en edificios, hospitales activos e intensidad sísmica— que orientan a los equipos de búsqueda y rescate y la entrega de ayuda.',
    href: 'https://maps.mapaction.org/event/2026-ven-001',
    instagram: 'https://x.com/mapaction',
    keywords: ['cartografia', 'mapas', 'undac'],
  },
  {
    tag: 'Derechos humanos',
    title: 'PROVEA',
    description:
      'Tras visitar La Guaira (Catia La Mar y Caraballeda), PROVEA documenta la respuesta al terremoto: destaca la labor de la sociedad civil, los voluntarios y las agencias internacionales, y alerta que no observó ningún esfuerzo estatal por proveer agua o alimentos. Advierte que la excesiva militarización y el despliegue de la DGCIM, el SEBIN y el CONAS puede obstaculizar el socorro y derivar en abusos, como ya ocurrió en el deslave de Vargas de 1999.',
    href: 'https://x.com/_Provea/status/2072316977096339645',
    instagram: 'https://x.com/_Provea',
    keywords: ['derechos humanos', 'militarizacion', 'la guaira'],
  },
  {
    tag: 'Derechos humanos',
    title: 'Amnistía Internacional',
    description:
      'Amnistía Internacional exige que los derechos humanos guíen la respuesta al terremoto: ayuda humanitaria sin discriminación, información veraz y protección de las personas más vulnerables. Un llamado a que la emergencia no se use para silenciar ni excluir.',
    href: 'https://www.amnistia.org/ve/noticias/2026/06/30235/venezuela-los-derechos-humanos-deben-guiar-la-respuesta-al-terremoto',
    instagram: 'https://www.instagram.com/amnistia',
    keywords: ['derechos humanos', 'proteccion', 'discriminacion'],
  },
  {
    tag: 'Periodismo',
    title: 'TalCual — Burocracia, censura y control político',
    description:
      'Reportaje de TalCual, medio venezolano independiente fundado por Teodoro Petkoff, sobre la primera semana tras los sismos: escasez de maquinaria pesada, trabas al ingreso y la operación de rescatistas internacionales, desmantelamiento de centros de acopio vecinales y hostigamiento a la prensa. El régimen bloquea su web.',
    href: 'https://talcualdigital.com/burocracia-censura-y-control-politico-marcan-la-primera-semana-tras-los-terremotos/',
    instagram: 'https://www.instagram.com/talcualdigital',
    socials: ['https://x.com/DiarioTalCual', 'https://www.youtube.com/@talcual.digital'],
    keywords: ['periodismo', 'censura', 'burocracia'],
  },
  {
    tag: 'Análisis',
    title: 'Caracas Chronicles',
    description:
      'Medio independiente que cubre en inglés la realidad venezolana y el terremoto, una fuente para entender el contexto y contrastar las cifras oficiales de daños y víctimas frente a la propaganda del régimen.',
    href: 'https://www.caracaschronicles.com/2026/06/25/key-information-about-venezuelas-state-of-emergency/',
    instagram: 'https://www.instagram.com/caracaschron/',
    keywords: ['ingles', 'analisis', 'cifras'],
  },
  {
    tag: 'Análisis',
    title: 'ABC — Terremotos y economía',
    description:
      'Reportaje de ABC (España) sobre cómo los terremotos del 24 de junio entierran la esperanza de recuperación económica de Venezuela.',
    href: 'https://www.abc.es/internacional/terremotos-entierran-esperanza-recuperacion-economica-venezolana-20260701185517-nt.html',
    instagram: 'https://www.instagram.com/abc_es/',
    keywords: ['espana', 'economia', 'analisis'],
  },
  {
    tag: 'Opinión',
    title: 'La Gran Aldea',
    description:
      'Artículo de La Gran Aldea, «La rebelión humanitaria»: el terremoto del 24 de junio paralizó la agenda política, pero aceleró la capacidad de los venezolanos para organizarse y auxiliar de forma espontánea a las zonas afectadas, desafiando las trabas de un poder que intenta centralizar y apropiarse de la ayuda.',
    href: 'https://laldea.site/2026/07/01/la-rebelion-humanitaria/',
    instagram: 'https://www.instagram.com/lagranaldea/',
    keywords: ['opinion', 'solidaridad', 'organizacion'],
  },
  {
    tag: 'Denuncia',
    title: 'Un Mundo Sin Mordaza',
    description:
      'Un Mundo Sin Mordaza denuncia la persecución del régimen contra los voluntarios de la emergencia: la Red de Voluntarios Intérpretes, que coordinaba el apoyo lingüístico tras el terremoto, tuvo que suspender sus operaciones y borrar su base de datos ante el hostigamiento del Sebin y la Dgcim a traductores y a las brigadas de rescate internacionales.',
    href: 'https://x.com/Sinmordaza/status/2072376962358915313',
    instagram: 'https://x.com/Sinmordaza',
    keywords: ['interpretes', 'persecucion', 'voluntarios'],
  },
  {
    tag: 'Noticias',
    title: 'El Estímulo',
    description:
      'Medio venezolano con una sección dedicada al terremoto: balance de víctimas, labores de búsqueda y rescate, refugios, servicios que se reactivan, guías de salud y cómo donar de forma segura. Útil para seguir la emergencia con datos verificados.',
    href: 'https://elestimulo.com/terremoto-en-venezuela/',
    instagram: 'https://www.instagram.com/elestimulo/',
    keywords: ['noticias', 'refugios', 'victimas'],
  },
  {
    tag: 'Rescate internacional',
    title: 'Equipos internacionales de rescate (USAR)',
    description:
      'A petición del gobierno y con la coordinación de la ONU (OCHA), 44 equipos internacionales de búsqueda y rescate urbano (USAR) —2.245 especialistas y 140 perros— se desplegaron tras el terremoto. Provienen de Argentina, Brasil, Canadá, Chile, Colombia, Ecuador, El Salvador, Guatemala, México, Panamá, Perú, República Dominicana, Alemania, Chequia, España, Estados Unidos, Francia, Italia, Jordania, Lituania, Países Bajos, Catar, Reino Unido, Serbia, Siria, Suiza y Türkiye.',
    href: 'https://reliefweb.int/report/venezuela-bolivarian-republic/venezuela-earthquakes-urban-search-and-rescue-usar-team-snapshot-27-june',
    keywords: ['usar', 'internacional', 'perros'],
  },
  {
    tag: 'Noticias',
    title: 'Araguaney News',
    description:
      'Medio digital venezolano que cubre la emergencia con la verdad por delante. En este reporte, uno de los líderes de los “topos” mexicanos denuncia que en VTV le pidieron agradecer y repetir un guion a favor de la interina Delcy Rodríguez; su respuesta: “No soy político, soy rescatista”.',
    href: 'https://www.instagram.com/p/DaIX-_8sDBA/',
    instagram: 'https://www.instagram.com/araguaneynews/',
    keywords: ['noticias', 'topos', 'rescatista'],
  },
  {
    tag: 'Verificación',
    title: 'Cazadores de Fake News',
    description:
      'ONG venezolana de verificación e investigación digital (OSINT). Desmiente la desinformación sobre el terremoto —como las cifras infladas de fallecidos o el “doblete sísmico”— para que decidas y dones con datos reales, no con rumores ni mentiras.',
    href: 'https://www.cazadores.info/usgs-10-100-mil-estimacion/',
    instagram: 'https://www.instagram.com/cazamosfakenews/',
    keywords: ['osint', 'desinformacion', 'bulos'],
  },
  {
    tag: 'Verificación',
    title: 'Cazadores de Fake News — Bitácora de bulos',
    description:
      'Bitácora en actualización de Cazadores de Fake News que reúne los bulos más virales tras el terremoto del 24 de junio: videos de videojuegos y de otros países presentados como reales, imágenes creadas con IA, falsos comunicados oficiales y estafas. Cada desmentido se basa en fuentes oficiales, detección de contenido sintético y búsqueda inversa.',
    href: 'https://www.cazadores.info/bitacora-terremotos-del-24-de-junio-en-venezuela/',
    instagram: 'https://www.instagram.com/cazamosfakenews/',
    keywords: ['bulos', 'ia', 'estafas'],
  },
  {
    tag: 'Educación',
    title: 'INEE — Foco de crisis: Venezuela',
    description:
      'Página de la INEE (Red Interagencial para la Educación en Emergencias) sobre el terremoto: antecedentes con datos verificados de daños en escuelas, organizaciones aliadas y recursos de educación, apoyo psicosocial y protección de la niñez para estudiantes y docentes afectados.',
    href: 'https://inee.org/es/foco-de-crisis-venezuela',
    instagram: 'https://twitter.com/ineetweets',
    keywords: ['educacion', 'escuelas', 'psicosocial'],
  },
  {
    tag: 'Noticias',
    title: 'Efecto Cocuyo',
    description:
      'Medio independiente venezolano que cubre el terremoto con datos verificados: balance de víctimas, labores de rescate, refugios y servicios afectados, frente a la desinformación y el silencio oficial.',
    href: 'https://efectococuyo.com/la-humanidad/semana-doblete-sismico-dicen-los-expertos/',
    instagram: 'https://www.instagram.com/efecto.cocuyo/',
    socials: ['https://www.youtube.com/@EfectoCocuyo'],
    keywords: ['noticias', 'verificado', 'doblete sismico'],
  },
  {
    tag: 'Enciclopedia',
    title: 'Wikipedia — Terremotos de Venezuela de 2026',
    description:
      'Artículo enciclopédico que documenta los terremotos del 24 de junio de 2026 en Venezuela: magnitud, epicentro, daños, víctimas y respuesta. Reúne datos de múltiples fuentes con referencias verificables para entender el contexto de la emergencia.',
    href: 'https://es.wikipedia.org/wiki/Terremotos_de_Venezuela_de_2026',
    keywords: ['enciclopedia', 'magnitud', 'epicentro'],
  },
  {
    tag: 'Noticias',
    title: 'Soy Arepita',
    description:
      'Medio independiente venezolano con boletines como «Un relleno», que resume las noticias más importantes de Venezuela. Útil para seguir el contexto del país y la emergencia del terremoto desde el periodismo independiente.',
    href: 'https://www.soyarepita.com/',
    instagram: 'https://www.instagram.com/soyarepita/',
    keywords: ['noticias', 'boletin', 'independiente'],
  },
  {
    tag: 'Gobierno de Suiza',
    title: 'Suiza — Rescate y ayuda humanitaria',
    description:
      'Comunicado oficial del Departamento Federal de Asuntos Exteriores de Suiza: su equipo Swiss Rescue (80 especialistas y ocho perros) trabajó en La Guaira tras el terremoto, y la Cooperación Suiza (COSUDE) mantiene la ayuda humanitaria con especialistas en agua potable y saneamiento, destinando 2,5 millones de francos suizos a las personas afectadas.',
    href: 'https://www.eda.admin.ch/en/newnsb/2ldLJYcIZKerT91eqF38L',
    instagram: 'https://www.instagram.com/eda_dfae/',
    keywords: ['suiza', 'rescate', 'agua'],
  },
  {
    tag: 'Noticias',
    title: 'Caraota Digital — La grieta de la carretera a Tucacas',
    description:
      'Reportaje de Caraota Digital sobre la enorme grieta que dejaron los terremotos en la carretera hacia Tucacas, que según especialistas podría superar los seis metros de profundidad.',
    href: 'https://tucaraotica.com/venezuela/video-impactante-la-grieta-que-quedo-en-la-carretera-hacia-tucacas-tras-terremotos-podria-superar-los-seis-metros-de-profundidad/',
    instagram: 'https://x.com/CaraotaDigital',
    keywords: ['grieta', 'tucacas', 'carretera'],
  },
  {
    tag: 'Derechos humanos',
    title: 'Contrapunto — Desaparición de «El Topo de La Guaira»',
    description:
      'Contrapunto reseña la denuncia por la desaparición de «El Topo de La Guaira», un rescatista señalado por criticar la falta de ayuda gubernamental tras el doblete sísmico.',
    href: 'https://contrapunto.com/nacional/derechos-humanos/denuncian-la-desaparicion-de-el-topo-de-la-guaira-por-criticar-falta-de-ayuda-gubernamental-tras-doble-terremoto/',
    instagram: 'https://x.com/contrapuntovzla',
    keywords: ['derechos humanos', 'desaparicion', 'rescatista'],
  },
  {
    tag: 'Noticias',
    title: 'El Pitazo — De morgue en morgue',
    description:
      'Reportaje de El Pitazo, «De morgue en morgue», sobre el doloroso laberinto de las familias que buscan a sus muertos entre morgues después de los terremotos.',
    href: 'https://elpitazo.net/regiones/gran-caracas/de-morgue-en-morgue-el-doloroso-laberinto-de-buscar-a-los-muertos-despues-de-los-terremotos/',
    instagram: 'https://x.com/ElPitazoTV',
    keywords: ['morgue', 'fallecidos', 'familias'],
  },
  {
    tag: 'Prensa internacional',
    title: 'The Washington Post',
    description:
      'Publicación de The Washington Post, diario estadounidense de referencia, sobre el terremoto de Venezuela: la mirada de la prensa internacional a la magnitud de la emergencia.',
    href: 'https://www.instagram.com/p/DaQ_IkxjEKQ/',
    instagram: 'https://www.instagram.com/washingtonpost/',
    keywords: ['prensa internacional', 'estados unidos', 'emergencia'],
  },
  {
    tag: 'Opinión',
    title: 'CEDICE Libertad — ¿Por qué fracasan los países?',
    description:
      'Publicación de CEDICE Libertad, think tank venezolano del libre mercado, que vincula la tragedia del terremoto con la tesis del libro «Por qué fracasan los países» de Acemoglu y Robinson: sostiene que el deterioro institucional de los últimos años dejó al país sin capacidad para responder a la emergencia y llama a la acción solidaria entre todos.',
    href: 'https://www.instagram.com/p/DaQ5CoOiF9a/',
    instagram: 'https://www.instagram.com/cedicelibertad/',
    keywords: ['opinion', 'instituciones', 'libre mercado'],
  },
  {
    tag: 'Derechos humanos',
    title: 'Derechos Humanos en Acción — 40 ONG por La Guaira',
    description:
      'Comunicado de más de 40 organizaciones venezolanas ante la militarización del estado La Guaira tras el terremoto: exigen que la respuesta de emergencia respete los derechos humanos, con conducción civil, transparencia y acceso libre para personal médico, rescatistas, periodistas y organizaciones humanitarias. Recuerdan los abusos del deslave de Vargas de 1999 para que no se repitan.',
    href: 'https://derechoshumanosenaccion.org/40-ong-emergencia-humanitaria-en-la-guairaante-la-militarizacion-la-respuesta-debe-respetar-derechos-humanos/',
    instagram: 'https://www.instagram.com/ddhhenaccion/',
    keywords: ['derechos humanos', 'militarizacion', 'la guaira'],
  },
  {
    tag: 'Sociedad civil',
    title: 'Laboratorio de Paz — Bajo amenaza',
    description:
      'Análisis del Laboratorio de Paz sobre cómo sobreviven las organizaciones civiles en contextos autoritarios, con lecciones de Turquía, Hong Kong y China. Ayuda a entender el entorno de represión y persecución en el que hoy operan los voluntarios y las ONG que atienden la emergencia del terremoto en Venezuela.',
    href: 'https://labpaz.org/2025/04/29/bajo-amenaza-como-sobreviven-las-organizaciones-civiles-en-contextos-autoritarios/',
    instagram: 'https://www.instagram.com/lab.paz.ve/',
    keywords: ['sociedad civil', 'autoritarismo', 'ong'],
  },
  {
    tag: 'Análisis',
    title: 'Guacamaya — Información que salva vidas',
    description:
      'Reportaje de Guacamaya, medio venezolano de análisis, sobre cómo los ciudadanos llenaron el vacío informativo tras el terremoto: ante la falta de cifras oficiales de personas desaparecidas, surgieron plataformas ciudadanas y las redes sociales se volvieron el principal canal para coordinar rescates y donaciones, con sus riesgos de desinformación.',
    href: 'https://guacamayave.com/informacion-que-salva-vidas-como-venezuela-se-comunica-tras-el-terremoto-ante-el-vacio-informativo/',
    instagram: 'https://www.instagram.com/theguacamayave/',
    socials: ['https://x.com/theguacamayave'],
    keywords: ['analisis', 'desaparecidos', 'redes sociales'],
  },
] satisfies PortalRaw[]

export const prensa = [
  {
    tag: 'Periodista',
    title: 'Germania Rodríguez Poleo',
    description:
      'Periodista que cubre la crisis de Venezuela y el terremoto; publica información y entrevistas en X, Instagram y YouTube.',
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
      'Periodista y comunicador enfocado en libertad de expresión; cubre el terremoto y la situación de Venezuela en X y su canal de YouTube.',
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
      'Periodista que analiza la actualidad de Venezuela y la emergencia del terremoto; publica en X, Instagram y su canal de YouTube.',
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
      'Periodista que informa sobre Venezuela y la emergencia del terremoto; comparte coberturas y análisis en X, Instagram y YouTube.',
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
      'Periodista y presentador que sigue la actualidad de Venezuela y el terremoto en sus redes y su canal de YouTube.',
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
      'Periodista y presentadora que cubre la actualidad de Venezuela y la emergencia del terremoto; activa en X, Instagram y su canal de YouTube.',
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
      'Periodista que informa sobre la crisis de Venezuela y el terremoto; publica en X, Instagram y su canal de YouTube.',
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
      'Periodista que reporta sobre la emergencia y la actualidad de Venezuela en X e Instagram.',
    href: 'https://x.com/maryorinmendez',
    x: 'https://x.com/maryorinmendez',
    instagram: 'https://www.instagram.com/maryorin_mendez/',
    keywords: ['periodista', 'reportera'],
  },
  {
    tag: 'Periodista',
    title: 'Luis Carlos Díaz',
    description:
      'Periodista y activista de derechos digitales que sigue la actualidad de Venezuela y la emergencia del terremoto, con foco en tecnología, redes y libertad de información.',
    href: 'https://x.com/LuisCarlos',
    x: 'https://x.com/LuisCarlos',
    keywords: ['periodista', 'derechos digitales', 'tecnologia'],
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
    tag: 'Cobertura en vivo',
    title: 'EVTV',
    description:
      'Medio venezolano que transmite en vivo la cobertura del terremoto y la actualidad del país en YouTube, con presencia en Instagram y su sitio web.',
    href: 'https://evtv.online/',
    website: 'https://evtv.online/',
    youtube: 'https://www.youtube.com/@evtv',
    instagram: 'https://www.instagram.com/evtvmiami/',
    keywords: ['television', 'en vivo', 'canal'],
  },
  {
    tag: 'Cobertura en vivo',
    title: 'NTN24',
    description:
      'Canal de noticias internacional que transmite en vivo la cobertura del terremoto y la actualidad de Venezuela en su sitio web, YouTube y X.',
    href: 'https://www.ntn24.com/en-vivo',
    website: 'https://www.ntn24.com/en-vivo',
    youtube: 'https://www.youtube.com/@ntn24',
    x: 'https://x.com/NTN24',
    keywords: ['television', 'en vivo', 'internacional'],
  },
  {
    tag: 'Periodista',
    title: 'Miguel Contigo',
    description:
      'Comunicador que informa sobre la actualidad de Venezuela y la emergencia del terremoto; activo en X y su canal de YouTube.',
    href: 'https://x.com/MiguelContigo',
    x: 'https://x.com/MiguelContigo',
    youtube: 'https://www.youtube.com/@MiguelContigo',
    keywords: ['comunicador', 'reportero'],
  },
  {
    tag: 'Periodista',
    title: 'César Miguel Rondón',
    description:
      'Periodista y comunicador que informa sobre la actualidad de Venezuela y la emergencia del terremoto; activo en X y su canal de YouTube.',
    href: 'https://x.com/cmrondon',
    x: 'https://x.com/cmrondon',
    youtube: 'https://www.youtube.com/cesarmiguelrondonhoy',
    keywords: ['periodista', 'locutor'],
  },
  {
    tag: 'Periodista',
    title: 'Román Camacho',
    description:
      'Periodista que reporta sobre la emergencia del terremoto y la actualidad de Venezuela en X e Instagram.',
    href: 'https://x.com/rcamachovzla',
    x: 'https://x.com/rcamachovzla',
    instagram: 'https://www.instagram.com/rcamachovzla',
    keywords: ['periodista', 'reportero'],
  },
  {
    tag: 'Periodista',
    title: 'Mariana Atencio',
    description:
      'Periodista venezolana de proyección internacional que cubre la actualidad de Venezuela y la emergencia del terremoto; publica en X, Instagram y su canal de YouTube.',
    href: 'https://x.com/marianaatencio',
    x: 'https://x.com/marianaatencio',
    instagram: 'https://www.instagram.com/marianaatencio/',
    youtube: 'https://www.youtube.com/@Mariana_atencio',
    website: 'https://www.marianaatencio.com/',
    keywords: ['periodista', 'internacional'],
  },
  {
    tag: 'Periodista',
    title: 'Orlando Avendaño',
    description:
      'Periodista y escritor venezolano que analiza la actualidad de Venezuela y la emergencia del terremoto; activo en X e Instagram.',
    href: 'https://x.com/orlvndoa',
    x: 'https://x.com/orlvndoa',
    instagram: 'https://www.instagram.com/ojavendano/',
    keywords: ['periodista', 'escritor'],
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
] satisfies PeriodistaRaw[]
