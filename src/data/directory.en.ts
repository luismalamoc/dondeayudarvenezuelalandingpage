import type { AccionRaw, PortalRaw, PeriodistaRaw } from './directory'

export const acciones = [
  {
    title: 'Donate',
    description: 'Give via Pago Móvil, international card or crypto. Yummy and partners match 25%.',
    href: 'https://dona.yummyrides.com/',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    keywords: ['crypto', 'card', 'yummy'],
  },
  {
    title: 'Report damage',
    description: 'Upload photos and location of damaged structures to speed up rescues.',
    href: 'https://sos.yummyrides.com/',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    keywords: ['buildings', 'structures', 'rescue'],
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
    keywords: ['hospitals', 'volunteers', 'quake'],
  },
  {
    tag: 'Missing',
    title: 'Desaparecidos Terremoto Venezuela',
    description:
      'Citizen platform to search for people missing after the earthquake. Report someone with their name and last location, or use facial recognition to confirm a person is safe. It does not handle money or donations.',
    href: 'https://desaparecidosterremotovenezuela.com/',
    instagram: 'https://www.instagram.com/terremotovenezuelaredes/',
    keywords: ['people', 'facial recognition', 'quake'],
  },
  {
    tag: 'Reports',
    title: 'Denuncia Venezuela',
    description:
      'Independent, nonprofit citizen platform to document and share reports during the emergency: robbery of victims, diversion and blocking of humanitarian aid, and abuses of power. It moderates testimonies and makes them public for review.',
    href: 'https://denunciavenezuela.com/',
    keywords: ['humanitarian aid', 'abuse', 'corruption'],
  },
  {
    tag: 'Mental health',
    title: 'Psicólogos Sin Fronteras Venezuela',
    description:
      'PSF Venezuela offers free psychosocial support to people and communities affected by the earthquake: crisis intervention, grief support and psychological first aid, also for Venezuelans abroad.',
    href: 'https://psfvenezuela.wordpress.com/',
    instagram: 'https://www.instagram.com/psfvenezuela/',
    keywords: ['grief', 'therapy', 'counseling'],
  },
  {
    tag: 'Mental health',
    title: 'Contigo Venezuela',
    description:
      'Network of over 340 volunteer therapists from Venezuela, Latin America and Spain offering free, confidential emotional support after the earthquake via WhatsApp, Zoom or call. Fill out a form and they contact you within 48 hours; no cost, no account needed. It also offers telemedicine. It is not a substitute for emergency services.',
    href: 'https://contigo-venezuela.netlify.app/',
    keywords: ['mental health', 'therapists', 'telemedicine'],
  },
  {
    tag: 'Near you',
    title: 'VZLA Ayuda',
    description: 'Request or offer help near you, with no accounts and instantly.',
    href: 'https://vzlayuda.com/',
    keywords: ['request help', 'offer help', 'local'],
  },
  {
    tag: 'Connectivity',
    title: 'Reconecta Venezuela',
    description:
      'Map of free satellite internet points and emergency phone numbers to coordinate aid.',
    href: 'https://www.reconectavenezuela.com/',
    instagram: 'https://www.instagram.com/reconectavenezuela.wifi/',
    keywords: ['internet', 'wifi', 'satellite'],
  },
  {
    tag: 'Coordination',
    title: 'Ayuda en Camino',
    description:
      'Platform where collection centers, shelters and NGOs post their needs in real time. Filter by area or supply type, commit to delivering what you can, and drop it off at the exact address.',
    href: 'https://ayudaencamino.com/',
    keywords: ['collection', 'shelters', 'supplies'],
  },
  {
    tag: 'Hand to hand',
    title: 'Da una Mano',
    description:
      'Platform that coordinates humanitarian aid in Venezuela after the earthquake: it connects those in need with those who can give and avoids waste. Post a request or browse existing ones filtering by municipality, category and status; offer your help and coordinate delivery via WhatsApp. It does not handle money or supplies.',
    href: 'https://daunamano.com/',
    instagram: 'https://www.instagram.com/daunamano.ve/',
    keywords: ['requests', 'supplies', 'whatsapp'],
  },
  {
    tag: 'Collection centers',
    title: 'Te Ayudo Venezuela',
    description:
      'Social app that gathers hundreds of collection centers inside and outside Venezuela and shows in real time what supplies each one needs. Search by area, view the map, contact them directly and access resources for missing persons and emergencies. A humanitarian initiative that does not manage the supplies.',
    href: 'https://teayudovenezuela.org/',
    instagram: 'https://www.instagram.com/sisnova.io/',
    keywords: ['supplies', 'map'],
  },
  {
    tag: 'In-kind donation',
    title: 'Donamos Venezuela',
    description:
      'Connects donated goods, people who can transport them and centers that receive them. Post what you have or a need, offer a transport route and coordinate delivery; every donation is reviewed and validated. It does not handle money or process payments.',
    href: 'https://www.donamosvenezuela.com/',
    instagram: 'https://www.instagram.com/donamosvenezuela/',
    keywords: ['transport', 'supplies', 'logistics'],
  },
  {
    tag: 'Aid map',
    title: 'Hazlo Hoy — Venezuela Ayuda',
    description:
      'Community platform with a live emergency map: search for or report missing people, let others know you are safe, report damaged buildings, ask for help or offer your support, and find collection centers. An independent citizen initiative.',
    href: 'https://terremoto.hazlohoy.org/',
    instagram: 'https://www.instagram.com/terremoto.hazlohoy/',
    keywords: ['map', 'buildings', 'missing'],
  },
  {
    tag: 'Donate safely',
    title: 'Donar Seguro',
    description:
      'Curated directory of verified organizations to donate to after the earthquake, with guides to avoid fraud.',
    href: 'https://donarseguro.com/',
    instagram: 'https://www.instagram.com/ea_fuenmayor/',
    keywords: ['verified', 'fraud', 'directory'],
  },
  {
    tag: 'Full guide',
    title: 'Apoya Venezuela',
    description:
      'Directory compiling verified resources after the earthquake: where to donate, health and telemedicine, psychological support, structural inspection, search for people, aid coordination, pets, remittances and volunteering. Includes a guide to donate from Spain with tax deduction.',
    href: 'https://apoyavenezuela.org/',
    instagram: 'https://www.instagram.com/apoyavenezuela.app/',
    keywords: ['directory', 'remittances', 'volunteering'],
  },
  {
    tag: 'Link directory',
    title: 'SOS Guía',
    description:
      'Directory gathering hundreds of links after the earthquake: search and reporting of people, hospitals and relief networks, verified donations, live earthquakes and aftershocks, emergency lines and aid from Spain, the United States and Colombia. It includes an earthquake survival guide. SOSguia.com redirects to this portal.',
    href: 'https://vzla.invertronico.com/',
    instagram: 'https://www.instagram.com/lnvertronico',
    keywords: ['directory', 'aftershocks', 'hospitals'],
  },
  {
    tag: 'Citizen map',
    title: 'terremotoVE',
    description:
      'Acceso Libre collaborative map documenting collapsed buildings and missing people after the earthquake to coordinate families, rescuers and response agencies. Anyone can report in minutes without creating an account; it includes emergency numbers and a resource directory. It publishes names and ID numbers only when indispensable and explains in its data policy how it protects that information.',
    href: 'https://terremotove.com/',
    instagram: 'https://x.com/AccesoLibreRed',
    keywords: ['map', 'buildings', 'acceso libre'],
  },
  {
    tag: 'Emergency map',
    title: 'Unidos Venezuela',
    description:
      'Live map gathering emergency reports after the earthquake from multiple sources: filter by type and state, contribute data and browse the resource directory. It offers a public API and explains how it works.',
    href: 'https://unidosvenezuela.io/',
    keywords: ['map', 'reports', 'api'],
  },
  {
    tag: 'Buildings',
    title: 'Data Proven — Buildings',
    description:
      'Citizen directory that centralizes reports of buildings affected by the earthquake: last sign of life, associated people, recent events and what is needed (machinery, rescuers, supplies) at each site. It includes a collaborative map. Every case must be confirmed in the field.',
    href: 'https://venezuela.dataproven.org/edificios',
    keywords: ['rescuers', 'machinery', 'map'],
  },
  {
    tag: 'Structural assessment',
    title: 'SismoAyuda VE',
    description:
      'Post-earthquake structural assessment platform: report your building with its address and photos of the damage, and a volunteer civil engineer or architect reviews it under ATC-20 and EMS-98 standards and emails you a habitability report. Free and no registration; it also lets you report damage to the water service. An initiative by Hacha y Machete. It is a preliminary guidance, not a substitute for the official on-site inspection.',
    href: 'https://www.sismoayudave.com/',
    socials: [
      'https://www.instagram.com/hacha.machete/',
      'https://www.instagram.com/adrireyes.bim/',
    ],
    keywords: ['engineer', 'habitability', 'water'],
  },
  {
    tag: 'Centers & shelters',
    title: 'AcopioVE',
    description:
      'Collaborative map with more than 600 collection centers and temporary shelters after the earthquake. Find the nearest point, register a new center or offer "solidarity shelter" to host displaced families. It also shows the seismic intensity felt by area.',
    href: 'https://acopiove.org/',
    keywords: ['shelters', 'housing', 'map'],
  },
  {
    tag: 'Missing',
    title: 'Venezuela Te Busca',
    description:
      'Citizen-run, volunteer, nonprofit registry to locate people missing after the earthquake. It gathers thousands of reports of people to locate and already located, cross-checking information from dozens of sources and hospitals. It does not sell or share your data.',
    href: 'https://venezuelatebusca.com/',
    keywords: ['people', 'locate', 'hospitals'],
  },
  {
    tag: 'Pets',
    title: 'HuellaScan — S.O.S. Terremoto',
    description:
      'Emergency network to report and search for pets lost or in shelters after the earthquake. Post a photo, area and contact, browse the case gallery and the "missing" map. From the HuellaScan QR digital-profile service.',
    href: 'https://www.huellascan.com/terremoto',
    instagram: 'https://instagram.com/huella_scan',
    keywords: ['dogs', 'cats', 'vets'],
  },
  {
    tag: 'Pets',
    title: 'Mi Gente Ve — Patitas a Salvo',
    description:
      'Community network to reunite pets that are lost, found or in need of medical care after the earthquake. Search by area on the map, report cases and access a directory of 24-hour veterinary clinics and animal rescue foundations.',
    href: 'https://migenteve.com/',
    keywords: ['dogs', 'cats', 'vets'],
  },
  {
    tag: 'Supplies',
    title: 'De Mano en Mano',
    description:
      'Nonprofit humanitarian tool that shows in real time the supplies needed by verified hospitals, shelters and communities after the earthquake. It is read-only: check what is needed at each point and, if you can, take it there directly.',
    href: 'https://www.demanoenmanove.org/',
    keywords: ['hospitals', 'shelters', 'supplies'],
  },
  {
    tag: 'Hospitals',
    title: 'S.O.S. Hospitales Venezuela',
    description:
      'Emergency hospital information network after the earthquake. It shows a ranking, updated every hour, of the supplies most needed by hospitals and connects with organizations supporting the humanitarian response. Public information is read-only; the data is updated by collaborators with a code.',
    href: 'https://soshospitalesvzla.org/venezuela-solidaria',
    keywords: ['supplies', 'ranking', 'medicine'],
  },
  {
    tag: 'Front line',
    title: 'Yummy Héroes',
    description:
      'Free rides for those on the front line: doctors, firefighters, police, rescuers, Civil Protection, journalists and more, with an automatic discount of up to $10.',
    href: 'https://heroes.yummyrides.com/',
    instagram: 'https://www.instagram.com/yummyridesvzla/',
    keywords: ['rides', 'rescuers', 'firefighters'],
  },
  {
    tag: 'Telemedicine',
    title: 'SOS UCV — Faculty of Medicine',
    description:
      'Initiative by the Faculty of Medicine of the Central University of Venezuela (UCV) with hundreds of volunteer doctors providing online care to citizens across Venezuela after the earthquake. Primary-care consultations and medical guidance (mild symptoms, medication doses, minor injuries); it does not handle life-threatening emergencies. Powered by the UMIA platform.',
    href: 'https://sosucv.umiasalud.com/',
    keywords: ['doctors', 'consultations', 'ucv'],
  },
  {
    tag: 'Rescue',
    title: 'Venezuela Rescate',
    description:
      'A citizen network by Bomberos USB to report, coordinate and assist in emergencies after the earthquake: report emergency zones (collapses, injured or trapped people), register or search for missing and found people, and check the consolidated list of hospitalized patients by hospital, status or need for help.',
    href: 'https://venezuelarescate.com/',
    instagram: 'https://www.instagram.com/bomberosusb/',
    keywords: ['firefighters', 'trapped', 'hospitals'],
  },
] satisfies PortalRaw[]

export const otrasDonaciones = [
  {
    tag: 'GlobalGiving',
    title: 'Venezuela Earthquake Relief Fund',
    description:
      'GlobalGiving fund (a 501(c)(3) organization with a four-star Charity Navigator rating) that provides fast, flexible funding to local organizations for emergency medical care, search and rescue, temporary shelter, food, clean water and hygiene supplies in the affected communities.',
    href: 'https://www.globalgiving.org/projects/venezuela-earthquake-relief-fund/',
    instagram: 'https://www.instagram.com/globalgiving/',
    keywords: ['water', 'shelter', 'rescue'],
  },
  {
    tag: 'Hogar Bambi',
    title: 'Comprehensive care for 120 children',
    description:
      'Hogar Bambi Venezuela (Caracas) provides a home, education, medical care and food to 120 orphaned or abandoned children and youth. With the earthquake worsening the crisis, its work protecting vulnerable children is even more urgent. A verified project featured on GlobalGiving.',
    href: 'https://www.globalgiving.org/projects/integral-support-program-for-children/',
    instagram: 'https://www.instagram.com/hogarbambi/',
    keywords: ['children', 'orphans', 'caracas'],
  },
  {
    tag: 'UNICEF',
    title: 'Emergency response for children',
    description:
      'UNICEF scaled up its response after the June 24, 2026 earthquakes: it estimates 1.8 million people affected, 680,000 of them children. It brings clean water, health, nutrition, child protection and education to affected families.',
    href: 'https://help.unicef.org/global/venezuela-earthquake',
    instagram: 'https://www.instagram.com/unicef/',
    keywords: ['children', 'water', 'nutrition'],
  },
  {
    tag: 'Save the Children',
    title: 'Help for children',
    description:
      "Save the Children released $1.5 million from its Children's Emergency Fund and works with local partners on health, shelter, food and child protection. It has a 4-star Charity Navigator rating and is currently matching every donation it receives.",
    href: 'https://www.savethechildren.org/us/where-we-work/venezuela',
    instagram: 'https://www.instagram.com/savethechildren/',
    keywords: ['children', 'shelter', 'matching'],
  },
  {
    tag: 'Government of Canada',
    title: 'Canadian Red Cross — Matching fund',
    description:
      'Canadian Red Cross earthquake appeal: until July 14, 2026 the Government of Canada matches every individual donation dollar for dollar, so each $1 becomes $2 to help those affected. This is the Red Cross of Canada, independent from the Venezuelan one.',
    href: 'https://www.redcross.ca/how-we-help/current-emergency-responses/venezuela-earthquakes',
    instagram: 'https://www.instagram.com/redcrosscanada/',
    keywords: ['matching', 'canada', 'red cross'],
  },
  {
    tag: 'Spanish Red Cross',
    title: 'Spanish Red Cross — Venezuela earthquake aid',
    description:
      'Spanish Red Cross campaign for the 2026 Venezuela earthquake: it channels donations for humanitarian assistance to those affected. This is the Red Cross of Spain, independent from the Venezuelan one.',
    href: 'https://www2.cruzroja.es/-/ayuda-terremoto-venezuela-2026',
    instagram: 'https://www.instagram.com/cruzrojaesp/',
    socials: ['https://x.com/CruzRojaEsp'],
    keywords: ['spain', 'red cross', 'humanitarian'],
  },
  {
    tag: 'Topos',
    title: 'Brigada de Rescate Topos Tlaltelolco',
    description:
      'Mexican brigade of volunteers, internationally recognized for its search-and-rescue work in earthquakes. Donations fund training, tools for collapsed structures and canine units; they receive no government support and do not collect money in the streets.',
    href: 'https://topos.mx/donar',
    instagram: 'https://www.instagram.com/topos.mx/',
    keywords: ['mexico', 'rescue', 'canine'],
  },
  {
    tag: 'Free internet',
    title: 'Internet for rescuers and victims',
    description:
      'Campaign by the Conexión Segura y Libre association (VE sin Filtro) to deploy internet-connection and phone-charging points in Venezuela. It is key because the regime blocks free-internet sites, isolating those who coordinate rescues and search for their relatives.',
    href: 'https://www.gofundme.com/f/internet-for-rescuers-and-earthquake-victims-in-venezuela',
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
      "Bitcoin fund from UCAB's BTC Academy (Universidad Católica Andrés Bello) to channel aid to those affected by the earthquake, using a fast donation route with no banking intermediaries.",
    href: 'https://btc.academiasucab.com/fondo-emergencia-sismo-vzla-2026/',
    instagram: 'https://www.instagram.com/academiabtcucab/',
    keywords: ['bitcoin', 'crypto', 'ucab'],
  },
  {
    tag: 'Jesuits',
    title: 'Fundación Loyola — Emergency response',
    description:
      "Campaign by Fundación Loyola, a work of the Jesuits of Mexico, to support families affected by the earthquakes in Venezuela. Donations are channeled through the Unidos en la Misión office with the reference 'Emergencia 2026 MX'.",
    href: 'https://www.fundacionloyola.mx/atenci%C3%B3n-a-emergencias',
    instagram: 'https://www.instagram.com/fundacionloyola/',
    keywords: ['jesuits', 'mexico', 'families'],
  },
  {
    tag: 'Prepara Familia',
    title: 'Child nutrition and health',
    description:
      'Venezuelan NGO that supports hospitalized or chronically ill children and their caregiving mothers. Facing the earthquake emergency it is delivering medical supplies, diapers, wet wipes and personal and menstrual hygiene items to hospitals. It accepts donations via PayPal, Pago Móvil and bank transfer.',
    href: 'https://preparafamilia.org/como-apoyar/',
    instagram: 'https://www.instagram.com/preparafamilia/',
    keywords: ['children', 'hospitals', 'paypal'],
  },
  {
    tag: 'Fundana',
    title: 'Venezuela Emergency',
    description:
      'Campaign by Fundana, a Venezuelan foundation that protects and cares for children in situations of abandonment or risk. Facing the earthquake emergency it raises funds to care for the vulnerable children under its protection.',
    href: 'https://www.gofundme.com/f/fundana-emergencia-venezuela',
    instagram: 'https://www.instagram.com/fundana_fundacion/',
    keywords: ['children', 'abandonment', 'foundation'],
  },
  {
    tag: 'From the U.S.',
    title: 'Humanitarian Aid Program for Venezuela',
    description:
      'Florida-based organization (PAHPV) that, in partnership with Locatel, equips University Firefighters and rescue teams with medical supplies delivered directly in Venezuela. It accepts donations from the U.S. via Zelle, PayPal and check.',
    href: 'https://www.ayudahumanitariavenezuela.org/donar/',
    instagram: 'https://www.instagram.com/ayudahumanitariavzla/',
    keywords: ['united states', 'zelle', 'firefighters'],
  },
  {
    tag: 'UCV Firefighters',
    title: 'Rescue equipment',
    description:
      'Campaign by Give Pan de Vida and the UCV Firefighters Foundation to buy rescue equipment for immediate delivery in Caracas.',
    href: 'https://donorbox.org/emergency-relief-for-venezuela-s-earthquake-survivors',
    instagram: 'https://www.instagram.com/givepandevida/',
    socials: ['https://www.instagram.com/ucvfirefighters/'],
    keywords: ['firefighters', 'ucv', 'caracas'],
  },
  {
    tag: 'Catholic Church',
    title: 'Cáritas de Venezuela',
    description:
      'Humanitarian aid for the most vulnerable families: food, safe water, health and hygiene kits across the country.',
    href: 'https://caritasvenezuela.org/donaciones/',
    instagram: 'https://www.instagram.com/caritasdevzla/',
    keywords: ['church', 'food', 'hygiene'],
  },
  {
    tag: 'Red Xavier',
    title: 'Emergencias SJ',
    description:
      'Response from Entreculturas, Alboan, Fe y Alegría and JRS: shelter, essential items, protection and psychosocial support.',
    href: 'https://emergencias-sj.org/emergencia-venezuela/',
    instagram: 'https://www.instagram.com/alboanong/',
    keywords: ['jesuits', 'shelter', 'psychosocial'],
  },
  {
    tag: 'U.S.-approved',
    title: "Samaritan's Purse",
    description:
      'Organization authorized by the U.S. Department of State to respond to the emergency caused by the earthquakes in Venezuela.',
    href: 'https://www.samaritanspurse.org/article/samaritans-purse-responding-to-venezuela-quakes/',
    instagram: 'https://www.instagram.com/samaritanspurse/',
    keywords: ['united states', 'christian', 'state department'],
  },
  {
    tag: 'U.S.-approved',
    title: 'Catholic Relief Services',
    description:
      'Organization authorized by the U.S. Department of State to receive donations for Venezuela.',
    href: 'https://www.crs.org/donate/venezuela-earthquake',
    instagram: 'https://www.instagram.com/catholicreliefservices/',
    keywords: ['catholic', 'united states', 'state department'],
  },
  {
    tag: 'Pharmacies',
    title: 'Unidos por Venezuela — Farmatodo',
    description:
      'Farmatodo campaign to channel medicines and essential supplies to those affected.',
    href: 'https://www.farmatodo.com.ve/marcas/unidosporvenezuela',
    instagram: 'https://www.instagram.com/farmatodovzla/',
    keywords: ['pharmacy', 'medicine', 'supplies'],
  },
  {
    tag: 'United Way',
    title: 'United Way — Disaster Response',
    description:
      'United Way disaster response fund to bring aid and resources to affected communities.',
    href: 'https://support.unitedway.org/page/disaster?Term=Graphic+%28static%29%2COrganic%2CDisaster%E2%80%8B%2C20%25+%28New%29%E2%80%8B%2CResponse+%28Community+Resiliency%29%2CSingular%2CCommunity+Resiliency%2CStock%2CDelivering+Help+and+Hope+to+Our+Neighbors%E2%80%8B%2CStrengthening+Communities+Through+Connection',
    instagram: 'https://www.instagram.com/unitedway/',
    keywords: ['disaster', 'communities', 'fund'],
  },
  {
    tag: 'DVC',
    title: 'Dividendo Voluntario para la Comunidad',
    description:
      'Contributions for education, health and livelihoods in vulnerable communities, directed to where they are needed most.',
    href: 'https://www.dividendovoluntario.org/dona/',
    instagram: 'https://www.instagram.com/dvc_ve/',
    keywords: ['education', 'health', 'communities'],
  },
  {
    tag: 'GoFundMe',
    title: 'I Love Venezuela Foundation — Emergency relief',
    description:
      'Campaign by the I Love Venezuela Foundation (We Love Foundation Inc.) together with Global Empowerment Mission: food, clean water, medical care, hygiene kits, temporary shelter and support for vulnerable families.',
    href: 'https://www.gofundme.com/f/emergency-relief-for-venezuela-earthquake-victims',
    instagram: 'https://www.instagram.com/welove_foundation/',
    keywords: ['water', 'hygiene', 'shelter'],
  },
  {
    tag: 'Healing Venezuela',
    title: 'Emergency Appeal — Earthquake in Venezuela',
    description:
      'JustGiving campaign by Healing Venezuela, a UK charity, to support hospitals, resident doctors and rescue services, and to buy medical supplies.',
    href: 'https://www.justgiving.com/campaign/venezuelaearthquake2026',
    instagram: 'https://www.instagram.com/healingvenezuela/',
    keywords: ['united kingdom', 'hospitals', 'supplies'],
  },
  {
    tag: 'GEM',
    title: 'Global Empowerment Mission',
    description:
      '501(c)(3) organization that, together with I Love Venezuela, is allocating an initial $35 million in aid: food, water, hygiene, shelter materials and medical supplies for hospitals in the affected areas.',
    href: 'https://www.globalempowermentmission.org/es/mission/venezuela-earthquakes/',
    instagram: 'https://www.instagram.com/globalempowermentmission/',
    keywords: ['water', 'shelter', 'hospitals'],
  },
  {
    tag: 'World Central Kitchen',
    title: 'Meals for survivors',
    description:
      'World Central Kitchen delivers hot meals to the front lines of disasters. This campaign has a matching contribution from Endemol Shine Boomdog, which doubles every donation.',
    href: 'https://donate.wck.org/team/835442',
    instagram: 'https://www.instagram.com/wckitchen/',
    keywords: ['food', 'matching', 'meals'],
  },
  {
    tag: 'Sun.Risas',
    title: 'Venezuela Earthquake Relief',
    description:
      'Sun.Risas Inc, a 501(c)(3) organization based in Doral (Florida), is activating its emergency response network after the earthquake. Together with trusted local partners and volunteers, it delivers essential resources and coordinates relief for the most affected communities.',
    href: 'https://fundraise.sunrisas.org/campaign/815513/donate',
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
    instagram: 'https://www.instagram.com/panatech/',
    keywords: ['funeral', 'insurance', 'pagodirecto'],
  },
  {
    tag: 'VACC Foundation',
    title: 'Venezuelan American Chamber of Commerce',
    description:
      'Communities affected by the earthquake in Venezuela need urgent help. Your donation will support search-and-rescue operations, humanitarian assistance, clean water, medical supplies, temporary shelter and other essential resources.',
    href: 'https://donate.stripe.com/eVq14m62u9BRdpm4Xw2sM02',
    instagram: 'https://www.instagram.com/venamcham_oficial/',
    keywords: ['rescue', 'water', 'supplies'],
  },
  {
    tag: 'CADENA',
    title: 'Emergency response',
    description:
      'International humanitarian aid NGO with an office in Venezuela and extensive experience in earthquakes and disasters. Facing the earthquake it channels direct aid: rescue, safe water, food and care for affected families.',
    href: 'https://donate.cadena.ngo/campaign/815508/donate',
    instagram: 'https://www.instagram.com/cadenainternational/',
    keywords: ['international', 'rescue', 'water'],
  },
  {
    tag: 'From Argentina',
    title: 'Red de Ayuda a Venezuela',
    description:
      'Initiative by Alianza por Venezuela (an organization of Venezuelans in Argentina) that coordinates solidarity campaigns for the earthquake response. Alianza does not receive or manage donations: funds are transferred directly to UNHCR’s official accounts for temporary shelter, essential items and protection for affected communities.',
    href: 'https://alianzaporvenezuela.org/red-de-ayuda-a-venezuela/',
    instagram: 'https://www.instagram.com/alianzaxvenezuela/',
    keywords: ['argentina', 'unhcr', 'shelter'],
  },
  {
    tag: 'Education',
    title: 'FIFA Global Citizen Education Fund',
    description:
      'Education fund by FIFA and Global Citizen, with Shakira as spokesperson, that allocated $500,000 to bring children in Venezuela whose schooling was interrupted by the earthquakes back to the classroom. Join the call to support students and teachers in the recovery.',
    href: 'https://www.globalcitizen.org/es/connect/join-shakiras-call/',
    keywords: ['education', 'children', 'shakira'],
  },
  {
    tag: 'USAR rescue',
    title: 'Firefighters of Chile',
    description:
      'The Firefighters of Chile are 100% volunteers and their USAR BoCH team is deployed in Venezuela: after the earthquake they found people trapped alive under the rubble. Equipping a firefighter is costly and largely self-funded; your contribution helps sustain that work.',
    href: 'https://donarabomberos.cl/',
    instagram: 'https://www.instagram.com/bomberoschileoficial/',
    keywords: ['chile', 'rescue', 'usar'],
  },
  {
    tag: 'USAR rescue',
    title: 'Bomberos GIRECAN',
    description:
      'International Group for Rescue in Natural Disasters (Spain), a light USAR team with a K9 canine unit that deployed in Venezuela after the earthquake. It is funded by private contributions: your donation via Bizum or bank transfer helps cover tools, transport and canine equipment so it can activate in the first hours, which are vital.',
    href: 'https://bomberosgirecan.es/colabora/',
    instagram: 'https://www.instagram.com/bomberos_girecan/',
    keywords: ['spain', 'canine', 'usar'],
  },
  {
    tag: 'Colombia',
    title: 'Fundación TAAP',
    description:
      'Colombian foundation (Bogotá) that from day one coordinated the citizen response to the earthquake: it reconnected thousands of families with their missing relatives, sent medical missions to collapsed hospitals and dispatched dozens of tons of aid to Caracas, La Guaira and Caraballeda. Donate in Colombian pesos.',
    href: 'https://donaronline.org/fundacion-taap/nuestra-amistaap',
    instagram: 'https://www.instagram.com/fundaciontaap',
    keywords: ['colombia', 'missing', 'medical'],
  },
  {
    tag: 'Air rescue',
    title: 'Patrulla Aérea Civil Colombiana',
    description:
      'Colombian nonprofit with 60 years of delivering medical care by air to remote areas and disaster victims. It mobilizes doctors, supplies and humanitarian aid to communities affected by the earthquake; every flight carries health staff and rescuers. Donate in Colombian pesos.',
    href: 'https://donaronline.org/patrulla-aerea-civil-colombiana/salvemos-vidas-en-venezuela',
    instagram: 'https://www.instagram.com/patrullaaereacivilcolombia/',
    keywords: ['colombia', 'air', 'doctors'],
  },
  {
    tag: 'United Nations',
    title: 'UN — Humanitarian Fund for Venezuela',
    description:
      'Campaign by UN Crisis Relief, managed by the UN Office for the Coordination of Humanitarian Affairs (OCHA). Donations go to the Humanitarian Fund for Venezuela, which works with dozens of local NGOs and response teams to bring health, safe water, food, shelter and education to families affected by the earthquake.',
    href: 'https://crisisrelief.un.org/en/donate-venezuela-crisis',
    instagram: 'https://www.instagram.com/ocha_venezuela/',
    keywords: ['ocha', 'water', 'shelter'],
  },
  {
    tag: 'CAF',
    title: 'Venezuela Fund',
    description:
      'Fund from CAF (Development Bank of Latin America and the Caribbean) to channel donations toward the earthquake emergency response and the recovery of affected communities in Venezuela.',
    href: 'https://www.caf.com/fondo-venezuela',
    instagram: 'https://www.instagram.com/agendacaf/',
    keywords: ['bank', 'recovery', 'communities'],
  },
  {
    tag: 'Gotas de Esperanza',
    title: 'Urgent earthquake appeal',
    description:
      'Campaign by the Gotas de Esperanza Venezuela foundation, with a collection center in Guanare, to bring direct aid to families affected by the earthquake: clean water, food, hygiene kits, medicine and first aid, and temporary housing for those who lost everything.',
    href: 'https://www.gofundme.com/f/llamado-urgente-por-terremoto-para-familias-en-venezuela',
    instagram: 'https://www.instagram.com/gotasevzla',
    keywords: ['water', 'medicine', 'guanare'],
  },
  {
    tag: 'USAR rescue',
    title: 'Serve On',
    description:
      'British search-and-rescue charity, made up of volunteers, deployed in Venezuela after the earthquake. Its team uses acoustic equipment and search dogs to locate people trapped under the rubble. It is funded entirely by public donations.',
    href: 'https://www.serveon.org.uk/',
    instagram: 'https://www.instagram.com/serveon_uk/',
    keywords: ['united kingdom', 'rescue', 'dogs'],
  },
  {
    tag: 'Doctors Without Borders',
    title: 'MSF — Donate for Venezuela',
    description:
      'Doctors Without Borders (MSF) has been preparing and distributing emergency medical kits since the earthquake: eight hospitals in Caracas and La Guaira have received supplies for about 4,000 patients. It set up a mobile clinic in La Guaira with doctors and mental-health professionals. Donate through its Chile office (MSF South America).',
    href: 'https://www.msf.cl/fondo-de-emergencias-especial/',
    instagram: 'https://www.instagram.com/msf_sudamerica/',
    keywords: ['doctors', 'mobile clinic', 'chile'],
  },
  {
    tag: 'GoFundMe',
    title: 'VAMA Foundation',
    description:
      'The Venezuelan American Medical Association (VAMA), a Florida-based 501(c)(3) nonprofit, works directly with doctors and relief workers on the ground to treat earthquake victims. It states that 100% of donations go to relief and healthcare efforts; it raises funds via GoFundMe.',
    href: 'https://www.gofundme.com/f/help-vama',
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
    instagram: 'https://www.instagram.com/misionessalesianas/',
    keywords: ['salesians', 'spain', 'schools'],
  },
  {
    tag: 'Victoria Venezuela',
    title: 'Venezuela Earthquake Relief',
    description:
      'Victoria Venezuela Foundation, a 501(c)(3) organization based in Weston, Florida, has its own team on the ground delivering aid directly to displaced families alongside trusted local partners: food, water, medical supplies and shelter. Donations are tax-deductible in the U.S. and processed by Donorbox.',
    href: 'https://victoriavenezuelafoundation.org/venezuela-earthquake-relief/',
    instagram: 'https://www.instagram.com/victoriavenezuelafoundation/',
    keywords: ['florida', 'deductible', 'shelter'],
  },
  {
    tag: 'Children',
    title: 'Mamás con VZLA',
    description:
      "A network of volunteer mothers, founded by Dana Jiménez and incorporated as a nonprofit in Texas, protecting Venezuela's children after the earthquake. Through its NiñosSeguros VE platform it registers, verifies and safely reunites children separated from their families. It fundraises via GoFundMe to care for the most vulnerable.",
    href: 'https://www.gofundme.com/f/emergency-fund-to-protect-venezuelas-earthquake-children',
    instagram: 'https://www.instagram.com/mamasconvzla/',
    keywords: ['children', 'texas', 'reunification'],
  },
  {
    tag: 'Food',
    title: 'Cocinando por Venezuela',
    description:
      'A grassroots foundation born after the earthquake that, from its kitchen in Cumbres de Curumo (Caracas), prepares more than 3,000 meals a day for affected families in La Guaira, San Bernardino, El Junquito and other areas. It also delivers essential supplies and medical materials. It fundraises via GoFundMe, with a public, transparent donor wall.',
    href: 'https://www.gofundme.com/f/ayudanos-a-alimentar-a-mas-de-2000-personas-diarias',
    instagram: 'https://www.instagram.com/cocinandoxvzla/',
    keywords: ['food', 'caracas', 'supplies'],
  },
  {
    tag: 'Pets',
    title: 'Mi Primer Rescate',
    description:
      'A Venezuelan animal rescue foundation caring for more than 100 rescued dogs and cats. Donations cover their food and medical care, all the more urgent amid the crisis left by the earthquake. It fundraises via GoFundMe.',
    href: 'https://www.gofundme.com/f/support-mi-primer-rescates-100-rescued-pets',
    instagram: 'https://www.instagram.com/miprimerrescate/',
    keywords: ['dogs', 'cats', 'animal rescue'],
  },
  {
    tag: 'Prosthetics',
    title: 'Fundación Juan Pablo Santos',
    description:
      'Juan Pablo Santos’ foundation, together with Ortoprotecnica, builds and delivers prosthetics to people —including children— who lost their legs in the earthquake, to restore their mobility. Donate via PayPal.',
    href: 'https://www.paypal.com/paypalme/fundacionjp2santos',
    instagram: 'https://www.instagram.com/fundacionjuanpablo2santos/',
    socials: ['https://www.instagram.com/juanpablo2santos/'],
    keywords: ['prosthetics', 'mobility', 'paypal'],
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

export const informacionAdicional = [
  {
    tag: 'Internet Society',
    title: 'Connectivity Is a Lifeline',
    description:
      'Internet Society examines how the earthquake damaged the country’s already deteriorated Internet infrastructure —including a break in a submarine cable— and why connectivity is vital to coordinate rescues, locate people and distribute aid. It details the work of its partner Colnodo and the Venezuela Chapter to restore networks with solar panels and satellite connectivity.',
    href: 'https://www.internetsociety.org/blog/2026/07/connectivity-is-a-lifeline-in-venezuelas-humanitarian-emergency/',
    socials: ['https://x.com/internetsociety'],
    keywords: ['internet', 'submarine cable', 'connectivity'],
  },
  {
    tag: 'Bomberos de Quito',
    title: 'Humanitarian mission in Venezuela',
    description:
      'Quito Fire Department’s USAR ECU-01 team carried out a seven-day humanitarian mission in La Guaira state after the earthquake: search-and-rescue operations alongside the affected communities. At a press conference they presented the mission report before returning to Ecuador.',
    href: 'https://x.com/BomberosQuito/status/2073097749797433836',
    socials: [
      'https://x.com/BomberosQuito',
      'https://x.com/BomberosQuito/status/2072803864592429128',
    ],
    keywords: ['ecuador', 'firefighters', 'rescue'],
  },
  {
    tag: 'U.S. Department of State',
    title: 'Responding to Venezuela Earthquakes',
    description:
      'Official U.S. Department of State guide: how to donate safely, avoid scams, partner organizations and consular assistance for U.S. citizens.',
    href: 'https://www.state.gov/responding-to-venezuela-earthquakes',
    instagram: 'https://www.instagram.com/statedept/',
    keywords: ['united states', 'scams', 'consular'],
  },
  {
    tag: 'Journalism',
    title: 'Armando.info — Journey to the epicenter of the forgotten',
    description:
      'Report by Armando.info, an award-winning Venezuelan investigative outlet (Pulitzer and Maria Moors Cabot), on the forgotten areas of the earthquake. The regime blocks its site, so it also has a mirror; you can support its independent work.',
    href: 'https://armando.info/viaje-al-epicentro-del-olvido/',
    instagram: 'https://www.instagram.com/armando.info/',
    keywords: ['journalism', 'investigation', 'forgotten'],
  },
  {
    tag: 'NASA',
    title: 'Satellite maps of the earthquake',
    description:
      'NASA Earthdata GIS portal with satellite imagery and data of the earthquake. With the NISAR mission they map how the quakes displaced the ground surface, key information for response teams and scientists.',
    href: 'https://gis.earthdata.nasa.gov/portal/home/group.html?sortField=added&sortOrder=desc&id=4d46fcec8d7e459da094129317ab78dd#content',
    instagram: 'https://www.instagram.com/nasa/',
    socials: ['https://x.com/nasa_es/status/2071979575274353127'],
    keywords: ['satellite', 'nisar', 'science'],
  },
  {
    tag: 'Cartography',
    title: 'MapAction',
    description:
      "Humanitarian mapping charity. At the UN's request (UNDAC) it sent Spanish-speaking cartographers to Venezuela to produce earthquake maps —population density, building damage, active hospitals and seismic intensity— that guide search-and-rescue teams and aid delivery.",
    href: 'https://maps.mapaction.org/event/2026-ven-001',
    instagram: 'https://x.com/mapaction',
    keywords: ['cartography', 'maps', 'undac'],
  },
  {
    tag: 'Human rights',
    title: 'PROVEA',
    description:
      'After visiting La Guaira (Catia La Mar and Caraballeda), PROVEA documents the earthquake response: it highlights the work of civil society, volunteers and international agencies, and warns that it observed no state effort to provide water or food. It cautions that excessive militarization and the deployment of the DGCIM, SEBIN and CONAS may hinder relief and lead to abuses, as already happened in the 1999 Vargas mudslide.',
    href: 'https://x.com/_Provea/status/2072316977096339645',
    instagram: 'https://x.com/_Provea',
    keywords: ['human rights', 'militarization', 'la guaira'],
  },
  {
    tag: 'Human rights',
    title: 'Amnesty International',
    description:
      'Amnesty International demands that human rights guide the earthquake response: humanitarian aid without discrimination, truthful information and protection of the most vulnerable. A call to ensure the emergency is not used to silence or exclude.',
    href: 'https://www.amnistia.org/ve/noticias/2026/06/30235/venezuela-los-derechos-humanos-deben-guiar-la-respuesta-al-terremoto',
    instagram: 'https://www.instagram.com/amnistia',
    keywords: ['human rights', 'protection', 'discrimination'],
  },
  {
    tag: 'Journalism',
    title: 'TalCual — Bureaucracy, censorship and political control',
    description:
      'Report by TalCual, an independent Venezuelan outlet founded by Teodoro Petkoff, on the first week after the quakes: shortage of heavy machinery, obstacles to the entry and work of international rescuers, dismantling of neighborhood collection centers and harassment of the press. The regime blocks its website.',
    href: 'https://talcualdigital.com/burocracia-censura-y-control-politico-marcan-la-primera-semana-tras-los-terremotos/',
    instagram: 'https://www.instagram.com/talcualdigital',
    socials: ['https://x.com/DiarioTalCual', 'https://www.youtube.com/@talcual.digital'],
    keywords: ['journalism', 'censorship', 'bureaucracy'],
  },
  {
    tag: 'Analysis',
    title: 'Caracas Chronicles',
    description:
      'Independent outlet covering Venezuelan reality and the earthquake in English, a source to understand the context and contrast official figures on damage and casualties against regime propaganda.',
    href: 'https://www.caracaschronicles.com/2026/06/25/key-information-about-venezuelas-state-of-emergency/',
    instagram: 'https://www.instagram.com/caracaschron/',
    keywords: ['english', 'analysis', 'figures'],
  },
  {
    tag: 'Analysis',
    title: 'ABC — Earthquakes and the economy',
    description:
      "Report by ABC (Spain) on how the June 24 earthquakes bury Venezuela's hopes of economic recovery.",
    href: 'https://www.abc.es/internacional/terremotos-entierran-esperanza-recuperacion-economica-venezolana-20260701185517-nt.html',
    instagram: 'https://www.instagram.com/abc_es/',
    keywords: ['spain', 'economy', 'analysis'],
  },
  {
    tag: 'Opinion',
    title: 'La Gran Aldea',
    description:
      "Article by La Gran Aldea, 'The humanitarian rebellion': the June 24 earthquake paralyzed the political agenda but accelerated Venezuelans' ability to organize and spontaneously help the affected areas, defying the obstacles of a power that tries to centralize and appropriate aid.",
    href: 'https://laldea.site/2026/07/01/la-rebelion-humanitaria/',
    instagram: 'https://www.instagram.com/lagranaldea/',
    keywords: ['opinion', 'solidarity', 'organizing'],
  },
  {
    tag: 'Report',
    title: 'Un Mundo Sin Mordaza',
    description:
      'Un Mundo Sin Mordaza denounces the regime\u2019s persecution of emergency volunteers: the Network of Volunteer Interpreters, which coordinated language support after the earthquake, had to suspend operations and delete its database amid harassment by the Sebin and Dgcim against translators and international rescue brigades.',
    href: 'https://x.com/Sinmordaza/status/2072376962358915313',
    instagram: 'https://x.com/Sinmordaza',
    keywords: ['interpreters', 'persecution', 'volunteers'],
  },
  {
    tag: 'News',
    title: 'El Estímulo',
    description:
      'Venezuelan outlet with a section dedicated to the earthquake: casualty toll, search-and-rescue efforts, shelters, services coming back online, health guides and how to donate safely. Useful to follow the emergency with verified data.',
    href: 'https://elestimulo.com/terremoto-en-venezuela/',
    instagram: 'https://www.instagram.com/elestimulo/',
    keywords: ['news', 'shelters', 'casualties'],
  },
  {
    tag: 'International rescue',
    title: 'International rescue teams (USAR)',
    description:
      "At the government's request and coordinated by the UN (OCHA), 44 international urban search-and-rescue (USAR) teams —2,245 specialists and 140 dogs— deployed after the earthquake. They come from Argentina, Brazil, Canada, Chile, Colombia, Ecuador, El Salvador, Guatemala, Mexico, Panama, Peru, the Dominican Republic, Germany, Czechia, Spain, the United States, France, Italy, Jordan, Lithuania, the Netherlands, Qatar, the United Kingdom, Serbia, Syria, Switzerland and Türkiye.",
    href: 'https://reliefweb.int/report/venezuela-bolivarian-republic/venezuela-earthquakes-urban-search-and-rescue-usar-team-snapshot-27-june',
    keywords: ['usar', 'international', 'dogs'],
  },
  {
    tag: 'News',
    title: 'Araguaney News',
    description:
      "Venezuelan digital outlet covering the emergency with the truth first. In this report, one of the leaders of the Mexican 'topos' (moles) says that on VTV he was asked to give thanks and repeat a script in favor of acting president Delcy Rodríguez; his answer: 'I'm not a politician, I'm a rescuer'.",
    href: 'https://www.instagram.com/p/DaIX-_8sDBA/',
    instagram: 'https://www.instagram.com/araguaneynews/',
    keywords: ['news', 'moles', 'rescuer'],
  },
  {
    tag: 'Fact-checking',
    title: 'Cazadores de Fake News',
    description:
      "Venezuelan NGO for digital verification and investigation (OSINT). It debunks disinformation about the earthquake —such as inflated death tolls or the 'seismic doublet'— so you can decide and donate with real data, not rumors or lies.",
    href: 'https://www.cazadores.info/usgs-10-100-mil-estimacion/',
    instagram: 'https://www.instagram.com/cazamosfakenews/',
    keywords: ['osint', 'disinformation', 'hoaxes'],
  },
  {
    tag: 'Fact-checking',
    title: 'Cazadores de Fake News — Hoax logbook',
    description:
      'Continuously updated logbook by Cazadores de Fake News gathering the most viral hoaxes after the June 24 earthquake: videogame clips and footage from other countries passed off as real, AI-generated images, fake official statements and scams. Each debunk relies on official sources, synthetic-content detection and reverse image search.',
    href: 'https://www.cazadores.info/bitacora-terremotos-del-24-de-junio-en-venezuela/',
    instagram: 'https://www.instagram.com/cazamosfakenews/',
    keywords: ['hoaxes', 'ai', 'scams'],
  },
  {
    tag: 'Education',
    title: 'INEE — Crisis spotlight: Venezuela',
    description:
      'INEE (Inter-agency Network for Education in Emergencies) page on the earthquake: background with verified data on damage to schools, partner organizations and resources for education, psychosocial support and child protection for affected students and teachers.',
    href: 'https://inee.org/es/foco-de-crisis-venezuela',
    instagram: 'https://twitter.com/ineetweets',
    keywords: ['education', 'schools', 'psychosocial'],
  },
  {
    tag: 'News',
    title: 'Efecto Cocuyo',
    description:
      'Independent Venezuelan outlet covering the earthquake with verified data: casualty toll, rescue efforts, shelters and affected services, against disinformation and official silence.',
    href: 'https://efectococuyo.com/la-humanidad/semana-doblete-sismico-dicen-los-expertos/',
    instagram: 'https://www.instagram.com/efecto.cocuyo/',
    socials: ['https://www.youtube.com/@EfectoCocuyo'],
    keywords: ['news', 'verified', 'seismic doublet'],
  },
  {
    tag: 'Encyclopedia',
    title: 'Wikipedia — 2026 Venezuela earthquakes',
    description:
      'Encyclopedic article documenting the June 24, 2026 earthquakes in Venezuela: magnitude, epicenter, damage, casualties and response. It gathers data from multiple sources with verifiable references to understand the context of the emergency.',
    href: 'https://es.wikipedia.org/wiki/Terremotos_de_Venezuela_de_2026',
    keywords: ['encyclopedia', 'magnitude', 'epicenter'],
  },
  {
    tag: 'News',
    title: 'Soy Arepita',
    description:
      'Independent Venezuelan outlet with newsletters such as “Un relleno,” summarizing the most important news from Venezuela. Useful to follow the country’s context and the earthquake emergency through independent journalism.',
    href: 'https://www.soyarepita.com/',
    instagram: 'https://www.instagram.com/soyarepita/',
    keywords: ['news', 'newsletter', 'independent'],
  },
  {
    tag: 'Government of Switzerland',
    title: 'Switzerland — Rescue and humanitarian aid',
    description:
      'Official statement from the Swiss Federal Department of Foreign Affairs: its Swiss Rescue team (80 specialists and eight dogs) worked in La Guaira after the earthquake, and the Swiss Agency for Development and Cooperation (SDC) continues humanitarian aid with drinking-water and sanitation specialists, allocating CHF 2.5 million for those affected.',
    href: 'https://www.eda.admin.ch/en/newnsb/2ldLJYcIZKerT91eqF38L',
    instagram: 'https://www.instagram.com/eda_dfae/',
    keywords: ['switzerland', 'rescue', 'water'],
  },
  {
    tag: 'News',
    title: 'Caraota Digital — The crack on the road to Tucacas',
    description:
      'Report by Caraota Digital on the huge crack the earthquakes left on the road to Tucacas, which according to specialists could be more than six meters deep.',
    href: 'https://tucaraotica.com/venezuela/video-impactante-la-grieta-que-quedo-en-la-carretera-hacia-tucacas-tras-terremotos-podria-superar-los-seis-metros-de-profundidad/',
    instagram: 'https://x.com/CaraotaDigital',
    keywords: ['crack', 'tucacas', 'road'],
  },
  {
    tag: 'Human rights',
    title: 'Contrapunto — Disappearance of ‘El Topo de La Guaira’',
    description:
      "Contrapunto reports on the complaint over the disappearance of 'El Topo de La Guaira,' a rescuer singled out for criticizing the lack of government aid after the seismic doublet.",
    href: 'https://contrapunto.com/nacional/derechos-humanos/denuncian-la-desaparicion-de-el-topo-de-la-guaira-por-criticar-falta-de-ayuda-gubernamental-tras-doble-terremoto/',
    instagram: 'https://x.com/contrapuntovzla',
    keywords: ['human rights', 'disappearance', 'rescuer'],
  },
  {
    tag: 'News',
    title: 'El Pitazo — From morgue to morgue',
    description:
      "Report by El Pitazo, 'From morgue to morgue,' on the painful maze of families searching for their dead across morgues after the earthquakes.",
    href: 'https://elpitazo.net/regiones/gran-caracas/de-morgue-en-morgue-el-doloroso-laberinto-de-buscar-a-los-muertos-despues-de-los-terremotos/',
    instagram: 'https://x.com/ElPitazoTV',
    keywords: ['morgue', 'dead', 'families'],
  },
  {
    tag: 'International press',
    title: 'The Washington Post',
    description:
      "A Washington Post publication, one of the leading U.S. newspapers, on the Venezuela earthquake: the international press's view of the scale of the emergency.",
    href: 'https://www.instagram.com/p/DaQ_IkxjEKQ/',
    instagram: 'https://www.instagram.com/washingtonpost/',
    keywords: ['international press', 'united states', 'emergency'],
  },
  {
    tag: 'Opinion',
    title: 'CEDICE Libertad — Why Nations Fail',
    description:
      'A post by CEDICE Libertad, a Venezuelan free-market think tank, linking the earthquake tragedy to the thesis of the book "Why Nations Fail" by Acemoglu and Robinson: it argues that years of institutional decay left the country unable to respond to the emergency, and calls for solidarity and action among all.',
    href: 'https://www.instagram.com/p/DaQ5CoOiF9a/',
    instagram: 'https://www.instagram.com/cedicelibertad/',
    keywords: ['opinion', 'institutions', 'free market'],
  },
  {
    tag: 'Human rights',
    title: 'Derechos Humanos en Acción — 40 NGOs on La Guaira',
    description:
      'A statement by more than 40 Venezuelan organizations on the militarization of La Guaira state after the earthquake: they demand that the emergency response respect human rights, with civilian oversight, transparency and free access for medical staff, rescuers, journalists and humanitarian organizations. They recall the abuses of the 1999 Vargas mudslide so they are not repeated.',
    href: 'https://derechoshumanosenaccion.org/40-ong-emergencia-humanitaria-en-la-guairaante-la-militarizacion-la-respuesta-debe-respetar-derechos-humanos/',
    instagram: 'https://www.instagram.com/ddhhenaccion/',
    keywords: ['human rights', 'militarization', 'la guaira'],
  },
  {
    tag: 'Civil society',
    title: 'Laboratorio de Paz — Under threat',
    description:
      "An analysis by Laboratorio de Paz on how civil organizations survive under authoritarian rule, with lessons from Turkey, Hong Kong and China. It helps make sense of the environment of repression and persecution in which the volunteers and NGOs responding to Venezuela's earthquake emergency operate today.",
    href: 'https://labpaz.org/2025/04/29/bajo-amenaza-como-sobreviven-las-organizaciones-civiles-en-contextos-autoritarios/',
    instagram: 'https://www.instagram.com/lab.paz.ve/',
    keywords: ['civil society', 'authoritarianism', 'ngo'],
  },
  {
    tag: 'Analysis',
    title: 'Guacamaya — Information that saves lives',
    description:
      'A report by Guacamaya, a Venezuelan analysis outlet, on how citizens filled the information vacuum after the earthquake: with no official figures on the missing, citizen platforms emerged and social media became the main channel to coordinate rescues and donations, along with its risks of misinformation.',
    href: 'https://guacamayave.com/informacion-que-salva-vidas-como-venezuela-se-comunica-tras-el-terremoto-ante-el-vacio-informativo/',
    instagram: 'https://www.instagram.com/theguacamayave/',
    socials: ['https://x.com/theguacamayave'],
    keywords: ['analysis', 'missing', 'social media'],
  },
] satisfies PortalRaw[]

export const prensa = [
  {
    tag: 'Journalist',
    title: 'Germania Rodríguez Poleo',
    description:
      "Journalist covering Venezuela's crisis and the earthquake; she publishes news and interviews on X, Instagram and YouTube.",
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
      "Journalist and communicator focused on freedom of expression; he covers the earthquake and Venezuela's situation on X and his YouTube channel.",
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
      "Journalist analyzing Venezuela's current affairs and the earthquake emergency; he publishes on X, Instagram and his YouTube channel.",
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
      'Journalist reporting on Venezuela and the earthquake emergency; she shares coverage and analysis on X, Instagram and YouTube.',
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
      "Journalist and host following Venezuela's current affairs and the earthquake on his social networks and his YouTube channel.",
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
      "Journalist and host covering Venezuela's current affairs and the earthquake emergency; active on X, Instagram and her YouTube channel.",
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
      "Journalist reporting on Venezuela's crisis and the earthquake; she publishes on X, Instagram and her YouTube channel.",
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
      "Journalist reporting on the emergency and Venezuela's current affairs on X and Instagram.",
    href: 'https://x.com/maryorinmendez',
    x: 'https://x.com/maryorinmendez',
    instagram: 'https://www.instagram.com/maryorin_mendez/',
    keywords: ['journalist', 'reporter'],
  },
  {
    tag: 'Journalist',
    title: 'Luis Carlos Díaz',
    description:
      "Journalist and digital-rights activist following Venezuela's current affairs and the earthquake emergency, with a focus on technology, social media and freedom of information.",
    href: 'https://x.com/LuisCarlos',
    x: 'https://x.com/LuisCarlos',
    keywords: ['journalist', 'digital rights', 'technology'],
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
    tag: 'Live coverage',
    title: 'EVTV',
    description:
      "Venezuelan outlet broadcasting live coverage of the earthquake and the country's news on YouTube, present on Instagram and its website.",
    href: 'https://evtv.online/',
    website: 'https://evtv.online/',
    youtube: 'https://www.youtube.com/@evtv',
    instagram: 'https://www.instagram.com/evtvmiami/',
    keywords: ['television', 'live', 'channel'],
  },
  {
    tag: 'Live coverage',
    title: 'NTN24',
    description:
      "International news channel broadcasting live coverage of the earthquake and Venezuela's current affairs on its website, YouTube and X.",
    href: 'https://www.ntn24.com/en-vivo',
    website: 'https://www.ntn24.com/en-vivo',
    youtube: 'https://www.youtube.com/@ntn24',
    x: 'https://x.com/NTN24',
    keywords: ['television', 'live', 'international'],
  },
  {
    tag: 'Journalist',
    title: 'Miguel Contigo',
    description:
      "Communicator reporting on Venezuela's current affairs and the earthquake emergency; active on X and his YouTube channel.",
    href: 'https://x.com/MiguelContigo',
    x: 'https://x.com/MiguelContigo',
    youtube: 'https://www.youtube.com/@MiguelContigo',
    keywords: ['communicator', 'reporter'],
  },
  {
    tag: 'Journalist',
    title: 'César Miguel Rondón',
    description:
      "Journalist and broadcaster reporting on Venezuela's current affairs and the earthquake emergency; active on X and his YouTube channel.",
    href: 'https://x.com/cmrondon',
    x: 'https://x.com/cmrondon',
    youtube: 'https://www.youtube.com/cesarmiguelrondonhoy',
    keywords: ['journalist', 'broadcaster'],
  },
  {
    tag: 'Journalist',
    title: 'Román Camacho',
    description:
      "Journalist reporting on the earthquake emergency and Venezuela's current affairs on X and Instagram.",
    href: 'https://x.com/rcamachovzla',
    x: 'https://x.com/rcamachovzla',
    instagram: 'https://www.instagram.com/rcamachovzla',
    keywords: ['journalist', 'reporter'],
  },
  {
    tag: 'Journalist',
    title: 'Mariana Atencio',
    description:
      "Venezuelan journalist with an international profile covering Venezuela's current affairs and the earthquake emergency; she publishes on X, Instagram and her YouTube channel.",
    href: 'https://x.com/marianaatencio',
    x: 'https://x.com/marianaatencio',
    instagram: 'https://www.instagram.com/marianaatencio/',
    youtube: 'https://www.youtube.com/@Mariana_atencio',
    website: 'https://www.marianaatencio.com/',
    keywords: ['journalist', 'international'],
  },
  {
    tag: 'Journalist',
    title: 'Orlando Avendaño',
    description:
      "Venezuelan journalist and writer analyzing Venezuela's current affairs and the earthquake emergency; active on X and Instagram.",
    href: 'https://x.com/orlvndoa',
    x: 'https://x.com/orlvndoa',
    instagram: 'https://www.instagram.com/ojavendano/',
    keywords: ['journalist', 'writer'],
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
] satisfies PeriodistaRaw[]
