/* Bouwt de golf- en hockeysite uit één sjabloon. Het merk wordt bepaald door data-brand op <body>. */
(function () {
  const PRICES = { single: 24.95, triple: 64.95, full: 119.95 };

  const BRANDS = {
    golf: {
      name: 'The 19th Hole', sport: 'Golf', home: 'Golf goods',
      accent: '#d9c48a', accentInk: '#0a0c0f',
      label: ['THE 19TH HOLE', 'A PART OF THE GAME'],
      h1: ['A part of', 'the game.'],
      lead: 'Premium handdoeken voor op de green en in de clubhouse. 40 × 60 cm, 450 g/m² katoen en een magnetisch ophangsysteem dat aan elke golftas blijft hangen.',
      stats: [['450', 'g/m² katoen'], ['40×60', 'centimeter'], ['6', 'kleuren']],
      heroImg: 'golf-hero',
      towelAR: '600 / 1088', // verhouding van de handdoekfoto's (golf-t-*)
      marquee: ['A part of the game', 'Golf', '450 g/m²', '100% katoen', 'Magnetisch'],
      colors: [
        { id: 'green', name: 'Club Green', sub: 'Classic & Timeless', bg: '#1f3b2c', fg: '#e8e3d2', img: 'golf-t-green' },
        { id: 'navy',  name: 'Deep Navy',  sub: 'Sporty & Elegant',   bg: '#1b2b4a', fg: '#f2f0ea', img: 'golf-t-navy' },
        { id: 'sand',  name: 'Sand',       sub: 'Natural & Refined',  bg: '#d8c7a2', fg: '#2a2620', img: 'golf-t-sand' },
        { id: 'grey',  name: 'Stone Grey', sub: 'Modern & Versatile', bg: '#8f9399', fg: '#17191c', img: 'golf-t-grey' },
        { id: 'white', name: 'Pure White', sub: 'Clean & Stylish',    bg: '#efeeea', fg: '#17191c', img: 'golf-t-white' },
        { id: 'sky',   name: 'Sky',        sub: 'Fresh & Distinctive', bg: '#9cc3e6', fg: '#0f1d2e', img: 'golf-t-sky' },
      ],
      collectionTitle: ['Zes kleuren.', 'Eén ronde.'],
      collectionText: 'Van Club Green tot Sky: elke kleur heeft dezelfde premium velours kwaliteit en hetzelfde magnetische ophangsysteem.',
      banner: { img: 'golf-pack', kicker: 'Verpakking & cadeau', title: ['Good rounds.', 'Better company.'], text: 'Plastic-free verpakt. Het perfecte cadeau voor de clubkampioen, de nieuwe golfer of jezelf.' },
      sportCards: [
        { cls: 'a', style: '--sa:#1f3b2c;--sb:#2d5a42', kicker: 'Golf', title: ['Great rounds', "don't end"], text: 'Van de eerste slag tot de 19e hole. Van Club Green tot Sky: jouw handdoek is er klaar voor, op de green en daarna.' },
        { cls: 'b', style: '--sc:#7a6a3a;--sb:#a08c52', kicker: 'Clubhouse', title: ['Good rounds.', 'Better company.'], text: 'Na de ronde is er altijd ruimte voor een borrel. Compact, absorberend en klaar voor de volgende ronde.' },
      ],
      features: [
        ['Zeer absorberend', '450 g/m² premium katoen'],
        ['Zachte velours voorkant', 'Absorberende achterzijde'],
        ['Krachtige magneet', 'Voor je golftas'],
        ['Compact formaat', 'Past in je golftas'],
        ['OEKO-TEX® gecertificeerd', 'Duurzame productie (EU)'],
      ],
      hang: {
        kicker: 'Magnetisch ophangsysteem', title: ['Strong.', 'Simple.', 'Elegant.'],
        text: 'Eén klik aan de golftas en je handdoek hangt waar hij hoort. Geen haakjes, geen gedoe.',
        img: 'golf-hang',
        items: [
          ['Holds strong', 'Krachtige magneet voor de golftas en de cart.'],
          ['Always with you', 'Op de baan en in de clubhouse binnen handbereik.'],
          ['Premium cotton', 'Geïntegreerd in de handdoek. Robuust en stijlvol.'],
        ],
      },
      gallery: {
        kicker: 'In de praktijk', title: ['Gemaakt voor', 'de green.'], text: 'Details die je pas ziet als je ze vasthoudt.',
        tiles: [
          ['golf-hero', 'On course', 'Always with you'],
          ['golf-magnet', 'Magnetic system', 'Strong. Simple. Elegant.'],
          ['golf-label', 'Premium label', 'Subtle. Distinctive.'],
          ['golf-cotton', 'Premium cotton', 'Soft velour front. Absorbent terry back.'],
          ['golf-icon', 'Iconic detail', 'Recognisable on every course.'],
          ['golf-bag', 'Always with you', 'On the course and in the clubhouse.'],
        ],
      },
      // Detailfoto's op originele resolutie: [bestand, titel, ondertitel, alt]
      details: {
        kicker: 'Details', title: ['More than', 'a towel.'],
        text: 'Details die je pas ziet als je ze vasthoudt. Magneet, carabiner en label: elk onderdeel is gemaakt voor de baan.',
        heroBg: 'rgb(233,228,222)',
        hero: ['golf-detail-hero', 'The 19th Hole', "Great rounds don't end on the green.", 'The 19th Hole golfhanddoek met magneet en carabiner'],
        mid: [
          ['golf-detail-magnet', 'Magnetic system', 'Strong. Simple. Elegant.', 'Magneet met vlag-icoon'],
          ['golf-detail-label', 'Premium label', 'Subtle. Distinctive. Built to last.', 'Premium label The 19th Hole, a part of the game'],
          ['golf-detail-soft', 'Soft &amp; absorbent', 'Premium cotton 450 g/m². Velour front, terry back.', 'Vlag-icoon in zachte badstof'],
        ],
        side: ['golf-detail-carabiner', 'Carabiner for your bag', 'Practical. Robust. Always with you.', 'Carabiner met vlag-icoon voor je golftas'],
        specs: [
          ['Highly absorbent', '450 g/m²'],
          ['Premium cotton', 'Velour front, terry back'],
          ['Magnetic system', 'Strong &amp; secure'],
          ['Carabiner for your bag', 'Always with you'],
          ['OEKO-TEX® certified', 'A better tomorrow'],
        ],
      },
      editions: {
        kicker: 'Editions', title: ['Sand.', 'Grey. Sky.'], text: 'Elke kleur, dezelfde performance. Kies de edition die bij jouw spel past.',
        tiles: [
          ['golf-t-sand', 'Sand edition', 'Natural & refined'],
          ['golf-t-grey', 'Stone grey edition', 'Modern & versatile'],
          ['golf-t-sky', 'Sky edition', 'Fresh & distinctive'],
        ],
      },
    },

    hockey: {
      name: 'The Fifth Quarter', sport: 'Hockey', home: 'Hockey goods',
      accent: '#8fc3ff', accentInk: '#0a0c0f',
      label: ['THE FIFTH QUARTER', 'A PART OF THE GAME'],
      h1: ['A part of', 'the game.'],
      lead: 'Premium handdoeken voor de hockeyclub. 40 × 60 cm, 450 g/m² katoen en een magnetisch ophangsysteem dat aan elke hockeytas blijft hangen.',
      stats: [['450', 'g/m² katoen'], ['40×60', 'centimeter'], ['6', 'kleuren']],
      heroImg: 'hockey-hero',
      towelAR: '600 / 1058', // verhouding van de handdoekfoto's (hockey-t-*)
      marquee: ['A part of the game', 'Hockey', '450 g/m²', '100% katoen', 'Magnetisch'],
      colors: [
        { id: 'navy',  name: 'Club Navy',   sub: 'Classic & Timeless',  bg: '#17264a', fg: '#f2f0ea', img: 'hockey-t-navy' },
        { id: 'black', name: 'Night Match', sub: 'Bold & Modern',       bg: '#16181d', fg: '#e9e9ea', img: 'hockey-t-black' },
        { id: 'rose',  name: 'Rose',        sub: 'Stylish & Energetic', bg: '#e6a0b4', fg: '#4a1424', img: 'hockey-t-rose' },
        { id: 'sky',   name: 'Sky',         sub: 'Fresh & Modern',      bg: '#9cc6ec', fg: '#0f1d2e', img: 'hockey-t-sky' },
        { id: 'white', name: 'White',       sub: 'Clean & Refined',     bg: '#efeeea', fg: '#17191c', img: 'hockey-t-white' },
        { id: 'clay',  name: 'Clay',        sub: 'Warm & Distinctive',  bg: '#b4532f', fg: '#f6e6cf', img: 'hockey-t-clay' },
      ],
      collectionTitle: ['Zes kleuren.', 'Één team.'],
      collectionText: 'Van Club Navy tot Clay: dezelfde premium velours kwaliteit en hetzelfde magnetische ophangsysteem, voor elke wedstrijd.',
      banner: { img: 'hockey-pack', kicker: 'Verpakking & cadeau', title: ['Different quarters.', 'Same passion.'], text: 'Plastic-free verpakt. Het perfecte cadeau voor de hockeyer, de coach of het hele team.' },
      sportCards: [
        { cls: 'a', style: '--sa:#17264a;--sb:#2d4680', kicker: 'Hockey', title: ['Same game.', 'More stories.'], text: 'Van de warming-up tot de laatste minuut. Compact, absorberend en magnetisch aan het hek van de club.' },
        { cls: 'b', style: '--sc:#4f6f8f;--sb:#7ea2c4', kicker: 'Off the pitch', title: ['Good players.', 'Great teammates.'], text: 'Na de wedstrijd is er altijd tijd voor de kantine. Jouw handdoek hoort erbij.' },
      ],
      features: [
        ['Zeer absorberend', '450 g/m² premium katoen'],
        ['Zachte velours voorkant', 'Absorberende achterzijde'],
        ['Krachtige magneet', 'Voor het hek van de club'],
        ['Compact formaat', 'Past in je hockeytas'],
        ['OEKO-TEX® gecertificeerd', 'Duurzame productie (EU)'],
      ],
      hang: {
        kicker: 'Magnetisch ophangsysteem', title: ['Strong.', 'Simple.', 'Elegant.'],
        text: 'Eén klik aan het hek of de hockeytas en je handdoek hangt waar hij hoort.',
        img: 'hockey-hang',
        items: [
          ['Holds strong', 'Krachtige magneet voor het hek van de club.'],
          ['Always with you', 'Op de pitch en in je hockeytas.'],
          ['Premium cotton', 'Geïntegreerd in de handdoek. Robuust en stijlvol.'],
        ],
      },
      gallery: {
        kicker: 'In de praktijk', title: ['Gemaakt voor', 'de pitch.'], text: 'Details die je pas ziet als je ze vasthoudt.',
        tiles: [
          ['hockey-hero', 'On the pitch', 'Always with you'],
          ['hockey-magnet', 'Magnetic system', 'Strong. Simple. Elegant.'],
          ['hockey-label', 'Premium label', 'Subtle. Distinctive.'],
          ['hockey-cotton', 'Premium cotton', 'Soft velour front. Absorbent terry back.'],
          ['hockey-icon', 'Iconic detail', 'Recognisable on every pitch.'],
          ['hockey-fence', 'Always with you', 'On the pitch and in your bag.'],
        ],
      },
      details: {
        kicker: 'Details', title: ['More than', 'a towel.'],
        text: 'Details die je pas ziet als je ze vasthoudt. Magneet, carabiner en label: elk onderdeel is gemaakt voor de pitch.',
        heroBg: 'rgb(237,228,223)',
        hero: ['hockey-detail-hero', 'The Fifth Quarter', 'Same game. More stories.', 'The Fifth Quarter hockeyhanddoek met magneet en carabiner'],
        mid: [
          ['hockey-detail-magnet', 'Magnetic system', 'Strong. Simple. Elegant.', 'Magneet met hockeystick-icoon'],
          ['hockey-detail-label', 'Premium label', 'Subtle. Distinctive. Built to last.', 'Premium label The Fifth Quarter, a part of the game'],
          ['hockey-detail-soft', 'Soft &amp; absorbent', 'Premium cotton 450 g/m². Velour front, terry back.', 'Hockeystick-icoon in zachte badstof'],
        ],
        side: ['hockey-detail-carabiner', 'Carabiner for your bag', 'Practical. Robust. Always with you.', 'Carabiner met hockeystick-icoon voor je hockeytas'],
        specs: [
          ['Highly absorbent', '450 g/m²'],
          ['Premium cotton', 'Velour front, terry back'],
          ['Magnetic system', 'Strong &amp; secure'],
          ['Carabiner for your bag', 'Always with you'],
          ['OEKO-TEX® certified', 'A better tomorrow'],
        ],
      },
      editions: {
        kicker: 'Editions', title: ['Rose. Sky.', 'White.'], text: 'Elke kleur, dezelfde performance. Kies de edition die bij jouw team past.',
        tiles: [
          ['hockey-t-rose', 'Rose edition', 'Stylish & energetic'],
          ['hockey-t-sky', 'Sky edition', 'Fresh & modern'],
          ['hockey-t-white', 'White edition', 'Clean & refined'],
        ],
      },
    },
  };

  const B = BRANDS[document.body.dataset.brand];
  if (!B) return;
  if (B.towelAR) document.body.style.setProperty('--tar', B.towelAR);
  const COLORS = B.colors;
  const MODES = {
    single: { label: 'Losse handdoek', min: 1, max: 1, price: PRICES.single, note: 'Kies 1 kleur voor je handdoek.' },
    triple: { label: '3-pack', min: 3, max: 3, price: PRICES.triple, note: 'Kies 3 kleuren. Mix en match naar wens.' },
    full:   { label: 'Full set', min: 6, max: 6, price: PRICES.full, note: 'Alle 6 kleuren, één van elk.' },
  };
  const byId = id => COLORS.find(c => c.id === id);
  const euro = n => n.toLocaleString('nl-NL', { style: 'currency', currency: 'EUR' });
  const img = name => `img/${name}.jpg`;
  const br = arr => arr.join('<br>');

  // Golfbal: witte bol met zeshoekig dimple-patroon dat langzaam draait, plus bolle belichting
  const golfBall = cls => {
    const id = 'gb' + cls;
    return `
          <svg class="golfball ${cls}" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <radialGradient id="${id}Base" cx="36%" cy="30%" r="78%">
                <stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#f2f2ef"/>
                <stop offset=".8" stop-color="#cfd0cb"/><stop offset="1" stop-color="#8c8d88"/>
              </radialGradient>
              <radialGradient id="${id}Dim" cx="38%" cy="34%" r="70%">
                <stop offset="0" stop-color="#000" stop-opacity=".27"/><stop offset=".65" stop-color="#000" stop-opacity=".09"/>
                <stop offset="1" stop-color="#fff" stop-opacity=".55"/>
              </radialGradient>
              <pattern id="${id}Pat" width="7.6" height="13.16" patternUnits="userSpaceOnUse">
                <circle cx="3.8" cy="0" r="2.35" fill="url(#${id}Dim)"/><circle cx="0" cy="6.58" r="2.35" fill="url(#${id}Dim)"/>
                <circle cx="7.6" cy="6.58" r="2.35" fill="url(#${id}Dim)"/><circle cx="3.8" cy="13.16" r="2.35" fill="url(#${id}Dim)"/>
              </pattern>
              <radialGradient id="${id}Shade" cx="36%" cy="28%" r="74%">
                <stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/>
                <stop offset=".72" stop-color="#000" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".42"/>
              </radialGradient>
              <clipPath id="${id}Clip"><circle cx="50" cy="50" r="48"/></clipPath>
            </defs>
            <circle cx="50" cy="50" r="48" fill="url(#${id}Base)"/>
            <g clip-path="url(#${id}Clip)"><rect class="gb-dimples" x="-25" y="-25" width="150" height="150" fill="url(#${id}Pat)"/></g>
            <circle cx="50" cy="50" r="48" fill="url(#${id}Shade)"/>
          </svg>`;
  };

  // Detailgalerij: elke foto op zijn eigen verhouding, niet bijgesneden of vergroot
  const dtile = ([f, t, s, a], cls = '', style = '') => `
        <figure class="dtile ${cls} reveal">
          <div class="dimg"${style}><img src="${img(f)}" alt="${a}" loading="lazy"></div>
          <figcaption><b>${t}</b><small>${s}</small></figcaption>
        </figure>`;
  const detailsHtml = D => `
    <section class="gallery" id="galerij">
      <div class="wrap">
        <div class="sec-head reveal">
          <div><span class="kicker">${D.kicker}</span><h2 class="display">${br(D.title)}</h2></div>
          <p>${D.text}</p>
        </div>
        <div class="dgrid">
          <div class="dcol">${dtile(D.hero, 'dhero', ` style="background:${D.heroBg}"`)}</div>
          <div class="dcol">${D.mid.map(t => dtile(t)).join('')}</div>
          <div class="dcol">${dtile(D.side, 'dside')}
            <div class="dspecs reveal">
              <span class="kicker">Specs</span>
              <ul>${D.specs.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('')}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>`;
  const icons = [
    '<path d="M12 2s6 7 6 12a6 6 0 0 1-12 0c0-5 6-12 6-12z"/>',
    '<path d="M20 4C10 4 4 10 4 20c10 0 16-6 16-16z"/><path d="M4 20l8-8"/>',
    '<path d="M6 3v8a6 6 0 0 0 12 0V3"/><path d="M6 3h4v8a2 2 0 0 0 4 0V3h4"/>',
    '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3"/>',
    '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',
  ];
  const svg = p => `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${p}</svg>`;

  /* Sportwissel: links naar de andere merken, het actieve merk is gevuld */
  const SPORT_LINKS = [
    { key: 'padel', href: 'padel.html', label: 'Padel & Tennis', color: '#d4ff3a' },
    { key: 'golf', href: 'golf.html', label: 'Golf', color: '#d9c48a' },
    { key: 'hockey', href: 'hockey.html', label: 'Hockey', color: '#8fc3ff' },
  ];
  const brandBarHtml = active => `
  <nav class="brandbar" aria-label="Andere sporten">
    <div class="wrap">
      <span class="bb-label">Ook van The Third Set</span>
      ${SPORT_LINKS.map(s => `<a href="${s.href}" class="bb-pill${s.key === active ? ' on' : ''}" style="--c:${s.color}"${s.key === active ? ' aria-current="page"' : ''}><i></i>${s.label}</a>`).join('')}
    </div>
  </nav>`;

  /* Logo: golfbal (veel fijne putjes) of hockeybal (grotere putjes), in de merkkleur.
     Putjes worden naar de rand kleiner en platter, zodat de bal bol oogt. */
  function logoBall(kind) {
    const hockey = kind === 'hockey';
    const step = hockey ? 8.2 : 5.4, base = hockey ? 2.5 : 1.35, R = hockey ? 15.2 : 15.8;
    let dots = '';
    for (let row = -4; row <= 4; row++) {
      for (let col = -4; col <= 4; col++) {
        const x = 17 + (col + (row % 2 ? 0.5 : 0)) * step, y = 17 + row * step * 0.866;
        const d = Math.hypot(x - 17, y - 17);
        if (d > R) continue;
        const k = Math.sqrt(Math.max(0.05, 1 - (d / 17.5) ** 2));
        const ang = (Math.atan2(y - 17, x - 17) * 180 / Math.PI).toFixed(1);
        dots += `<ellipse cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" rx="${(base * k).toFixed(2)}" ry="${(base * (0.55 + 0.45 * k)).toFixed(2)}" transform="rotate(${ang} ${x.toFixed(2)} ${y.toFixed(2)})"/>`;
      }
    }
    return `<svg viewBox="0 0 34 34" width="34" height="34"><clipPath id="logoBallClip"><circle cx="17" cy="17" r="16.4"/></clipPath><g clip-path="url(#logoBallClip)" fill="currentColor" opacity=".5">${dots}</g></svg>`;
  }

  const app = document.getElementById('app');
  app.innerHTML = `
  <div class="topbars">
  ${brandBarHtml(document.body.dataset.brand)}
  <header class="top">
    <div class="wrap">
      <a href="index.html" class="logo" aria-label="Terug naar de merkenpagina">
        <span class="logo-mark" aria-hidden="true">${logoBall(document.body.dataset.brand)}</span><span class="logo-text">${B.name}</span>
      </a>
      <nav class="links" aria-label="Hoofdmenu">
        <a href="#collectie">Collectie</a>
        <a href="#shop">Shop</a>
        <a href="#sport">${B.sport}</a>
        <a href="#specs">Specs</a>
        <a href="#cadeau">Cadeau</a>
      </nav>
      <button class="cart-btn" id="cartBtn" aria-label="Open winkelwagen">Winkelwagen <span class="cart-count" id="cartCount">0</span></button>
    </div>
  </header>
  </div>

  <main>
    <section class="hero" style="padding-top:70px">
      <div class="wrap hero-grid">
        <div>
          <span class="kicker">${B.home}</span>
          <h1 class="display">${br(B.h1)}</h1>
          <p class="lead">${B.lead}</p>
          <div class="hero-cta">
            <a href="#shop" class="btn btn-accent">Shop nu →</a>
            <a href="#collectie" class="btn btn-ghost">Bekijk de collectie</a>
          </div>
          <div class="stats">${B.stats.map(([n, l]) => `<div class="stat"><div class="n">${n}</div><div class="l">${l}</div></div>`).join('')}</div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <div class="sway hero-towel" id="heroTowel">
            ${COLORS.map((c, i) => `<img src="${img(c.img)}" alt="" class="${i === 0 ? 'active' : ''}">`).join('')}
          </div>
          ${document.body.dataset.brand === 'golf'
            ? golfBall('b1') + golfBall('b2')
            : '<div class="ball-accent b1"></div><div class="ball-accent b2"></div>'}
        </div>
      </div>
    </section>

    <div class="marquee" aria-hidden="true"><div class="marquee-track">
      ${[...B.marquee, ...B.marquee].map(w => `<span>${w}</span><span class="dot">●</span>`).join('')}
    </div></div>

    <section class="collection" id="collectie">
      <div class="wrap">
        <div class="sec-head reveal">
          <div><span class="kicker">De collectie</span><h2 class="display">${br(B.collectionTitle)}</h2></div>
          <p>${B.collectionText}</p>
        </div>
        <div class="stack-banner reveal">
          <img src="${img(B.banner.img)}" alt="Verpakte handdoek" loading="lazy">
          <div>
            <span class="kicker">${B.banner.kicker}</span>
            <h3 class="display" style="font-size:clamp(44px,5vw,72px);margin:12px 0 14px">${br(B.banner.title)}</h3>
            <p style="color:var(--muted);max-width:460px">${B.banner.text}</p>
          </div>
        </div>
        <div class="grid-6">
          ${COLORS.map(c => `
            <div class="pcard reveal">
              <div class="photo"><img src="${img(c.img)}" alt="${c.name} handdoek" loading="lazy"></div>
              <div class="name">${c.name}</div>
              <div class="colorway">${c.sub}</div>
              <div class="bar" style="--c:${c.bg}"></div>
            </div>`).join('')}
        </div>
      </div>
    </section>

    <section id="shop">
      <div class="wrap">
        <div class="sec-head reveal">
          <div><span class="kicker">Shop</span><h2 class="display">Kies je set</h2></div>
          <p>Koop een losse handdoek, een 3-pack of de volledige set met alle zes kleuren.</p>
        </div>
        <div class="shop-wrap">
          <div class="panel">
            <div class="tabs" role="tablist" aria-label="Verkoopvorm">
              <button class="tab" role="tab" data-mode="single" aria-selected="true">1 handdoek</button>
              <button class="tab" role="tab" data-mode="triple" aria-selected="false">3-pack</button>
              <button class="tab" role="tab" data-mode="full" aria-selected="false">Full set</button>
            </div>
            <p class="shop-note" id="shopNote"></p>
            <div class="chips" id="chips"></div>
          </div>
          <aside class="panel summary" aria-live="polite">
            <h3>Jouw keuze</h3>
            <div class="preview" id="preview"></div>
            <div class="row"><span id="sumLabel"></span><b id="sumPrice"></b></div>
            <div class="row"><span>Kleuren</span><b id="sumColors">-</b></div>
            <div class="row"><span>Levering</span><b>Gratis vanaf €50</b></div>
            <div class="total" id="sumTotal"></div>
            <div class="hint">Incl. btw. Gratis verzending binnen Europa vanaf €50.</div>
            <div class="msg" id="shopMsg"></div>
            <button class="btn btn-accent btn-block" id="addBtn" style="margin-top:12px">Voeg toe aan winkelwagen</button>
          </aside>
        </div>
      </div>
    </section>

    <section class="sports" id="sport">
      <div class="wrap">
        <div class="sec-head reveal">
          <div><span class="kicker">Voor elke ${B.sport.toLowerCase() === 'golf' ? 'green' : 'pitch'}</span><h2 class="display">${B.sport}. Altijd klaar.</h2></div>
          <p>Van de eerste ronde tot de nabespreking: jouw handdoek is er klaar voor.</p>
        </div>
        <div class="sports-grid">
          ${B.sportCards.map(s => `
            <article class="sport ${s.cls} reveal" style="${s.style}">
              <div class="court-lines"></div>
              <span class="kicker">${s.kicker}</span>
              <h3 class="display">${br(s.title)}</h3>
              <p>${s.text}</p>
            </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="features" id="specs">
      <div class="wrap">
        <div class="sec-head reveal">
          <div><span class="kicker">Productdetails</span><h2 class="display">Details maken<br>het verschil.</h2></div>
          <p>40 × 60 cm, 450 g/m² en 100% katoen. Zacht aan de voorkant, absorberend aan de achterkant.</p>
        </div>
        <div class="feat-grid">
          ${B.features.map(([t, d], i) => `
            <div class="feat reveal"><div class="ic">${svg(icons[i])}</div><h4>${t}</h4><p>${d}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section>
      <div class="wrap hang">
        <div class="reveal">
          <span class="kicker">${B.hang.kicker}</span>
          <h2 class="display">${br(B.hang.title)}</h2>
          <p style="color:var(--muted);max-width:460px">${B.hang.text}</p>
          <ul>
            ${B.hang.items.map(([t, d], i) => `
              <li><span class="ic">${svg(['<path d="M6 3v8a6 6 0 0 0 12 0V3"/>', '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M7 12h10"/>', '<rect x="3" y="3" width="18" height="18" rx="3"/>'][i])}</span><div><b>${t}</b><span>${d}</span></div></li>`).join('')}
          </ul>
        </div>
        <div class="big reveal"><img src="${img(B.hang.img)}" alt="Handdoek met magnetische clip" loading="lazy"></div>
      </div>
    </section>

    ${B.details ? detailsHtml(B.details) : `
    <section class="gallery">
      <div class="wrap">
        <div class="sec-head reveal">
          <div><span class="kicker">${B.gallery.kicker}</span><h2 class="display">${br(B.gallery.title)}</h2></div>
          <p>${B.gallery.text}</p>
        </div>
        <div class="g-grid">
          ${B.gallery.tiles.map(([f, t, s]) => `
            <figure class="g-tile reveal"><img src="${img(f)}" alt="${t}" loading="lazy"><figcaption><b>${t}</b><small>${s}</small></figcaption></figure>`).join('')}
        </div>
      </div>
    </section>`}

    <section class="gallery alt g-ed" id="edities">
      <div class="wrap">
        <div class="sec-head reveal">
          <div><span class="kicker">${B.editions.kicker}</span><h2 class="display">${br(B.editions.title)}</h2></div>
          <p>${B.editions.text}</p>
        </div>
        <div class="g-grid">
          ${B.editions.tiles.map(([f, t, s]) => `
            <figure class="g-tile reveal"><img src="${img(f)}" alt="${t}" loading="lazy"><figcaption><b>${t}</b><small>${s}</small></figcaption></figure>`).join('')}
        </div>
      </div>
    </section>

    <section class="gift" id="cadeau">
      <div class="wrap gift-grid">
        <div class="reveal">
          <span class="kicker" style="color:var(--accent-ink)">${B.banner.kicker}</span>
          <h2 class="display">${br(B.banner.title)}</h2>
          <p>${B.banner.text}</p>
        </div>
        <div class="reveal"><img src="${img(B.banner.img)}" alt="Verpakking" loading="lazy"></div>
      </div>
    </section>
  </main>

  <footer class="site-foot">
    <div class="wrap foot">
      <div>
        <div class="big-logo">${B.name.replace(' ', '<br>').replace(/^(\S+ \S+)/, '$1')}<br><span>${B.label[1].toLowerCase().replace(/^./, s => s.toUpperCase())}</span></div>
        <small>${B.home} · © 2026 ${B.name}</small>
      </div>
      <nav aria-label="Footer">
        <a href="#collectie">Collectie</a><a href="#shop">Shop</a><a href="#specs">Specs</a><a href="#cadeau">Cadeau</a>
        <a href="index.html">Alle merken</a><a href="#">Contact</a><a href="#">Voorwaarden</a>
      </nav>
    </div>
  </footer>

  <div class="overlay" id="overlay"></div>
  <aside class="drawer" id="drawer" aria-label="Winkelwagen" aria-hidden="true">
    <div class="dhead"><h3>Winkelwagen</h3><button class="close" id="closeCart" aria-label="Sluiten">✕</button></div>
    <div class="lines" id="cartLines"></div>
    <div class="dfoot">
      <div class="row"><span>Totaal</span><span id="cartTotal">€0,00</span></div>
      <button class="btn btn-accent btn-block" id="checkoutBtn">Afrekenen</button>
      <p>Incl. btw. Gratis verzending vanaf €50.</p>
    </div>
  </aside>
  <div class="toast" id="toast" role="status"></div>`;

  document.documentElement.style.setProperty('--accent', B.accent);
  document.documentElement.style.setProperty('--accent-ink', B.accentInk);
  document.title = `${B.name} | ${B.sport} handdoeken`;

  /* Hero: wissel elke 3 seconden van kleur */
  const heroImgs = [...document.querySelectorAll('#heroTowel img')];
  let heroIdx = 0;
  setInterval(() => {
    heroImgs[heroIdx].classList.remove('active');
    heroIdx = (heroIdx + 1) % heroImgs.length;
    heroImgs[heroIdx].classList.add('active');
  }, 3000);

  /* Shop */
  let mode = 'single';
  let picked = ['' + COLORS[0].id];
  let cart = [];

  function setMode(m) {
    mode = m;
    if (m === 'single') picked = [picked[0] || COLORS[0].id];
    if (m === 'triple') picked = [COLORS[0].id, COLORS[2].id, COLORS[3].id];
    if (m === 'full') picked = COLORS.map(c => c.id);
    document.getElementById('shopMsg').textContent = '';
    render();
  }
  function toggleColor(id) {
    const msg = document.getElementById('shopMsg');
    if (mode === 'full') return;
    if (mode === 'single') picked = [id];
    else if (mode === 'triple') {
      if (picked.includes(id)) picked = picked.filter(x => x !== id);
      else if (picked.length < 3) picked = [...picked, id];
      else { msg.textContent = 'Maximaal 3 kleuren voor de 3-pack. Deselecteer er eerst één.'; return; }
    }
    msg.textContent = '';
    render();
  }
  function orderedPicked() { return COLORS.map(c => c.id).filter(id => picked.includes(id)); }

  function render() {
    const m = MODES[mode];
    document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', String(t.dataset.mode === mode)));
    document.getElementById('shopNote').textContent = m.note;
    document.getElementById('chips').innerHTML = COLORS.map(c => {
      const on = picked.includes(c.id);
      return `<button class="chip" data-id="${c.id}" aria-pressed="${on}" ${mode === 'full' ? 'disabled' : ''}>
        <img src="${img(c.img)}" alt="">
        <span><span class="cn">${c.name}</span><br><span class="cc">${c.sub}</span></span>
        <span class="tick">✓</span></button>`;
    }).join('');
    const sel = orderedPicked();
    document.getElementById('preview').innerHTML = sel.map(id => `<img src="${img(byId(id).img)}" alt="${byId(id).name}">`).join('');
    document.getElementById('sumLabel').textContent = m.label;
    document.getElementById('sumPrice').textContent = euro(m.price);
    document.getElementById('sumColors').textContent = sel.length ? sel.map(id => byId(id).name).join(', ') : '-';
    document.getElementById('sumTotal').textContent = euro(m.price);
  }

  document.getElementById('chips').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (chip && !chip.disabled) toggleColor(chip.dataset.id);
  });
  document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => setMode(t.dataset.mode)));

  /* Winkelwagen */
  function addToCart() {
    const m = MODES[mode];
    const msg = document.getElementById('shopMsg');
    const colors = orderedPicked();
    if (colors.length !== m.min) { msg.textContent = mode === 'triple' ? 'Kies precies 3 kleuren voor de 3-pack.' : 'Kies eerst een kleur.'; return; }
    const key = mode + ':' + colors.join(',');
    const line = cart.find(l => l.key === key);
    if (line) line.qty++; else cart.push({ key, mode, colors, price: m.price, qty: 1 });
    msg.textContent = '';
    renderCart();
    showToast(`${m.label} toegevoegd aan je winkelwagen`);
  }
  function renderCart() {
    document.getElementById('cartCount').textContent = cart.reduce((s, l) => s + l.qty, 0);
    document.getElementById('cartTotal').textContent = euro(cart.reduce((s, l) => s + l.price * l.qty, 0));
    const wrap = document.getElementById('cartLines');
    if (!cart.length) { wrap.innerHTML = '<p class="empty">Je winkelwagen is nog leeg.</p>'; return; }
    wrap.innerHTML = cart.map((l, i) => `
      <div class="line">
        <div class="stack">${l.colors.map(id => `<img src="${img(byId(id).img)}" alt="">`).join('')}</div>
        <div>
          <b>${MODES[l.mode].label}</b>
          <small>${l.colors.map(id => byId(id).name).join(', ')}</small>
          <div class="qty">
            <button data-act="dec" data-i="${i}" aria-label="Minder">−</button>
            <span>${l.qty}</span>
            <button data-act="inc" data-i="${i}" aria-label="Meer">+</button>
          </div>
        </div>
        <div style="text-align:right">
          <b>${euro(l.price * l.qty)}</b>
          <div><a href="#" class="rm" data-act="rm" data-i="${i}">verwijder</a></div>
        </div>
      </div>`).join('');
  }
  document.getElementById('cartLines').addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    e.preventDefault();
    const i = Number(el.dataset.i), act = el.dataset.act;
    if (act === 'inc') cart[i].qty++;
    if (act === 'dec') cart[i].qty = Math.max(1, cart[i].qty - 1);
    if (act === 'rm') cart.splice(i, 1);
    renderCart();
  });
  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (!cart.length) return showToast('Je winkelwagen is nog leeg');
    showToast('Afrekenen is nog niet gekoppeld aan een betaalprovider');
  });
  document.getElementById('addBtn').addEventListener('click', addToCart);

  /* Drawer */
  const drawer = document.getElementById('drawer');
  const overlay = document.getElementById('overlay');
  function openCart() { drawer.classList.add('open'); overlay.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); }
  function closeCart() { drawer.classList.remove('open'); overlay.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); }
  document.getElementById('cartBtn').addEventListener('click', openCart);
  document.getElementById('closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

  /* Toast */
  let toastTimer;
  function showToast(text) {
    const t = document.getElementById('toast');
    t.textContent = text; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* Reveal on scroll */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 }) : null;
  document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  /* Vaste balken bovenaan: ankers (Collectie, Shop, Specs ...) niet onder de balken laten verdwijnen */
  const topbars = document.querySelector('.topbars');
  const padTop = () => { document.documentElement.style.scrollPaddingTop = topbars.offsetHeight + 'px'; };
  padTop();
  if ('ResizeObserver' in window) new ResizeObserver(padTop).observe(topbars);

  render();
  renderCart();
})();
