// @ts-check
/**
 * Tek doğruluk kaynağı: iletişim, satış durumu, rotalar, medya.
 * Metinler src/pages.mjs içinde, Türkçesi ve İngilizcesi yan yana durur.
 *
 * @typedef {'tr'|'en'} Lang
 * @typedef {{tr:string,en:string}} Text
 * @typedef {'forSale'|'development'} Status
 * @typedef {{id:string,name:string,status:Status,stage:Text,line:Text,next:string}} Project
 */

export const site = {
  origin: 'https://ibrahimsutcu.com',
  name: 'İbrahim Sütçü',
  city: { tr: 'Bursa, Türkiye', en: 'Bursa, Türkiye' },
  email: 'contact@ibrahimsutcu.com',
  linkedin: 'https://www.linkedin.com/in/ibrahimsutcu',
  yandex: 'c98ec9da6ae119cb',
  /** Site içeriğinin son güncellenme tarihi (sitemap lastmod). */
  updated: '2026-12-23',
};

/** VizaExpress satış durumu yalnızca buradan değişir: 'forSale' ya da 'development'. */
/** @type {Status} */
const vizaExpressStatus = 'forSale';

export const media = {
  /** Portreyi değiştirmek için: inputs/ içine yeni PNG koy, npm run media çalıştır. false: portresiz düzen. */
  portrait: {
    enabled: true,
    base: '/assets/img/portrait/ibrahim-sutcu-',
    widths: [400, 640, 880, 1122],
    width: 1122,
    height: 1402,
  },
  /** Film git'e girmez; yayın yolu /media/vizaexpress-film.mp4. false: sayfa filmsiz kurulur. Açmadan önce dosyayı `git add -f` ile ekleyin. */
  film: { enabled: false, src: '/media/vizaexpress-film.mp4', poster: '/assets/img/vizaexpress/poster-' },
};

/** @type {Record<Status, Text>} */
export const statusLabel = {
  forSale: { tr: 'Satışta', en: 'For sale' },
  development: { tr: 'Geliştiriliyor', en: 'In development' },
};

/** @type {Project[]} */
export const projects = [
  {
    id: 'vizaexpress', name: 'VizaExpress', status: vizaExpressStatus, next: 'app-factory',
    stage: { tr: 'Yazılım projesi, devre açık', en: 'Software project, open to transfer' },
    line: {
      tr: 'Oturum izni dosyasındaki belgeler, eksikler ve sıradaki adım. Hepsi tek ekranda.',
      en: 'The documents, gaps and next step of a residence permit case. All on one screen.',
    },
  },
  {
    id: 'widgeboo', name: 'Widgeboo', status: 'development', next: 'sleeptales-ai',
    stage: { tr: 'Prototip, mağazalarda değil', en: 'Prototype, not in any store' },
    line: {
      tr: 'Sevdiklerinizle aynı widget’ta buluşup küçük bir dost büyütmek.',
      en: 'Meet the people you love in one widget and raise a little friend together.',
    },
  },
  {
    id: 'sleeptales-ai', name: 'SleepTales AI', status: 'development', next: 'widgeboo',
    stage: { tr: 'Tasarım ve deneme', en: 'Design and experiments' },
    line: {
      tr: 'Sabah yazdığınız rüya, akşam izlediğiniz kısa bir film olsa?',
      en: 'What if the dream you wrote down this morning became a short film?',
    },
  },
  {
    id: 'app-factory', name: 'App Factory', status: 'development', next: 'sentinel',
    stage: { tr: 'İç araç, geliştiriliyor', en: 'Internal tooling, in development' },
    line: {
      tr: 'Bir fikrin uygulamaya dönüşene kadar geçtiği yol, tek bir düzende.',
      en: 'The road from an idea to an app, in one working order.',
    },
  },
  {
    id: 'sentinel', name: 'Sentinel', status: 'development', next: 'sutcy',
    stage: { tr: 'Araştırma ve simülasyon', en: 'Research and simulation' },
    line: {
      tr: 'Kaybolan birini daha çabuk bulmak için drone’lar bir alanı nasıl paylaşır?',
      en: 'How could drones share out an area to find a missing person sooner?',
    },
  },
  {
    id: 'sutcy', name: 'SUTCY', status: 'development', next: 'vizaexpress',
    stage: { tr: 'Araştırma ortamı', en: 'Research environment' },
    line: {
      tr: 'Piyasa fikirlerini paraya değil, geçmiş veriye karşı sınadığım yer.',
      en: 'Where I test market ideas against past data, not with money.',
    },
  },
];

/** @type {Record<string, Text>} */
export const routes = {
  home: { tr: '/', en: '/en/' },
  fba: { tr: '/amazon-fba/', en: '/en/amazon-fba/' },
  projects: { tr: '/projeler/', en: '/en/projects/' },
  journey: { tr: '/yolculugum/', en: '/en/journey/' },
  contact: { tr: '/iletisim/', en: '/en/contact/' },
  ...Object.fromEntries(projects.map((p) => [p.id, { tr: `/projeler/${p.id}/`, en: `/en/projects/${p.id}/` }])),
};

/** @type {Record<string, Text>} */
export const subjects = {
  general: { tr: 'Merhaba İbrahim', en: 'Hello İbrahim' },
  fba: { tr: 'Amazon FBA hakkında', en: 'About Amazon FBA' },
  projects: { tr: 'Yazılım projeleri hakkında', en: 'About your software projects' },
  acquisition: { tr: 'VizaExpress satın alma görüşmesi', en: 'VizaExpress acquisition inquiry' },
};

/** @param {string} key @param {Lang} lang */
export const mailto = (key, lang) => `mailto:${site.email}?subject=${encodeURIComponent(subjects[key][lang])}`;

/** @param {string} id */
export const project = (id) => {
  const p = projects.find((x) => x.id === id);
  if (!p) throw new Error(`Bilinmeyen proje: ${id}`);
  return p;
};
