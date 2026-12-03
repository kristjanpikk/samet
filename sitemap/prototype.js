const route = path => path ? `#/${path}` : '#/';
const link = (title, path, current = '') =>
  `<a href="${route(path)}"${current ? ` aria-current="${current}"` : ''}>${title}</a>`;

const privacy = { title: 'Privaatsuspoliitika', path: 'privaatsuspoliitika', blocks: ['Privaatsuspoliitika tekst lisatakse enne veebilehe avaldamist.'] };
const footer = {
  title: 'Jalus', path: 'jalus',
  blocks: ['Lehelingid', 'Pärnu ja Tallinna aadressid, telefon ja e-post', 'Registrikood ja KMKR', link(privacy.title, privacy.path)],
};
const serviceOutline = [
  'Sissejuhatus',
  'Sisu ja kirjeldus (täpsemad plokid võiks täpsustada)',
  link('Seotud tööd projektide hulgast', 'projektid'),
];
const services = [
  { title: 'Peatöövõtt', path: 'peatoovott' },
  { title: 'Tehnosüsteemid', path: 'tehnosusteemid' },
  { title: 'Tanklad', path: 'tanklad' },
  { title: 'Äripinnad', path: 'aripinnad' },
].map(service => ({ ...service, blocks: serviceOutline }));

const home = {
  title: 'Avaleht', path: '',
  blocks: [
    'Sissejuhatus',
    `Põhiteenused (${link('ehitus', 'ehitus')}, ${link('kinnisvaraarendus', 'kinnisvaraarendus')}) suurelt`,
    'Lühitutvustus', 'Faktid/numbrid visuaalselt', link('Uudised', 'ettevottest/uudised'),
    `Visuaalne viide „${link('Ettevõttest', 'ettevottest')}“ lehele`,
  ],
};
const careers = {
  title: 'Töö SAMETis', path: 'too-sametis',
  blocks: ['SAMET tööandjana', 'Igapäevane töö ja koostöö', 'Töötajate lood',
    'Tööpakkumised ja kandideerimisinfo (vabade kohtade korral)'],
};
const careersLink = link(careers.title, `ettevottest/${careers.path}`);
const pages = [
  { title: 'Ehitus', path: 'ehitus', children: services,
    blocks: [
      'Sissejuhatus',
      `Põhiteenused (${services.map(service => link(service.title.toLowerCase(), `ehitus/${service.path}`)).join(', ')}) suurelt`,
      ...serviceOutline.slice(1),
    ] },
  { title: 'Kinnisvaraarendus', path: 'kinnisvaraarendus',
    blocks: ['Miks valida SAMETi kodu?', 'Arendused staatuse järgi (planeerimisel, ehitamisel, valminud)<ul><li>Kas igale arendusele eraldi leht/galerii või viide nende kodulehtedele?</li></ul>', 'Muu sisu ja kirjeldus'] },
  { title: 'Projektid', path: 'projektid',
    blocks: ['Filtrid', 'Projektide nimekiri visuaalselt<ul><li>Igal projektil oma leht/galerii või viide veebidele?</li></ul>'] },
  { title: 'Ettevõttest', path: 'ettevottest',
    blocks: ['Tutvustus', 'Video', 'Partnerite logod', 'Ajalootelg', 'Väärtused', careersLink, 'Ühiskondlik panus/koostöö', '…muud sisuplokid'],
    children: [{ title: 'Uudised', path: 'uudised', blocks: ['Filtrid kategooria järgi?', 'Kõik uudised'] }, careers] },
  { title: 'Meeskond', path: 'meeskond', blocks: ['Filtrid valdkonna järgi', 'Inimeste pildid ja kontaktid', careersLink] },
  { title: 'Kontakt', path: 'kontakt', blocks: ['Kontaktinfo (Kas vajame kontaktivormi?)', 'Põhiinimeste kontaktid', link('Viide meeskonna lehele', 'meeskond')] },
];

const heading = document.querySelector('h1');
const breadcrumbs = document.querySelector('#breadcrumbs');
const outline = document.querySelector('#outline');

function render(moveFocus = false) {
  const [sectionPath, childPath] = location.hash.slice(2).split('/');
  const section = [...pages, footer, privacy].find(page => page.path === sectionPath) ?? home;
  const child = section.children?.find(page => page.path === childPath);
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
  const blocks = current === footer ? footer.blocks : [...current.blocks, link(footer.title, footer.path)];
  outline.innerHTML = blocks.map(block => `<li>${block}</li>`).join('');
  document.title = `${current.title} · SAMETi veebilehe struktuur`;

  if (moveFocus) {
    heading.focus({ preventScroll: true });
    if (heading.getBoundingClientRect().bottom > innerHeight || heading.getBoundingClientRect().top < 0) heading.scrollIntoView();
  }
}

window.addEventListener('hashchange', () => render(true));
render();
