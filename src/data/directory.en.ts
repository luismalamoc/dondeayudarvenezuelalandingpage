import type { AccionRaw, PortalRaw, PeriodistaRaw } from './directory'

export const acciones = [
  {
    title: 'Donate now',
    description:
      "Yummy is Venezuela's super-app for rides and delivery; in the emergency it became the easiest, most reliable way to donate from anywhere in the world with an international card, crypto or Pago Móvil. Yummy and its partners match 25% of every donation and turn it into direct action on the ground, from connectivity for rescuers and survivors to aid in the hardest-hit areas. Led by its founder and CEO, Vicente Zavarce.",
    href: 'https://dona.yummyrides.com/',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    x: 'https://x.com/metavarce',
    keywords: ['crypto', 'card', 'yummy', 'zavarce'],
  },
  {
    title: 'Report damage',
    description:
      'Report your building with its address and photos, and a volunteer civil engineer or architect assesses its habitability (ATC-20 and EMS-98) and emails you a report. Free and no registration. An initiative by Hacha y Machete.',
    href: 'https://www.sismoayudave.com/',
    socials: [
      'https://www.instagram.com/hacha.machete/',
      'https://www.instagram.com/adrireyes.bim/',
    ],
    keywords: ['buildings', 'structures', 'engineer', 'habitability'],
  },
  {
    title: 'Efecto Red',
    description:
      'Connect for free via WhatsApp with volunteer professionals: mental health, doctors, engineers, temporary housing and support for children, inside and outside Venezuela.',
    href: 'https://efecto-red.com/',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    keywords: ['volunteers', 'doctors', 'psychologist'],
  },
] satisfies AccionRaw[]

export const portales = [
  {
    tag: 'People',
    title: 'Red de Emergencia',
    description:
      'Search for missing people, found children, hospitals and volunteers. Includes a quick guide for the community.',
    href: 'https://redayudavenezuela.com/',
    grupo: 'personas',
    keywords: ['hospitals', 'volunteers', 'quake'],
  },
  {
    tag: 'Missing',
    title: 'Desaparecidos Terremoto Venezuela',
    description:
      'Citizen platform to search for people missing after the earthquake. Report someone with their name and last location, or use facial recognition to confirm a person is safe. It does not handle money or donations.',
    href: 'https://desaparecidosterremotovenezuela.com/',
    grupo: 'personas',
    instagram: 'https://www.instagram.com/terremotovenezuelaredes/',
    keywords: ['people', 'facial recognition', 'quake'],
  },
  {
    tag: 'Missing',
    title: 'Venezuela Te Busca',
    description:
      'Citizen-run, volunteer, nonprofit registry to locate people missing after the earthquake. It gathers thousands of reports of people to locate and already located, cross-checking information from dozens of sources and hospitals. It does not sell or share your data.',
    href: 'https://venezuelatebusca.com/',
    grupo: 'personas',
    keywords: ['people', 'locate', 'hospitals'],
  },
  {
    tag: 'Citizen map',
    title: 'terremotoVE',
    description:
      'Acceso Libre collaborative map documenting collapsed buildings and missing people after the earthquake to coordinate families, rescuers and response agencies. Anyone can report in minutes without creating an account; it includes emergency numbers and a resource directory. It publishes names and ID numbers only when indispensable and explains in its data policy how it protects that information.',
    href: 'https://terremotove.com/',
    grupo: 'mapas',
    instagram: 'https://x.com/AccesoLibreRed',
    keywords: ['map', 'buildings', 'acceso libre'],
  },
  {
    tag: 'Emergency map',
    title: 'Unidos Venezuela',
    description:
      'Live map gathering emergency reports after the earthquake from multiple sources: filter by type and state, contribute data and browse the resource directory. It offers a public API and explains how it works.',
    href: 'https://unidosvenezuela.io/',
    grupo: 'mapas',
    keywords: ['map', 'reports', 'api'],
  },
  {
    tag: 'Aid map',
    title: 'Hazlo Hoy — Venezuela Ayuda',
    description:
      'Community platform with a live emergency map: search for or report missing people, let others know you are safe, report damaged buildings, ask for help or offer your support, and find collection centers. An independent citizen initiative.',
    href: 'https://terremoto.hazlohoy.org/',
    grupo: 'mapas',
    instagram: 'https://www.instagram.com/terremoto.hazlohoy/',
    keywords: ['map', 'buildings', 'missing'],
  },
  {
    tag: 'Unified search',
    title: 'Data Proven — Deep Search',
    description:
      'Unified search that queries several citizen apps for missing and found people after the earthquake at once, standardizing duplicate or contradictory reports. It also gathers buildings and cases. A citizen effort that connects initiatives without replacing them; every case must be confirmed in the field.',
    href: 'https://venezuela.dataproven.org/',
    grupo: 'personas',
    keywords: ['missing', 'deep search', 'apps'],
  },
  {
    tag: 'People',
    title: 'Venezuela Reporta',
    description:
      'Community-run, free and non-profit registry that consolidates tens of thousands of reports of missing, found and hospitalized people after the earthquake, cross-checking multiple sources and removing duplicates. Search by name, ID or area in a single search box. An independent civic initiative with no political affiliation or funding; entries are submitted by the community and unverified.',
    href: 'https://venezuelareporta.org/',
    grupo: 'personas',
    keywords: ['missing', 'hospitals', 'quake'],
  },
  {
    tag: 'Collection centers',
    title: 'Te Ayudo Venezuela',
    description:
      'Social app that gathers hundreds of collection centers inside and outside Venezuela and shows in real time what supplies each one needs. Search by area, view the map, contact them directly and access resources for missing persons and emergencies. A humanitarian initiative that does not manage the supplies.',
    href: 'https://teayudovenezuela.org/',
    grupo: 'acopio',
    instagram: 'https://www.instagram.com/sisnova.io/',
    keywords: ['supplies', 'map'],
  },
  {
    tag: 'Collection centers',
    title: 'Ayuda por Venezuela',
    description:
      'Citizen-run, non-profit information platform that centralizes hundreds of active collection centers after the earthquake —inside and outside Venezuela— and communities that need help. Filter by state, country and supply, find the nearest point to drop off donations or volunteer, and register new points. Information is contributed by the community and verified by the volunteer team.',
    href: 'https://ayudaparavenezuela.com/',
    grupo: 'acopio',
    keywords: ['supplies', 'volunteers', 'map'],
  },
  {
    tag: 'In-kind donation',
    title: 'Donamos Venezuela',
    description:
      'Connects donated goods, people who can transport them and centers that receive them. Post what you have or a need, offer a transport route and coordinate delivery; every donation is reviewed and validated. It does not handle money or process payments.',
    href: 'https://www.donamosvenezuela.com/',
    grupo: 'acopio',
    instagram: 'https://www.instagram.com/donamosvenezuela/',
    keywords: ['transport', 'supplies', 'logistics'],
  },
  {
    tag: 'Hand to hand',
    title: 'Da una Mano',
    description:
      'Platform that coordinates humanitarian aid in Venezuela after the earthquake: it connects those in need with those who can give and avoids waste. Post a request or browse existing ones filtering by municipality, category and status; offer your help and coordinate delivery via WhatsApp. It does not handle money or supplies.',
    href: 'https://daunamano.com/',
    grupo: 'acopio',
    instagram: 'https://www.instagram.com/daunamano.ve/',
    keywords: ['requests', 'supplies', 'whatsapp'],
  },
  {
    tag: 'Coordination',
    title: 'Ayuda en Camino',
    description:
      'Platform where collection centers, shelters and NGOs post their needs in real time. Filter by area or supply type, commit to delivering what you can, and drop it off at the exact address.',
    href: 'https://ayudaencamino.com/',
    grupo: 'acopio',
    keywords: ['collection', 'shelters', 'supplies'],
  },
  {
    tag: 'Supplies',
    title: 'De Mano en Mano',
    description:
      'Nonprofit humanitarian tool that shows in real time the supplies needed by verified hospitals, shelters and communities after the earthquake. It is read-only: check what is needed at each point and, if you can, take it there directly.',
    href: 'https://www.demanoenmanove.org/',
    grupo: 'acopio',
    keywords: ['hospitals', 'shelters', 'supplies'],
  },
  {
    tag: 'Centers & shelters',
    title: 'AcopioVE',
    description:
      'Collaborative map with more than 600 collection centers and temporary shelters after the earthquake. Find the nearest point, register a new center or offer "solidarity shelter" to host displaced families. It also shows the seismic intensity felt by area.',
    href: 'https://acopiove.org/',
    grupo: 'acopio',
    keywords: ['shelters', 'housing', 'map'],
  },
  {
    tag: 'Shelters',
    title: 'Refugios Venezuela',
    description:
      'Directory of temporary shelters after the earthquake: find the nearest one, check its needs and register new spaces to host families who lost their homes.',
    href: 'https://refugiosvenezuela.com/',
    grupo: 'acopio',
    keywords: ['shelters', 'displaced', 'housing'],
  },
  {
    tag: 'Mental health',
    title: 'Psicólogos Sin Fronteras Venezuela',
    description:
      'PSF Venezuela offers free psychosocial support to people and communities affected by the earthquake: crisis intervention, grief support and psychological first aid, also for Venezuelans abroad.',
    href: 'https://psfvenezuela.wordpress.com/',
    grupo: 'salud',
    instagram: 'https://www.instagram.com/psfvenezuela/',
    keywords: ['grief', 'therapy', 'counseling'],
  },
  {
    tag: 'Telemedicine',
    title: 'SOS UCV — Faculty of Medicine',
    description:
      'Initiative by the Faculty of Medicine of the Central University of Venezuela (UCV) with hundreds of volunteer doctors providing online care to citizens across Venezuela after the earthquake. Primary-care consultations and medical guidance (mild symptoms, medication doses, minor injuries); it does not handle life-threatening emergencies. Powered by the UMIA platform.',
    href: 'https://sosucv.umiasalud.com/',
    grupo: 'salud',
    keywords: ['doctors', 'consultations', 'ucv'],
  },
  {
    tag: 'Telemedicine',
    title: 'Reservadoc',
    description:
      'Emergency medical response with thousands of volunteer professionals —doctors, psychologists, therapists and social workers, inside and outside Venezuela— who provide free video-call care after the earthquake. Connect with the first available professional without installing anything and get a digital prescription if you need one. For non-urgent consultations; it does not replace 171 or life-threatening emergencies.',
    href: 'https://sos.reservadoc.com/',
    grupo: 'salud',
    keywords: ['doctors', 'psychologist', 'video call'],
  },
  {
    tag: 'Hospitals',
    title: 'S.O.S. Hospitales Venezuela',
    description:
      'Emergency hospital information network after the earthquake. It shows a ranking, updated every hour, of the supplies most needed by hospitals and connects with organizations supporting the humanitarian response. Public information is read-only; the data is updated by collaborators with a code.',
    href: 'https://soshospitalesvzla.org/venezuela-solidaria',
    grupo: 'salud',
    keywords: ['supplies', 'ranking', 'medicine'],
  },
  {
    tag: 'Hospitals',
    title: 'Hospitales en Venezuela',
    description:
      'Platform centralizing the status and needs of hospitals after the earthquake: which supplies and medicine each center requires, to direct aid where it is most needed.',
    href: 'https://hospitalesenvenezuela.com/',
    grupo: 'salud',
    keywords: ['supplies', 'medicine', 'health centers'],
  },
  {
    tag: 'Rescue',
    title: 'Venezuela Rescate',
    description:
      'A citizen network by Bomberos USB to report, coordinate and assist in emergencies after the earthquake: report emergency zones (collapses, injured or trapped people), register or search for missing and found people, and check the consolidated list of hospitalized patients by hospital, status or need for help.',
    href: 'https://venezuelarescate.com/',
    grupo: 'rescate',
    instagram: 'https://www.instagram.com/bomberosusb/',
    keywords: ['firefighters', 'trapped', 'hospitals'],
  },
  {
    tag: 'Front line',
    title: 'Yummy Héroes',
    description:
      'Free rides for those on the front line: doctors, firefighters, police, rescuers, Civil Protection, journalists and more, with an automatic discount of up to $10.',
    href: 'https://heroes.yummyrides.com/',
    grupo: 'rescate',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    keywords: ['rides', 'rescuers', 'firefighters'],
  },
  {
    tag: 'SOS',
    title: 'Yummy SOS',
    description:
      'Yummy platform to report damaged structures and emergencies after the earthquake: upload photos and location to speed up rescues and coordinate the response.',
    href: 'https://sos.yummyrides.com/',
    grupo: 'rescate',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    keywords: ['buildings', 'structures', 'rescue'],
  },
  {
    tag: 'Pets',
    title: 'HuellaScan — S.O.S. Terremoto',
    description:
      'Emergency network to report and search for pets lost or in shelters after the earthquake. Post a photo, area and contact, browse the case gallery and the "missing" map. From the HuellaScan QR digital-profile service.',
    href: 'https://www.huellascan.com/terremoto',
    grupo: 'mascotas',
    instagram: 'https://instagram.com/huella_scan',
    keywords: ['dogs', 'cats', 'vets'],
  },
  {
    tag: 'Pets',
    title: 'Mi Gente Ve — Patitas a Salvo',
    description:
      'Community network to reunite pets that are lost, found or in need of medical care after the earthquake. Search by area on the map, report cases and access a directory of 24-hour veterinary clinics and animal rescue foundations.',
    href: 'https://migenteve.com/',
    grupo: 'mascotas',
    keywords: ['dogs', 'cats', 'vets'],
  },
  {
    tag: 'Reports',
    title: 'Denuncia Venezuela',
    description:
      'Independent, nonprofit citizen platform to document and share reports during the emergency: robbery of victims, diversion and blocking of humanitarian aid, and abuses of power. It moderates testimonies and makes them public for review.',
    href: 'https://denunciavenezuela.com/',
    grupo: 'servicios',
    keywords: ['humanitarian aid', 'abuse', 'corruption'],
  },
  {
    tag: 'Near you',
    title: 'VZLA Ayuda',
    description: 'Request or offer help near you, with no accounts and instantly.',
    href: 'https://vzlayuda.com/',
    grupo: 'servicios',
    keywords: ['request help', 'offer help', 'local'],
  },
  {
    tag: 'Connectivity',
    title: 'Reconecta Venezuela',
    description:
      'When connectivity goes down, coordinating rescues becomes nearly impossible. Reconecta Venezuela maps free satellite-internet points and emergency phone numbers to keep affected communities connected.',
    href: 'https://www.reconectavenezuela.com/',
    grupo: 'servicios',
    instagram: 'https://www.instagram.com/reconectavenezuela.wifi/',
    keywords: ['internet', 'wifi', 'satellite'],
  },
  {
    tag: 'Donate safely',
    title: 'Donar Seguro',
    description:
      'Before you donate, verify. A curated directory of trustworthy organizations after the earthquake, with practical guides to avoid scams.',
    href: 'https://donarseguro.com/',
    grupo: 'directorios',
    instagram: 'https://www.instagram.com/ea_fuenmayor/',
    keywords: ['verified', 'fraud', 'directory'],
  },
  {
    tag: 'Full guide',
    title: 'Apoya Venezuela',
    description:
      'Directory compiling verified resources after the earthquake: where to donate, health and telemedicine, psychological support, structural inspection, search for people, aid coordination, pets, remittances and volunteering. Includes a guide to donate from Spain with tax deduction.',
    href: 'https://apoyavenezuela.org/',
    grupo: 'directorios',
    instagram: 'https://www.instagram.com/apoyavenezuela.app/',
    keywords: ['directory', 'remittances', 'volunteering'],
  },
  {
    tag: 'Link directory',
    title: 'SOS Guía',
    description:
      'Directory gathering hundreds of links after the earthquake: search and reporting of people, hospitals and relief networks, verified donations, live earthquakes and aftershocks, emergency lines and aid from Spain, the United States and Colombia. It includes an earthquake survival guide. SOSguia.com redirects to this portal.',
    href: 'https://vzla.invertronico.com/',
    grupo: 'directorios',
    instagram: 'https://www.instagram.com/lnvertronico',
    keywords: ['directory', 'aftershocks', 'hospitals'],
  },
  {
    tag: 'Information hub',
    title: 'VeneConnect',
    description:
      'A space created by Venezuelans to showcase the good of the country —companies, talent, resources and opportunities—. After the earthquake it opened a verified information hub: the foundations that are responding (with their verification process), collection points inside and outside the country and a prevention guide, all in one place.',
    href: 'https://www.veneconnect.com/',
    grupo: 'directorios',
    keywords: ['foundations', 'verified', 'collection'],
  },
  {
    tag: 'Telemedicine',
    title: 'LUZ en Venezuela — Health',
    description:
      'Non-profit platform where Venezuelan doctors and psychiatrists abroad provide free video-call consultations to people in Venezuela after the earthquake. They verify each professional’s credentials; the service is confidential and does not replace life-threatening emergencies.',
    href: 'https://salud.luzenvenezuela.org/',
    grupo: 'salud',
    keywords: ['psychiatrist', 'abroad'],
  },
  {
    tag: 'Data map',
    title: 'VE360 — Venezuela 360',
    description:
      'Geospatial data platform documenting the June 2026 earthquake damage with maps, StoryMaps and field records —for example the OPPPE housing developments in Caraballeda—, to make georeferenced information about the emergency publicly accessible.',
    href: 'https://app.venezuela360.org/',
    grupo: 'mapas',
    instagram: 'https://www.instagram.com/ve360_/',
    socials: ['https://x.com/VE360_', 'https://www.youtube.com/@ve3602'],
    keywords: ['geospatial', 'storymap', 'caraballeda'],
  },
] satisfies PortalRaw[]

export const campanasDeDonacion = [
  {
    tag: 'GlobalGiving',
    title: 'Venezuela Earthquake Relief Fund',
    description:
      'GlobalGiving fund (a 501(c)(3) organization with a four-star Charity Navigator rating) that provides fast, flexible funding to local organizations for emergency medical care, search and rescue, temporary shelter, food, clean water and hygiene supplies in the affected communities.',
    href: 'https://www.globalgiving.org/projects/venezuela-earthquake-relief-fund/',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/globalgiving/',
    keywords: ['water', 'shelter', 'rescue'],
  },
  {
    tag: 'Hogar Bambi',
    title: 'Home and care for orphaned children',
    description:
      'Hogar Bambi Venezuela (Caracas) provides a home, education, medical care and food to 120 orphaned or abandoned children and youth. With the earthquake worsening the crisis, its work protecting vulnerable children is even more urgent. A verified project featured on GlobalGiving.',
    href: 'https://www.globalgiving.org/projects/integral-support-program-for-children/',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/hogarbambi/',
    keywords: ['caracas', 'orphanage', 'kids'],
  },
  {
    tag: 'UNICEF',
    title: 'Emergency response for children',
    description:
      'UNICEF scaled up its response after the June 24, 2026 earthquakes: it estimates 1.8 million people affected, 680,000 of them children. It brings clean water, health, nutrition, child protection and education to affected families.',
    href: 'https://help.unicef.org/global/venezuela-earthquake',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/unicef/',
    keywords: ['children', 'water', 'nutrition'],
  },
  {
    tag: 'Save the Children',
    title: 'Help for children',
    description:
      "Save the Children released $1.5 million from its Children's Emergency Fund and works with local partners on health, shelter, food and child protection. It has a 4-star Charity Navigator rating and is currently matching every donation it receives.",
    href: 'https://www.savethechildren.org/us/where-we-work/venezuela',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/savethechildren/',
    keywords: ['children', 'shelter', 'matching'],
  },
  {
    tag: 'Government of Canada',
    title: 'Canadian Red Cross — Matching fund',
    description:
      'Canadian Red Cross earthquake appeal: until July 14, 2026 the Government of Canada matches every individual donation dollar for dollar, so each $1 becomes $2 to help those affected. This is the Red Cross of Canada, independent from the Venezuelan one.',
    href: 'https://www.redcross.ca/how-we-help/current-emergency-responses/venezuela-earthquakes',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/redcrosscanada/',
    keywords: ['matching', 'canada', 'red cross'],
  },
  {
    tag: 'Free internet',
    title: 'Internet for rescuers and victims',
    description:
      'Campaign by the Conexión Segura y Libre association (VE sin Filtro) to deploy internet-connection and phone-charging points in Venezuela. It is key because the regime blocks free-internet sites, isolating those who coordinate rescues and search for their relatives.',
    href: 'https://www.gofundme.com/f/internet-for-rescuers-and-earthquake-victims-in-venezuela',
    grupo: 'vias',
    instagram: 'https://x.com/conexionsegura',
    socials: [
      'https://x.com/vesinfiltro',
      'https://vesinfiltro.org/',
      'https://www.instagram.com/conexion_segura/',
    ],
    keywords: ['internet', 'connectivity', 'vesinfiltro'],
  },
  {
    tag: 'Bitcoin',
    title: 'VZLA 2026 Earthquake Emergency Fund',
    description:
      "Donate in Bitcoin, with no banks or intermediaries and from any country: UCAB's BTC Academy (Universidad Católica Andrés Bello) opened this fund to get aid to those affected by the earthquake quickly and traceably.",
    href: 'https://btc.academiasucab.com/fondo-emergencia-sismo-vzla-2026/',
    grupo: 'vias',
    instagram: 'https://www.instagram.com/academiabtcucab/',
    keywords: ['bitcoin', 'crypto', 'ucab'],
  },
  {
    tag: 'Jesuits',
    title: 'Fundación Loyola — Emergency response',
    description:
      "The Jesuits of Mexico open their doors to Venezuela: Fundación Loyola supports families affected by the earthquakes. Donations are channeled through the Unidos en la Misión office with the reference 'Emergencia 2026 MX'.",
    href: 'https://www.fundacionloyola.mx/atenci%C3%B3n-a-emergencias',
    grupo: 'fe',
    instagram: 'https://www.instagram.com/fundacionloyola/',
    keywords: ['jesuits', 'mexico', 'families'],
  },
  {
    tag: 'Prepara Familia',
    title: 'Child nutrition and health',
    description:
      'Venezuelan NGO that supports hospitalized or chronically ill children and their caregiving mothers. Facing the earthquake emergency it is delivering medical supplies, diapers, wet wipes and personal and menstrual hygiene items to hospitals. It accepts donations via PayPal, Pago Móvil and bank transfer.',
    href: 'https://preparafamilia.org/como-apoyar/',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/preparafamilia/',
    keywords: ['children', 'hospitals', 'paypal'],
  },
  {
    tag: 'Direct aid',
    title: 'HEVENF — Help for Venezuela Foundation',
    description:
      'Aid that arrives and shows: Help for Venezuela Foundation delivers food, medical supplies, essential items and mattresses in Caracas to families hit by the earthquake. It fundraises via GoFundMe.',
    href: 'https://www.gofundme.com/f/donahevenf',
    grupo: 'vias',
    instagram: 'https://www.instagram.com/helpforvenezuelafoundation',
    socials: ['https://www.hevenf.org/es'],
    keywords: ['mattresses', 'caracas', 'displaced'],
  },
  {
    tag: 'Fundana',
    title: 'Venezuela Emergency',
    description:
      'Campaign by Fundana, a Venezuelan foundation and UNICEF partner with 34 years protecting children in situations of abandonment or risk. All donations go directly to Fundana in Venezuela to care for vulnerable children after the earthquake.',
    href: 'https://www.gofundme.com/f/fundana-emergencia-venezuela',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/fundana_fundacion/',
    keywords: ['children', 'abandonment', 'foundation'],
  },
  {
    tag: 'From the U.S.',
    title: 'Humanitarian Aid Program for Venezuela',
    description:
      'Florida-based organization (PAHPV) that, in partnership with Locatel, equips University Firefighters and rescue teams with medical supplies delivered directly in Venezuela. It accepts donations from the U.S. via Zelle, PayPal and check.',
    href: 'https://www.ayudahumanitariavenezuela.org/donar/',
    grupo: 'rescate',
    instagram: 'https://www.instagram.com/ayudahumanitariavzla/',
    keywords: ['united states', 'zelle', 'firefighters'],
  },
  {
    tag: 'UCV Firefighters',
    title: 'Rescue equipment',
    description:
      'The UCV university firefighters are among the first into the rubble. This campaign by Give Pan de Vida and the UCV Firefighters Foundation buys the rescue equipment they need, delivered immediately in Caracas.',
    href: 'https://donorbox.org/emergency-relief-for-venezuela-s-earthquake-survivors',
    grupo: 'rescate',
    instagram: 'https://www.instagram.com/givepandevida/',
    socials: ['https://www.instagram.com/ucvfirefighters/'],
    keywords: ['firefighters', 'ucv', 'caracas'],
  },
  {
    tag: 'Catholic Church',
    title: 'Cáritas de Venezuela',
    description:
      "The humanitarian arm of Venezuela's Catholic Church, present across the country. After the earthquake it brings food, safe water, health care and hygiene kits to the most vulnerable families, reaching even the most isolated areas.",
    href: 'https://caritasvenezuela.org/donaciones/',
    grupo: 'fe',
    instagram: 'https://www.instagram.com/caritasdevzla/',
    keywords: ['church', 'food', 'hygiene'],
  },
  {
    tag: 'Red Xavier',
    title: 'Emergencias SJ',
    description:
      'Four Jesuit organizations —Entreculturas, Alboan, Fe y Alegría and the Jesuit Refugee Service (JRS)— united in a single earthquake response: shelter, essential items, protection and psychosocial support for affected families.',
    href: 'https://emergencias-sj.org/emergencia-venezuela/',
    grupo: 'fe',
    instagram: 'https://www.instagram.com/alboanong/',
    keywords: ['jesuits', 'shelter', 'psychosocial'],
  },
  {
    tag: 'Christian',
    title: "Samaritan's Purse",
    description:
      'Christian disaster-relief organization that airlifted supplies to Venezuela after the earthquake and set up an Emergency Field Hospital in La Guaira, able to treat more than 100 patients a day with medical care and clean water.',
    href: 'https://www.samaritanspurse.org/article/samaritans-purse-responding-to-venezuela-quakes/',
    grupo: 'fe',
    instagram: 'https://www.instagram.com/samaritanspurse/',
    keywords: ['united states', 'christian', 'field hospital'],
  },
  {
    tag: 'Catholic Church',
    title: 'Catholic Relief Services',
    description:
      "One of the world's largest Catholic humanitarian agencies: the official relief arm of the U.S. Catholic Bishops (USCCB) and a member of Caritas Internationalis. It is already responding to the earthquake with emergency aid for families affected west of Caracas.",
    href: 'https://www.crs.org/donate/venezuela-earthquake',
    grupo: 'fe',
    instagram: 'https://www.instagram.com/catholicreliefservices/',
    keywords: ['catholic', 'united states', 'caritas'],
  },
  {
    tag: 'Pharmacies',
    title: 'Unidos por Venezuela — Farmatodo',
    description:
      "Venezuela's best-known pharmacy chain puts its store network and logistics to work for the emergency: it channels medicine and essential supplies straight to those affected by the earthquake.",
    href: 'https://www.farmatodo.com.ve/marcas/unidosporvenezuela',
    grupo: 'salud',
    instagram: 'https://www.instagram.com/farmatodovzla/',
    keywords: ['pharmacy', 'medicine', 'supplies'],
  },
  {
    tag: 'DVC',
    title: 'Dividendo Voluntario para la Comunidad',
    description:
      "One of Venezuela's most established social organizations. It channels your contribution toward education, health and livelihoods in the communities hit hardest by the earthquake, where it's needed most.",
    href: 'https://www.dividendovoluntario.org/dona/',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/dvc_ve/',
    keywords: ['education', 'health', 'communities'],
  },
  {
    tag: 'GoFundMe',
    title: 'I Love Venezuela Foundation — Emergency relief',
    description:
      'I Love Venezuela Foundation (We Love Foundation Inc.) teamed up with Global Empowerment Mission to bring a large-scale response after the earthquake: food, clean water, medical care, hygiene kits, temporary shelter and support for the most vulnerable families.',
    href: 'https://www.gofundme.com/f/emergency-relief-for-venezuela-earthquake-victims',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/welove_foundation/',
    keywords: ['water', 'hygiene', 'shelter'],
  },
  {
    tag: 'Healing Venezuela',
    title: 'Emergency Appeal — Earthquake in Venezuela',
    description:
      "From the UK, the charity Healing Venezuela turns its work for Venezuela's health system toward the emergency: it supports hospitals, resident doctors and rescue services, and buys medical supplies. Donate in pounds via JustGiving.",
    href: 'https://www.justgiving.com/campaign/venezuelaearthquake2026',
    grupo: 'salud',
    instagram: 'https://www.instagram.com/healingvenezuela/',
    keywords: ['united kingdom', 'hospitals', 'supplies'],
  },
  {
    tag: 'GEM',
    title: 'Global Empowerment Mission',
    description:
      '501(c)(3) organization that, together with I Love Venezuela, is allocating an initial $35 million in aid: food, water, hygiene, shelter materials and medical supplies for hospitals in the affected areas.',
    href: 'https://www.globalempowermentmission.org/es/mission/venezuela-earthquakes/',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/globalempowermentmission/',
    keywords: ['water', 'shelter', 'hospitals'],
  },
  {
    tag: 'Sun.Risas',
    title: 'Venezuela Earthquake Relief',
    description:
      'Sun.Risas Inc, a 501(c)(3) organization based in Doral (Florida), is activating its emergency response network after the earthquake. Together with trusted local partners and volunteers, it delivers essential resources and coordinates relief for the most affected communities.',
    href: 'https://fundraise.sunrisas.org/campaign/815513/donate',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/sun.risas/',
    socials: ['https://www.sunrisas.org/'],
    keywords: ['florida', 'resources', 'communities'],
  },
  {
    tag: 'Funeral fund',
    title: 'PANA Fondo Funerario',
    description:
      'Initiative by the Venezuelan insurance sector to support families through the funeral process, so that no Venezuelan is left without a dignified farewell. Contribute in bolívares or dollars via PagoDirecto.',
    href: 'https://dona.pagodirecto.com/en/donate/panafondofunerario',
    grupo: 'vias',
    instagram: 'https://www.instagram.com/panatech/',
    keywords: ['funeral', 'insurance', 'pagodirecto'],
  },
  {
    tag: 'VACC Foundation',
    title: 'Venezuelan American Chamber of Commerce',
    description:
      'The Venezuelan-American Chamber of Commerce mobilizes its business network to respond to the earthquake. Your donation funds search and rescue, humanitarian assistance, clean water, medical supplies and temporary shelter for affected communities.',
    href: 'https://donate.stripe.com/eVq14m62u9BRdpm4Xw2sM02',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/venamcham_oficial/',
    keywords: ['rescue', 'water', 'supplies'],
  },
  {
    tag: 'CADENA',
    title: 'Emergency response',
    description:
      'International humanitarian aid NGO with an office in Venezuela and extensive experience in earthquakes and disasters. Facing the earthquake it channels direct aid: rescue, safe water, food and care for affected families.',
    href: 'https://donate.cadena.ngo/campaign/815508/donate',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/cadenainternational/',
    keywords: ['international', 'rescue', 'water'],
  },
  {
    tag: 'From Argentina',
    title: 'Red de Ayuda a Venezuela',
    description:
      'Initiative by Alianza por Venezuela (an organization of Venezuelans in Argentina) that coordinates solidarity campaigns for the earthquake response. Alianza does not receive or manage donations: funds are transferred directly to UNHCR’s official accounts for temporary shelter, essential items and protection for affected communities.',
    href: 'https://alianzaporvenezuela.org/red-de-ayuda-a-venezuela/',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/alianzaxvenezuela/',
    keywords: ['argentina', 'unhcr', 'shelter'],
  },
  {
    tag: 'Colombia',
    title: 'Fundación TAAP',
    description:
      'Colombian foundation (Bogotá) that from day one coordinated the citizen response to the earthquake: it reconnected thousands of families with their missing relatives, sent medical missions to collapsed hospitals and dispatched dozens of tons of aid to Caracas, La Guaira and Caraballeda. Donate in Colombian pesos.',
    href: 'https://donaronline.org/fundacion-taap/nuestra-amistaap',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/fundaciontaap',
    keywords: ['colombia', 'missing', 'medical'],
  },
  {
    tag: 'Air rescue',
    title: 'Patrulla Aérea Civil Colombiana',
    description:
      'Colombian nonprofit with 60 years of delivering medical care by air to remote areas and disaster victims. It mobilizes doctors, supplies and humanitarian aid to communities affected by the earthquake; every flight carries health staff and rescuers. Donate in Colombian pesos.',
    href: 'https://donaronline.org/patrulla-aerea-civil-colombiana/salvemos-vidas-en-venezuela',
    grupo: 'rescate',
    instagram: 'https://www.instagram.com/patrullaaereacivilcolombia/',
    keywords: ['colombia', 'air', 'doctors'],
  },
  {
    tag: 'United Nations',
    title: 'UN — Humanitarian Fund for Venezuela',
    description:
      'Campaign by UN Crisis Relief, managed by the UN Office for the Coordination of Humanitarian Affairs (OCHA). Donations go to the Humanitarian Fund for Venezuela, which works with dozens of local NGOs and response teams to bring health, safe water, food, shelter and education to families affected by the earthquake.',
    href: 'https://crisisrelief.un.org/en/donate-venezuela-crisis',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/ocha_venezuela/',
    keywords: ['ocha', 'water', 'shelter'],
  },
  {
    tag: 'CAF',
    title: 'Venezuela Fund',
    description:
      "Latin America and the Caribbean's development bank opened an official fund for the earthquake. It channels donations toward emergency response and the long-term recovery of affected communities in Venezuela.",
    href: 'https://www.caf.com/fondo-venezuela',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/agendacaf/',
    keywords: ['bank', 'recovery', 'communities'],
  },
  {
    tag: 'Gotas de Esperanza',
    title: 'Urgent earthquake appeal',
    description:
      'Campaign by the Gotas de Esperanza Venezuela foundation, with a collection center in Guanare, to bring direct aid to families affected by the earthquake: clean water, food, hygiene kits, medicine and first aid, and temporary housing for those who lost everything.',
    href: 'https://www.gofundme.com/f/llamado-urgente-por-terremoto-para-familias-en-venezuela',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/gotasevzla',
    keywords: ['water', 'medicine', 'guanare'],
  },
  {
    tag: 'Doctors Without Borders',
    title: 'MSF — Donate for Venezuela',
    description:
      'Doctors Without Borders (MSF) has been preparing and distributing emergency medical kits since the earthquake: eight hospitals in Caracas and La Guaira have received supplies for about 4,000 patients. It set up a mobile clinic in La Guaira with doctors and mental-health professionals. Donate through its Chile office (MSF South America).',
    href: 'https://www.msf.cl/fondo-de-emergencias-especial/',
    grupo: 'salud',
    instagram: 'https://www.instagram.com/msf_sudamerica/',
    keywords: ['doctors', 'mobile clinic', 'chile'],
  },
  {
    tag: 'GoFundMe',
    title: 'VAMA Foundation',
    description:
      'The Venezuelan American Medical Association (VAMA), a Florida-based 501(c)(3) nonprofit, works directly with doctors and relief workers on the ground to treat earthquake victims. It states that 100% of donations go to relief and healthcare efforts; it raises funds via GoFundMe.',
    href: 'https://www.gofundme.com/f/help-vama',
    grupo: 'salud',
    instagram: 'https://www.instagram.com/vamainfo/',
    socials: ['https://vamainfo.com/'],
    keywords: ['doctors', 'florida', 'healthcare'],
  },
  {
    tag: 'Salesians',
    title: 'Misiones Salesianas',
    description:
      'Misiones Salesianas (Spain) campaign for the earthquake. The Salesians have been in Venezuela since 1894 and accompany affected families, children and youth: support for those who lost their homes, educational and community aid, delivery of basic goods and recovery of damaged schools and parishes. Their long-standing presence lets them quickly identify where action is most urgent.',
    href: 'https://misionessalesianas.org/emergencia-terremotos-en-venezuela/',
    grupo: 'fe',
    instagram: 'https://www.instagram.com/misionessalesianas/',
    keywords: ['salesians', 'spain', 'schools'],
  },
  {
    tag: 'Victoria Venezuela',
    title: 'Venezuela Earthquake Relief',
    description:
      'Victoria Venezuela Foundation, a 501(c)(3) based in Weston, Florida, supports displaced families at two support centers —in Caracas (La Trinidad) and La Guaira (Caraballeda)— with food, water, medical supplies, shelter and childcare. Tax-deductible in the U.S. and processed by Donorbox.',
    href: 'https://victoriavenezuelafoundation.org/venezuela-earthquake-relief/',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/victoriavenezuelafoundation/',
    keywords: ['florida', 'deductible', 'shelter'],
  },
  {
    tag: 'Children',
    title: 'Mamás con VZLA',
    description:
      "A network of volunteer mothers, founded by Dana Jiménez and incorporated as a nonprofit in Texas, protecting Venezuela's children after the earthquake. Through its NiñosSeguros VE platform it registers, verifies and safely reunites children separated from their families. It fundraises via GoFundMe to care for the most vulnerable.",
    href: 'https://www.gofundme.com/f/emergency-fund-to-protect-venezuelas-earthquake-children',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/mamasconvzla/',
    keywords: ['children', 'texas', 'reunification'],
  },
  {
    tag: 'Food',
    title: 'Cocinando por Venezuela',
    description:
      'A grassroots foundation born after the earthquake that, from its kitchen in Cumbres de Curumo (Caracas), prepares more than 3,000 meals a day for affected families in La Guaira, San Bernardino, El Junquito and other areas. It also delivers essential supplies and medical materials. It fundraises via GoFundMe, with a public, transparent donor wall.',
    href: 'https://www.gofundme.com/f/ayudanos-a-alimentar-a-mas-de-2000-personas-diarias',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/cocinandoxvzla/',
    socials: ['https://cocinandoporvenezuela.org/'],
    keywords: ['food', 'caracas', 'supplies'],
  },
  {
    tag: 'Pets',
    title: 'Mi Primer Rescate',
    description:
      'A Venezuelan animal rescue foundation caring for more than 100 rescued dogs and cats. Donations cover their food and medical care, all the more urgent amid the crisis left by the earthquake. It fundraises via GoFundMe.',
    href: 'https://www.gofundme.com/f/support-mi-primer-rescates-100-rescued-pets',
    grupo: 'mascotas',
    instagram: 'https://www.instagram.com/miprimerrescate/',
    keywords: ['dogs', 'cats', 'animal rescue'],
  },
  {
    tag: 'Prosthetics',
    title: 'Fundación Juan Pablo Santos',
    description:
      'Juan Pablo Santos’ foundation, together with Ortoprotecnica, builds and delivers prosthetics to people —including children— who lost their legs in the earthquake, to restore their mobility. Donate via PayPal.',
    href: 'https://www.paypal.com/paypalme/fundacionjp2santos',
    grupo: 'salud',
    instagram: 'https://www.instagram.com/fundacionjuanpablo2santos/',
    socials: ['https://www.instagram.com/juanpablo2santos/'],
    keywords: ['prosthetics', 'mobility', 'paypal'],
  },
  {
    tag: 'Food',
    title: 'Donaciones Acaure',
    description:
      'Acaure initiative that sustains the delivery of 1,500 kg of protein per week —around 8,000 meal portions— through partner kitchens, to feed earthquake victims, rescuers and volunteers. Donate by bank transfer (EUR and other channels).',
    href: 'https://www.donacionesacaure.com/',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/acaure.ve/',
    keywords: ['protein', 'kitchens', 'meals'],
  },
  {
    tag: 'Meals4Hope',
    title: 'SOS Terremoto Venezuela',
    description:
      'Meals4Hope runs community food and nutrition programs for children and families in poor communities across Venezuela. After the earthquake it launched its SOS Terremoto campaign to bring food and care to the affected communities; it states that 96% of donations go to its programs. Donate online from abroad.',
    href: 'https://sosterremoto.meals4hope.org/',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/meals4hope/',
    keywords: ['nutrition', 'children', 'communities'],
  },
  {
    tag: 'Alimenta la Solidaridad',
    title: 'Venezuela Nos Necesita',
    description:
      'Alimenta la Solidaridad, a Venezuelan community network known for its soup kitchens for children, launched its Venezuela Nos Necesita campaign after the earthquake. Through its community leaders and partners on the ground it identifies urgent needs and delivers aid to the affected communities. A 501(c)(3) organization; your donation is tax-deductible in the US.',
    href: 'https://donate.alimentalasolidaridad.org/campaign/815565/donate',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/alimentalasolidaridad/',
    keywords: ['soup kitchens', 'children', 'communities'],
  },
  {
    tag: 'The House Project',
    title: 'Venezuela necesita ser luz',
    description:
      'The House Project, a 501(c)(3) non-profit, provides nutritious meals to children and vulnerable families in Maracaibo, Venezuela —around 3,200 plates a month— alongside projects in Colombia, the Dominican Republic, India and Jordan. After the earthquake it launched an emergency relief campaign to deliver food, clean water and hygiene kits to affected families. It offers tax-deductible donation certificates in the US.',
    href: 'https://thehouse-project.org/products/support-the-house-project-make-a-difference-today',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/thehouseproject/',
    keywords: ['soup kitchens', 'maracaibo', 'children'],
  },
  {
    tag: 'World Central Kitchen',
    title: 'Comidas para Venezuela',
    description:
      'World Central Kitchen (WCK), the organization founded by chef José Andrés, activated its Relief Team after the earthquake and, together with longtime partners in Venezuela, prepares and delivers freshly made meals to affected families. A 501(c)(3) organization with a four-star Charity Navigator rating and Candid Platinum transparency seal. Your donation is tax-deductible in the US.',
    href: 'https://donate.wck.org/campaign/815521/donate',
    grupo: 'comida',
    keywords: ['jose andres', 'chef', 'kitchen'],
  },
  {
    tag: 'Wayuu Taya',
    title: 'Venezuela Earthquake Emergency Response',
    description:
      'GlobalGiving fund by the Wayuu Taya Foundation, with more than 20 years of humanitarian work in Venezuela, together with CORE, ACCESO, Direct Relief, Food For The Poor and Good Neighbors. It delivers food, clean water, medical supplies, shelter and hygiene kits to affected families. Project vetted by GlobalGiving since 2021.',
    href: 'https://www.globalgiving.org/projects/venezuela-earthquake-emergency-response/',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/wayuutaya',
    keywords: ['wayuu', 'water', 'shelter'],
  },
  {
    tag: 'Luchemos por la Vida',
    title: 'Juntos por Venezuela — Rebuilding',
    description:
      'Campaign by Fundación Luchemos por la Vida, a 501(c)(3) organization running a bilateral US–Venezuela network to protect, feed and provide medical care to children and vulnerable people living on the streets after the earthquake. Raised through Zeffy; tax-deductible in the US.',
    href: 'https://www.zeffy.com/en-US/donation-form/donate-to-venezuela',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/acluchemosporlavida',
    keywords: ['children', 'street', 'zeffy'],
  },
  {
    tag: 'TECHO',
    title: 'Venezuela Emergency — TECHO Chile',
    description:
      'TECHO, the well-known Latin American NGO that builds homes alongside communities, launched its “Contigo donde más se necesite” campaign from Chile for the earthquake in Venezuela. Donate in Chilean pesos by credit/debit card or Banco Estado.',
    href: 'https://dona.techochile.org/alcancia/contigo-donde-mas-se-necesite-terremoto-venezuela',
    grupo: 'fondos',
    keywords: ['techo', 'chile', 'housing'],
  },
  {
    tag: 'Mercy Chefs',
    title: 'Venezuela Earthquake Response',
    description:
      'Mercy Chefs, a US faith-based disaster-relief nonprofit (501(c)(3) with a four-star Charity Navigator rating), is on the ground in Venezuela with local partners preparing hot, chef-cooked meals for affected families, first responders and volunteers. Your donation is tax-deductible in the US.',
    href: 'https://give.mercychefs.com/campaign/815706/donate',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/mercychefs/',
    keywords: ['chefs', 'christian', 'first responders'],
  },
  {
    tag: 'ShareTheMeal',
    title: 'WFP — Meals for families',
    description:
      'ShareTheMeal, the UN World Food Programme (WFP) app, opened an earthquake appeal: every contribution helps WFP scale up food rations, baskets with cereals, pulses and oil, and hot meals in shelters. It has already reached more than 25,000 people across the country and set up the first food hub. Donate in the currency you prefer.',
    href: 'https://sharethemeal.org/es/campaigns/venezuela1',
    grupo: 'comida',
    instagram: 'https://www.instagram.com/wfp_venezuela/',
    keywords: ['rations', 'un', 'hunger'],
  },
  {
    tag: 'Más que un Aporte',
    title: 'Más que un Aporte in Action',
    description:
      'The Más que un Aporte Foundation, a Florida-based 501(c)(3) nonprofit present in more than 60 Venezuelan communities, is mobilizing resources for families affected by the earthquake. It works with partners and volunteers to deliver immediate humanitarian response and support the recovery with hope and opportunity. Raising funds through GoFundMe.',
    href: 'https://www.gofundme.com/f/mas-que-un-aporte-en-accion',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/fundacionmasqueunaporte/',
    socials: ['https://www.fundacionmasqueunaporte.org/'],
    keywords: ['florida', 'recovery', 'communities'],
  },
  {
    tag: 'Impaktemos',
    title: 'Humanitarian Response · Venezuela Earthquake',
    description:
      'Impaktemos, a Venezuelan civil association that runs educational projects, activated a humanitarian response to the earthquake. It has already met the most urgent needs in Caracas, La Guaira and other affected communities, delivering supplies and supporting families. It fundraises through GoFundMe.',
    href: 'https://www.gofundme.com/f/impaktemos-respuesta-humanitaria-terremoto-venezuela-2026',
    grupo: 'fondos',
    instagram: 'https://www.instagram.com/impaktemos/',
    socials: ['https://impaktemos.org/'],
    keywords: ['education', 'caracas', 'la guaira'],
  },
  {
    tag: 'Calles de Oro',
    title: 'Sembradores de Esperanza',
    description:
      'Through its Sembradores de Esperanza campaign, the Venezuelan foundation Calles de Oro y Mar de Cristal brings help to children affected by the earthquake: food, care, education and medical attention for street children, now even more vulnerable. Donate once or with a monthly gift via Stripe (card, Apple Pay, Google Pay) or Zelle.',
    href: 'https://callesdeoro.org/donacion.php#hacer-donacion',
    grupo: 'ninez',
    instagram: 'https://www.instagram.com/accallesdeoro/',
    keywords: ['street children', 'zelle', 'medical'],
  },
] satisfies PortalRaw[]

export const advertencias = [
  {
    tag: 'Avoid',
    title: 'Cruz Roja Venezolana',
    description:
      'Since August 2023, the Supreme Tribunal of Justice intervened the Venezuelan Red Cross, removed its board and appointed a restructuring committee. Having lost its independence from the regime, it is no longer a neutral humanitarian channel: we recommend not donating through it.',
    href: 'https://lapatilla.com/2023/08/10/ong-ven-intervencion-chavista-de-la-cruz-roja-venezolana-como-un-grave-precedente/',
    socials: ['https://x.com/at_tvzla/status/2072450052396622087'],
    keywords: ['red cross', 'intervened', 'avoid'],
  },
] satisfies PortalRaw[]

export const periodismoYVerificacion = [
  {
    tag: 'Investigation',
    title: 'Armando.info',
    description:
      'Award-winning Venezuelan investigative outlet (Pulitzer and Maria Moors Cabot). It investigates the forgotten areas of the earthquake and the diversion of aid. The regime blocks its site; follow them and support their independent work.',
    href: 'https://armando.info/',
    instagram: 'https://www.instagram.com/armando.info/',
    keywords: ['investigation', 'pulitzer'],
  },
  {
    tag: 'Fact-checking',
    title: 'Cazadores de Fake News',
    description:
      'Venezuelan NGO for digital verification and investigation (OSINT). It debunks disinformation about the earthquake —inflated tolls, fake videos and AI-generated images— so you can decide and donate with real data, not rumors.',
    href: 'https://www.cazadores.info/',
    instagram: 'https://www.instagram.com/cazamosfakenews/',
    keywords: ['osint', 'disinformation', 'hoaxes'],
  },
  {
    tag: 'Journalism',
    title: 'Efecto Cocuyo',
    description:
      'Independent Venezuelan outlet covering the earthquake with verified data, against disinformation and official silence: casualty toll, rescue efforts, shelters and affected services.',
    href: 'https://efectococuyo.com/',
    instagram: 'https://www.instagram.com/efecto.cocuyo/',
    youtube: 'https://www.youtube.com/@EfectoCocuyo',
    keywords: ['verified', 'independent'],
  },
  {
    tag: 'Analysis',
    title: 'Guacamaya',
    description:
      'Venezuelan analysis and investigative outlet. It explains how citizens filled the information vacuum after the earthquake and contrasts data amid the lack of official figures on the emergency.',
    href: 'https://guacamayave.com/',
    instagram: 'https://www.instagram.com/theguacamayave/',
    x: 'https://x.com/theguacamayave',
    keywords: ['analysis', 'context'],
  },
  {
    tag: 'Journalism',
    title: 'Soy Arepita',
    description:
      'Independent Venezuelan outlet with newsletters summarizing the most important news from the country. Useful to follow the context and the earthquake emergency through independent journalism.',
    href: 'https://www.soyarepita.com/',
    instagram: 'https://www.instagram.com/soyarepita/',
    keywords: ['newsletter', 'independent'],
  },
  {
    tag: 'Analysis',
    title: 'Caracas Chronicles',
    description:
      'Independent outlet covering Venezuelan reality and the earthquake in English. A source to understand the context and contrast official figures on damage and casualties against regime propaganda.',
    href: 'https://www.caracaschronicles.com/',
    instagram: 'https://www.instagram.com/caracaschron/',
    keywords: ['english', 'figures'],
  },
  {
    tag: 'Investigation',
    title: 'Voces VE',
    description:
      'Independent Venezuelan investigative outlet documenting the earthquake emergency and the country’s current affairs. Follow them on their networks to keep up with their journalism.',
    href: 'https://vocesve.com/',
    instagram: 'https://www.instagram.com/voces.ve/',
    keywords: ['investigation', 'independent'],
  },
  {
    tag: 'Investigation',
    title: 'Válvula Política',
    description:
      'Venezuelan political journalism and investigative outlet covering the country’s current affairs and the earthquake emergency. Follow them on their site and networks for their analysis and reporting.',
    href: 'https://valvulapolitica.com/',
    instagram: 'https://www.instagram.com/valvulapolitica/',
    keywords: ['investigation', 'politics'],
  },
  {
    tag: 'Investigation',
    title: 'Un Mundo Sin Mordaza',
    description:
      'Venezuelan human rights and free-speech organization documenting and denouncing censorship and the persecution of volunteers and press during the earthquake emergency. Follow them on their site and networks.',
    href: 'https://sinmordaza.org/',
    instagram: 'https://www.instagram.com/sinmordaza/',
    keywords: ['human rights', 'censorship'],
  },
  {
    tag: 'Civil society',
    title: 'Laboratorio de Paz',
    description:
      'Venezuelan human rights and analysis organization that studies how civil society survives under authoritarian rule; it provides context on the repression and persecution volunteers and NGOs face during the emergency. Follow them on their site and networks.',
    href: 'https://labpaz.org/',
    instagram: 'https://www.instagram.com/lab.paz.ve/',
    keywords: ['human rights', 'civil society'],
  },
  {
    tag: 'Analysis',
    title: 'La Gran Aldea',
    description:
      'Independent Venezuelan analysis and opinion outlet covering the country’s current affairs and the earthquake emergency. Follow them on their site, Instagram and YouTube.',
    href: 'https://laldea.site/',
    instagram: 'https://www.instagram.com/lagranaldea/',
    youtube: 'https://www.youtube.com/@LaGranAldea',
    keywords: ['analysis', 'opinion'],
  },
  {
    tag: 'Investigation',
    title: 'Ecosistema G',
    description:
      'Independent Venezuelan journalism and investigative outlet covering the country’s current affairs and the earthquake emergency. Follow them on their site and networks.',
    href: 'https://ecosistemag.com/',
    instagram: 'https://www.instagram.com/ecosistemag/',
    keywords: ['investigation', 'independent'],
  },
  {
    tag: 'Journalism',
    title: 'TalCual',
    description:
      'Venezuelan outlet founded by Teodoro Petkoff, with more than 26 years of independent journalism: news, reporting, investigation, analysis and opinion on the country and the earthquake emergency. Follow them on their site and networks.',
    href: 'https://talcualdigital.com/',
    instagram: 'https://www.instagram.com/talcualdigital',
    x: 'https://x.com/DiarioTalCual',
    youtube: 'https://www.youtube.com/channel/UCpdRlyxhhtoPim2VgcSpVNA',
    keywords: ['petkoff', 'independent'],
  },
  {
    tag: 'Human rights',
    title: 'Provea',
    description:
      'Venezuelan Program of Education-Action on Human Rights (Provea), an organization that documents and denounces human rights violations. It provides context on repression and the situation of victims during the earthquake emergency. Follow them on X.',
    href: 'https://x.com/_provea',
    x: 'https://x.com/_provea',
    keywords: ['repression', 'victims'],
  },
  {
    tag: 'Investigation',
    title: 'Runrun.es',
    description:
      'Venezuelan investigative journalism outlet founded by Nelson Bocaranda. It covers the country’s current affairs and the earthquake emergency with reporting and investigation. Follow them on their site, X and Instagram.',
    href: 'https://runrun.es/',
    instagram: 'https://www.instagram.com/runrunesweb/',
    x: 'https://x.com/RunRunesWeb',
    keywords: ['bocaranda', 'reporting'],
  },
  {
    tag: 'Journalism',
    title: 'Monitoreamos',
    description:
      'Venezuelan digital outlet reporting in real time on news from Venezuela and the region, including the earthquake emergency. Follow it on its site and on X.',
    href: 'https://monitoreamos.com/',
    x: 'https://x.com/monitoreamos',
    keywords: ['news', 'current affairs'],
  },
  {
    tag: 'Journalism',
    title: 'Araguaney News',
    description:
      'Venezuelan digital outlet covering current affairs, analysis and opinion, with news by region of the country. It covers the earthquake emergency and the national context. Follow it on its site and Instagram.',
    href: 'https://araguaneynews.com/',
    instagram: 'https://www.instagram.com/araguaneynews/',
    keywords: ['news', 'regions', 'diaspora'],
  },
  {
    tag: 'Live coverage',
    title: 'VPItv',
    description:
      "Independent Venezuelan digital TV channel broadcasting live coverage of the earthquake and the country's news on YouTube, also present on Instagram.",
    href: 'https://vpitv.com/destacados/vpitv-en-vivo/',
    youtube: 'https://www.youtube.com/@VPITVENVIVO',
    instagram: 'https://www.instagram.com/vpitv',
    keywords: ['television', 'live', 'channel'],
  },
  {
    tag: 'Citizen journalism',
    title: 'ReporteYa',
    description:
      'Citizen journalism and digital literacy network, a pioneer since 2010, that documents and shares reports of the earthquake emergency in Venezuela. Follow them on X and Instagram.',
    href: 'https://x.com/ReporteYa',
    x: 'https://x.com/ReporteYa',
    instagram: 'https://www.instagram.com/reporteya/',
    keywords: ['digital literacy', 'citizen voice'],
  },
  {
    tag: 'Podcast',
    title: 'Venezueling',
    description:
      'Independent podcast by Nicole Kolster and Adriana Núñez telling the story of Venezuela and the earthquake emergency from within the country, with on-the-ground reports. Listen on Spotify and YouTube and follow them on Instagram.',
    href: 'https://www.instagram.com/estoesvenezueling/',
    youtube: 'https://www.youtube.com/@estoesvenezueling',
    instagram: 'https://www.instagram.com/estoesvenezueling/',
    socials: ['https://open.spotify.com/show/7qIxrBc4gNjKwITKltsF6l'],
    keywords: ['kolster', 'nunez'],
  },
  {
    tag: 'Digital outlet',
    title: 'Caraota Digital',
    description:
      'Venezuelan digital outlet reporting on the country’s current affairs and the earthquake emergency. Follow them on Instagram.',
    href: 'https://www.instagram.com/caraotadigital',
    instagram: 'https://www.instagram.com/caraotadigital',
    keywords: ['breaking', 'current affairs'],
  },
  {
    tag: 'News channel',
    title: 'NTN24',
    description:
      'International news channel covering Venezuela’s current affairs and the earthquake emergency. The regime pulled it from cable TV in the country; follow it on its site, X and Instagram.',
    href: 'https://www.ntn24.com/',
    x: 'https://x.com/NTN24ve',
    instagram: 'https://www.instagram.com/ntn24ve/',
    keywords: ['channel', 'television'],
  },
  {
    tag: 'Channel',
    title: 'EVTV Miami',
    description:
      'Venezuelan TV channel based in Miami covering Venezuela’s current affairs and the earthquake emergency. Follow it on its site, X and Instagram.',
    href: 'https://evtv.online/',
    x: 'https://x.com/EVTVMiami',
    instagram: 'https://www.instagram.com/evtvmiami/',
    keywords: ['miami', 'channel'],
  },
] satisfies PeriodistaRaw[]

export const comunicadores = [
  {
    tag: 'Journalist',
    title: 'Germania Rodríguez Poleo',
    description:
      "Venezuelan-American journalist, Miami correspondent for The Independent and a contributor to Caracas Chronicles, with a decade covering politics and breaking news. Daughter of journalist Patricia Poleo, she covers Venezuela's crisis and the earthquake.",
    href: 'https://x.com/iamGermania',
    x: 'https://x.com/iamGermania',
    instagram: 'https://www.instagram.com/iamgermania',
    youtube: 'https://www.youtube.com/@iamgermania',
    keywords: ['journalist', 'interviews'],
  },
  {
    tag: 'Journalist',
    title: 'Melanio Escobar',
    description:
      "Journalist and free-speech and human-rights activist, founder of the NGO RedesAyuda and director of the Humano Derecho radio station. Persecuted by the regime, he covers the earthquake and Venezuela's situation.",
    href: 'https://x.com/MelanioBar',
    x: 'https://x.com/MelanioBar',
    instagram: 'https://www.instagram.com/melaniobar',
    youtube: 'https://www.youtube.com/@melaniobar',
    keywords: ['journalist', 'free speech'],
  },
  {
    tag: 'Journalist',
    title: 'David Placer',
    description:
      "Venezuelan journalist and writer based in Spain, known for his investigations into chavismo and the diaspora (author of ‘Los brujos de Chávez’). He analyzes Venezuela's current affairs and the earthquake emergency on his networks and YouTube channel.",
    href: 'https://x.com/dplacer',
    x: 'https://x.com/dplacer',
    instagram: 'https://www.instagram.com/davidplacer/',
    youtube: 'https://www.youtube.com/@DavidPlacer',
    keywords: ['journalist', 'analysis'],
  },
  {
    tag: 'Journalist',
    title: 'Goizeder Azúa',
    description:
      "Venezuelan journalist and TV host, a former news anchor at the Televen channel. She shares coverage and analysis on Venezuela's current affairs and the earthquake emergency on her social networks and YouTube channel.",
    href: 'https://x.com/goiazua',
    x: 'https://x.com/goiazua',
    instagram: 'https://www.instagram.com/goiazua/',
    youtube: 'https://www.youtube.com/@goiazua',
    keywords: ['journalist', 'coverage'],
  },
  {
    tag: 'Journalist',
    title: 'Sergio Novelli',
    description:
      "Venezuelan journalist, broadcaster and TV host with a long career at RCTV and Globovisión, winner of the Premio Ondas. From Miami he hosts ‘Al Día con Sergio’ on his digital platforms, following Venezuela's current affairs and the earthquake emergency.",
    href: 'https://x.com/SergioNovelliE',
    x: 'https://x.com/SergioNovelliE',
    instagram: 'https://www.instagram.com/sergionovelli/',
    youtube: 'https://www.youtube.com/@SergioNovelliOficial',
    keywords: ['journalist', 'host'],
  },
  {
    tag: 'Journalist',
    title: 'Carla Angola',
    description:
      "Venezuelan journalist and TV host, for years a face of Globovisión's ‘Buenas noches’ program and now based in Miami. The regime issued an arrest warrant over her critical work. She covers Venezuela's current affairs and the earthquake emergency.",
    href: 'https://x.com/carlaangola',
    x: 'https://x.com/carlaangola',
    instagram: 'https://www.instagram.com/carlaangola/',
    youtube: 'https://www.youtube.com/@carlaangolaoficial',
    keywords: ['journalist', 'host'],
  },
  {
    tag: 'Journalist',
    title: 'Gladys Rodríguez',
    description:
      "Venezuelan journalist with some 30 years of experience, formerly at Globovisión. She now hosts ‘Con Gladys Rodríguez’ on TVV Network from the U.S., reporting on Venezuela's crisis and the earthquake.",
    href: 'https://x.com/rodriguezgladys',
    x: 'https://x.com/rodriguezgladys',
    instagram: 'https://www.instagram.com/rodriguez_gladys/',
    youtube: 'https://www.youtube.com/@gladysrodriguezoficial',
    keywords: ['journalist', 'coverage'],
  },
  {
    tag: 'Journalist',
    title: 'Maryorin Méndez',
    description:
      "Venezuelan journalist, chronicler and documentary maker with over two decades of experience, focused on human rights and the most vulnerable voices. She reports on the earthquake emergency and Venezuela's current affairs.",
    href: 'https://x.com/maryorinmendez',
    x: 'https://x.com/maryorinmendez',
    instagram: 'https://www.instagram.com/maryorin_mendez/',
    keywords: ['journalist', 'reporter'],
  },
  {
    tag: 'Journalist',
    title: 'César Miguel Rondón',
    description:
      "One of Venezuela's best-known journalists, broadcasters and writers. He reports on the country's current affairs and the earthquake emergency on X and his YouTube channel.",
    href: 'https://x.com/cmrondon',
    x: 'https://x.com/cmrondon',
    youtube: 'https://www.youtube.com/cesarmiguelrondonhoy',
    keywords: ['journalist', 'broadcaster'],
  },
  {
    tag: 'Journalist',
    title: 'Román Camacho',
    description:
      'Venezuelan breaking-news journalist based in Caracas; he has worked at Contrapunto, Unión Radio and as a photographer for La Patilla, and won the 2024 National Journalism Award (Digital Media). Detained by the regime in 2025, he reports in real time on the earthquake emergency.',
    href: 'https://x.com/rcamachovzla',
    x: 'https://x.com/rcamachovzla',
    instagram: 'https://www.instagram.com/rcamachovzla',
    keywords: ['journalist', 'reporter'],
  },
  {
    tag: 'Journalist',
    title: 'Mariana Atencio',
    description:
      "Venezuelan journalist, Peabody Award winner and former NBC News correspondent, now cofounder of the production company GoLike. She covers Venezuela's current affairs and the earthquake emergency for an international audience.",
    href: 'https://x.com/marianaatencio',
    x: 'https://x.com/marianaatencio',
    instagram: 'https://www.instagram.com/marianaatencio/',
    youtube: 'https://www.youtube.com/@Mariana_atencio',
    website: 'https://www.marianaatencio.com/',
    keywords: ['journalist', 'international'],
  },
  {
    tag: 'Journalist',
    title: 'Andreína Ramos',
    description:
      "Journalist reporting on the earthquake emergency and Venezuela's current affairs on Instagram and X, and through her Ponte al Día News channel on YouTube.",
    href: 'https://x.com/aramoss8',
    x: 'https://x.com/aramoss8',
    instagram: 'https://www.instagram.com/aramos8/',
    youtube: 'https://www.youtube.com/@pontealdianews',
    keywords: ['journalist', 'ponte al dia'],
  },
  {
    tag: 'Journalist',
    title: 'Seir Contreras',
    description:
      "Venezuelan journalist who became widely known after being fired from Globovisión in 2023 for confronting a ruling-party lawmaker live on air. Now independent, he covers Venezuela's current affairs and the earthquake emergency from the ground.",
    href: 'https://seircontreras.com/',
    youtube: 'https://www.youtube.com/@seircontreras',
    instagram: 'https://www.instagram.com/seircontreras',
    socials: ['https://www.instagram.com/seirtv_/'],
    keywords: ['journalist', 'communicator'],
  },
  {
    tag: 'Journalist',
    title: 'Miguel Contigo',
    description:
      "Venezuelan journalist and communicator covering the country's current affairs and the earthquake emergency on X and his YouTube channel.",
    href: 'https://x.com/MiguelContigo',
    x: 'https://x.com/MiguelContigo',
    youtube: 'https://www.youtube.com/@MiguelContigo',
    keywords: ['journalist', 'communicator'],
  },
  {
    tag: 'Yummy founder',
    title: 'Vicente Zavarce',
    description:
      "Founder and CEO of Yummy, the Venezuelan superapp. From day one he has led Yummy's earthquake response —donations, connectivity and rides for rescuers— and shares the on-the-ground relief in real time on X and Instagram.",
    href: 'https://x.com/metavarce',
    x: 'https://x.com/metavarce',
    instagram: 'https://www.instagram.com/vicentezavarce/',
    keywords: ['yummy', 'ceo'],
  },
] satisfies PeriodistaRaw[]
