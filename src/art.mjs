// @ts-check
/** Özgün çizimler. Hepsi satır içi SVG; renkler CSS değişkenlerinden gelir. */
/** @typedef {import('./site.mjs').Lang} Lang */

/** @param {Lang} l @returns {(tr:string,en:string)=>string} */
const pick = (l) => (tr, en) => (l === 'tr' ? tr : en);

/** @param {string} box @param {string} label @param {string} body @param {string} [cls] */
const svg = (box, label, body, cls = '') =>
  `<svg class="art ${cls}" viewBox="${box}" role="img" aria-label="${label}">${body}</svg>`;

/** @param {number} x @param {number} y */
const tick = (x, y) => `<path class="ln petrol" d="M${x} ${y}l7 8 14-17"/>`;

/** Açılış çizimi: ürün notu, hazırlık, Kanada'ya giden koli. @param {Lang} l */
export function hero(l) {
  const t = pick(l);
  return svg('0 0 640 690', t(
    'Çizim: ABD’de bulunan ürün için tutulan bir değerlendirme notu, hazırlık adımı ve Kanada’daki Amazon deposuna giden koli.',
    'Drawing: an assessment note for a product found in the US, the preparation step, and a carton bound for Amazon’s fulfillment centre in Canada.',
  ), `
  <g transform="rotate(-3 270 240)">
    <path class="shade" d="M72 48h364l54 54v372H72z"/>
    <path class="sheet" d="M58 32h364l54 54v372H58z"/>
    <path class="fold" d="M422 32v54h54z"/>
    <text class="h" x="90" y="84">${t('Ürün notu', 'Product note')}</text>
    <path class="ln faint" d="M90 108h300"/>
    <g class="ln ink" transform="translate(92 136)">
      <path d="M34 0h44v18H34zM28 18h56c14 10 18 20 18 34v82a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12V52c0-14 4-24 18-34z"/>
      <path d="M10 66h92M10 112h92"/>
    </g>
    <path class="ln accent thin" d="M206 148v136M200 148h12M200 284h12"/>
    <text class="a" x="224" y="166">${t('Aynı model', 'Same model')}</text>${tick(400, 158)}
    <text class="a" x="224" y="222">${t('Aynı varyant', 'Same variant')}</text>${tick(400, 214)}
    <text class="a" x="224" y="278">${t('Paket adedi', 'Pack size')}</text>${tick(400, 270)}
    <path class="ln faint" d="M90 318h354"/>
    <text class="a" x="90" y="358">${t('Satışa uygun mu?', 'Allowed to sell?')}</text>${tick(400, 350)}
    <text class="a" x="90" y="408">${t('Toplam maliyet', 'Landed cost')}</text>
    <ellipse class="ln accent" cx="172" cy="400" rx="108" ry="28" transform="rotate(-2 172 400)"/>
    <text class="a accent-t" x="296" y="409">${t('her şey dahil', 'all included')}</text>
  </g>
  <g>
    <path class="k-shade" d="M392 596l116 48 128-56v14l-128 56-116-48z"/>
    <path class="k1" d="M392 456l116 44v144l-116-48z"/>
    <path class="k2" d="M508 500l118-50v138l-118 56z"/>
    <path class="k3" d="M392 456l116-44 118 38-118 50z"/>
    <path class="tape" d="M446 435.500l118 40.500-20 8.500-118-41.500zM544 484.500l20-8.500v40l-20 9z"/>
  </g>
  <path class="route" pathLength="1" d="M66 480C50 560 84 590 150 590H258c60 0 70-40 134-52"/>
  <circle class="stop" cx="66" cy="480" r="9"/><circle class="stop" cx="204" cy="590" r="9"/><circle class="stop" cx="392" cy="538" r="9"/>
  <text class="s" x="88" y="546">${t('ABD', 'US')}</text>
  <text class="s" x="204" y="634" text-anchor="middle">${t('Hazırlık', 'Prep')}</text>
  <text class="s" x="508" y="682" text-anchor="middle">${t('Kanada, FBA', 'Canada, FBA')}</text>`, 'art-hero');
}

/** FBA adımları için aynı kâğıdın dört hâli. @param {number} n @param {Lang} l */
export function step(n, l) {
  const t = pick(l);
  const base = '<path class="shade" d="M34 32h430l42 42v440H34z"/><path class="sheet" d="M22 20h430l42 42v440H22z"/><path class="fold" d="M452 20v42h42z"/>';
  const bottle = (/** @type {number} */ x, /** @type {number} */ y) => `<path class="ln ink" d="M${x} ${y}h22v12h-22zM${x - 8} ${y + 12}h38c8 6 10 12 10 20v52a8 8 0 0 1-8 8h-42a8 8 0 0 1-8-8v-52c0-8 2-14 10-20zM${x - 18} ${y + 46}h58"/>`;
  const col = (/** @type {number} */ x, /** @type {string} */ name, /** @type {string} */ pack) => `
    <text class="h2" x="${x}" y="84">${name}</text><path class="ln ink" d="M${x} 100h190"/>
    <text class="n" x="${x}" y="272">${t('Model', 'Model')}</text><text class="a" x="${x + 190}" y="272" text-anchor="end">A</text>
    <path class="ln faint" d="M${x} 290h190"/>
    <text class="n" x="${x}" y="324">${t('Renk', 'Colour')}</text><text class="a" x="${x + 190}" y="324" text-anchor="end">${t('Gri', 'Grey')}</text>
    <path class="ln faint" d="M${x} 342h190"/>
    <text class="n" x="${x}" y="376">${t('Paket', 'Pack')}</text><text class="a" x="${x + 190}" y="376" text-anchor="end">${pack}</text>`;
  const bodies = [
    [t('Çizim: iki pazardaki ilanın karşılaştırılması. Model ve renk aynı, paket adedi farklı.', 'Drawing: two listings compared. Model and colour match, the pack size does not.'),
      `${col(48, 'Amazon.com', t('1 adet', 'Single'))}${col(278, 'Amazon.ca', t('2 adet', 'Two'))}
      ${bottle(132, 130)}${bottle(330, 130)}${bottle(400, 130)}
      <ellipse class="ln accent" cx="434" cy="369" rx="46" ry="25"/>
      <path class="ln accent" d="M428 396c-10 34-40 44-74 46"/>
      <text class="a accent-t" x="342" y="450" text-anchor="end">${t('Aynı ürün değil', 'Not the same product')}</text>`],
    [t('Çizim: fiyat geçmişine bakarken sorduğum sorular. Çizgi şematiktir, gerçek veri değildir.', 'Drawing: the questions I ask of a price history. The line is schematic, not real data.'),
      `<text class="h2" x="48" y="84">${t('Fiyat geçmişi', 'Price history')}</text>
      <path class="ln faint" d="M48 390h420M48 300h420M48 210h420"/>
      <path class="ln petrol thick" d="M48 226h72v-22h66v30h48v104h34V226h64v14h54v44h82"/>
      <ellipse class="ln accent" cx="251" cy="322" rx="38" ry="40"/>
      <path class="ln accent" d="M251 280V150"/><text class="a accent-t" x="251" y="138" text-anchor="middle">${t('Kısa süreli mi?', 'Just a brief dip?')}</text>
      <path class="ln accent" d="M428 292v66"/><text class="a accent-t" x="468" y="382" text-anchor="end">${t('Yeni satıcı mı?', 'New sellers?')}</text>
      <text class="n" x="48" y="430">${t('Geçmiş', 'Past')}</text><text class="n" x="468" y="430" text-anchor="end">${t('Bugün', 'Today')}</text>
      <text class="n" x="48" y="474">${t('Şematik çizim, gerçek veri değil', 'Schematic, not real data')}</text>`],
    [t('Çizim: toplam maliyeti oluşturan yedi kalem alt alta. Oran ya da tutar göstermez.', 'Drawing: seven items that make up the landed cost. No rates or amounts are shown.'),
      `<text class="h2" x="48" y="84">${t('Toplam maliyet', 'Landed cost')}</text>
      ${[t('Alış fiyatı', 'Purchase'), t('Kur çevrimi', 'Currency conversion'), t('Hazırlık', 'Preparation'), t('Depoya sevkiyat', 'Inbound shipping'), t('Gümrük ve vergiler', 'Duties and taxes'), t('Platform kesintileri', 'Platform charges'), t('İadeler', 'Returns')]
        .map((x, i) => `<rect class="${i % 2 ? 'bar2' : 'bar'}" x="48" y="${108 + i * 44}" width="296" height="40"/><text class="a ${i % 2 ? '' : 'inv'}" x="64" y="${135 + i * 44}">${x}</text>`).join('')}
      <path class="ln accent" d="M364 108h18v304h-18M382 260h16"/>
      <text class="a accent-t" x="406" y="254">${t('hepsi', 'all')}</text><text class="a accent-t" x="406" y="280">${t('birlikte', 'of it')}</text>
      <text class="n" x="48" y="464">${t('Eşit şeritler, oran göstermez', 'Equal bands, not proportions')}</text>`],
    [t('Çizim: ürünün ABD’den hazırlık merkezine, oradan Kanada’daki Amazon deposuna giden yolu.', 'Drawing: the path from the US to a prep centre and on to Amazon’s facility in Canada.'),
      `<path class="ln accent thick" d="M76 88v330"/>
      ${[[t('ABD’den alış', 'Bought in the US'), t('Fiş ve ürün kontrolü', 'Receipt and item check')], [t('Hazırlık merkezi', 'Prep centre'), t('Paketleme, etiketleme', 'Packing, labelling')], [t('Kanada’ya sevkiyat', 'Inbound to Canada'), t('Koli ve gönderi planı', 'Carton and shipment plan')], [t('Amazon deposu', 'Amazon facility'), t('Depolama ve teslimat', 'Storage and delivery')]]
        .map(([a, b], i) => `<circle class="stop ${i === 3 ? 'last' : ''}" cx="76" cy="${88 + i * 110}" r="11"/><text class="h2" x="110" y="${90 + i * 110}">${a}</text><text class="n" x="110" y="${122 + i * 110}">${b}</text>`).join('')}
      <path class="ln faint" d="M110 372h350" stroke-dasharray="6 7"/>
      <text class="n accent-t" x="110" y="484">${t('Son durakta iş Amazon’a geçiyor', 'From here on, Amazon takes over')}</text>`],
  ];
  const [label, body] = bodies[n];
  return svg('0 0 520 530', label, base + body, 'art-step');
}

/** Tekli mi, ikili mi? @param {number} count @param {Lang} l */
export function pack(count, l) {
  const t = pick(l);
  const cup = (/** @type {number} */ x) => `<path class="ln ink" d="M${x} 60h96v96a18 18 0 0 1-18 18h-60a18 18 0 0 1-18-18zM${x + 96} 82h16a16 16 0 0 1 16 16v16a16 16 0 0 1-16 16h-16M${x} 96h96"/>`;
  return svg('0 0 400 220', count === 1 ? t('Çizim: tek kupa', 'Drawing: one mug') : t('Çizim: iki kupalık paket', 'Drawing: a pack of two mugs'),
    count === 1 ? cup(142) : `${cup(62)}${cup(216)}<path class="ln accent" d="M44 188v10h316v-10"/>`, 'art-pack');
}

/** Proje görselleri (4:3). @param {string} id @param {Lang} l */
export function projectArt(id, l) {
  const t = pick(l);
  const box = '0 0 640 480';
  switch (id) {
    case 'widgeboo': {
      const pet = (/** @type {string} */ c, /** @type {number} */ d) => `<path fill="${c}" d="M-58 58c-10-70 10-112 58-112s68 42 58 112z"/><path fill="${c}" d="M-46-30l-6-44 34 24zM46-30l6-44-34 24z"/><circle cx="${-18 + d}" cy="-6" r="6" fill="#172326"/><circle cx="${18 + d}" cy="-6" r="6" fill="#172326"/><path d="M${-8 + d} 14q8 8 16 0" fill="none" stroke="#172326" stroke-width="4" stroke-linecap="round"/>`;
      return svg(box, t('Çizim: iki telefondaki eş widget’lar. Hayvanlar birbirine top atıyor.', 'Drawing: matching widgets on two phones. The pets toss a ball to each other.'), `
      <rect width="640" height="480" fill="#F2C5AE"/>
      <g transform="rotate(-5 190 250)"><rect x="66" y="122" width="244" height="244" rx="52" fill="#fff"/><g transform="translate(184 262)">${pet('#2F7F76', 8)}</g><path d="M66 320h244v-6 0a0 0 0 0 1 0 0v0a52 52 0 0 1-52 52H118a52 52 0 0 1-52-46z" fill="#F6E3B4"/></g>
      <g transform="rotate(5 450 230)"><rect x="330" y="102" width="244" height="244" rx="52" fill="#fff"/><g transform="translate(456 242)">${pet('#D8683F', -8)}</g><path d="M330 300h244a52 52 0 0 1-52 46H382a52 52 0 0 1-52-46z" fill="#F6E3B4"/></g>
      <path d="M206 150C260 52 376 46 428 120" fill="none" stroke="#172326" stroke-width="3" stroke-dasharray="2 11" stroke-linecap="round"/><circle cx="318" cy="72" r="17" fill="#B84622"/>
      <text class="a" x="188" y="430" text-anchor="middle">${t('Sende', 'Yours')}</text><text class="a" x="452" y="430" text-anchor="middle">${t('Arkadaşında', 'Your friend’s')}</text>`);
    }
    case 'sleeptales-ai': return svg(box, t('Çizim: birbirine bağlanan üç dikey sahne. Merdiven denize iner, su yükselir, balina evin üstünden geçer.', 'Drawing: three linked vertical scenes. A staircase meets the sea, the water rises, a whale passes over the house.'), `
      <rect width="640" height="480" fill="#23264A"/>
      <g><rect x="40" y="60" width="170" height="302" rx="10" fill="#3B4078"/><circle cx="160" cy="110" r="22" fill="#F4E3B2"/>
        <path d="M40 200h40v28h34v28h34v28h34v28h28v50H40z" fill="#E9DFC9"/><path d="M40 326q21-14 42 0t42 0 42 0 44 0v26a10 10 0 0 1-10 10H50a10 10 0 0 1-10-10z" fill="#4E8FA6"/></g>
      <g><rect x="235" y="60" width="170" height="302" rx="10" fill="#4A4F8C"/><path d="M284 236l46-40 46 40v66h-92z" fill="#E9DFC9"/><rect x="318" y="250" width="24" height="26" fill="#F4C76B"/>
        <path d="M235 272q21-14 42 0t42 0 42 0 44 0v80a10 10 0 0 1-10 10H245a10 10 0 0 1-10-10z" fill="#4E8FA6"/></g>
      <g><rect x="430" y="60" width="170" height="302" rx="10" fill="#2F6C86"/><path d="M448 168c26-42 92-46 116-8 8-2 16-10 18-20 8 14 4 34-14 40-28 34-96 32-120-12z" fill="#16314A"/><circle cx="474" cy="164" r="4" fill="#fff"/>
        <path d="M486 318l30-26 30 26v44h-60z" fill="#E9DFC9"/><rect x="509" y="326" width="14" height="16" fill="#F4C76B"/></g>
      <path d="M210 338h25M405 300h25" stroke="#F4C76B" stroke-width="5"/>
      <g fill="#fff"><text class="a w" x="40" y="404">${t('Merdiven', 'Stairs')}</text><text class="a w" x="235" y="404">${t('Su yükselir', 'Water rises')}</text><text class="a w" x="430" y="404">${t('Balina', 'Whale')}</text></g>
      <text class="n w" x="40" y="440">${t('Örnek storyboard çizimi', 'Illustrative storyboard')}</text>`);
    case 'app-factory': {
      const names = [t('Fikir', 'Idea'), t('Tanım', 'Definition'), t('İnceleme', 'Review'), t('Prototip', 'Prototype'), t('Test', 'Test'), t('Yayın', 'Release')];
      return svg(box, t('Çizim: fikirden teste giden beş adım. İncelemeden tanıma geri dönülebilir. Yayın adımı kesik çizgili, yani uzun vadeli hedef.', 'Drawing: five steps from idea to test. Review can send work back to definition. Release is dashed: a long-term aim.'), `
      <rect width="640" height="480" fill="#D9DED2"/>
      ${names.map((n, i) => {
        const x = 40 + (i % 3) * 196, y = i < 3 ? 78 : 276;
        return `<g><rect x="${x}" y="${y}" width="168" height="118" ${i === 5 ? 'fill="none" stroke="#172326" stroke-width="2.500" stroke-dasharray="8 8"' : 'fill="#FBFAF6"'}/>
        ${i === 5 ? '' : [`<path class="ln ink" d="M${x + 18} ${y + 28}h70M${x + 18} ${y + 46}h40"/>`, `<path class="ln ink" d="M${x + 18} ${y + 22}h12v12h-12zM${x + 42} ${y + 28}h70M${x + 18} ${y + 46}h12v12h-12zM${x + 42} ${y + 52}h50"/>`, `<path class="ln petrol" d="M${x + 20} ${y + 38}l12 14 24-30"/>`, `<rect class="ln ink" x="${x + 18}" y="${y + 18}" width="28" height="44" rx="5"/><path class="ln ink" d="M${x + 60} ${y + 28}h52M${x + 60} ${y + 46}h30"/>`, `<circle class="ln petrol" cx="${x + 38}" cy="${y + 38}" r="17"/><path class="ln petrol" d="M${x + 51} ${y + 51}l16 14"/>`][i]}
        <text class="a" x="${x + 18}" y="${y + 98}">${n}</text></g>`;
      }).join('')}
      <path class="ln accent" d="M208 137h28M404 137h28M208 335h28"/><path class="ln accent" d="M404 335h28" stroke-dasharray="5 6"/>
      <path class="ln accent" d="M516 196v40H124v40"/>
      <path class="ln accent" d="M516 78V46H320v32M313 68l7 10 8-10"/><text class="n accent-t" x="418" y="36" text-anchor="middle">${t('geri dönebilir', 'can go back')}</text>
      <text class="n" x="516" y="430" text-anchor="middle">${t('uzun vadeli', 'long term')}</text>`);
    }
    case 'sentinel': return svg(box, t('Çizim: arama alanı, paralel tarama rotası ve kontrol edilecek bir nokta. Simülasyon fikrini anlatır.', 'Drawing: a search area, a parallel sweep route and a point to check. It illustrates the simulation idea.'), `
      <rect width="640" height="480" fill="#4C5C46"/>
      <g fill="none" stroke="#6E7F65" stroke-width="2"><path d="M-10 120q120-70 250-20t230-30 190 20M-10 190q130-80 260-20t220-40 190 30M-10 400q160-70 300-20t360-30M-10 450q170-60 300-14t360-26"/><path d="M400 250q60-50 120-10t10 90-130 10 0-90zM432 268q34-26 70-4t4 48-76 6 2-50z"/></g>
      <path d="M96 96l420-34 52 300-430 44z" fill="#F6F4EE" fill-opacity=".1" stroke="#F6F4EE" stroke-width="3" stroke-dasharray="10 8"/>
      <path d="M128 372l-22-250 62-5 26 248 62-6-26-247 62-5 28 246 62-7-28-244 62-5 32 241 62-7-36-240" fill="none" stroke="#F1D9A0" stroke-width="4" stroke-linejoin="round"/>
      <path d="M430 86l30 236" fill="none" stroke="#4C5C46" stroke-width="0"/>
      <circle cx="458" cy="252" r="34" fill="none" stroke="#FF8A5C" stroke-width="5"/><circle cx="458" cy="252" r="7" fill="#FF8A5C"/>
      <rect x="404" y="164" width="208" height="42" fill="#172326"/><text class="a w" x="420" y="193">${t('Kontrol edilecek', 'Needs a check')}</text>
      <text class="n w" x="40" y="450">${t('Temsili arama alanı, saha verisi değil', 'Illustrative area, not field data')}</text>`);
    case 'sutcy': return svg(box, t('Çizim: geçmiş verinin kaydırılan pencerelerle bölünmesi. Her satırda önce kurma, sonra hiç görülmemiş dönemde sınama var.', 'Drawing: historical data split into rolling windows. Each row builds on one period and tests on the next, unseen one.'), `
      <rect width="640" height="480" fill="#E5D9BC"/>
      <text class="h2" x="48" y="78">${t('Geçmiş veri', 'Historical data')}</text>
      <path class="ln ink" d="M48 100h544M48 92v16M592 92v16"/>
      ${[0, 1, 2, 3].map((i) => `<rect x="${48 + i * 84}" y="${138 + i * 62}" width="204" height="42" fill="#124943"/><rect x="${256 + i * 84}" y="${138 + i * 62}" width="84" height="42" fill="#B84622"/>`).join('')}
      <text class="a w" x="64" y="167">${t('Kuralı kur', 'Build the rule')}</text><text class="a w" x="270" y="167">${t('Sına', 'Test')}</text>
      <path class="ln ink" d="M48 402h544" stroke-dasharray="4 8"/>
      <text class="n" x="48" y="440">${t('Yöntem çizimi, sonuç ya da getiri değil', 'Method drawing, no results or returns')}</text>`);
    default: throw new Error(`Çizim yok: ${id}`);
  }
}
