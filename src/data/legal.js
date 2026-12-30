/**
 * Legal Notice (LSSI-CE, art. 10) and Privacy Policy (GDPR and LOPDGDD) for
 * the site, in English and Spanish. Keep both in step: a change in one goes in
 * the other.
 */
import { contact, contactFormKey } from './site'

const owner = {
  name: 'Joel López Esteves',
  trade: 'Joel Loopez',
  taxId: '43203837Q',
  address: {
    en: 'Carrer Tossa, 8, 08750 Molins de Rei, Barcelona, Spain',
    es: 'Carrer Tossa, 8, 08750 Molins de Rei, Barcelona, España',
  },
}

const updated = { en: '30 December 2026', es: '30 de diciembre de 2026' }

const legalNoticeEn = {
  title: 'Legal notice.',
  updated: updated.en,
  sections: [
    {
      heading: 'Who runs this website',
      body: [
        'In compliance with article 10 of Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), the owner of this website is:',
        {
          list: [
            `Owner: ${owner.name}, trading as ${owner.trade}`,
            `Tax ID (NIF): ${owner.taxId}`,
            `Address: ${owner.address.en}`,
            `Email: ${contact.email}`,
            `Phone: ${contact.phone}`,
          ],
        },
      ],
    },
    {
      heading: 'What this website is for',
      body: [
        'This website presents the work and services of Joel Loopez, composer and music producer: custom music for brands, games, film and events, music production and mentorship at the studio in La Floresta, music and sound licensing, and ecstatic dance DJ sets.',
        'The website does not sell anything directly. Prices shown for music and sound packs are for information only; every purchase is made on the third-party platform it links to.',
      ],
    },
    {
      heading: 'Using the website',
      body: [
        'By browsing this website you agree to use it lawfully and in good faith, and not to use it in any way that could damage it, impair it or prevent others from using it.',
      ],
    },
    {
      heading: 'Intellectual property',
      body: [
        `The music, recordings, videos, texts, photographs, logo and design of this website belong to ${owner.name} or are used with the permission of their owners. Reproducing, distributing, publicly communicating or transforming them, in whole or in part, without written permission is not allowed, except where the law allows it.`,
        'Playing or watching the work shown here does not grant any licence to use it. Tracks and sound packs are licensed only through the platform where they are bought, under that platform’s licence terms or the licence included with each pack.',
        'Client names and logos — such as Netflix, PokerStars, Domino’s, Rip Curl, Cepsa, Nestea, CANADA and ESLAND — are trademarks of their respective owners. They appear only to identify past work and do not imply endorsement.',
      ],
    },
    {
      heading: 'Third-party platforms and links',
      body: [
        'This website links to third-party sites, including itch.io, music libraries such as AudioJungle, Envato Elements, Pond5, Motion Array, Fab and the Unity Asset Store, Vimeo, Linktree, MailerLite and social networks. Each one is governed by its own terms and privacy policy. Joel Loopez does not control those sites and is not responsible for their content, availability or the purchases made on them.',
      ],
    },
    {
      heading: 'Adult content',
      body: [
        'The sound-effects section links to a sound library intended for adult games and media. It is meant for people aged 18 or over only.',
      ],
    },
    {
      heading: 'Liability',
      body: [
        'Every effort is made to keep the information on this website accurate and up to date, but it may contain errors or become outdated. Joel Loopez is not liable for damage arising from the use of this website or from interruptions in its availability, except where the law provides otherwise.',
      ],
    },
    {
      heading: 'Applicable law',
      body: [
        'This legal notice is governed by Spanish law. Any dispute will be heard by the courts of Barcelona, unless the law entitles you, as a consumer, to go to the courts of your place of residence.',
      ],
    },
  ],
}

const privacyPolicyEn = {
  title: 'Privacy policy.',
  updated: updated.en,
  sections: [
    {
      heading: 'Who is responsible for your data',
      body: [
        `The data controller is ${owner.name} (${owner.trade}), NIF ${owner.taxId}, ${owner.address.en}. For anything related to your personal data, write to ${contact.email}.`,
      ],
    },
    {
      heading: 'What data is collected, and why',
      body: [
        'This website has no user accounts and no analytics. Personal data is only processed in these cases:',
        {
          list: [
            'When you get in touch through the contact form, by email or by phone: your name, contact details and whatever you choose to tell me, to answer you and, if you ask for it, to prepare a quote or project. Legal basis: taking steps at your request before a contract, and my legitimate interest in answering enquiries (GDPR, article 6.1.b and 6.1.f).',
            'When you subscribe to the newsletter: your email address and anything else you enter in its form, to send you the dates and details of upcoming ecstatic dance sessions. Legal basis: your consent (GDPR, article 6.1.a), which you can withdraw at any time by unsubscribing or by writing to me.',
            'If you become a client: the data needed to carry out the project and to invoice it. Legal basis: performing the contract and meeting tax and accounting obligations (GDPR, article 6.1.b and 6.1.c).',
            'When you visit the website: the hosting provider records technical data such as your IP address, browser and the pages requested, to deliver the website and keep it secure. Legal basis: legitimate interest (GDPR, article 6.1.f).',
          ],
        },
        'Sign-ups for ecstatic dance sessions are handled through Linktree and the services it links to, under their own privacy policies.',
      ],
    },
    {
      heading: 'How long it is kept',
      body: [
        'Enquiries that do not lead to a project are deleted within one year. Newsletter data is kept until you unsubscribe. Client data is kept for as long as the working relationship lasts and afterwards for the periods required by law — four years under Spanish tax law and six years under the Commercial Code for invoices and accounting records. Technical logs are kept by the hosting provider for its own short retention period.',
      ],
    },
    {
      heading: 'Who else receives it',
      body: [
        'Your data is never sold or given to third parties for their own purposes. It is only handled by the providers needed to run this website and answer you, acting on my behalf:',
        {
          list: [
            'Vercel Inc. — hosts the website.',
            ...(contactFormKey ? ['Web3Forms — delivers to my email the messages you send through the contact form.'] : []),
            'Google — provides the email service and the Poppins typeface, which your browser downloads from Google’s servers when the page loads.',
            'MailerLite — hosts the newsletter sign-up form, keeps the list of subscribers and sends the emails.',
            'Vimeo — streams a video only when you choose to play one, with its do-not-track setting enabled.',
          ],
        },
        'Some of these providers are based in the United States. Transfers rely on the EU–US Data Privacy Framework or on the European Commission’s standard contractual clauses.',
      ],
    },
    {
      heading: 'Cookies',
      body: [
        'This website does not use cookies for analytics, advertising or tracking, so it does not ask for cookie consent. The Vimeo player is loaded with its do-not-track setting, so it does not set tracking cookies when you play a video.',
        'Your browser may store small technical preferences locally, such as the display options you choose. They stay on your device and are never sent anywhere.',
        'Third-party sites you reach through links set their own cookies, under their own policies.',
      ],
    },
    {
      heading: 'Your rights',
      body: [
        `You can ask to access, correct or delete your data, to object to or restrict its processing, and to receive it in a portable format. Write to ${contact.email}, saying which right you want to exercise. You will get an answer within one month.`,
        'If you think your data has not been handled properly, you can complain to the Spanish Data Protection Agency (Agencia Española de Protección de Datos) at www.aepd.es.',
      ],
    },
    {
      heading: 'Children',
      body: [
        'This website is not directed at children under 14, and their data is not knowingly collected. Some linked products are intended only for adults.',
      ],
    },
    {
      heading: 'Changes to this policy',
      body: [
        'This policy may be updated when the website or the law changes. The date at the top shows when it was last revised.',
      ],
    },
  ],
}

const legalNoticeEs = {
  title: 'Aviso legal.',
  updated: updated.es,
  sections: [
    {
      heading: 'Quién está detrás de esta web',
      body: [
        'En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), el titular de esta web es:',
        {
          list: [
            `Titular: ${owner.name}, con nombre comercial ${owner.trade}`,
            `NIF: ${owner.taxId}`,
            `Dirección: ${owner.address.es}`,
            `Correo electrónico: ${contact.email}`,
            `Teléfono: ${contact.phone}`,
          ],
        },
      ],
    },
    {
      heading: 'Para qué sirve esta web',
      body: [
        'Esta web presenta el trabajo y los servicios de Joel Loopez, compositor y productor musical: música a medida para marcas, videojuegos, cine y eventos, producción musical y mentoría en el estudio de La Floresta, licencias de música y sonido, y sesiones de DJ de ecstatic dance.',
        'La web no vende nada directamente. Los precios de los packs de música y sonido son solo informativos; todas las compras se hacen en la plataforma de terceros a la que se enlaza.',
      ],
    },
    {
      heading: 'Uso de la web',
      body: [
        'Al navegar por esta web aceptas usarla de forma lícita y de buena fe, y no usarla de ningún modo que pueda dañarla, perjudicarla o impedir que otras personas la usen.',
      ],
    },
    {
      heading: 'Propiedad intelectual',
      body: [
        `La música, las grabaciones, los vídeos, los textos, las fotografías, el logotipo y el diseño de esta web pertenecen a ${owner.name} o se usan con permiso de sus titulares. No se permite reproducirlos, distribuirlos, comunicarlos públicamente ni transformarlos, en todo o en parte, sin permiso por escrito, salvo en los casos que permita la ley.`,
        'Reproducir o ver los trabajos que se muestran aquí no concede ninguna licencia para usarlos. Los temas y los packs de sonido se licencian únicamente a través de la plataforma donde se compran, según las condiciones de licencia de esa plataforma o la licencia incluida en cada pack.',
        'Los nombres y logotipos de clientes, como Netflix, PokerStars, Domino’s, Rip Curl, Cepsa, Nestea, CANADA y ESLAND, son marcas de sus respectivos titulares. Aparecen solo para identificar trabajos anteriores y no implican su respaldo.',
      ],
    },
    {
      heading: 'Plataformas y enlaces de terceros',
      body: [
        'Esta web enlaza a sitios de terceros, entre ellos itch.io, librerías de música como AudioJungle, Envato Elements, Pond5, Motion Array, Fab y la Unity Asset Store, Vimeo, Linktree, MailerLite y redes sociales. Cada uno se rige por sus propias condiciones y su propia política de privacidad. Joel Loopez no controla esos sitios y no responde de su contenido, de su disponibilidad ni de las compras que se hagan en ellos.',
      ],
    },
    {
      heading: 'Contenido para adultos',
      body: [
        'La sección de efectos de sonido enlaza a una librería de sonidos pensada para juegos y contenidos para adultos. Está dirigida solo a mayores de 18 años.',
      ],
    },
    {
      heading: 'Responsabilidad',
      body: [
        'Se procura que la información de esta web sea correcta y esté actualizada, pero puede contener errores o quedar desfasada. Joel Loopez no responde de los daños derivados del uso de esta web ni de las interrupciones en su disponibilidad, salvo que la ley disponga lo contrario.',
      ],
    },
    {
      heading: 'Ley aplicable',
      body: [
        'Este aviso legal se rige por la ley española. Cualquier conflicto se someterá a los juzgados y tribunales de Barcelona, salvo que la ley te permita, como consumidor, acudir a los de tu lugar de residencia.',
      ],
    },
  ],
}

const privacyPolicyEs = {
  title: 'Política de privacidad.',
  updated: updated.es,
  sections: [
    {
      heading: 'Quién es responsable de tus datos',
      body: [
        `El responsable del tratamiento es ${owner.name} (${owner.trade}), NIF ${owner.taxId}, ${owner.address.es}. Para cualquier cuestión sobre tus datos personales, escribe a ${contact.email}.`,
      ],
    },
    {
      heading: 'Qué datos se recogen y para qué',
      body: [
        'Esta web no tiene cuentas de usuario ni analítica. Solo se tratan datos personales en estos casos:',
        {
          list: [
            'Cuando te pones en contacto por el formulario, por correo o por teléfono: tu nombre, tus datos de contacto y lo que decidas contarme, para responderte y, si lo pides, preparar un presupuesto o un proyecto. Base jurídica: la aplicación de medidas precontractuales a petición tuya y mi interés legítimo en atender consultas (RGPD, artículo 6.1.b y 6.1.f).',
            'Cuando te suscribes a la newsletter: tu correo electrónico y los demás datos que pongas en su formulario, para enviarte las fechas y la información de las próximas sesiones de ecstatic dance. Base jurídica: tu consentimiento (RGPD, artículo 6.1.a), que puedes retirar en cualquier momento dándote de baja o escribiéndome.',
            'Si te conviertes en cliente: los datos necesarios para realizar el proyecto y facturarlo. Base jurídica: la ejecución del contrato y el cumplimiento de las obligaciones fiscales y contables (RGPD, artículo 6.1.b y 6.1.c).',
            'Cuando visitas la web: el proveedor de alojamiento registra datos técnicos como tu dirección IP, tu navegador y las páginas solicitadas, para servir la web y mantenerla segura. Base jurídica: interés legítimo (RGPD, artículo 6.1.f).',
          ],
        },
        'Las inscripciones a las sesiones de ecstatic dance se gestionan a través de Linktree y de los servicios a los que enlaza, según sus propias políticas de privacidad.',
      ],
    },
    {
      heading: 'Cuánto tiempo se conservan',
      body: [
        'Las consultas que no terminan en un proyecto se borran en el plazo de un año. Los datos de la newsletter se conservan hasta que te des de baja. Los datos de clientes se conservan mientras dure la relación y, después, durante los plazos que exige la ley: cuatro años según la normativa tributaria española y seis años según el Código de Comercio para las facturas y los registros contables. El proveedor de alojamiento conserva los registros técnicos durante su propio plazo, que es breve.',
      ],
    },
    {
      heading: 'Quién más los recibe',
      body: [
        'Tus datos nunca se venden ni se ceden a terceros para sus propios fines. Solo los tratan los proveedores necesarios para mantener esta web y responderte, que actúan en mi nombre:',
        {
          list: [
            'Vercel Inc.: aloja la web.',
            ...(contactFormKey ? ['Web3Forms: me hace llegar por correo los mensajes que envías con el formulario de contacto.'] : []),
            'Google: presta el servicio de correo y la tipografía Poppins, que tu navegador descarga de los servidores de Google al cargar la página.',
            'MailerLite: aloja el formulario de la newsletter, guarda la lista de suscriptores y envía los correos.',
            'Vimeo: reproduce un vídeo solo cuando decides verlo, con la opción de no rastreo activada.',
          ],
        },
        'Algunos de estos proveedores están en Estados Unidos. Las transferencias se amparan en el Marco de Privacidad de Datos UE-EE. UU. o en las cláusulas contractuales tipo de la Comisión Europea.',
      ],
    },
    {
      heading: 'Cookies',
      body: [
        'Esta web no usa cookies de analítica, publicidad ni seguimiento, y por eso no te pide consentimiento. El reproductor de Vimeo se carga con la opción de no rastreo, así que no instala cookies de seguimiento cuando reproduces un vídeo.',
        'Tu navegador puede guardar localmente pequeñas preferencias técnicas, como las opciones de visualización que elijas. Se quedan en tu dispositivo y nunca se envían a ningún sitio.',
        'Los sitios de terceros a los que llegas a través de enlaces instalan sus propias cookies, según sus propias políticas.',
      ],
    },
    {
      heading: 'Tus derechos',
      body: [
        `Puedes pedir el acceso a tus datos, su rectificación o su supresión, oponerte a su tratamiento o limitarlo, y recibirlos en un formato portable. Escribe a ${contact.email} indicando qué derecho quieres ejercer. Recibirás respuesta en el plazo de un mes.`,
        'Si crees que tus datos no se han tratado correctamente, puedes reclamar ante la Agencia Española de Protección de Datos en www.aepd.es.',
      ],
    },
    {
      heading: 'Menores',
      body: [
        'Esta web no se dirige a menores de 14 años y no recoge sus datos a sabiendas. Algunos productos enlazados son solo para personas adultas.',
      ],
    },
    {
      heading: 'Cambios en esta política',
      body: [
        'Esta política puede actualizarse cuando cambien la web o la ley. La fecha del principio indica cuándo se revisó por última vez.',
      ],
    },
  ],
}

export const legalNotice = { en: legalNoticeEn, es: legalNoticeEs }
export const privacyPolicy = { en: privacyPolicyEn, es: privacyPolicyEs }
