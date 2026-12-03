const route = path => path ? `#/${path}` : '#/';
const link = (title, path, current = '') =>
  `<a href="${route(path)}"${current ? ` aria-current="${current}"` : ''}>${title}</a>`;

const privacy = { title: 'Privaatsuspoliitika', path: 'privaatsuspoliitika', blocks: ['Privaatsuspoliitika tekst lisatakse enne veebilehe avaldamist.'] };
const footer = {
  title: 'Jalus', path: 'jalus',
  blocks: [
    'Lehelingid',
    'Pärnu ja Tallinna aadressid, telefon ja e-post',
    'Registrikood ja KMKR number',
    'Facebooki, Instagrami, YouTube’i ja LinkedIni ikoonid koos linkidega',
    link(privacy.title, privacy.path),
  ],
};
const video = 'Valikuline videopaan, mille saab lisada sobivasse kohta';
const contactForm = 'Kontaktivorm';
const partners = 'Ehitustööde partnerite logod (ühine plokk Ehituse ja Ettevõttest lehel)';
const newsPath = 'ettevottest/uudised';
const relatedProjects = `Visuaalne valik valdkonna ${link('seotud töödest', 'projektid')} fotode ja projektilehtede linkidega`;
const services = [
  {
    title: 'Peatöövõtt', path: 'peatoovott',
    description: 'Ehitustööde juhtimine ja koordineerimine tervikuna.',
    blocks: [
      'Lühitutvustus peatöövõtust ning uusehituse ja renoveerimise töödest',
      relatedProjects,
      'Valikulised valdkonna faktid ja numbrid',
    ],
  },
  {
    title: 'Tehnosüsteemid', path: 'tehnosusteemid',
    description: 'Hoonete vee-, kanalisatsiooni-, kütte- ja ventilatsioonisüsteemide ehitus.',
    blocks: [
      'Lühitutvustus tehnosüsteemidest elu-, äri-, tootmis- ja ühiskondlikes hoonetes',
      relatedProjects,
      'Valikulised valdkonna faktid ja numbrid',
    ],
  },
  {
    title: 'Tanklad', path: 'tanklad',
    description: 'Tanklate ja teenindusjaamade ehitus, rekonstrueerimine ja hooldus üle Eesti.',
    blocks: [
      'Lühitutvustus tanklate, teenindusjaamade ja autopesulate ehitusest, rekonstrueerimisest ning hooldus- ja remonditöödest',
      'Valikulised valdkonna numbrid: 15+ ehitatud tanklat, 75+ rekonstrueeritud tanklat, 16 000+ teostatud töökäsku',
      relatedProjects,
    ],
  },
];

const home = {
  title: 'Avaleht', path: '',
  blocks: [
    'Menüüpaan',
    `Kaks suurt põhiteenuse paani: ${link('Ehitus', 'ehitus')} ja ${link('Kinnisvaraarendus', 'kinnisvaraarendus')}`,
    `Kes me oleme ja kuidas mõtleme – lühitutvustus koos viitega lehele „${link('Ettevõttest', 'ettevottest')}“`,
    'Põhiväärtused lühidalt',
    link('Viimased uudised kõigist kategooriatest', newsPath),
  ],
};
const careers = {
  title: 'Elu SA.METis', path: 'elu-sametis',
  blocks: [
    'SA.MET tööandjana',
    'Igapäevane töö ja koostöö',
    'Töötajate lood',
    'Sisse- ja väljalülitatav tööpakkumiste plokk. Kandideerimisinfo kuvatakse ainult aktiivsete tööpakkumiste juures.',
  ],
};
const careersLink = link(careers.title, `ettevottest/${careers.path}`);
const timeline = [
  '1991 – Janus Metsa asutas pereettevõtte AS SA.MET',
  '1998–2001 – tegevus laienes Tallinnasse ja Pärnusse',
  '2001–2007 – osaleti suuremahulistes ehitusprojektides üle Eesti',
  '2003 – Janno Metsa liitus pereettevõttega',
  '2009 – käivitati tanklate ja teenindusjaamade tegevussuund',
  '2013 – uuendati brändi ja asutati THS Tarkvara',
  '2014 – liituti Eesti Ehitusettevõtjate Liidu ja Eesti Kaubandus-Tööstuskojaga',
  '2016 – avati Tallinna kontor ja alustati kinnisvaraarendusega',
  '2016 – alustati esimese kortermaja arendust Pärnus Lille 55 aadressil',
  '2018 – võideti Äripäeva ehitusettevõtjate TOP üleriigiliselt ja Pärnumaal',
];
const pages = [
  {
    title: 'Ehitus', path: 'ehitus', children: services,
    blocks: [
      'Lühike sissejuhatus SA.METi ehitusteenustesse',
      `Põhiteenused lühikirjelduse ja lingiga alamlehele<ul>${services.map(service =>
        `<li>${link(service.title, `ehitus/${service.path}`)} – ${service.description}</li>`
      ).join('')}</ul>`,
      relatedProjects,
      'Ehituskogemus arvudes, näiteks 35 aastat kogemust',
      partners,
      link('Viimased ehitusuudised', newsPath),
      contactForm,
    ],
  },
  {
    title: 'Kinnisvaraarendus', path: 'kinnisvaraarendus',
    blocks: [
      'Avavaates kohe filtrid „Kodud“ ja „Ärikinnisvara“ ning aktiivsete arenduste valik',
      'Visuaalsed arenduskaardid foto, nime, asukoha ja staatusega. Kaart viib arenduse enda veebilehele, näiteks <a href="https://samet.ee/niidupargi/">Niidupargi</a> või <a href="https://samet.ee/metsa20/">Metsa 20</a>.',
      'Lõpetatud arendused kaardivaates (nt Tammsaare 22B ja Lillepargi). Müüdud arenduse kaardilt saab lingi eemaldada.',
      'Kinnisvaraarendus arvudes, näiteks 300+ uut kodu',
      link('Viimased kinnisvaraarenduse uudised', newsPath),
      'Miks valida SA.METi kodu?',
      contactForm,
    ],
  },
  {
    title: 'Projektid', path: 'projektid',
    blocks: [
      'Säilitada praegused projektifiltrid. Ehituse ja kinnisvaraarenduse järgi filtreerimist saab hiljem täpsustada.',
      'Projektikaardid samas visuaalses laadis nagu kinnisvaraarenduste kaardid',
      'Igal projektil on detailileht töö kirjelduse, ajaraami ja pildigaleriiga, näiteks „Mäepealse 9 kortermaja“.',
    ],
  },
  {
    title: 'Ettevõttest', path: 'ettevottest',
    blocks: [
      'SA.METi tutvustus',
      partners,
      `Horisontaalselt keritav ja klikitav ajatelg. Esialgne valik <a href="https://samet.ee/ettevottest/">praeguselt Ettevõttest lehelt</a>, täpsustatakse hiljem.<ul>${timeline.map(event => `<li>${event}</li>`).join('')}</ul>`,
      'Põhiväärtused järjestatud kaartidena, iga väärtuse juures lühike selgitus',
      careersLink,
      'Ühiskondlik panus ja koostöö',
      'Valikuline videopaan lehe lõpuosas, avaldada pärast uue video valmimist',
    ],
    children: [
      {
        title: 'Uudised', path: 'uudised',
        blocks: [
          'Kategooriafiltrid, sealhulgas ehitus ja kinnisvaraarendus',
          'Kõik uudised, uusimad eespool',
          'Sama uudisvoog teistel lehtedel: avalehel kõigi kategooriate viimased uudised, Ehitusel ehitusuudised ja Kinnisvaraarendusel kinnisvaraarenduse uudised.',
        ],
      },
      careers,
    ],
  },
  {
    title: 'Meeskond', path: 'meeskond',
    blocks: [
      'Säilitada praegused meeskonnafiltrid kuni nende täpsustamiseni',
      'Uued portreefotod koos praeguste ametinimetuste ja kontaktandmetega',
      careersLink,
    ],
  },
  {
    title: 'Kontakt', path: 'kontakt',
    blocks: [
      'Üldkontaktid ja kontorite asukohad',
      contactForm,
      link('Meeskonnaliikmete kontaktid Meeskonna lehel', 'meeskond'),
      'Ettevõtte rekvisiidid: nimi, aadress, registrikood ja KMKR number',
      'Facebooki, Instagrami, YouTube’i ja LinkedIni ikoonid koos linkidega',
    ],
  },
];

const heading = document.querySelector('h1');
const breadcrumbs = document.querySelector('#breadcrumbs');
const outline = document.querySelector('#outline');

function render(moveFocus = false) {
  const [sectionPath, childPath] = location.hash.slice(2).split('/');
  const section = [...pages, footer, privacy].find(page => page.path === sectionPath) ?? home;
  const resolvedChildPath = section.path === 'ettevottest' && childPath === 'too-sametis'
    ? careers.path
    : childPath;
  const child = section.children?.find(page => page.path === resolvedChildPath);
  const current = child ?? section;

  const tree = document.querySelector('#tree');
  tree.querySelector('ul').innerHTML = [home, ...pages, privacy].map(page => {
    const children = page.children?.map(item =>
      `<li>${link(item.title, `${page.path}/${item.path}`, item === current ? 'page' : '')}</li>`).join('');
    return `<li>${link(page.title, page.path, page === current ? 'page' : '')}${children ? `<ul>${children}</ul>` : ''}</li>`;
  }).join('');
  breadcrumbs.hidden = section === home;
  breadcrumbs.innerHTML = section === home ? '' : [
    link(home.title, home.path),
    ...(child ? [link(section.title, section.path)] : []),
    `<span aria-current="page">${current.title}</span>`,
  ].join('<span aria-hidden="true">/</span>');
  heading.textContent = current.title;
  const blocks = [...current.blocks];
  if (current !== footer) {
    if (section !== home && (section.path !== 'ettevottest' || child)) blocks.push(video);
    blocks.push(link(footer.title, footer.path));
  }
  outline.innerHTML = blocks.map(block => `<li>${block}</li>`).join('');
  document.title = `${current.title} · SAMETi veebilehe struktuur`;

  if (moveFocus) {
    heading.focus({ preventScroll: true });
    if (heading.getBoundingClientRect().bottom > innerHeight || heading.getBoundingClientRect().top < 0) heading.scrollIntoView();
  }
}

window.addEventListener('hashchange', () => render(true));
render();
