/* MAXIM COMPS — logique de la page d'accueil (aucune dépendance). */
(function () {
  'use strict';
  const C = window.CONTENT || {};
  // ?statique : coupe les animations (captures, tests)
  if (/[?&]statique/.test(location.search)) document.documentElement.classList.add('no-anim');
  const SVGNS = 'http://www.w3.org/2000/svg';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), C);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- 13 palettes : fond, texte, accent, secondaire, détail ---------- */
  const PALS = [
    ['Hollywood noir', '#0B0B0D', '#F2E8D5', '#D4AF37', '#7A1E2C', '#FFB547', 1],
    ['Brutaliste bizarre', '#F0EBE0', '#111111', '#FFD400', '#7B2FF7', '#C9A227', 0],
    ['Affiche rouge', '#F1F1F1', '#111111', '#C8102E', '#8A8A8A', '#3A3A3A', 0],
    ['Terminal sang', '#B3001B', '#0A0A0A', '#F2E8D5', '#FF4D4D', '#3A0D16', 1],
    ['Vert acide', '#B8F23A', '#111111', '#F2F2F2', '#3D5A0A', '#FF5A1F', 0],
    ['Rose cyber', '#EEE6E3', '#3B0A1E', '#E46A93', '#C2185B', '#F8BBD0', 0],
    ['Néon Tokyo', '#14000F', '#FFE14D', '#FF2E88', '#19C2D8', '#E3143C', 1],
    ['Marbre vert', '#0E1F1A', '#E9E4D8', '#C9A227', '#2F5D50', '#B87333', 1],
    ['Léopard', '#E9C79A', '#1A120B', '#8B5A2B', '#D4AF37', '#F7EBDD', 0],
    ['Teaser rouge', '#C1272D', '#111111', '#F2F2F2', '#5A0008', '#FF8A3D', 1],
    ['Carpe koï', '#F4F1EC', '#1B1B1B', '#E8551F', '#1E3A5F', '#D4AF37', 0],
    ['Or pur', '#111111', '#F5EBD0', '#D4AF37', '#8C6A1C', '#FFFFFF', 1],
    ['Nuit cuivrée', '#0D1B2A', '#E8E2D6', '#C77D3A', '#1E3A5F', '#7FB7BE', 1]
  ];
  // Texte sur l'accent : noir ou blanc, celui qui contraste le plus (luminance WCAG).
  function onColor(hex) {
    const L = [1, 3, 5].map((k) => parseInt(hex.substr(k, 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)))
      .reduce((s, v, k) => s + v * [0.2126, 0.7152, 0.0722][k], 0);
    return (L + 0.05) / 0.05 >= 1.05 / (L + 0.05) ? '#111111' : '#FFFFFF';
  }
  function applyPalette(i) {
    const [n, bg, tx, ac, se, de, dark] = PALS[i];
    const r = document.documentElement.style;
    r.setProperty('--bg', bg); r.setProperty('--tx', tx); r.setProperty('--ac', ac); r.setProperty('--se', se); r.setProperty('--de', de);
    r.setProperty('--on', onColor(ac));
    document.documentElement.classList.toggle('dark', !!dark);
    document.documentElement.classList.toggle('light', !dark);
    $('.palette-name').textContent = `Palette ${String(i + 1).padStart(2, '0')}/13 · ${n}`;
    try { localStorage.setItem('mc-palette', i); } catch (e) { /* stockage indisponible : sans importance */ }
  }
  function randomPalette(not) {
    let i = not;
    while (i === not) i = Math.floor(Math.random() * PALS.length);
    return i;
  }
  let last = -1;
  try { last = Number(localStorage.getItem('mc-palette')); } catch (e) { /* idem */ }
  let current = randomPalette(Number.isInteger(last) ? last : -1);
  applyPalette(current);
  $('#reroll').addEventListener('click', () => { current = randomPalette(current); applyPalette(current); });

  /* ---------- textes ---------- */
  $$('[data-text]').forEach((el) => { const v = get(el.dataset.text); if (v != null) el.textContent = v; });
  $$('[data-list]').forEach((el) => { (get(el.dataset.list) || []).forEach((t) => { const li = document.createElement('li'); li.textContent = t; el.appendChild(li); }); });
  $$('[data-details]').forEach((el) => {
    (get(el.dataset.details) || []).forEach(([k, v]) => { el.insertAdjacentHTML('beforeend', `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`); });
  });
  document.title = C.title || 'MAXIM COMPS';

  /* ---------- emplacements d'image ---------- */
  const IMG_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="1"></rect><circle cx="9" cy="10" r="2"></circle><path d="M3 18l5-5 4 4 3-3 6 6"></path></svg>';
  function slot(el, key, label) {
    const src = get(key);
    if (src) { el.innerHTML = `<img src="${esc(src)}" alt="${esc(label || '')}">`; return; }
    el.innerHTML = `<div class="slot" title="Image à placer : ${esc(key)}">${IMG_ICON}<span class="slot-key">${esc(key)}</span></div>`;
    const box = el.firstChild;
    box.addEventListener('dragover', (e) => { e.preventDefault(); box.classList.add('is-over'); cursor.classList.add('is-drop'); });
    box.addEventListener('dragleave', () => { box.classList.remove('is-over'); cursor.classList.remove('is-drop'); });
    box.addEventListener('drop', (e) => {
      e.preventDefault(); box.classList.remove('is-over'); cursor.classList.remove('is-drop');
      const f = e.dataTransfer.files && e.dataTransfer.files[0];
      if (!f || !f.type.startsWith('image/')) return;
      el.innerHTML = `<img src="${URL.createObjectURL(f)}" alt="">`;
      toast(`Aperçu seulement. Pour la garder : images/${f.name} → ${key}`, 7000);
    });
  }
  $$('[data-img]').forEach((el) => slot(el, el.dataset.img, el.dataset.label));
  $$('[data-texture]').forEach((el) => { el.src = `textures/tx_${el.dataset.texture}.jpg`; });

  /* ---------- runes (alphabet inventé, grille 4x4) ---------- */
  function runeColumn(text, size) {
    const svg = document.createElementNS(SVGNS, 'svg');
    let y = 0; const gap = 1.4;
    for (const ch of text.toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g, '')) {
      if (window.RUNES[ch]) {
        const p = document.createElementNS(SVGNS, 'path');
        p.setAttribute('d', window.RUNES[ch]); p.setAttribute('transform', `translate(0 ${y})`);
        svg.appendChild(p); y += 4 + gap;
      } else if (ch === ' ') y += 2.5;
    }
    const h = Math.max(4, y - gap);
    svg.setAttribute('viewBox', `0 0 4 ${h}`); svg.setAttribute('width', size); svg.setAttribute('height', size * h / 4);
    svg.setAttribute('aria-hidden', 'true');
    return svg;
  }
  $$('[data-side]').forEach((el) => {
    const v = (C.side || {})[el.dataset.side]; if (!v) return;
    el.appendChild(runeColumn(v[0], 21));
    const t = document.createElement('div'); t.className = 'vtext'; t.textContent = v[1]; el.appendChild(t);
  });

  /* ---------- vraie spirale de Fibonacci ---------- */
  function golden(width, n, squares, cls) {
    const fib = [1, 1]; while (fib.length < n) fib.push(fib[fib.length - 1] + fib[fib.length - 2]);
    fib.reverse();
    const W = fib[0] + fib[1], H = fib[0];
    let x = 0, y = 0, w = W, h = H; const rects = []; let d = '';
    fib.forEach((s, i) => {
      let sx, sy, st, en;
      switch (i % 4) {
        case 0: sx = x; sy = y; st = [x, y + s]; en = [x + s, y]; x += s; w -= s; break;
        case 1: sx = x; sy = y; st = [x, y]; en = [x + s, y + s]; y += s; h -= s; break;
        case 2: sx = x + w - s; sy = y; st = [sx + s, y]; en = [sx, y + s]; w -= s; break;
        default: sx = x; sy = y + h - s; st = [x + s, sy + s]; en = [x, sy]; h -= s;
      }
      rects.push(`<rect x="${sx}" y="${sy}" width="${s}" height="${s}"></rect>`);
      d += (i === 0 ? `M${st[0]} ${st[1]}` : '') + `A${s} ${s} 0 0 1 ${en[0]} ${en[1]}`;
    });
    const k = width / W;
    return `<svg class="${cls || ''}" viewBox="-0.5 -0.5 ${W + 1} ${H + 1}" width="${width}" height="${(H * k).toFixed(0)}" aria-hidden="true">`
      + (squares ? `<g style="fill:none;stroke:color-mix(in srgb,var(--tx) 45%,transparent);stroke-width:${(1 / k).toFixed(3)}">${rects.join('')}</g>` : '')
      + `<path class="spiral-path" d="${d}" style="fill:none;stroke:var(--de);stroke-width:${(1.6 / k).toFixed(3)}"></path></svg>`;
  }
  $$('[data-spiral]').forEach((el) => {
    el.innerHTML = el.dataset.spiral === 'logo' ? golden(55, 8, true) : golden(890, 11, true);
    const p = $('.spiral-path', el); const len = p.getTotalLength(); p.style.setProperty('--len', len);
    if (el.dataset.spiral === 'logo') requestAnimationFrame(() => p.classList.add('is-in'));
  });

  /* ---------- murs typographiques (lignes de même largeur, haut et bas coupés) ---------- */
  function wall(lines, width, fs, opts = {}) {
    const lh = .86; let y = 0; const hs = []; let rows = '';
    const color = opts.accent ? 'var(--ac)' : 'var(--tx)';
    lines.forEach(([t, sc]) => {
      const h = fs * sc * lh; y += h; hs.push(h);
      rows += `<text x="0" y="${y.toFixed(1)}" textLength="${width}" lengthAdjust="spacingAndGlyphs" style="font-family:Impact,Anton,sans-serif;font-size:${(fs * sc).toFixed(1)}px;fill:${color}">${esc(t)}</text>`;
      y += fs * .05;
    });
    const total = y - fs * .05;
    const top = opts.cropTop ? hs[0] * .55 : 0;
    const bot = total - (opts.cropBot ? hs[hs.length - 1] * .5 : 0);
    const vis = bot - top + fs * .08;
    return `<svg viewBox="0 ${top.toFixed(0)} ${width} ${vis.toFixed(0)}" style="width:100%;max-width:${width}px;height:auto" role="img" aria-label="${esc(lines.map((l) => l[0]).join(' '))}">${rows}</svg>`;
  }
  const W = {
    title: () => { const t = (C.title || 'MAXIM COMPS').split(' '); const a = t[0] || 'MAXIM', b = t[1] || a;
      return wall([[a, 1], [a, 1], [C.title || 'MAXIM COMPS', .5], [b, 1], [b, 1]], 830, 230, { accent: 1, cropTop: 1, cropBot: 1 }); },
    hero: (w, fs) => wall([...C.hero.wall.map((t) => [t, 1]), [C.hero.wallSub, .3]], w, fs),
    collection: (w, fs) => wall(C.collection.wall.map((t, i) => [t, i === 2 ? .42 : 1]), w, fs, { cropTop: 1, cropBot: 1 }),
    cards: (w, fs) => wall([...C.cards.wall.map((t) => [t, 1]), [C.cards.wallSub, .3]], w, fs),
    contact: (w, fs) => wall(C.contact.wall.map((t) => [t, 1]), w, fs, { accent: 1, cropBot: 1 })
  };
  $$('[data-wall]').forEach((el) => { el.innerHTML = W[el.dataset.wall](Number(el.dataset.width), Number(el.dataset.fs)); });

  /* ---------- vitrines et cartes ---------- */
  const tilesEl = $('[data-tiles]');
  (C.collection.tiles || []).forEach((t, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'tile rv'; b.style.setProperty('--d', (i * .06).toFixed(2) + 's');
    b.setAttribute('aria-label', t.title);
    b.innerHTML = `<img class="tex" src="textures/tx_${esc(t.texture)}.jpg" alt="" aria-hidden="true"><div class="tile-img"></div>`
      + `<span class="tile-title imp">${esc(t.title)}</span><span class="tile-count mono up">${esc(t.count)}</span>`;
    slot($('.tile-img', b), `collection.tiles.${i}.image`, t.title);
    b.addEventListener('click', (e) => { if (e.target.closest('.slot')) return; openPopup(t.title, t.count, t.text, t.image); });
    tilesEl.appendChild(b);
  });
  const deckEl = $('[data-deck]');
  const fan = [[-8, 0, 0], [-3, 89, 34], [2, 178, 0], [6, 267, 34], [10, 356, 0]];
  (C.cards.items || []).forEach((c, i) => {
    const [r, x, y] = fan[i % fan.length];
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'card rv'; b.setAttribute('aria-label', c.title);
    b.style.cssText = `left:${x}px; top:${y}px; transform: rotate(${r}deg); --d:${(.1 + i * .1).toFixed(1)}s; --i:${i}`;
    b.innerHTML = `<div class="card-img"></div><span class="card-foot"><span class="imp">${esc(c.title)}</span><span class="mono">${esc(c.number)}</span></span>`;
    slot($('.card-img', b), `cards.items.${i}.image`, c.title);
    b.addEventListener('click', (e) => { if (e.target.closest('.slot')) return; openPopup(c.title, c.number, c.text, c.image); });
    deckEl.appendChild(b);
  });

  /* ---------- icône carpe ---------- */
  $$('[data-icon]').forEach((el) => { const ic = window.ICONS[el.dataset.icon]; if (ic) el.innerHTML = `<svg viewBox="${ic.vb}" aria-hidden="true">${ic.inner}</svg>`; });

  /* ---------- menu + « en travaux » ---------- */
  const menu = $('#menu');
  (C.menu || []).forEach((name, i) => {
    const a = document.createElement('a'); a.href = i === 0 ? '#accueil' : '#'; a.textContent = name;
    if (i === 0) a.setAttribute('aria-current', 'page');
    else a.addEventListener('click', (e) => { e.preventDefault(); toast(`${name} — ${C.workInProgress || 'En travaux'}`); closeMenu(); });
    menu.appendChild(a);
  });
  const burger = $('.burger');
  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', () => { const o = !menu.classList.contains('open'); menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', String(o)); });

  const toastEl = $('.toast'); let toastT;
  function toast(msg, ms = 2600) {
    toastEl.innerHTML = ''; toastEl.appendChild(runeColumnInline('MC'));
    const s = document.createElement('span'); s.textContent = msg; toastEl.appendChild(s);
    toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), ms);
  }
  function runeColumnInline(text) { const s = runeColumn(text.slice(0, 1), 21); return s; }

  /* ---------- popup ---------- */
  const pop = $('.popup'); let lastFocus = null;
  function openPopup(title, num, text, img) {
    lastFocus = document.activeElement;
    $('[data-popup-title]').textContent = title; $('[data-popup-num]').textContent = num || ''; $('[data-popup-text]').textContent = text || '';
    $('[data-popup-img]').innerHTML = img ? `<img src="${esc(img)}" alt="">` : '';
    pop.hidden = false; $('[data-close]', pop).focus();
  }
  function closePopup() { pop.hidden = true; if (lastFocus) lastFocus.focus(); }
  pop.addEventListener('click', (e) => { if (e.target === pop || e.target.closest('[data-close]')) closePopup(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) closePopup(); });
  $$('[data-popup]').forEach((b) => { const k = C[b.dataset.popup]; b.addEventListener('click', () => openPopup(k.popupTitle, k.popupNum, k.popupText, k.image)); });

  /* ---------- curseur : losange (suit en douceur) + point ---------- */
  const cursor = $('.cursor');
  let mx = -100, my = -100, cx = -100, cy = -100;
  window.addEventListener('pointermove', (e) => {
    mx = e.clientX; my = e.clientY;
    cursor.style.setProperty('--dx', mx + 'px'); cursor.style.setProperty('--dy', my + 'px');
    cursor.classList.toggle('is-hover', !!e.target.closest('a, button, .tile, .card, .slot'));
  }, { passive: true });
  window.addEventListener('pointerdown', () => cursor.classList.add('is-down'));
  window.addEventListener('pointerup', () => cursor.classList.remove('is-down'));
  (function loop() {
    cx += (mx - cx) * .18; cy += (my - cy) * .18;
    cursor.style.setProperty('--cx', cx.toFixed(1) + 'px'); cursor.style.setProperty('--cy', cy.toFixed(1) + 'px');
    requestAnimationFrame(loop);
  })();

  /* ---------- apparitions par le bas + spirale qui se dessine ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      $$('.spiral-path', en.target).forEach((p) => p.classList.add('is-in'));
      io.unobserve(en.target);
    });
  }, { threshold: .12 });
  $$('.rv, .hero-spiral').forEach((el) => io.observe(el));
})();
