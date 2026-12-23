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
  /** Film git'e girmez; yayın yolu /media/vizaexpress-film.mp4. false: sayfa filmsiz kurulur. */
  film: { enabled: true, src: '/media/vizaexpress-film.mp4', poster: '/assets/img/vizaexpress/poster-' },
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
      tr: 'Polonya’da oturum izni dosyasındaki belgeleri, eksikleri ve sonraki adımı tek yerde gösteriyor.',
      en: 'Keeps the documents, gaps and next step of a Polish residence permit case in one place.',
    },
  },
  {
    id: 'widgeboo', name: 'Widgeboo', status: 'development', next: 'sleeptales-ai',
    stage: { tr: 'Prototip, mağazalarda değil', en: 'Prototype, not in any store' },
    line: {
      tr: 'Arkadaşların telefon ekranında ortak bir widget ve küçük bir sanal hayvan paylaşması üzerine.',
      en: 'About friends sharing a widget and a small virtual pet on their phone screens.',
    },
  },
  {
    id: 'sleeptales-ai', name: 'SleepTales AI', status: 'development', next: 'widgeboo',
    stage: { tr: 'Tasarım ve deneme', en: 'Design and experiments' },
    line: {
      tr: 'Sabah yazılan bir rüyayı, sahneleri birbirine bağlanan dikey bir kısa filme çevirmeyi araştırıyor.',
      en: 'Explores turning a dream written down in the morning into a short vertical film.',
    },
  },
  {
    id: 'app-factory', name: 'App Factory', status: 'development', next: 'sentinel',
    stage: { tr: 'İç araç, geliştiriliyor', en: 'Internal tooling, in development' },
    line: {
      tr: 'Bir uygulama fikrini tanım, inceleme, prototip ve test sırasıyla ilerleten çalışma düzeni.',
      en: 'A way of moving an app idea through definition, review, prototyping and testing.',
    },
  },
  {
    id: 'sentinel', name: 'Sentinel', status: 'development', next: 'sutcy',
    stage: { tr: 'Araştırma ve simülasyon', en: 'Research and simulation' },
    line: {
      tr: 'Arama kurtarmada bir alanın nasıl taranacağını simülasyon üzerinde inceleyen araştırma.',
      en: 'Research into how a search-and-rescue area could be covered, worked out in simulation.',
    },
  },
  {
    id: 'sutcy', name: 'SUTCY', status: 'development', next: 'vizaexpress',
    stage: { tr: 'Araştırma ortamı', en: 'Research environment' },
    line: {
      tr: 'Algoritmik alım satım fikirlerini geçmiş veri üzerinde sınamak için kurduğum araştırma ortamı.',
      en: 'A research environment for testing algorithmic trading ideas against historical data.',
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
