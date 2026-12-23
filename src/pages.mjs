// @ts-check
import { site, media, projects, project, routes, statusLabel, mailto } from './site.mjs';
import { hero, step, pack, projectArt } from './art.mjs';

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

/** @param {string} name @param {string} alt @param {string} sizes @param {boolean} [eager] */
const still = (name, alt, sizes, eager = false) => {
  const s = `/assets/img/vizaexpress/${name}-`;
  return `<img src="${s}1280.webp" srcset="${s}960.webp 960w, ${s}1280.webp 1280w, ${s}1920.webp 1920w" sizes="${sizes}" width="1920" height="1080" alt="${alt}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
};

/** @param {string} id @param {Lang} l */
const visual = (id, l) => id === 'vizaexpress'
  ? still('next-step', pick(l)('VizaExpress arayüzünden bir kare: başvurunun durumu ve sıradaki adım', 'A frame from the VizaExpress interface: application status and the next step'), '(min-width: 900px) 560px, 92vw')
  : projectArt(id, l);

/** Proje dizini. @param {Lang} l @param {string[]} ids @param {string} tag */
const index = (l, ids, tag) => `<ul class="index" data-index>${ids.map((id, i) => {
  const p = project(id);
  return `<li${i === 0 ? ' class="on"' : ''}>
    <a href="${routes[id][l]}"><${tag} class="name">${p.name}</${tag}>${p.status === 'forSale' ? badge(id, l) : ''}<span class="line">${p.line[l]}</span><span class="stage">${p.stage[l]}</span></a>
    <div class="viz">${visual(id, l)}</div></li>`;
}).join('')}</ul>`;

/** @param {Lang} l */
const copyMail = (l) => {
  const t = pick(l);
  return `<span class="copy"><a class="mail" href="${mailto('general', l)}">${site.email}</a>
  <button type="button" class="btn small" data-copy="${site.email}" data-done="${t('Adres kopyalandı', 'Address copied')}" data-fail="${t('Kopyalanamadı. Adres seçildi, elle kopyalayabilirsiniz.', 'Copying failed. The address is selected, so you can copy it by hand.')}" hidden>${t('Adresi kopyala', 'Copy address')}</button>
  <span class="copied" role="status"></span></span>`;
};

/** @param {Lang} l @returns {Page} */
function home(l) {
  const t = pick(l);
  const li = (/** @type {string} */ q, /** @type {string} */ a, /** @type {string} */ no) => `<li><h3>${q}</h3><p>${a}</p><p class="no">${no}</p></li>`;
  return {
    key: 'home',
    title: t('İbrahim Sütçü | Amazon FBA ve Yazılım Projeleri', 'İbrahim Sütçü | Amazon FBA and Software Projects'),
    description: t('Bursa’da yaşıyorum. Amazon FBA ile Kanada pazarına odaklanıyor, ABD’de bulduğum ürünleri inceliyorum. Bir yandan da yazılım geliştiriyorum.', 'I’m based in Bursa, Türkiye. I focus on Amazon FBA in Canada, sourcing products in the US, and I build software alongside it.'),
    ogTitle: t('Amazon FBA ile Kanada pazarına odaklanıyorum.', 'I focus on Amazon FBA in Canada.'), ogArt: hero(l),
    body: `
<section class="hero"><div class="hero-in">
  <div class="hero-copy">
    <p class="who">${t('Ben İbrahim. Bursa’da yaşıyorum.', 'I’m İbrahim, based in Bursa, Türkiye.')}</p>
    <h1>${t('Amazon&nbsp;FBA ile Kanada pazarına odaklanıyorum.', 'I focus on Amazon&nbsp;FBA in Canada, sourcing in the US.')}</h1>
    <p class="lead">${t('ABD’de bulduğum ürünleri Amazon Kanada’da satışa uygunluk, talep ve maliyet açısından inceliyorum. Bir yandan da günlük hayatta karşılaştığım sorunlar için yazılım geliştiriyorum.', 'I look at products I find in the US and work out whether they can be sold on Amazon Canada, whether people want them, and what they would really cost. I also build software for problems I run into myself.')}</p>
    <p class="acts"><a class="btn main" href="${routes.fba[l]}">${t('Ürünleri nasıl seçiyorum?', 'How I choose products')}${arrow}</a><a class="btn" href="#${t('projeler', 'projects')}">${t('Projelerime göz at', 'See my projects')}</a></p>
  </div>
  <div class="hero-art">${hero(l)}</div>
</div></section>

<section class="wrap decide">
  <div class="decide-head"><h2>${t('Bir ürünü nasıl değerlendiriyorum?', 'How do I judge a product?')}</h2>
  <p>${t('ABD’de daha ucuza gördüğüm bir ürün, Kanada’da satmaya değer mi? Bunun için önce iki ilanın aynı ürüne ait olduğundan emin oluyorum. Sorular sırayla geliyor ve biri bile olumsuzsa ürünü bırakıyorum.', 'Something is cheaper in the US. Is it worth selling in Canada? I start by making sure both listings are for the same product. The questions come in order, and one bad answer is enough to let the product go.')}</p></div>
  <ol class="gates">
    ${li(t('Gerçekten aynı ürün mü?', 'Is it really the same product?'), t('Modeli, varyantı ve paket adedini iki ilanda yan yana kontrol ediyorum.', 'I check the model, variant and pack size side by side on both listings.'), t('Değilse fiyat farkının anlamı yok.', 'If not, the price gap means nothing.'))}
    ${li(t('Talep var mı, satmama izin var mı?', 'Is there demand, and am I allowed to sell it?'), t('Fiyat geçmişine, satış sırasına, rekabete ve kısıtlamalara bakıyorum.', 'I look at price history, sales rank, competition and restrictions.'), t('Satamayacağım ürünün maliyetini hesaplamıyorum.', 'I don’t cost a product I can’t sell.'))}
    ${li(t('Bütün masraflar eklenince?', 'And once every cost is in?'), t('Alış, kur, hazırlık, sevkiyat, vergiler, platform kesintileri ve iadeler aynı hesaba giriyor.', 'Purchase, currency, prep, shipping, duties, platform charges and returns all go into one sum.'), t('Kararı etiket fiyatı değil, bu toplam veriyor.', 'That total decides, not the price tag.'))}
  </ol>
  <p class="more"><a class="link" href="${routes.fba[l]}">${t('Sürecin tamamını adım adım anlattım', 'I’ve written up the full process, step by step')}${arrow}</a></p>
</section>

<section class="work" id="${t('projeler', 'projects')}"><div class="wrap">
  <h2>${t('Geliştirdiğim projeler', 'Projects I’m building')}</h2>
  <article class="feature">
    <a class="feature-img" href="${routes.vizaexpress[l]}" tabindex="-1" aria-hidden="true">${still('next-step', '', '(min-width: 900px) 780px, 92vw')}</a>
    <div><h3><a href="${routes.vizaexpress[l]}">VizaExpress</a> ${badge('vizaexpress', l)}</h3>
    <p>${project('vizaexpress').line[l]}</p>
    <p>${project('vizaexpress').status === 'forSale' ? t('Projeyi devretmek istiyorum. Bir dakikalık tanıtım filmi kendi sayfasında.', 'I’d like to hand the project over. There is a one-minute film on its page.') : t('Bir dakikalık tanıtım filmi kendi sayfasında.', 'There is a one-minute film on its page.')}</p>
    <a class="link" href="${routes.vizaexpress[l]}">${t('VizaExpress’i incele', 'Take a look at VizaExpress')}${arrow}</a></div>
  </article>
  ${index(l, projects.slice(1).map((p) => p.id), 'h3')}
</div></section>

<section class="wrap road">
  <h2>${t('Varşova’dan Bursa’ya', 'From Warsaw to Bursa')}</h2>
  <div><p class="big">${t('Varşova’da yaklaşık dört buçuk yıl yaşadım. Polonya’da insanların oturum başvurusu için topladığı belgeleri takip etmekte ne kadar zorlandığını gördüm. VizaExpress fikri de buradan çıktı.', 'I lived in Warsaw for about four and a half years. I saw how hard it was for people in Poland to keep track of the documents they gathered for a residence application. That is where the idea for VizaExpress came from.')}</p>
  <p><a class="link" href="${routes.journey[l]}">${t('Yolculuğumun devamını oku', 'Read the rest of the story')}${arrow}</a></p></div>
</section>

${contactBand(l)}`,
  };
}

/** @param {Lang} l */
function contactBand(l) {
  const t = pick(l);
  return `<section class="end" id="${t('iletisim', 'contact')}"><div class="wrap">
  <h2>${t('İletişim', 'Get in touch')}</h2>
  <div><p class="big">${t('Ürün tedariği, iş bağlantıları, bir yazılım projesi ya da VizaExpress’in devri hakkında konuşmak isterseniz bana doğrudan yazabilirsiniz.', 'If you’d like to talk about sourcing, a business connection, a software project or acquiring VizaExpress, write to me directly.')}</p>
  ${copyMail(l)}
  <p><a class="link" href="${site.linkedin}" rel="me noopener">${t('LinkedIn profilim', 'My LinkedIn profile')}${arrow}</a></p></div>
</div></section>`;
}

/** @param {Lang} l @returns {Page} */
function fba(l) {
  const t = pick(l);
  const steps = [
    [t('Ürün eşleşmesi', 'Product match'), t('İki ilan aynı ürünü mü gösteriyor?', 'Do both listings show the same product?'),
      t('Amazon.com ile Amazon.ca’daki ilanı yan yana açıyorum. Model numarasını, paket adedini, rengi, bedeni ve varsa sürümü tek tek karşılaştırıyorum.', 'I open the Amazon.com and Amazon.ca listings next to each other and compare the model number, pack size, colour, size and version one by one.'),
      t('ASIN, Amazon’un ilanlara verdiği ürün kodu. İki pazarda kodun aynı olması iyi bir işaret ama tek başına yetmiyor. İlanda yazan paket ile rafta duran paket farklı olabiliyor.', 'An ASIN is the product code Amazon gives a listing. The same code in both marketplaces is a good sign, but it isn’t proof. The pack described in the listing and the pack on the shelf can still differ.')],
    [t('Talep ve rekabet', 'Demand and competition'), t('Bugünkü fiyat ne kadar kalıcı?', 'How long will today’s price last?'),
      t('Tek bir günün fiyatına bakıp karar vermiyorum. Keepa gibi araçlarla fiyatın ve satış sırasının geçmişini inceliyorum. Satış sırası talep hakkında fikir veriyor, kesin satış adedi vermiyor.', 'I don’t decide on one day’s price. With tools such as Keepa I go through the history of the price and the sales rank. Rank hints at demand. It doesn’t tell you how many units sold.'),
      t('Aynı üründe kaç satıcı olduğuna, Amazon’un kendisinin satıp satmadığına ve öne çıkan teklifin ne sıklıkla el değiştirdiğine de bakıyorum. Fiyat düşüşü birkaç gün mü sürmüş, yoksa yeni normal mi olmuş? Asıl merak ettiğim bu.', 'I also check how many sellers share the listing, whether Amazon itself sells it, and how often the featured offer changes hands. Did a price drop last a few days, or did it become the new normal? That is what I most want to know.')],
    [t('Satışa uygunluk ve maliyet', 'Eligibility and cost'), t('Satabilir miyim, satarsam ne kalır?', 'Can I sell it, and what would be left?'),
      t('Önce izinler geliyor: marka ya da kategori kısıtlaması, istenebilecek belgeler ve ürünün FBA’ya uygunluğu. Bazı ürünler içeriği, boyutu ya da taşıma kuralları yüzünden baştan eleniyor.', 'Permission comes first: brand or category restrictions, documents that may be requested, and whether the product is suitable for FBA at all. Some drop out early because of what they contain, their size or shipping rules.'),
      t('Sonra bütün masrafları topluyorum. Alış fiyatı, kur, hazırlık, Amazon deposuna sevkiyat, uygulanabilecek gümrük ve vergiler, platform kesintileri ve iadeler. Oranlar ürüne ve zamana göre değiştiği için her ürünü yeniden hesaplıyorum.', 'Then I add up everything: purchase price, currency conversion, preparation, shipping to Amazon’s facility, any duties and taxes, platform charges and returns. Rates change with the product and over time, so I work each one out afresh.')],
    [t('Hazırlık ve teslimat', 'Prep and delivery'), t('Ürün Amazon’un deposuna nasıl ulaşır?', 'How does it get to Amazon’s facility?'),
      t('Bu yolda ABD ile Kanada arasında bir hazırlık merkezi var. Ürünler burada kontrol ediliyor, gerekiyorsa yeniden paketleniyor, Amazon’un istediği etiketler takılıyor ve koliler gönderi planına göre hazırlanıyor.', 'Between the US and Canada there is a prep centre. Items are checked there, repacked if needed, labelled the way Amazon requires, and boxed according to the shipment plan.'),
      t('Amazon’un kabul ettiği stokta depolama, paketleme ve müşteriye teslimat Amazon’un işi. Hangi ürünü, nereden, kaça alacağım ise tamamen benim kararım ve benim sorumluluğum.', 'Once Amazon accepts the stock, storing it, packing orders and delivering to customers is Amazon’s job. Which product to buy, from where and at what price is entirely my decision and my responsibility.')],
  ];
  return {
    key: 'fba',
    title: t('Amazon FBA: ABD’den Kanada’ya ürün seçimi | İbrahim Sütçü', 'Amazon FBA: choosing US products for Canada | İbrahim Sütçü'),
    description: t('ABD’de bulduğum bir ürünü Amazon Kanada için nasıl değerlendiriyorum? Ürün eşleşmesi, talep, satış izni, toplam maliyet ve hazırlık adımları.', 'How I assess a US product for Amazon Canada: matching the listing, demand, permission to sell, landed cost, preparation and delivery to FBA.'),
    ogTitle: t('ABD’den Kanada’ya ürün seçimi', 'Choosing US products for Canada'), ogArt: step(0, l),
    body: `
<section class="wrap intro">
  <h1>${t('Amazon FBA’de ürün seçimi nasıl işliyor?', 'How I choose products for Amazon&nbsp;FBA')}</h1>
  <div class="intro-text"><p class="big">${t('ABD’deki mağazalarda bulduğum ürünleri, Amazon Kanada’da satmaya değer mi diye inceliyorum. İşin büyük kısmı satın almak değil, elemek.', 'I look at products in US stores and ask whether they are worth selling on Amazon Canada. Most of the work is ruling things out, not buying.')}</p>
  <p>${t('Bu modele Online Arbitrage deniyor: Bir perakendecide uygun fiyata bulunan ürün, talep gördüğü başka bir pazarda satılıyor. Fulfillment by Amazon, yani FBA ise satıcının stoğunu Amazon’un deposuna göndermesi demek. Sipariş geldiğinde ürünü Amazon paketleyip teslim ediyor.', 'The model is called online arbitrage: you find a product at a good price with one retailer and sell it in another market where people want it. Fulfillment by Amazon, or FBA, means the seller sends stock to Amazon’s facility, and Amazon packs and delivers the orders.')}</p>
  <p>${t('Daha önce Amazon Kanada’da FBA deneyimim oldu. Şimdi bu işi yeniden ana odağım yapıyorum. Aşağıda bir ürüne bakarken izlediğim yolu bulacaksınız.', 'I have sold through FBA on Amazon Canada before, and I’m now making it my main focus again. Below is the route I follow when I look at a product.')}</p></div>
</section>
<section class="petrol"><div class="wrap">
  <h2 id="adimlar">${t('Bir ürünün geçtiği dört adım', 'Four steps every product goes through')}</h2>
  <div class="steps" data-steps data-label="${t('Değerlendirme adımları', 'Assessment steps')}" data-next="${t('Sonraki adım', 'Next step')}">
  ${steps.map(([name, q, a, b], i) => `<section class="step" id="${t('adim', 'step')}-${i + 1}" data-name="${name}">
    <div class="step-text"><h3>${name}</h3><p class="q">${q}</p><p>${a}</p><p>${b}</p></div><div class="step-art">${step(i, l)}</div></section>`).join('')}
  </div>
</div></section>
<section class="wrap example">
  <h2>${t('Tekli ürün mü, ikili paket mi?', 'One item or a pack of two?')}</h2>
  <div class="pair"><figure>${pack(1, l)}<figcaption>${t('ABD’deki mağaza: 1&nbsp;adet', 'US store: one mug')}</figcaption></figure><figure>${pack(2, l)}<figcaption>${t('Amazon.ca ilanı: 2’li paket', 'Amazon.ca listing: pack of two')}</figcaption></figure></div>
  <div class="example-text"><p>${t('Diyelim ki mağazada tek satılan bir kupa buldum. Amazon.ca’daki fiyatı ilk bakışta çok daha yüksek. Başlığı dikkatle okuyunca ilanın iki kupalık paket olduğunu görüyorum.', 'Say I find a mug sold singly in a store. On Amazon.ca it looks much more expensive at first. Then I read the title carefully and see that the listing is for two mugs.')}</p>
  <p>${t('Tek kupanın fiyatını iki kupanınkiyle karşılaştırmak baştan yanlış. Üstelik o ilana tek kupa göndermek, müşteriye yanlış ürün göndermek olur. Değerlendirme burada bitiyor.', 'Comparing the price of one with the price of two is wrong from the start. And sending a single mug against that listing would mean sending the customer the wrong product. The assessment ends here.')}</p>
  <p class="note">${t('Bu, yöntemi anlatmak için kurduğum bir örnek. Gerçek bir ürün ya da ilan değil.', 'This is an example I made up to explain the method, not a real product or listing.')}</p></div>
</section>
<section class="end"><div class="wrap"><h2>${t('Aynı alanda mı çalışıyorsunuz?', 'Do you work in this field?')}</h2><div>
  <p class="big">${t('Tedarik, hazırlık ya da sınır ötesi sevkiyat tarafında çalışıyorsanız tanışmak isterim.', 'If you work in sourcing, preparation or cross-border shipping, I’d like to hear from you.')}</p>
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
      `<p>${t('ABD’den ürün bulup FBA ile Amazon Kanada’da satma işine bugünden önce de girdim. Bir ürünün yalnızca ucuz olmasının yetmediğini, doğru ilanla eşleşmesi ve bütün masraflarıyla hesaplanması gerektiğini bu işin içinde gördüm.', 'This isn’t my first time sourcing in the US and selling on Amazon Canada through FBA. Doing it showed me that a low price isn’t enough. The product has to match the right listing, and every cost has to be counted.')}</p>`],
    ['bursa', 'bursa', t('Bursa’ya dönüş', 'Back to Bursa'), t('Türkiye’den, farklı pazarlarla', 'From Türkiye, across markets'),
      `<p>${t('Varşova’dan sonra Bursa’ya döndüm. Yaşadığım şehir değişti ama işim tek bir ülkeye bağlı değil: Ürünü ABD’de arıyor, Kanada’daki pazarı buradan inceliyorum.', 'After Warsaw I moved back to Bursa. The city changed, but my work isn’t tied to one country: I look for products in the US and study the Canadian market from here.')}</p>`],
    ['bugun', 'today', t('Bugün: Amazon FBA', 'Today: Amazon FBA'), t('Ana odağım', 'My main focus'),
      `<p>${t('Çalışma zamanımın merkezinde Amazon FBA var. Ürün araştırıyor, iki pazardaki ilanları karşılaştırıyor, talebi ve toplam maliyeti hesaplıyorum. Çoğu ürün bu soruların birinde eleniyor ve bence işin doğrusu da bu.', 'Amazon FBA is at the centre of my working time. I research products, compare listings in the two marketplaces and work out demand and landed cost. Most products fail one of those questions, which I think is how it should be.')}</p>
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
    ogTitle: t('Varşova’dan Bursa’ya', 'From Warsaw to Bursa'), ogArt: step(3, l),
    body: `
<section class="wrap me ${p.enabled ? '' : 'nophoto'}">
  <h1>${t('Varşova, Bursa ve bugün yaptığım iş', 'Warsaw, Bursa and what I do today')}</h1>
  <p class="big me-a">${t('Merhaba, ben İbrahim. Bugün Bursa’da yaşıyor ve Amazon FBA üzerine çalışıyorum.', 'Hello, I’m İbrahim. I live in Bursa and work on Amazon FBA.')}</p>
  ${img}
  <p class="me-b">${t('Farklı ülkelerde yaşamak ve çalışmak bana aynı soruyu sordurdu: Bir iş neden bu kadar karışık yürüyor ve nasıl daha düzenli olabilir? Ürün araştırırken de yazılım yaparken de bu soruyla ilgileniyorum. Bu sayfada yolculuğumun ana duraklarını anlattım.', 'Living and working across countries left me with one recurring question: why is this so messy, and how could it be more orderly? I’m after the same thing when I research products and when I build software. Here are the main stops so far.')}</p>
</section>
<div class="wrap story">
  <nav class="guide" aria-label="${t('Bölümler', 'Chapters')}" data-guide><ul>${ch.map(([a, b, n]) => `<li><a href="#${t(a, b)}">${n}</a></li>`).join('')}</ul></nav>
  <ol class="chapters">${ch.map(([a, b, n, sub, body]) => `<li id="${t(a, b)}"${a === 'urunler' ? ' class="parallel"' : ''}><h2>${n}</h2><p class="sub">${sub}</p>${body}</li>`).join('')}</ol>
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
    ogTitle: t('Geliştirdiğim altı proje', 'Six projects I’m building'), ogArt: projectArt('widgeboo', l),
    body: `
<section class="wrap intro">
  <h1>${t('Geliştirdiğim altı proje', 'Six projects I’m building')}</h1>
  <div class="intro-text"><p class="big">${t('Asıl işim Amazon FBA. Bunlar ise onun yanında geliştirdiğim yazılımlar. Her birinin gerçekte hangi aşamada olduğunu yanına yazdım.', 'My main work is Amazon FBA. These are the pieces of software I build alongside it, each marked with the stage it has actually reached.')}</p></div>
</section>
<section class="wrap index-page">${index(l, projects.map((p) => p.id), 'h2')}</section>`,
  };
}

/** Projeler arası geçiş. @param {string} id @param {Lang} l */
const onward = (id, l) => {
  const t = pick(l);
  const n = project(project(id).next);
  return `<nav class="wrap onward" aria-label="${t('Diğer projeler', 'Other projects')}"><a class="link back" href="${routes.projects[l]}">${t('Bütün projeler', 'All projects')}</a><a class="nextp" href="${routes[n.id][l]}"><span>${t('Buna da bakabilirsiniz', 'You might also look at')}</span><strong>${n.name}</strong><span>${n.line[l]}</span></a></nav>`;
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
    ogTitle: sale ? t('VizaExpress satışta', 'VizaExpress is for sale') : 'VizaExpress', ogArt: '<img src="/assets/img/vizaexpress/next-step-960.webp" alt="">',
    body: `
<section class="vx"><div class="wrap">
  <div class="vx-head"><div><h1>VizaExpress</h1>${sale ? `<p class="sale">${t('Yazılım projesi satışta', 'VizaExpress is available for acquisition')}</p>` : ''}</div>
  <div><p class="big">${t('Polonya’da oturum izni başvurusu yapan kişiler ve dosyaları yöneten ekipler için belge takibini, eksikleri ve sonraki adımları tek yerde toplayan bir çalışma alanı.', 'A workspace for people applying for a residence permit in Poland and the teams handling their cases. It brings documents, missing items and next steps into one place.')}</p>
  <p class="acts">${f.enabled ? `<button type="button" class="btn light" data-play hidden>${t('Tanıtım filmini izle · 1 dk', 'Watch the film · 1 min')}</button>` : ''}${sale ? `<a class="btn ghost" href="#${t('satin-alma', 'acquisition')}">${t('Satın alma hakkında görüşelim', 'Discuss the acquisition')}</a>` : ''}</p></div></div>
  ${f.enabled ? `<div class="film" data-film="${f.src}">
    <video width="1920" height="1080" playsinline preload="none" aria-label="${t('VizaExpress tanıtım filmi, İngilizce ekran yazıları, müzik', 'VizaExpress film, English on-screen text, music')}" hidden></video>
    <div class="poster"><img src="${f.poster}1280.webp" ${posters} width="1920" height="1080" alt="${t('Filmin kapanış karesi: VizaExpress logosu', 'Closing frame of the film: the VizaExpress logo')}" fetchpriority="high">
    <button type="button" class="play" data-play hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l14 8-14 8z"/></svg><span class="play-t">${t('Filmi oynat', 'Play the film')}</span></button></div>
    <p class="film-err" role="alert" hidden>${t(`Film şu anda açılamadı. Ekran yazılarının tamamı aşağıda. Filmi istemek için bana yazabilirsiniz: ${site.email}`, `The film could not be loaded. All its on-screen text is below, or write to me and ask for it: ${site.email}`)}</p>
    <noscript><p><a href="${f.src}">${t('Tanıtım filmini aç (MP4, 45 MB)', 'Open the film (MP4, 45 MB)')}</a></p></noscript>
  </div>
  <p class="film-note">${t('Film 1 dakika. Ekran yazıları İngilizce, konuşma yok, müzik var. Oynatınca yaklaşık 45 MB’a kadar veri kullanır.', 'One minute. On-screen text in English, music, no speech. Playing it uses up to about 45 MB of data.')}</p>` : ''}
  <details class="transcript"><summary>${t('Filmdeki yazıların tamamı, Türkçe çevirisiyle', 'Everything written on screen in the film')}</summary>
  <table><caption class="sr">${t('Filmdeki ekran yazıları', 'On-screen text of the film')}</caption><thead><tr><th scope="col">${t('Süre', 'Time')}</th>${l === 'tr' ? '<th scope="col">Türkçesi</th>' : ''}<th scope="col">${t('Ekranda yazan', 'On screen')}</th></tr></thead><tbody>
  ${script.map(([at, en, tr]) => `<tr><td>${at}</td>${l === 'tr' ? `<td>${tr}</td>` : ''}<td${l === 'tr' ? ' lang="en"' : ''}>${en}</td></tr>`).join('')}</tbody></table></details>
</div></section>

<section class="wrap vx-story">
  <div class="vx-why"><h2>${t('Belgeler dağınık olunca eksik de görünmüyor', 'When documents are scattered, so are the gaps')}</h2>
  <div><p>${t('Bir oturum izni dosyası pasaport, fotoğraf, adres belgesi, sigorta, sözleşme ve başvuru formundan oluşabiliyor. Taramalar e-postada, sorular sohbette, liste ayrı bir tabloda duruyor. Başvuran sırada ne olduğunu bilmiyor, dosyaya bakan ekip de eksiği geç fark ediyor.', 'A residence permit case can involve a passport, photo, proof of address, insurance, a contract and an application form. The scans sit in email, the questions in a chat, the list in a spreadsheet. The applicant doesn’t know what comes next, and the team notices the gap late.')}</p>
  <p>${t('Bu sorunu Varşova’da yaşarken yakından gördüm. VizaExpress ile dosyanın iki tarafına da aynı bilgiyi göstermek istedim.', 'I saw this up close while living in Warsaw. With VizaExpress I wanted both sides of a case to look at the same information.')}</p></div></div>
  <figure class="shot s1">${still('next-step', t('Başvuru ekranı: ödeme, belgeler ve inceleme adımları, altında sıradaki adım', 'Application screen: payment, documents and review steps, with the next step below'), '(min-width: 900px) 760px, 92vw')}<figcaption><h3>${t('Başvuran tarafı', 'For the applicant')}</h3><p>${t('Başvurunun hangi aşamada olduğu ve şimdi ne yapılması gerektiği aynı ekranda. Her belgenin kendi satırı var.', 'Where the application stands and what to do now, on one screen. Every document has its own line.')}</p></figcaption></figure>
  <figure class="shot s2">${still('checklist', t('Prosedüre özel kontrol listesi. Üstte taslak olduğu ve hukuki tavsiye olmadığı yazıyor', 'A procedure checklist, marked at the top as a draft and not legal advice'), '(min-width: 900px) 760px, 92vw')}<figcaption><h3>${t('Prosedüre göre taslak liste', 'A draft checklist per procedure')}</h3><p>${t('Listeler taslak kural setlerinden, kaynaklarıyla birlikte hazırlanıyor. Bir hukukçu tarafından onaylanmış değiller ve ekranda bu açıkça yazıyor.', 'Lists are put together from draft rule sets and show their sources. No lawyer has approved them, and the screen says so.')}</p></figcaption></figure>
  <figure class="shot s3">${still('outstanding', t('Ekip ekranı: pasaport, fotoğraf ve adres belgesinin durumu, kontrol edilemeyen belgeler işaretli', 'Team screen: state of the passport, photo and proof of address, with unchecked documents flagged'), '(min-width: 900px) 760px, 92vw')}<figcaption><h3>${t('Ekip tarafı', 'For the team')}</h3><p>${t('Dosyaya bakan kişi eksik ve sorunlu belgeleri bir arada görüyor. Otomatik notlar yalnızca yol gösteriyor, kararı insan veriyor.', 'Whoever handles the case sees missing and problematic documents together. Automatic notes only point the way. A person decides.')}</p></figcaption></figure>
  <div class="vx-stage"><h2>${t('Şu anki durumu', 'Where it stands')}</h2><p>${t('Görüntüler ürünün kendi arayüzünden, içindeki kişiler ve veriler ise kurgu. Demo beş arayüz dili gösteriyor: İngilizce, Lehçe, Ukraynaca, Türkçe ve Rusça. VizaExpress resmî bir kurumla bağlantılı değil, hukuki tavsiye ya da izin garantisi vermiyor.', 'The images come from the product’s own interface. The people and data in them are fictional. The demo shows five interface languages: English, Polish, Ukrainian, Turkish and Russian. VizaExpress is not linked to any authority and offers no legal advice or guarantee of a permit.')}</p></div>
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
    h: t('Aynı widget, iki ayrı telefon', 'One widget, two phones'),
    lead: t('Widgeboo’nun fikri basit: İki arkadaşın ana ekranında aynı küçük dünya dursun. Biri hayvana dokununca diğeri bunu kendi ekranında görsün.', 'The idea behind Widgeboo is simple: two friends keep the same little world on their home screens, and when one taps the pet, the other sees it.'),
    body: `<div class="qa three"><section><h2>${t('Bu fikir nereden geliyor?', 'Where the idea comes from')}</h2><p>${t('Yakın olduğumuz herkese her gün mesaj yazmıyoruz. Bir şey yazmadan da “aklımdasın” demenin sevimli bir yolu olabilir mi, bunu merak ettim.', 'We don’t message everyone we care about every day. I wondered whether there could be a playful way to say “thinking of you” without writing anything.')}</p></section>
    <section><h2>${t('Biriyle ne yaparsınız?', 'What would you do with it?')}</h2><p>${t('Bir arkadaşınızı davet edip ortak widget’ı seçersiniz. Hayvanı besler, ona bir top atar ya da küçük bir not bırakırsınız. Uygulamayı açmanız gerekmesin istiyorum.', 'You’d invite a friend and pick a shared widget. Then feed the pet, throw it a ball or leave a short note, ideally without opening an app.')}</p></section>
    <section><h2>${t('Hangi aşamada?', 'What stage is it at?')}</h2><p>${t('Prototip. Etkileşimleri ve widget düzenlerini deniyorum. Uygulama mağazalarında yok, buradaki görsel de ekran görüntüsü değil, fikri anlatan bir çizim.', 'A prototype. I’m trying out interactions and widget layouts. It isn’t in any app store, and the picture here is a drawing of the idea, not a screenshot.')}</p></section></div>` }; },
  'sleeptales-ai': (l) => { const t = pick(l); return {
    desc: t('Yazıya dökülen bir rüyadan sahneleri tutarlı, dikey bir kısa film çıkarma fikri.', 'The idea of turning a written dream into a coherent, vertical short film.'),
    h: t('Rüyayı kısa bir film olarak izlemek', 'Watching a dream as a short film'),
    lead: t('SleepTales AI, sabah birkaç cümleyle yazılan bir rüyayı dikey bir kısa filme dönüştürme fikri. Uzunluk hedefim 40 ile 60 saniye arası.', 'SleepTales AI is the idea of turning a few sentences written in the morning into a vertical short film. The length I’m designing for is 40 to 60 seconds.'),
    body: `<blockquote>${t('“Evin merdivenleri denize iniyordu. Su yükseldi ama korkmadım. Çatının üstünden bir balina geçti.”', '“The stairs in the house led down to the sea. The water rose, but I wasn’t afraid. A whale passed over the roof.”')}<footer>${t('Örnek metin, yukarıdaki çizimler bu üç cümleden', 'Sample text. The drawings above come from these three sentences')}</footer></blockquote>
    <div class="qa two"><section><h2>${t('Zor olan, sahneleri birbirine bağlamak', 'The hard part is linking the scenes')}</h2><p>${t('Tek bir güzel görüntü üretmek yetmiyor. İlk sahnedeki ev, üçüncü sahnede de aynı ev olmalı. Beni bu projeye çeken soru bu: Dağınık bir rüya, kopuk görüntülere dönüşmeden nasıl anlatılır?', 'One beautiful image isn’t enough. The house in the first scene has to be the same house in the third. That’s the question that drew me in: how do you tell a scattered dream without ending up with disconnected pictures?')}</p></section>
    <section><h2>${t('Siz ne yapacaksınız?', 'What you would do')}</h2><p>${t('Tasarladığım akışta rüyanızı yazıyor, önerilen sahne sırasını okuyor ve yanlış anlaşılan yeri düzeltiyorsunuz. Film ancak siz bu taslağı onaylayınca hazırlanacak.', 'In the flow I’m designing, you write the dream, read the suggested order of scenes and correct whatever was misunderstood. Only then would the film be made.')}</p>
    <h2>${t('Nerede duruyor?', 'Where it stands')}</h2><p>${t('Tasarım ve deneme aşamasında. Güvenilir biçimde film üreten bir ürün değil, bu yüzden burada örnek çıktı göstermiyorum.', 'Design and experiments. It isn’t a product that reliably makes films yet, so I’m not showing any sample output here.')}</p></section></div>` }; },
  'app-factory': (l) => { const t = pick(l); return {
    desc: t('Bir uygulama fikrini tanım, inceleme, prototip ve test adımlarından geçiren çalışma düzeni.', 'A working method that takes an app idea through definition, review, prototype and test.'),
    h: t('Fikirden prototipe, sırayı bozmadan', 'From idea to prototype, in the right order'),
    lead: t('App Factory, kendi uygulama fikirlerimi ilerletmek için kurduğum bir çalışma düzeni. Amacı hızlı kod yazmak değil, yanlış fikre erken “hayır” demek.', 'App Factory is a working method I’m building for my own app ideas. The point isn’t to write code quickly. It’s to say no to the wrong idea early.'),
    body: `<ol class="strip"><li><h2>${t('Tanım', 'Definition')}</h2><p>${t('Fikir bir sayfaya iniyor: Kimin sorunu, bugün nasıl çözüyor, ilk sürümde ne olmayacak?', 'The idea is cut down to a page: whose problem is it, how do they solve it today, and what stays out of the first version?')}</p></li>
    <li><h2>${t('İnceleme', 'Review')}</h2><p>${t('Tanım itirazlarla sınanıyor. Cevabı olmayan soru varsa fikir bir adım geri dönüyor.', 'The definition has to stand up to objections. If a question has no answer, the idea goes back a step.')}</p></li>
    <li><h2>${t('Prototip', 'Prototype')}</h2><p>${t('Yalnızca ana akışı gösteren, denenebilir bir sürüm hazırlanıyor.', 'A version you can try, covering only the main flow.')}</p></li>
    <li><h2>${t('Test', 'Test')}</h2><p>${t('Akış baştan sona deneniyor. Çalışmayan yer düzeltilmeden sonraki adıma geçilmiyor.', 'The flow is tried from start to finish. Nothing moves on until what’s broken is fixed.')}</p></li></ol>
    <div class="qa two"><section><h2>${t('Neden başladım?', 'Why I started it')}</h2><p>${t('Aynı anda birkaç proje geliştirince her birinde aynı işleri baştan yapıyordum. Tekrar eden kısmı ortak bir düzene bağlamak istedim.', 'With several projects on the go, I kept redoing the same work in each. I wanted the repetitive part to follow one shared routine.')}</p></section>
    <section><h2>${t('Bugün ne var, ne yok?', 'What exists today, and what doesn’t')}</h2><p>${t('Tanımdan teste kadar olan adımlar için araçlar geliştiriyorum. Kendi kendine yayın yapan bir sistem yok, bu uzun vadeli bir hedef. Çizimde o adımın kesik çizgili olması bu yüzden.', 'I’m developing tools for the steps from definition to test. There is no system that publishes by itself. That’s a long-term aim, which is why the last step in the drawing is dashed.')}</p></section></div>` }; },
  sentinel: (l) => { const t = pick(l); return {
    desc: t('Arama kurtarma için alan tarama planlarını ve görsel tespiti simülasyonda inceleyen araştırma.', 'Research into search-and-rescue coverage planning and visual detection, in simulation.'),
    h: t('Geniş bir alan en iyi nasıl taranır?', 'What’s the best way to search a large area?'),
    lead: t('Sentinel, arama kurtarma için yürüttüğüm bir araştırma projesi. Birden fazla hava aracının bir alanı nasıl paylaşabileceğini simülasyonda inceliyorum.', 'Sentinel is a research project on search and rescue. In simulation, I look at how several aircraft could divide an area between them.'),
    body: `<div class="qa rows"><section><h2>${t('Çıkış noktası', 'Starting point')}</h2><p>${t('Aramada zaman çok değerli. Aynı yere iki kez bakmak da bir köşeyi atlamak da zaman kaybettiriyor. Planın bu kaybı ne kadar azaltabileceğini anlamak istedim.', 'Time matters in a search. Looking twice in one place costs time, and so does missing a corner. I wanted to understand how much a better plan could save.')}</p></section>
    <section><h2>${t('Simülasyonda ne deneniyor?', 'What I try in simulation')}</h2><p>${t('Alanı çizip rotaları karşılaştırmak, taranan yeri işaretlemek ve görüntüde insan olabilecek bir noktayı incelemeye ayırmak. Son kararı her zaman bir insanın vermesi gerektiğini düşünüyorum.', 'Drawing an area, comparing routes, marking what has been covered, and flagging a point in an image that might be a person. I believe the final call should always be a human one.')}</p></section>
    <section><h2>${t('Sınırları', 'Its limits')}</h2><p>${t('Araştırma ve simülasyon aşamasında. Sahada çalışan bir filo yok, gerçek bir aramada denenmedi. Buradaki çizim de temsili.', 'It is at the research and simulation stage. There is no fleet in the field and it hasn’t been tried in a real search. The drawing here is illustrative too.')}</p></section></div>` }; },
  sutcy: (l) => { const t = pick(l); return {
    desc: t('Algoritmik alım satım fikirlerini geçmiş veri üzerinde sınamak için bir araştırma ortamı.', 'A research environment for testing algorithmic trading ideas on historical data.'),
    h: t('Bir fikir geçmiş veride ayakta kalıyor mu?', 'Does an idea survive historical data?'),
    lead: t('SUTCY, algoritmik alım satım fikirlerini denediğim bir araştırma ortamı. İlgilendiğim şey tahmin yapmak değil, bir kuralın neden işe yaramadığını anlamak.', 'SUTCY is a research environment where I try out algorithmic trading ideas. What interests me isn’t prediction, but finding out why a rule doesn’t work.'),
    body: `<div class="qa two"><section><h2>${t('Neden pencereleri kaydırıyorum?', 'Why the windows move')}</h2><p>${t('Bir kuralı bütün geçmişe bakarak kurarsanız, o geçmişte iyi görünmesi şaşırtıcı olmaz. Bu yüzden kural bir dönemde kuruluyor, hiç görmediği bir sonraki dönemde sınanıyor. Sonra pencere kayıyor ve aynı iş tekrarlanıyor.', 'If you build a rule by looking at all of the past, it’s no surprise that it looks good there. So the rule is built on one period and tested on the next, which it has never seen. Then the window moves and the same thing happens again.')}</p></section>
    <section><h2>${t('Ortamda sorulan sorular', 'Questions it helps ask')}</h2><ul><li>${t('İşlem masrafı eklenince fikir hâlâ anlamlı mı?', 'Does the idea still make sense with trading costs included?')}</li><li>${t('Sonuç tek bir döneme mi bağlı?', 'Does the result hang on a single period?')}</li><li>${t('Küçük bir ayar değişince her şey bozuluyor mu?', 'Does everything fall apart when one setting changes a little?')}</li></ul></section></div>
    <div class="limits"><h2>${t('Ne değil?', 'What it isn’t')}</h2><p>${t('Araştırma ortamı olarak geliştiriliyor. Bu sayfa al sat sinyali, yatırım tavsiyesi ya da getiri vaadi içermiyor. Geçmiş veride çalışan bir fikrin gelecekte de çalışacağını söylemiyorum.', 'It is being developed as a research environment. Nothing here is a buy or sell signal, investment advice or a promise of returns. I’m not saying that an idea that worked on past data will work in future.')}</p></div>` }; },
};

/** @param {string} id @param {Lang} l @returns {Page} */
function detail(id, l) {
  const t = pick(l);
  const p = project(id);
  const d = details[id](l);
  return {
    key: id, cls: `p-${id}`,
    title: `${p.name}: ${d.h} | İbrahim Sütçü`, description: d.desc, ogTitle: p.name, ogArt: projectArt(id, l),
    body: `
<section class="ph"><div class="wrap"><div class="ph-text"><p class="pname">${p.name} <span class="badge">${p.stage[l]}</span></p><h1>${d.h}</h1><p class="big">${d.lead}</p></div><div class="ph-art">${projectArt(id, l)}</div></div></section>
<div class="wrap pbody">${d.body}<p class="ask">${t('Bu proje hakkında konuşmak isterseniz:', 'If you’d like to talk about this project:')} <a href="${mailto('projects', l)}">${site.email}</a></p></div>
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
    ogTitle: t('Bana yazın', 'Write to me'), ogArt: hero(l),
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
