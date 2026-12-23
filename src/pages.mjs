// @ts-check
import { site, media, projects, project, routes, statusLabel, mailto } from './site.mjs';
/**
 * @typedef {import('./site.mjs').Lang} Lang
 * @typedef {{key:string,title:string,description:string,body:string,ogTitle:string,ogArt:string,cls?:string}} Page
 */

/** @param {Lang} l @returns {(tr:string,en:string)=>string} */
const pick = (l) => (tr, en) => (l === 'tr' ? tr : en);

const arrow = '<svg class="arr" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5"/></svg>';

/** @param {string} id @param {Lang} l */
const badge = (id, l) => {
  const p = project(id);
  return `<span class="badge ${p.status}">${statusLabel[p.status][l]}</span>`;
};

/** @param {string} base @param {number[]} widths @param {number} ratio yükseklik / genişlik @param {string} alt @param {string} sizes @param {string} [extra] */
const pic = (base, widths, ratio, alt, sizes, extra = ' loading="lazy"') => {
  const w = widths[widths.length - 1];
  return `<img src="${base}-${widths[0]}.webp" srcset="${widths.map((x) => `${base}-${x}.webp ${x}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${Math.round(w * ratio)}" alt="${alt}"${extra} decoding="async">`;
};

/** VizaExpress arayüzü; sayfanın dilindeki görüntü gelir. @param {string} name @param {Lang} l @param {string} alt @param {string} sizes @param {string} [extra] */
const still = (name, l, alt, sizes, extra) => name === 'notes'
  ? pic(`/assets/img/vizaexpress/${l}-notes`, [720, 1444], 658 / 1444, alt, sizes, extra)
  : name === 'mobile'
    ? pic(`/assets/img/vizaexpress/${l}-mobile`, [390, 780], 1688 / 780, alt, sizes, extra)
    : pic(`/assets/img/vizaexpress/${l}-${name}`, [800, 1200, 1800], 0.625, alt, sizes, extra);

/** Gemi fotoğrafı: geniş ekranda yatay, telefonda dikey kırpım. @param {string} alt */
const ship = (alt) => `<picture>${['avif', 'webp'].map((x) => `<source media="(max-width: 899px)" type="image/${x}" srcset="/assets/img/ship/tall-640.${x} 640w, /assets/img/ship/tall-1052.${x} 1052w" sizes="100vw"><source type="image/${x}" srcset="/assets/img/ship/wide-1200.${x} 1200w, /assets/img/ship/wide-1672.${x} 1672w" sizes="100vw">`).join('')}<img src="/assets/img/ship/wide-1200.webp" width="1672" height="941" alt="${alt}" fetchpriority="high"></picture>`;

/** Her projenin kendi görseli. @param {string} id @param {Lang} l @param {boolean} [eager] */
const visual = (id, l, eager = false) => {
  const t = pick(l);
  const x = eager ? ' fetchpriority="high"' : ' loading="lazy"';
  const lazy = ' loading="lazy"';
  /** @type {Record<string, string>} */
  const alts = {
    'sleeptales-ai': t('Dolunayın altında, durgun suyun üzerinde duran bir figür', 'A figure standing on still water under a full moon'),
    'app-factory': t('Üst üste duran üç katman ve en üstte amber renkli bir küp', 'Three stacked layers with an amber cube on top'),
    sentinel: t('Sisli bir orman vadisinin üzerinde uçan drone', 'A drone flying over a misty forest valley'),
    sutcy: t('Karanlık bir ekranda parlayan mum grafiği', 'A glowing candlestick chart on a dark screen'),
  };
  const inner = id === 'vizaexpress'
    ? `<div class="desk">${still('next', l, t('VizaExpress başvuru ekranı: ödeme tamam, belgeler sırada, pasaport dikkat gerektiriyor', 'VizaExpress application screen: payment done, documents next, passport needs attention'), '(min-width: 900px) 720px, 88vw', x)}</div><div class="hand">${still('mobile', l, '', '(min-width: 900px) 190px, 28vw', lazy)}</div>`
    : id === 'widgeboo'
      ? [[1, t('Widgeboo keşfet ekranı: sarılma, uyku, bahçe ve anı widget’ları', 'Widgeboo discover screen with hug, sleep, garden and memory widgets')], [2, t('Widgeboo’nun pembe kedisi Minnoş çilek yiyor', 'Minnoş, Widgeboo’s pink cat, eating a strawberry')], [3, t('Widgeboo’da yakın arkadaşlar ve gruplar ekranı', 'Widgeboo screen with close friends and groups')]].map(([n, alt]) => `<div class="hand h${n}">${pic(`/assets/img/widgeboo/${n}`, [320, 497], 1013 / 497, String(alt), '(min-width: 900px) 250px, 36vw', n === 2 ? x : lazy)}</div>`).join('')
      : pic(`/assets/img/projects/${id}`, [760, 1140], 504 / 760, alts[id], '(min-width: 900px) 58vw, 100vw', x);
  return `<div class="m m-${id}" style="view-transition-name:m-${id}">${inner}</div>`;
};

/** Yazıyı satır satır açılan parçalara böler. @param {string[]} rows */
const lines = (rows) => rows.map((x) => `<span class="ln"><span>${x}</span></span>`).join(' ');

/** @param {Lang} l */
const copyMail = (l) => {
  const t = pick(l);
  return `<span class="copy"><a class="mail" href="${mailto('general', l)}">${site.email}</a>
  <button type="button" class="btn small" data-copy="${site.email}" data-done="${t('Adres kopyalandı', 'Address copied')}" data-fail="${t('Kopyalanamadı. Adres seçildi, elle kopyalayabilirsiniz.', 'Copying failed. The address is selected, so you can copy it by hand.')}" hidden>${t('Adresi kopyala', 'Copy address')}</button>
  <span class="copied" role="status"></span></span>`;
};

/** Yukarıdan bakılan konteynerler: kaydırdıkça elenir, biri kalır. */
const yard = () => {
  const keep = 27, tones = 'abcdacbedbacdabecadbcabdaecbdacbedabcdacbadecbda';
  return `<div class="yard" aria-hidden="true"><div class="deck">${[...tones].map((c, i) => `<i class="${i === keep ? 'keep' : `${c}${i % 5 === 2 || i % 7 === 3 ? ' late' : ''}`}" style="--d:${(i * 37) % 48}"></i>`).join('')}</div></div>`;
};

/** @param {Lang} l @returns {Page} */
function home(l) {
  const t = pick(l);
  const beat = (/** @type {string} */ h, /** @type {string} */ p) => `<li><h3>${h}</h3><p>${p}</p></li>`;
  return {
    key: 'home', cls: 'home',
    title: t('İbrahim Sütçü | Amazon FBA ve Yazılım Projeleri', 'İbrahim Sütçü | Amazon FBA and Software Projects'),
    description: t('Ürün Amerika’da, alıcı Kanada’da. Bursa’dan Amazon FBA ile ilgileniyor, bir yandan da kendi yazılım projelerimi geliştiriyorum.', 'Found in America, meant for Canada. From Bursa, I work on Amazon FBA and build software projects of my own.'),
    ogTitle: t('Amazon FBA. Ürün Amerika’da, alıcı Kanada’da.', 'Amazon FBA. Found in America, meant for Canada.'), ogArt: 'ship',
    body: `
<section class="hero"><div class="hero-bg">${ship(t('Koyu denizde ilerleyen konteyner gemisinin yukarıdan görünüşü', 'A container ship seen from above on dark water'))}</div>
  <div class="wrap hero-copy">
    <h1>${lines(t('Amazon&nbsp;FBA.|Ürün Amerika’da,|alıcı Kanada’da.', 'Amazon&nbsp;FBA.|Found in America,|meant for Canada.').split('|'))}</h1>
    <p class="lead">${t('Ben İbrahim. İki pazar arasında doğru ürünü arıyor, bir yandan da yazılım geliştiriyorum.', 'I’m İbrahim. I look for the right product between two markets, and I build software alongside it.')}</p>
    <p class="acts"><a class="btn main" href="${routes.fba[l]}">${t('Nasıl çalışıyorum?', 'How I work')}${arrow}</a><a class="btn ghost" href="#${t('projeler', 'projects')}">${t('Projelerim', 'My projects')}</a></p>
  </div>
</section>

<section class="sift" data-sift><div class="wrap sift-in">
  <div class="sift-stage">${yard()}</div>
  <div class="sift-text"><h2 data-r>${t('Her fiyat farkı fırsat değildir.', 'Not every price gap is an opportunity.')}</h2>
  <ol>
    ${beat(t('Bakıyorum.', 'I look.'), t('İki ülke, sayısız raf. Dikkatimi çeken bir fark görünce duruyorum.', 'Two countries, countless shelves. When a gap catches my eye, I stop.'))}
    ${beat(t('Eliyorum.', 'I rule out.'), t('Ucuz olması yetmiyor. Baktığım ürünlerin çoğu burada kalıyor.', 'Cheap isn’t enough. Most of what I look at ends here.'))}
    ${beat(t('Kalana odaklanıyorum.', 'I focus on what’s left.'), t('Geriye az şey kalıyor. Asıl iş de orada başlıyor.', 'Not much is left. That is where the real work begins.'))}
  </ol>
  <p><a class="link" href="${routes.fba[l]}">${t('Neye baktığımı merak ediyorsanız', 'Curious what I look for?')}${arrow}</a></p></div>
</div></section>

<section class="work" id="${t('projeler', 'projects')}">
  <div class="wrap work-head"><h2 data-r>${t('Bir de bunları geliştiriyorum', 'And I’m building these')}</h2></div>
  <nav class="tabs" aria-label="${t('Projeler', 'Projects')}" data-tabs><ul>${projects.map((p) => `<li><a href="#p-${p.id}">${p.name}</a></li>`).join('')}</ul></nav>
  <div class="stack">${projects.map((p) => `<span class="anc" id="p-${p.id}"></span><article class="pan w-${p.id}" data-pan>
    <div class="pan-text"><h3><a href="${routes[p.id][l]}">${p.name}</a></h3><p class="big">${p.line[l]}</p><p class="stage">${p.status === 'forSale' ? badge(p.id, l) : p.stage[l]}</p>
    <a class="btn" href="${routes[p.id][l]}">${t(`${p.name} sayfası`, `See ${p.name}`)}${arrow}</a></div>
    <a class="pan-pic" href="${routes[p.id][l]}" tabindex="-1" aria-hidden="true" data-tilt>${visual(p.id, l)}</a></article>`).join('')}</div>
</section>

<section class="road">
  <p class="cities" aria-hidden="true"><span>${t('Varşova', 'Warsaw')}</span><span>Bursa</span></p>
  <div class="wrap"><h2 data-r>${t('Buraya nasıl geldim?', 'How I got here')}</h2>
  <div data-r><p class="big">${t('Varşova’da yaklaşık dört buçuk yıl yaşadım. VizaExpress fikri orada doğdu, Amazon Kanada’yla da yolum bugünden önce kesişti.', 'I lived in Warsaw for about four and a half years. The idea for VizaExpress was born there, and Amazon Canada isn’t new to me either.')}</p>
  <p><a class="link" href="${routes.journey[l]}">${t('Yolculuğumu oku', 'Read my story')}${arrow}</a></p></div></div>
</section>

${contactBand(l)}`,
  };
}

/** @param {Lang} l */
function contactBand(l) {
  const t = pick(l);
  return `<section class="end" id="${t('iletisim', 'contact')}"><div class="wrap">
  <h2 data-r>${t('Konuşalım', 'Let’s talk')}</h2>
  <div data-r><p class="big">${t('Tedarik, bir yazılım projesi ya da VizaExpress’in devri. Konu ne olursa olsun bana doğrudan yazabilirsiniz.', 'Sourcing, a software project or acquiring VizaExpress. Whatever it is, write to me directly.')}</p>
  ${copyMail(l)}
  <p><a class="link" href="${site.linkedin}" rel="me noopener">${t('LinkedIn profilim', 'My LinkedIn profile')}${arrow}</a></p></div>
</div></section>`;
}

/** @param {Lang} l @returns {Page} */
function fba(l) {
  const t = pick(l);
  const asks = [
    [t('Aynı ürün mü?', 'Is it the same product?'), t('Benzer olması yetmez.', 'Similar isn’t enough.')],
    [t('İsteyen var mı?', 'Does anyone want it?'), t('Bugünün fiyatı tek başına bir şey söylemez.', 'Today’s price says little on its own.')],
    [t('Satabilir miyim?', 'Am I allowed to sell it?'), t('İstemek yetmez, izin de gerekir.', 'Wanting to isn’t enough. Some products need permission.')],
    [t('Geriye ne kalıyor?', 'What is left over?'), t('Etikete değil, bütün yolun toplamına bakarım.', 'I look at the cost of the whole journey, not the price tag.')],
  ];
  return {
    key: 'fba', cls: 'fba',
    title: t('Amazon FBA: doğru ürünü seçmek | İbrahim Sütçü', 'Amazon FBA: choosing the right product | İbrahim Sütçü'),
    description: t('Amazon FBA’de işin çoğu hayır demek. ABD’de bulduğum bir ürüne, Kanada için evet demeden önce sorduğum dört soru.', 'In Amazon FBA, most of the job is saying no. Four questions I ask about a US product before I say yes to it for Canada.'),
    ogTitle: t('İşin çoğu, hayır demek.', 'Most of the job is saying no.'), ogArt: 'ship',
    body: `
<section class="hero sub"><div class="hero-bg">${ship('')}</div>
  <div class="wrap hero-copy"><h1>${lines(t('Amazon&nbsp;FBA’de|işin çoğu,|hayır demek.', 'In Amazon&nbsp;FBA,|most of the job|is saying no.').split('|'))}</h1>
  <p class="lead">${t('Ürünü ABD’de arıyor, Amazon Kanada için uygun olup olmadığına bakıyorum. Depo ve teslimat Amazon’un işi, seçim benim.', 'I look for products in the US and work out whether they suit Amazon Canada. Storage and delivery are Amazon’s job. The choice is mine.')}</p></div>
</section>
<section class="wrap asks">
  <h2 data-r>${t('Evet demeden önce dört soru', 'Four questions before a yes')}</h2>
  <ol>${asks.map(([q, a], i) => `<li id="${t('adim', 'step')}-${i + 1}" data-r><h3>${q}</h3><p>${a}</p></li>`).join('')}</ol>
  <p class="big after" data-r>${t('Tek bir “hayır” yeter, ürünü bırakırım. Bu işi daha önce de yaptım, şimdi yeniden ana odağım. Cevapları nasıl bulduğumu ise konuşarak anlatmayı tercih ederim.', 'A single no is enough to let it go. I’ve done this before, and it is now my main focus again. How I find the answers is something I’d rather tell you in conversation.')}</p>
</section>
<section class="end"><div class="wrap"><h2 data-r>${t('Aynı alanda mı çalışıyorsunuz?', 'Do you work in this field?')}</h2><div data-r>
  <p class="big">${t('Tedarik, hazırlık ya da sınır ötesi sevkiyat tarafındaysanız tanışmak isterim.', 'If you work in sourcing, preparation or cross-border shipping, I’d like to hear from you.')}</p>
  <p><a class="btn light" href="${mailto('fba', l)}">${t('Bana e-posta yaz', 'Send me an email')}${arrow}</a></p><p class="addr">${site.email}</p></div></div></section>`,
  };
}

/** @param {Lang} l @returns {Page} */
function journey(l) {
  const t = pick(l);
  const p = media.portrait;
  const ch = [
    ['varsova', 'warsaw', t('Varşova', 'Warsaw'), t('Yaklaşık dört buçuk yıl', 'About four and a half years'),
      `<p>${t('Varşova’da yaklaşık dört buçuk yıl yaşadım. Başka bir ülkede yaşayınca resmî işlemler de hayatın bir parçası oluyor.', 'I lived in Warsaw for about four and a half years. When you live in another country, paperwork becomes part of life.')}</p>
      <p>${t('Orada insanların oturum başvurusu için topladığı belgeleri takip etmekte zorlandığını gördüm. Hangi belge eksik, hangisi güncel, sırada ne var? VizaExpress bu sorulardan doğdu.', 'I saw people struggle to keep track of the documents for their residence applications. What’s missing, which version is current, what comes next? VizaExpress grew out of those questions.')}</p>
      <p><a class="link" href="${routes.vizaexpress[l]}">VizaExpress${arrow}</a></p>`],
    ['amazon-kanada', 'amazon-canada', t('Amazon Kanada ile ilk deneyimim', 'My first experience with Amazon Canada'), t('Bugünkü işimin temeli', 'The groundwork for what I do now'),
      `<p>${t('ABD’den ürün bulup FBA ile Amazon Kanada’da satma işine bugünden önce de girdim. Bir ürünün yalnızca ucuz olmasının yetmediğini bu işin içinde gördüm.', 'This isn’t my first time sourcing in the US and selling on Amazon Canada through FBA. Doing it showed me that a low price isn’t enough.')}</p>`],
    ['bursa', 'bursa', t('Bursa’ya dönüş', 'Back to Bursa'), t('Türkiye’den, farklı pazarlarla', 'From Türkiye, across markets'),
      `<p>${t('Varşova’dan sonra Bursa’ya döndüm. Yaşadığım şehir değişti ama işim tek bir ülkeye bağlı değil: Ürünü ABD’de arıyor, Kanada’daki pazarı buradan inceliyorum.', 'After Warsaw I moved back to Bursa. The city changed, but my work isn’t tied to one country: I look for products in the US and study the Canadian market from here.')}</p>`],
    ['bugun', 'today', t('Bugün: Amazon FBA', 'Today: Amazon FBA'), t('Ana odağım', 'My main focus'),
      `<p>${t('Çalışma zamanımın merkezinde Amazon FBA var. ABD’de ürün arıyor, Kanada için uygun olanı seçmeye çalışıyorum. Çoğunu eliyorum ve bence işin doğrusu da bu.', 'Amazon FBA is at the centre of my working time. I look for products in the US and try to pick the ones that suit Canada. I turn most of them down, which I think is how it should be.')}</p>
      <p>${t('Yazılım da aynı alışkanlıktan geliyor. Bir iş sürekli elle takip ediliyorsa, onu düzenleyecek bir araç yapmayı denemek istiyorum.', 'Software comes from the same habit. When something keeps being tracked by hand, I want to try building a tool that puts it in order.')}</p>
      <p><a class="link" href="${routes.fba[l]}">${t('Ürünleri nasıl seçtiğimi oku', 'Read how I choose products')}${arrow}</a></p>`],
    ['urunler', 'products', t('Aynı dönemde geliştirdiğim ürünler', 'What I’ve been building alongside'), t('Takvimde ayrı bir durak değil, paralel bir uğraş', 'Not a separate stop, but a parallel strand'),
      `<p>${t('Bu projeler belirli bir sıraya girmiyor, birbirine paralel ilerliyor. Her birinin ne olduğunu ve hangi aşamada durduğunu kendi sayfasında yazdım.', 'These projects don’t follow a neat order. They move along in parallel. Each has its own page saying what it is and what stage it has reached.')}</p>
      <ul class="mini">${projects.map((x) => `<li><a href="${routes[x.id][l]}">${x.name}</a>${x.status === 'forSale' ? ` ${badge(x.id, l)}` : ''}</li>`).join('')}</ul>`],
    ['siradaki', 'next', t('Sıradaki hedefim', 'What I’m aiming for'), t('Henüz yolun başında', 'Still ahead of me'),
      `<p>${t('Ürün araştırmasını her seferinde aynı titizlikle tekrarlayabildiğim bir düzene oturtmak ve uzun süre çalışabileceğim tedarik kaynakları kurmak istiyorum. Bunlar bugün ulaştığım sonuçlar değil, üzerinde çalıştığım hedefler.', 'I want product research to be a routine I can repeat with the same care every time, and I want sourcing relationships that last. These are goals I’m working towards, not results I already have.')}</p>`],
  ];
  const img = p.enabled ? `<img class="portrait" src="${p.base}880.webp" srcset="${p.widths.map((w) => `${p.base}${w}.webp ${w}w`).join(', ')}" sizes="(min-width: 900px) 410px, calc(100vw - 40px)" width="${p.width}" height="${p.height}" alt="${t('İbrahim Sütçü, lacivert takım elbise ve beyaz gömlekle', 'İbrahim Sütçü in a navy suit and white shirt')}" fetchpriority="high">` : '';
  return {
    key: 'journey',
    title: t('Yolculuğum: Varşova, Bursa ve Amazon FBA | İbrahim Sütçü', 'My journey: Warsaw, Bursa and Amazon FBA | İbrahim Sütçü'),
    description: t('Varşova’da geçen yaklaşık dört buçuk yıl, Amazon Kanada deneyimim, Bursa’ya dönüş ve bugün üzerinde çalıştığım işler.', 'About four and a half years in Warsaw, selling on Amazon Canada, moving back to Bursa, and what I’m working on today.'),
    ogTitle: t('Varşova’dan Bursa’ya', 'From Warsaw to Bursa'), ogArt: 'ship',
    body: `
<section class="wrap me ${p.enabled ? '' : 'nophoto'}">
  <h1>${t('Varşova, Bursa ve bugün yaptığım iş', 'Warsaw, Bursa and what I do today')}</h1>
  <p class="big me-a">${t('Merhaba, ben İbrahim. Bugün Bursa’da yaşıyor ve Amazon FBA üzerine çalışıyorum.', 'Hello, I’m İbrahim. I live in Bursa and work on Amazon FBA.')}</p>
  ${img}
  <p class="me-b">${t('Farklı ülkelerde yaşamak ve çalışmak bana aynı soruyu sordurdu: Bir iş neden bu kadar karışık yürüyor ve nasıl daha düzenli olabilir? Ürün araştırırken de yazılım yaparken de bu soruyla ilgileniyorum. Bu sayfada yolculuğumun ana duraklarını anlattım.', 'Living and working across countries left me with one recurring question: why is this so messy, and how could it be more orderly? I’m after the same thing when I research products and when I build software. Here are the main stops so far.')}</p>
</section>
<div class="wrap story">
  <nav class="guide" aria-label="${t('Bölümler', 'Chapters')}" data-guide><ul>${ch.map(([a, b, n]) => `<li><a href="#${t(a, b)}">${n}</a></li>`).join('')}</ul></nav>
  <ol class="chapters">${ch.map(([a, b, n, sub, body]) => `<li id="${t(a, b)}"${a === 'urunler' ? ' class="parallel"' : ''} data-r><h2>${n}</h2><p class="sub">${sub}</p>${body}</li>`).join('')}</ol>
</div>
<section class="end"><div class="wrap"><h2>${t('Tanışalım', 'Say hello')}</h2><div><p class="big">${t('Yolumuz bir yerde kesişiyorsa yazmanız yeterli.', 'If our paths cross somewhere, just write.')}</p><p><a class="btn light" href="${routes.contact[l]}">${t('İletişim sayfası', 'Contact page')}${arrow}</a></p></div></div></section>`,
  };
}

/** @param {Lang} l @returns {Page} */
function projectsPage(l) {
  const t = pick(l);
  return {
    key: 'projects',
    title: t('Yazılım projelerim | İbrahim Sütçü', 'My software projects | İbrahim Sütçü'),
    description: t('Amazon FBA’nin yanında geliştirdiğim altı yazılım projesi: VizaExpress, Widgeboo, SleepTales AI, App Factory, Sentinel ve SUTCY.', 'Six software projects I build alongside Amazon FBA: VizaExpress, Widgeboo, SleepTales AI, App Factory, Sentinel and SUTCY.'),
    ogTitle: t('Altı proje, altı ayrı merak.', 'Six projects, six curiosities.'), ogArt: visual('widgeboo', l, true),
    body: `
<section class="wrap intro">
  <h1>${lines(t('Altı proje,|altı ayrı merak.', 'Six projects,|six curiosities.').split('|'))}</h1>
  <p class="big">${t('Asıl işim Amazon FBA. Bunlar onun yanında geliştirdiğim yazılımlar.', 'My main work is Amazon FBA. This is the software I build alongside it.')}</p>
</section>
<ul class="wrap cards">${projects.map((p, i) => `<li data-r><a class="card w-${p.id}" href="${routes[p.id][l]}"><div class="card-pic">${visual(p.id, l, i === 0)}</div><div class="card-text"><h2>${p.name}</h2>${p.status === 'forSale' ? badge(p.id, l) : ''}<p>${p.line[l]}</p><span class="stage">${p.stage[l]}</span>${arrow}</div></a></li>`).join('')}</ul>`,
  };
}

/** Projeler arası geçiş. @param {string} id @param {Lang} l */
const onward = (id, l) => {
  const t = pick(l);
  const n = project(project(id).next);
  return `<nav class="wrap onward" aria-label="${t('Diğer projeler', 'Other projects')}" data-r><a class="link back" href="${routes.projects[l]}">${t('Bütün projeler', 'All projects')}</a><a class="nextp" href="${routes[n.id][l]}"><span>${t('Buna da bakabilirsiniz', 'You might also look at')}</span><strong>${n.name}</strong><span>${n.line[l]}</span></a></nav>`;
};

/** @param {Lang} l @returns {Page} */
function viza(l) {
  const t = pick(l);
  const p = project('vizaexpress');
  const sale = p.status === 'forSale';
  const f = media.film;
  const script = [
    ['00:02', 'VizaExpress', 'VizaExpress'],
    ['00:06', 'Residence permit cases are complex. Scans in e-mail and chat. Checklists in spreadsheets. Missing documents nobody sees.', 'Oturum izni dosyaları karmaşık. Taramalar e-postada ve sohbette. Kontrol listeleri tablolarda. Eksik belgeleri kimse görmüyor.'],
    ['00:10', 'Managing them shouldn’t be.', 'Yönetmesi karmaşık olmamalı.'],
    ['00:16', 'Documents, status and next steps, in one shared workspace.', 'Belgeler, durum ve sonraki adımlar tek bir ortak çalışma alanında.'],
    ['00:20', 'Clear for applicants. Organized for the teams managing their cases.', 'Başvuranlar için anlaşılır, dosyaları yöneten ekipler için düzenli.'],
    ['00:22', 'Follow application progress.', 'Başvurunun ilerleyişini izleyin.'],
    ['00:26', 'Always know the next step.', 'Sonraki adımı her zaman bilin.'],
    ['00:28', 'Every document in its place. Upload, view and replace files, one line per document.', 'Her belge yerli yerinde. Dosya yükleyin, görüntüleyin, değiştirin; her belgeye bir satır.'],
    ['00:30', 'A checklist for each procedure. Built from draft rule sets, with their sources. Clearly marked: not legal advice.', 'Her prosedür için bir kontrol listesi. Taslak kural setlerinden, kaynaklarıyla birlikte. Açıkça belirtilmiş: hukuki tavsiye değildir.'],
    ['00:34', 'Plain notes on what to fix. Automatic notes are advisory. A person decides.', 'Neyin düzeltileceğine dair yalın notlar. Otomatik notlar öneri niteliğinde. Kararı insan verir.'],
    ['00:38', 'Every application, organized. Search, filter, sort and page through every case.', 'Her başvuru düzenli. Dosyalarda arayın, süzün, sıralayın.'],
    ['00:41', 'Outstanding items at a glance. Every document of a case, with its state.', 'Eksikler bir bakışta. Dosyadaki her belge, durumuyla birlikte.'],
    ['00:44', 'Review, decide, update the status. Each status change is recorded.', 'İnceleyin, karar verin, durumu güncelleyin. Her durum değişikliği kaydedilir.'],
    ['00:47', 'Built with security-conscious workflows.', 'Güvenlik gözetilerek kurgulanan iş akışları.'],
    ['00:51', 'Five interface languages. English, Polski, Українська, Türkçe, Русский.', 'Beş arayüz dili. İngilizce, Lehçe, Ukraynaca, Türkçe, Rusça.'],
    ['00:57', 'Complex processes. One clear workspace. Applicant portal, administrator console.', 'Karmaşık süreçler. Tek ve anlaşılır bir çalışma alanı. Başvuran portalı, yönetici konsolu.'],
  ];
  const posters = `srcset="${f.poster}960.webp 960w, ${f.poster}1280.webp 1280w, ${f.poster}1920.webp 1920w" sizes="(min-width: 1360px) 1280px, 94vw"`;
  return {
    key: 'vizaexpress', cls: 'viza',
    title: sale ? t('VizaExpress satışta: oturum izni dosyaları için yazılım | İbrahim Sütçü', 'VizaExpress is available for acquisition | İbrahim Sütçü') : 'VizaExpress | İbrahim Sütçü',
    description: t(`${sale ? 'Satışta olan yazılım projesi: ' : ''}Polonya’da oturum izni başvurularının belgelerini, eksiklerini ve sonraki adımlarını tek yerde toplayan çalışma alanı.`, `${sale ? 'A software project for sale: a' : 'A'} workspace that gathers documents, gaps and next steps for Polish residence permit cases in one place.`),
    ogTitle: sale ? t('VizaExpress satışta', 'VizaExpress is for sale') : 'VizaExpress', ogArt: visual('vizaexpress', l, true),
    body: `
<section class="vx"><div class="wrap">
  <div class="vx-head"><div><h1>VizaExpress</h1>${sale ? `<p class="sale">${t('Yazılım projesi satışta', 'VizaExpress is available for acquisition')}</p>` : ''}</div>
  <div><p class="big">${t('Polonya’da oturum izni başvurusu yapan kişiler ve dosyaları yöneten ekipler için belge takibini, eksikleri ve sonraki adımları tek yerde toplayan bir çalışma alanı.', 'A workspace for people applying for a residence permit in Poland and the teams handling their cases. It brings documents, missing items and next steps into one place.')}</p>
  <p class="acts">${f.enabled ? `<button type="button" class="btn light" data-play hidden>${t('Tanıtım filmini izle · 1 dk', 'Watch the film · 1 min')}</button>` : ''}${sale ? `<a class="btn ${f.enabled ? 'ghost' : 'light'}" href="#${t('satin-alma', 'acquisition')}">${t('Satın alma hakkında görüşelim', 'Discuss the acquisition')}</a>` : ''}</p></div></div>
  ${f.enabled ? `<div class="film" data-film="${f.src}">
    <video width="1920" height="1080" playsinline preload="none" aria-label="${t('VizaExpress tanıtım filmi, İngilizce ekran yazıları, müzik', 'VizaExpress film, English on-screen text, music')}" hidden></video>
    <div class="poster"><img src="${f.poster}1280.webp" ${posters} width="1920" height="1080" alt="${t('Filmin kapanış karesi: VizaExpress logosu', 'Closing frame of the film: the VizaExpress logo')}" fetchpriority="high">
    <button type="button" class="play" data-play hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l14 8-14 8z"/></svg><span class="play-t">${t('Filmi oynat', 'Play the film')}</span></button></div>
    <p class="film-err" role="alert" hidden>${t(`Film şu anda açılamadı. Ekran yazılarının tamamı aşağıda. Filmi istemek için bana yazabilirsiniz: ${site.email}`, `The film could not be loaded. All its on-screen text is below, or write to me and ask for it: ${site.email}`)}</p>
    <noscript><p><a href="${f.src}">${t('Tanıtım filmini aç (MP4, 45 MB)', 'Open the film (MP4, 45 MB)')}</a></p></noscript>
  </div>
  <p class="film-note">${t('Film 1 dakika. Ekran yazıları İngilizce, konuşma yok, müzik var. Oynatınca yaklaşık 45 MB’a kadar veri kullanır.', 'One minute. On-screen text in English, music, no speech. Playing it uses up to about 45 MB of data.')}</p>
  <details class="transcript"><summary>${t('Filmdeki yazıların tamamı, Türkçe çevirisiyle', 'Everything written on screen in the film')}</summary>
  <table><caption class="sr">${t('Filmdeki ekran yazıları', 'On-screen text of the film')}</caption><thead><tr><th scope="col">${t('Süre', 'Time')}</th>${l === 'tr' ? '<th scope="col">Türkçesi</th>' : ''}<th scope="col">${t('Ekranda yazan', 'On screen')}</th></tr></thead><tbody>
  ${script.map(([at, en, tr]) => `<tr><td>${at}</td>${l === 'tr' ? `<td>${tr}</td>` : ''}<td${l === 'tr' ? ' lang="en"' : ''}>${en}</td></tr>`).join('')}</tbody></table></details>` : `<div class="vx-still">${visual('vizaexpress', l, true)}</div>`}
</div></section>

<section class="wrap vx-story">
  <div class="vx-why" data-r><h2>${t('Belgeler dağınık olunca eksik de görünmüyor', 'When documents are scattered, so are the gaps')}</h2>
  <div><p>${t('Bir oturum izni dosyası pasaport, fotoğraf, adres belgesi, sigorta, sözleşme ve başvuru formundan oluşabiliyor. Taramalar e-postada, sorular sohbette, liste ayrı bir tabloda duruyor. Başvuran sırada ne olduğunu bilmiyor, dosyaya bakan ekip de eksiği geç fark ediyor.', 'A residence permit case can involve a passport, photo, proof of address, insurance, a contract and an application form. The scans sit in email, the questions in a chat, the list in a spreadsheet. The applicant doesn’t know what comes next, and the team notices the gap late.')}</p>
  <p>${t('Bu sorunu Varşova’da yaşarken yakından gördüm. VizaExpress ile dosyanın iki tarafına da aynı bilgiyi göstermek istedim.', 'I saw this up close while living in Warsaw. With VizaExpress I wanted both sides of a case to look at the same information.')}</p></div></div>
  <figure class="shot s1" data-r><div class="frame">${still('next', l, t('Başvuru ekranı: ödeme tamamlanmış, belgeler adımı sırada, yanda belgelerin durumu', 'Application screen: payment done, documents step next, state of each document at the side'), '(min-width: 900px) 760px, 92vw')}</div><figcaption><h3>${t('Başvuran ne yapacağını biliyor', 'The applicant knows what to do')}</h3><p>${t('Başvurunun hangi aşamada olduğu ve sıradaki belge aynı ekranda.', 'Where the application stands and which document comes next, on one screen.')}</p></figcaption></figure>
  <figure class="shot s2" data-r><div class="frame">${still('notes', l, t('Pasaport satırı: hangi bölümün okunamadığı ve ne yapılması gerektiği yazıyor', 'Passport entry saying which part could not be read and what to do about it'), '(min-width: 900px) 760px, 92vw')}</div><figcaption><h3>${t('Neyin düzeleceği açıkça yazıyor', 'It says what needs fixing')}</h3><p>${t('Otomatik notlar yalnızca yol gösteriyor. Kararı insan veriyor.', 'Automatic notes only point the way. A person decides.')}</p></figcaption></figure>
  <figure class="shot s3" data-r><div class="frame">${still('case', l, t('Ekip ekranı: dosyadaki belgeler, sorunlu olanlar ve durum seçenekleri', 'Team screen: the documents in a case, the ones with issues and the status options'), '(min-width: 900px) 760px, 92vw')}</div><figcaption><h3>${t('Ekip eksiği hemen görüyor', 'The team sees the gap at once')}</h3><p>${t('Dosyaya bakan kişi sorunlu belgeleri ve durumu tek yerden takip ediyor.', 'Whoever handles the case follows problem documents and status in one place.')}</p></figcaption></figure>
  <div class="vx-stage" data-r><h2>${t('Şu anki durumu', 'Where it stands')}</h2><p>${t('Ekran görüntüleri ürünün kendi arayüzünden, içindeki kişiler ve veriler ise kurgu. Prosedür listeleri taslak hâlinde. Demo beş arayüz dili gösteriyor: İngilizce, Lehçe, Ukraynaca, Türkçe ve Rusça. VizaExpress resmî bir kurumla bağlantılı değil, hukuki tavsiye ya da izin garantisi vermiyor.', 'The screenshots come from the product’s own interface. The people and data in them are fictional. Procedure checklists are drafts. The demo shows five interface languages: English, Polish, Ukrainian, Turkish and Russian. VizaExpress is not linked to any authority and offers no legal advice or guarantee of a permit.')}</p></div>
</section>
${sale ? `<section class="vx buy" id="${t('satin-alma', 'acquisition')}"><div class="wrap">
  <h2>${t('VizaExpress’i devralmak', 'Acquiring VizaExpress')}</h2>
  <div><p class="big">${t('VizaExpress’i devralmakla ilgileniyorsanız ürünün kapsamını ve devir koşullarını doğrudan benimle görüşebilirsiniz.', 'If you’re interested in taking over VizaExpress, you can discuss the scope of the product and the terms of transfer with me directly.')}</p>
  <p>${t('Satışta olan, yazılım projesinin kendisi. Vize hizmeti, danışmanlık, abonelik ya da ortaklık payı teklif etmiyorum.', 'What’s for sale is the software project itself. I’m not offering visa services, consulting, a subscription or equity.')}</p>
  <p><a class="btn light" href="${mailto('acquisition', l)}">${t('Satın alma için e-posta yaz', 'Email me about the acquisition')}${arrow}</a></p>${copyMail(l)}</div></div></section>` : ''}
${onward('vizaexpress', l)}`,
  };
}

/** Diğer beş proje. Her birinin düzeni farklı bir sınıfla ayrılır. */
/** @type {Record<string,(l:Lang)=>{desc:string,h:string,lead:string,body:string}>} */
const details = {
  widgeboo: (l) => { const t = pick(l); return {
    desc: t('Arkadaşların ortak widget ve küçük bir sanal hayvan üzerinden haberleşmesini denediğim prototip.', 'A prototype about friends staying in touch through shared widgets and a small virtual pet.'),
    h: t('Aynı küçük dünya, iki ayrı telefon', 'One little world, two phones'),
    lead: t('Widgeboo’nun fikri basit: Sevdiğiniz kişilerle aynı küçük dünyayı paylaşın. Biri Minnoş’u besleyince diğeri bunu kendi ekranında görsün.', 'The idea behind Widgeboo is simple: you share one little world with the people you love, and when one of you feeds the pet, the other sees it.'),
    body: `<div class="qa three"><section><h2>${t('Bu fikir nereden geliyor?', 'Where the idea comes from')}</h2><p>${t('Yakın olduğumuz herkese her gün mesaj yazmıyoruz. Bir şey yazmadan da “aklımdasın” demenin sevimli bir yolu olabilir mi, bunu merak ettim.', 'We don’t message everyone we care about every day. I wondered whether there could be a playful way to say “thinking of you” without writing anything.')}</p></section>
    <section><h2>${t('Biriyle ne yaparsınız?', 'What would you do with it?')}</h2><p>${t('Bir arkadaşınızı davet edip ortak widget’ı seçersiniz. Minnoş’u besler, birlikte oynar ya da küçük bir not bırakırsınız. Uygulamayı açmanız gerekmesin istiyorum.', 'You’d invite a friend and pick a shared widget. Then feed the pet, play together or leave a short note, ideally without opening an app.')}</p></section>
    <section><h2>${t('Hangi aşamada?', 'What stage is it at?')}</h2><p>${t('Prototip. Etkileşimleri ve widget düzenlerini deniyorum. Uygulama mağazalarında yok. Buradaki ekranlar uygulamanın tasarımından, içindeki kişiler ve sayılar örnek.', 'A prototype. I’m trying out interactions and widget layouts. It isn’t in any app store. The screens here come from the app’s design, shown in Turkish, and the people and numbers in them are examples.')}</p></section></div>` }; },
  'sleeptales-ai': (l) => { const t = pick(l); return {
    desc: t('Yazıya dökülen bir rüyadan sahneleri tutarlı, dikey bir kısa film çıkarma fikri.', 'The idea of turning a written dream into a coherent, vertical short film.'),
    h: t('Rüyayı kısa bir film olarak izlemek', 'Watching a dream as a short film'),
    lead: t('SleepTales AI, sabah birkaç cümleyle yazılan bir rüyayı dikey bir kısa filme dönüştürme fikri. Uzunluk hedefim 40 ile 60 saniye arası.', 'SleepTales AI is the idea of turning a few sentences written in the morning into a vertical short film. The length I’m designing for is 40 to 60 seconds.'),
    body: `<blockquote>${t('“Evin merdivenleri denize iniyordu. Su yükseldi ama korkmadım. Çatının üstünden bir balina geçti.”', '“The stairs in the house led down to the sea. The water rose, but I wasn’t afraid. A whale passed over the roof.”')}<footer>${t('Örnek metin', 'Sample text')}</footer></blockquote>
    <div class="qa two"><section><h2>${t('Zor olan, sahneleri birbirine bağlamak', 'The hard part is linking the scenes')}</h2><p>${t('Tek bir güzel görüntü üretmek yetmiyor. İlk sahnedeki ev, üçüncü sahnede de aynı ev olmalı. Beni bu projeye çeken soru bu: Dağınık bir rüya, kopuk görüntülere dönüşmeden nasıl anlatılır?', 'One beautiful image isn’t enough. The house in the first scene has to be the same house in the third. That’s the question that drew me in: how do you tell a scattered dream without ending up with disconnected pictures?')}</p></section>
    <section><h2>${t('Siz ne yapacaksınız?', 'What you would do')}</h2><p>${t('Tasarladığım akışta rüyanızı yazıyor, önerilen sahne sırasını okuyor ve yanlış anlaşılan yeri düzeltiyorsunuz. Film ancak siz bu taslağı onaylayınca hazırlanacak.', 'In the flow I’m designing, you write the dream, read the suggested order of scenes and correct whatever was misunderstood. Only then would the film be made.')}</p>
    <h2>${t('Nerede duruyor?', 'Where it stands')}</h2><p>${t('Tasarım ve deneme aşamasında. Güvenilir biçimde film üreten bir ürün değil, bu yüzden burada örnek çıktı göstermiyorum. Üstteki görsel fikrin havasını anlatıyor, uygulamanın çıktısı değil.', 'Design and experiments. It isn’t a product that reliably makes films yet, so I’m not showing any sample output here. The picture above sets the mood and wasn’t made by the app.')}</p></section></div>` }; },
  'app-factory': (l) => { const t = pick(l); return {
    desc: t('Bir uygulama fikrini tanım, inceleme, prototip ve test adımlarından geçiren çalışma düzeni.', 'A working method that takes an app idea through definition, review, prototype and test.'),
    h: t('Fikirden prototipe, sırayı bozmadan', 'From idea to prototype, in the right order'),
    lead: t('App Factory, kendi uygulama fikirlerimi ilerletmek için kurduğum bir çalışma düzeni. Amacı hızlı kod yazmak değil, yanlış fikre erken “hayır” demek.', 'App Factory is a working method I’m building for my own app ideas. The point isn’t to write code quickly. It’s to say no to the wrong idea early.'),
    body: `<ol class="strip"><li><h2>${t('Tanım', 'Definition')}</h2><p>${t('Fikir bir sayfaya iniyor: Kimin sorunu, bugün nasıl çözüyor, ilk sürümde ne olmayacak?', 'The idea is cut down to a page: whose problem is it, how do they solve it today, and what stays out of the first version?')}</p></li>
    <li><h2>${t('İnceleme', 'Review')}</h2><p>${t('Tanım itirazlarla sınanıyor. Cevabı olmayan soru varsa fikir bir adım geri dönüyor.', 'The definition has to stand up to objections. If a question has no answer, the idea goes back a step.')}</p></li>
    <li><h2>${t('Prototip', 'Prototype')}</h2><p>${t('Yalnızca ana akışı gösteren, denenebilir bir sürüm hazırlanıyor.', 'A version you can try, covering only the main flow.')}</p></li>
    <li><h2>${t('Test', 'Test')}</h2><p>${t('Akış baştan sona deneniyor. Çalışmayan yer düzeltilmeden sonraki adıma geçilmiyor.', 'The flow is tried from start to finish. Nothing moves on until what’s broken is fixed.')}</p></li></ol>
    <div class="qa two"><section><h2>${t('Neden başladım?', 'Why I started it')}</h2><p>${t('Aynı anda birkaç proje geliştirince her birinde aynı işleri baştan yapıyordum. Tekrar eden kısmı ortak bir düzene bağlamak istedim.', 'With several projects on the go, I kept redoing the same work in each. I wanted the repetitive part to follow one shared routine.')}</p></section>
    <section><h2>${t('Bugün ne var, ne yok?', 'What exists today, and what doesn’t')}</h2><p>${t('Tanımdan teste kadar olan adımlar için araçlar geliştiriyorum. Kendi kendine yayın yapan bir sistem yok, bu uzun vadeli bir hedef.', 'I’m developing tools for the steps from definition to test. There is no system that publishes by itself. That’s a long-term aim.')}</p></section></div>` }; },
  sentinel: (l) => { const t = pick(l); return {
    desc: t('Arama kurtarma için alan tarama planlarını ve görsel tespiti simülasyonda inceleyen araştırma.', 'Research into search-and-rescue coverage planning and visual detection, in simulation.'),
    h: t('Geniş bir alan en iyi nasıl taranır?', 'What’s the best way to search a large area?'),
    lead: t('Sentinel, arama kurtarma için yürüttüğüm bir araştırma projesi. Birden fazla hava aracının bir alanı nasıl paylaşabileceğini simülasyonda inceliyorum.', 'Sentinel is a research project on search and rescue. In simulation, I look at how several aircraft could divide an area between them.'),
    body: `<div class="qa rows"><section><h2>${t('Çıkış noktası', 'Starting point')}</h2><p>${t('Aramada zaman çok değerli. Aynı yere iki kez bakmak da bir köşeyi atlamak da zaman kaybettiriyor. Planın bu kaybı ne kadar azaltabileceğini anlamak istedim.', 'Time matters in a search. Looking twice in one place costs time, and so does missing a corner. I wanted to understand how much a better plan could save.')}</p></section>
    <section><h2>${t('Simülasyonda ne deneniyor?', 'What I try in simulation')}</h2><p>${t('Alanı çizip rotaları karşılaştırmak, taranan yeri işaretlemek ve görüntüde insan olabilecek bir noktayı incelemeye ayırmak. Son kararı her zaman bir insanın vermesi gerektiğini düşünüyorum.', 'Drawing an area, comparing routes, marking what has been covered, and flagging a point in an image that might be a person. I believe the final call should always be a human one.')}</p></section>
    <section><h2>${t('Sınırları', 'Its limits')}</h2><p>${t('Araştırma ve simülasyon aşamasında. Sahada çalışan bir filo yok, gerçek bir aramada denenmedi. Buradaki görsel de temsili.', 'It is at the research and simulation stage. There is no fleet in the field and it hasn’t been tried in a real search. The picture here is illustrative too.')}</p></section></div>` }; },
  sutcy: (l) => { const t = pick(l); return {
    desc: t('Algoritmik alım satım fikirlerini geçmiş veri üzerinde sınamak için bir araştırma ortamı.', 'A research environment for testing algorithmic trading ideas on historical data.'),
    h: t('Bir fikir geçmiş veride ayakta kalıyor mu?', 'Does an idea survive historical data?'),
    lead: t('SUTCY, algoritmik alım satım fikirlerini denediğim bir araştırma ortamı. İlgilendiğim şey tahmin yapmak değil, bir kuralın neden işe yaramadığını anlamak.', 'SUTCY is a research environment where I try out algorithmic trading ideas. What interests me isn’t prediction, but finding out why a rule doesn’t work.'),
    body: `<div class="qa two"><section><h2>${t('Neden pencereleri kaydırıyorum?', 'Why the windows move')}</h2><p>${t('Bir kuralı bütün geçmişe bakarak kurarsanız, o geçmişte iyi görünmesi şaşırtıcı olmaz. Bu yüzden kural bir dönemde kuruluyor, hiç görmediği bir sonraki dönemde sınanıyor. Sonra pencere kayıyor ve aynı iş tekrarlanıyor.', 'If you build a rule by looking at all of the past, it’s no surprise that it looks good there. So the rule is built on one period and tested on the next, which it has never seen. Then the window moves and the same thing happens again.')}</p></section>
    <section><h2>${t('Ortamda sorulan sorular', 'Questions it helps ask')}</h2><ul><li>${t('İşlem masrafı eklenince fikir hâlâ anlamlı mı?', 'Does the idea still make sense with trading costs included?')}</li><li>${t('Sonuç tek bir döneme mi bağlı?', 'Does the result hang on a single period?')}</li><li>${t('Küçük bir ayar değişince her şey bozuluyor mu?', 'Does everything fall apart when one setting changes a little?')}</li></ul></section></div>
    <div class="limits"><h2>${t('Ne değil?', 'What it isn’t')}</h2><p>${t('Araştırma ortamı olarak geliştiriliyor. Üstteki grafik temsili. Bu sayfa al sat sinyali, yatırım tavsiyesi ya da getiri vaadi içermiyor. Geçmiş veride çalışan bir fikrin gelecekte de çalışacağını söylemiyorum.', 'It is being developed as a research environment. The chart above is illustrative. Nothing here is a buy or sell signal, investment advice or a promise of returns. I’m not saying that an idea that worked on past data will work in future.')}</p></div>` }; },
};

/** @param {string} id @param {Lang} l @returns {Page} */
function detail(id, l) {
  const t = pick(l);
  const p = project(id);
  const d = details[id](l);
  return {
    key: id, cls: `p-${id}`,
    title: `${p.name}: ${d.h} | İbrahim Sütçü`, description: d.desc, ogTitle: p.name, ogArt: visual(id, l, true),
    body: `
<section class="ph w-${id}"><div class="ph-text"><p class="pname">${p.name} <span class="badge">${p.stage[l]}</span></p><h1>${d.h}</h1><p class="big">${d.lead}</p></div><div class="ph-art">${visual(id, l, true)}</div></section>
<div class="wrap pbody" data-r>${d.body}<p class="ask">${t('Bu proje hakkında konuşmak isterseniz:', 'If you’d like to talk about this project:')} <a href="${mailto('projects', l)}">${site.email}</a></p></div>
${onward(id, l)}`,
  };
}

/** @param {Lang} l @returns {Page} */
function contact(l) {
  const t = pick(l);
  const row = (/** @type {string} */ k, /** @type {string} */ a, /** @type {string} */ b) => `<li><a href="${mailto(k, l)}"><strong>${a}</strong><span>${b}</span>${arrow}</a></li>`;
  return {
    key: 'contact',
    title: t('İletişim | İbrahim Sütçü', 'Contact | İbrahim Sütçü'),
    description: t('Amazon FBA, yazılım projeleri ya da VizaExpress’in devri hakkında bana doğrudan e-posta yazabilirsiniz.', 'Email me directly about Amazon FBA, my software projects or acquiring VizaExpress.'),
    ogTitle: t('Bana yazın', 'Write to me'), ogArt: 'ship',
    body: `
<section class="wrap talk">
  <div><h1>${t('Bana doğrudan yazabilirsiniz', 'Write to me directly')}</h1>
  <p class="big">${t('Amazon FBA, yazılım projelerim ya da VizaExpress hakkında Türkçe veya İngilizce yazabilirsiniz.', 'About Amazon FBA, my software projects or VizaExpress, in Turkish or English.')}</p>
  ${copyMail(l)}
  <p>${t('LinkedIn üzerinden de ulaşabilirsiniz:', 'You can also find me on LinkedIn:')} <a href="${site.linkedin}" rel="me noopener">linkedin.com/in/ibrahimsutcu</a></p>
  <p>${site.city[l]}</p></div>
  <div class="topics"><h2>${t('Konuyu seçin', 'Pick a topic')}</h2><ul>
  ${row('fba', 'Amazon FBA', t('Tedarik, hazırlık ve Kanada pazarı', 'Sourcing, prep and the Canadian market'))}
  ${row('projects', t('Yazılım projeleri', 'Software projects'), t('Projelerimden biri hakkında', 'About one of my projects'))}
  ${project('vizaexpress').status === 'forSale' ? row('acquisition', t('VizaExpress’in satın alınması', 'Acquiring VizaExpress'), t('Ürünün kapsamı ve devir koşulları', 'Scope of the product and terms of transfer')) : ''}</ul>
  <p class="note">${t('Bağlantılar e-posta uygulamanızı konu satırı hazır olarak açar, siz göndermeden hiçbir şey gönderilmez. Uygulama açılmazsa adresi kopyalayabilirsiniz.', 'These links open your email app with the subject filled in. Nothing is sent until you send it. If no app opens, copy the address instead.')}</p></div>
</section>`,
  };
}

/** @param {Lang} l @returns {Page[]} */
export const pages = (l) => [home(l), fba(l), projectsPage(l), viza(l), ...projects.slice(1).map((p) => detail(p.id, l)), journey(l), contact(l)];
