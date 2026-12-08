/* =========================================================
   쿨융백과 동작 코드
   (내용은 data.js, 번역은 i18n.js, 모양은 style.css 에 있어요)
   ========================================================= */
(function () {
  'use strict';

  const S = window.SITE || {};
  const I = window.I18N || {};
  const DOCS = window.DOCS || [];
  const LANGS = ['ko', 'zh', 'ja', 'en'];
  const LOCALE = { ko: 'ko-KR', zh: 'zh-CN', ja: 'ja-JP', en: 'en-US' };
  const LANG_NAME = { ko: '한국어', zh: '中文', ja: '日本語', en: 'English' };
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const enc = encodeURIComponent;
  const mqDark = window.matchMedia('(prefers-color-scheme: dark)');
  const mqPhone = window.matchMedia('(max-width: 719px)');

  /* ---------- 저장 (브라우저에 설정 기억) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('coolyung_' + k); return v === null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('coolyung_' + k, v); } catch (e) { /* 저장 불가 환경 */ } }
  };

  let lang = store.get('lang', 'ko');
  const urlLang = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(urlLang)) lang = urlLang;
  if (!LANGS.includes(lang)) lang = 'ko';

  const settings = {
    fs: store.get('fs', 'standard'),
    width: store.get('width', 'standard'),
    theme: store.get('theme', 'light'),
    aside: store.get('aside', 'show')
  };

  /* ---------- 글자 도우미 ---------- */
  function t(k, vars) {
    let s = (I[lang] && I[lang][k] != null) ? I[lang][k] : (I.ko && I.ko[k] != null ? I.ko[k] : k);
    const all = Object.assign({ name: tr(S.name), tag: tr(S.tagline) }, vars || {});
    Object.keys(all).forEach(v => { s = s.split('{' + v + '}').join(all[v]); });
    return s;
  }
  function tr(v) {
    if (v == null) return '';
    if (typeof v !== 'object' || Array.isArray(v)) return v;
    if (v[lang] != null) return v[lang];
    if (v.ko != null) return v.ko;
    const first = Object.values(v)[0];
    return first == null ? '' : first;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function unesc(s) { return String(s).replace(/&quot;/g, '"').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&'); }
  function num(n) { return new Intl.NumberFormat(LOCALE[lang]).format(n); }
  function pad(n) { return String(n).padStart(2, '0'); }

  /* ---------- 날짜 ---------- */
  function pd(iso) {
    if (!iso) return null;
    if (iso instanceof Date) return iso;
    const m = String(iso).match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function fmt(iso, opts) {
    const d = pd(iso);
    if (!d) return '';
    return new Intl.DateTimeFormat(LOCALE[lang], opts || { year: 'numeric', month: 'long', day: 'numeric' }).format(d);
  }
  const MD = { month: 'long', day: 'numeric' };
  const YR = { year: 'numeric' };

  /* ---------- 문서 찾기 ---------- */
  const content = DOCS.filter(d => !d.ns);
  const byId = new Map(DOCS.map(d => [d.id, d]));
  function titleOf(d) { return tr(d.title) || d.id; }
  function findDoc(name) {
    if (!name) return null;
    name = String(name).trim().replace(/_/g, ' ');
    if (byId.has(name)) return byId.get(name);
    const low = name.toLowerCase();
    return DOCS.find(d => {
      const vals = d.title == null ? [] : (typeof d.title === 'object' ? Object.values(d.title) : [d.title]);
      return vals.concat(d.aliases || []).some(v => String(v).toLowerCase() === low);
    }) || null;
  }
  function docHref(d) { return '#/wiki/' + enc(d.id); }
  function linkDoc(d, label) { return `<a href="${docHref(d)}">${esc(label || titleOf(d))}</a>`; }
  function catsOf(d) {
    const c = (d.categories || []).slice();
    if (d.type && !c.includes(d.type)) c.unshift(d.type);
    return c;
  }
  function contributors() {
    const m = new Map();
    (S.contributors || []).forEach(n => { if (!m.has(n)) m.set(n, 0); });
    DOCS.forEach(d => [].concat(d.editors || d.editor || []).forEach(n => m.set(n, (m.get(n) || 0) + 1)));
    return Array.from(m.entries()).sort((a, b) => b[1] - a[1]);
  }

  /* ---------- 자리 표시 그림 ---------- */
  function hash(s) { let h = 0; s = String(s); for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return Math.abs(h); }
  function ph(label, seed) {
    const hues = [340, 280, 210, 20, 165, 45];
    const h = hues[hash(seed || label) % hues.length];
    const txt = String(label).replace(/[&<>"]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h},75%,86%)"/><stop offset="1" stop-color="hsl(${(h + 40) % 360},70%,72%)"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><text x="200" y="138" font-size="54" text-anchor="middle">📸</text><text x="200" y="196" font-size="22" font-family="sans-serif" text-anchor="middle" fill="#333">${txt}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + enc(svg);
  }
  function imgOf(d) { return d.image || ph(titleOf(d), d.id); }

  /* ---------- 아이콘 ---------- */
  const doc0 = '<path class="ol" d="M5 2.9h9.2L19 7.6V21.1H5z"/><path class="ol" d="M14 3v5h5"/>';
  const grid = (() => { let s = ''; [2, 9.5, 17].forEach(y => [2, 9.5, 17].forEach(x => { s += `<rect x="${x}" y="${y}" width="5" height="5"/>`; })); return s; })();
  const ICONS = {
    menu: '<path d="M3 5h18v2H3zm0 6h18v2H3zm0 6h18v2H3z"/>',
    search: '<path d="M10 3a7 7 0 0 1 5.6 11.2l5.1 5.1-1.4 1.4-5.1-5.1A7 7 0 1 1 10 3zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/>',
    lang: '<text x="0" y="12" font-size="12" font-family="sans-serif">文</text><text x="11" y="22" font-size="12" font-weight="700" font-family="sans-serif">A</text>',
    user: '<path d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 12c5 0 9 2.2 9 5v3H3v-3c0-2.8 4-5 9-5z"/>',
    dots: '<circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/>',
    close: '<path d="M5.6 4.2 12 10.6l6.4-6.4 1.4 1.4-6.4 6.4 6.4 6.4-1.4 1.4-6.4-6.4-6.4 6.4-1.4-1.4 6.4-6.4-6.4-6.4z"/>',
    back: '<path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z"/>',
    chev: '<path d="M6 9l6 6 6-6z"/>',
    eye: '<path d="M12 5c5 0 9 4 10 7-1 3-5 7-10 7S3 15 2 12c1-3 5-7 10-7zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>',
    people: '<circle cx="8.5" cy="7.5" r="3.5"/><circle cx="16.5" cy="8" r="3"/><path d="M1.5 20c0-3.6 3.1-6 7-6s7 2.4 7 6z"/><path d="M14.6 14.2c.6-.1 1.2-.2 1.9-.2 3.4 0 6 2 6 5.2V20h-5c0-2.3-1.1-4.3-2.9-5.8z"/>',
    chat: '<path d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.3 6L4.5 21l4.4-2.3c1 .2 2 .3 3.1.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z"/><circle class="hole" cx="7.5" cy="11" r="1.4"/><circle class="hole" cx="12" cy="11" r="1.4"/><circle class="hole" cx="16.5" cy="11" r="1.4"/>',
    group: '<circle cx="12" cy="6" r="2.6"/><circle cx="5" cy="9" r="2.2"/><circle cx="19" cy="9" r="2.2"/><path d="M8 21v-6.5C8 12.6 9.8 11 12 11s4 1.6 4 3.5V21z"/><path d="M1.5 21v-4.6c0-1.6 1.5-2.9 3.5-2.9.8 0 1.5.2 2 .5-.3.5-.5 1.2-.5 2V21z"/><path d="M22.5 21v-4.6c0-1.6-1.5-2.9-3.5-2.9-.8 0-1.5.2-2 .5.3.5.5 1.2.5 2V21z"/>',
    books: '<path d="M4 6H2v15a1 1 0 0 0 1 1h15v-2H4z"/><path d="M8 2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><rect class="hole" x="9" y="5" width="10" height="2"/><rect class="hole" x="9" y="9" width="10" height="2"/><rect class="hole" x="9" y="13" width="6" height="2"/>',
    heart: '<path d="M12 21s-8.5-5.3-8.5-11.2A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8.5 3.2C20.5 15.7 12 21 12 21z"/>',
    guide: doc0 + '<circle class="hole" cx="16.5" cy="16.5" r="5"/><circle class="ol" cx="16.5" cy="16.5" r="4.2"/><path d="M15.8 15.6h1.4v3.6h-1.4zm0-2.2h1.4v1.3h-1.4z"/>',
    newdoc: doc0 + '<circle class="hole" cx="16.5" cy="16.5" r="5"/><circle class="ol" cx="16.5" cy="16.5" r="4.2"/><path d="M15.8 14h1.4v1.8H19v1.4h-1.8V19h-1.4v-1.8H14v-1.4h1.8z"/>',
    editdoc: doc0 + '<path d="M8 11h8v1.6H8zm0 3.5h5v1.6H8z"/><circle class="hole" cx="17" cy="17.5" r="4.6"/><path d="M14.3 19.8l.4-2.1 3.6-3.6 1.7 1.7-3.6 3.6z"/>',
    camera: '<path d="M9 4 7.5 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.5L15 4z"/><circle class="hole" cx="12" cy="13" r="4.2"/><circle cx="12" cy="13" r="2.4"/>',
    grid: grid
  };
  function icon(n) { return `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`; }
  const EMBLEM = `<svg viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="cyEg" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c4cad3"/></radialGradient></defs><circle cx="24" cy="24" r="22" fill="url(#cyEg)" stroke="#7d848e" stroke-width="1"/><path d="M24 37.5s-12.5-7.2-12.5-15.6A6.6 6.6 0 0 1 24 18.2a6.6 6.6 0 0 1 12.5 3.7C36.5 30.3 24 37.5 24 37.5z" fill="#fff" stroke="#3b3f45" stroke-width="1.4"/><text x="19" y="28.5" font-size="8" font-family="serif" text-anchor="middle" fill="#202122">쿨</text><text x="29.2" y="28.5" font-size="8" font-family="serif" text-anchor="middle" fill="#202122">융</text><path d="M7 17c6-3 12 1 18-2s11-3 16 0" fill="none" stroke="#9aa1aa" stroke-width=".7"/><path d="M6 30c6 2 12-2 18 0s12 2 18-1" fill="none" stroke="#9aa1aa" stroke-width=".7"/></svg>`;

  /* ---------- 위키 문법 → 화면 ---------- */
  function wlink(target, label) {
    target = unesc(target).trim();
    const lab = x => (label != null ? label : esc(x));
    const cm = target.match(/^(분류|category|Category|分类|カテゴリ):(.+)$/);
    if (cm) return `<a href="#/category/${enc(cm[2].trim())}">${lab(cm[2].trim())}</a>`;
    if (target.indexOf('#/') === 0) return `<a href="${esc(target)}">${lab(target)}</a>`;
    const d = findDoc(target);
    if (d) return `<a href="${docHref(d)}" title="${esc(titleOf(d))}">${lab(titleOf(d))}</a>`;
    return `<a class="new" href="#/wiki/${enc(target)}" title="${esc(target)} (${esc(t('missing_title'))})">${lab(target)}</a>`;
  }
  function inline(src) {
    let s = esc(tr(src));
    s = s.replace(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g, (m, a, b) => wlink(a, b));
    s = s.replace(/\[(https?:\/\/[^\s\]]+)(?:\s+([^\]]+))?\]/g, (m, u, l) => `<a class="ext" href="${u}" target="_blank" rel="noopener">${l || u}</a>`);
    s = s.replace(/'''(.+?)'''/g, '<b>$1</b>').replace(/''(.+?)''/g, '<i>$1</i>');
    return s;
  }
  function wiki(src) {
    const lines = String(tr(src) || '').split(/\r?\n/);
    let out = '', para = [], list = [];
    const fp = () => { if (para.length) { out += '<p>' + para.map(inline).join('<br>') + '</p>'; para = []; } };
    const fl = () => { if (list.length) { out += '<ul>' + list.map(x => '<li>' + inline(x) + '</li>').join('') + '</ul>'; list = []; } };
    lines.forEach(raw => {
      const line = raw.replace(/\s+$/, '');
      let m;
      if ((m = line.match(/^===\s*(.+?)\s*===$/))) { fp(); fl(); out += `<h3>${inline(m[1])}</h3>`; }
      else if ((m = line.match(/^\*\s?(.*)$/))) { fp(); list.push(m[1]); }
      else if (!line.trim()) { fp(); fl(); }
      else { fl(); para.push(line); }
    });
    fp(); fl();
    return out;
  }
  function plain(src) {
    return String(tr(src) || '')
      .replace(/\[\[([^\]|]+?)\|([^\]]+?)\]\]/g, '$2').replace(/\[\[([^\]]+?)\]\]/g, '$1')
      .replace(/\[(https?:\/\/[^\s\]]+)(?:\s+([^\]]+))?\]/g, '$2')
      .replace(/'{2,3}/g, '').replace(/^[=*]+\s?|\s?=+$/gm, '').replace(/\s+/g, ' ').trim();
  }
  function shortText(d, n) {
    const p = plain(d.summary);
    return p.length > n ? p.slice(0, n) + '…' : p;
  }
  function aTo(to, attrs, inner) {
    return to ? `<a ${attrs || ''} href="${esc(to)}">${inner}</a>` : `<a ${attrs || ''} href="#" data-soon>${inner}</a>`;
  }

  /* =========================================================
     껍데기 (머리글 / 배너 / 바닥글 자리)
     ========================================================= */
  const app = document.getElementById('app');

  function renderShell() {
    document.documentElement.lang = lang;
    const ul = S.userLinks || {};
    const bannerKey = 'banner_' + hash(tr(S.banner));
    const showBanner = S.banner && store.get(bannerKey, '') !== 'x';
    app.innerHTML = `
    <div class="page">
      <header class="hdr" id="hdr">
        <button class="icon-btn" id="menuBtn" aria-label="${esc(t('menu'))}" title="${esc(t('menu'))}">${icon('menu')}</button>
        <a class="logo" href="#/">
          <span class="emblem">${S.logo ? `<img src="${esc(S.logo)}" alt="">` : EMBLEM}</span>
          <span class="wordmark"><span class="wm-name">${esc(tr(S.name))}</span><span class="wm-tag">${esc(tr(S.tagline))}</span></span>
        </a>
        <div class="search" id="searchWrap">
          <form id="searchForm" role="search" autocomplete="off">
            <button type="button" class="icon-btn s-back" id="searchBack" aria-label="back">${icon('back')}</button>
            <label class="s-field">${icon('search')}<input id="q" type="search" placeholder="${esc(t('search_ph'))}" aria-label="${esc(t('search'))}"></label>
            <button type="submit" class="s-btn">${esc(t('search'))}</button>
          </form>
          <ul class="suggest" id="suggest" hidden></ul>
        </div>
        <nav class="user-links">
          ${aTo(ul.donate, 'class="ul-donate"', esc(t('donate')))}
          ${aTo(ul.create_account, '', esc(t('create_account')))}
          ${aTo(ul.login, '', esc(t('login')))}
        </nav>
        <div class="m-actions">
          <button class="icon-btn" id="mSearch" aria-label="${esc(t('search'))}">${icon('search')}</button>
          <button class="icon-btn" data-lang-btn aria-label="${esc(t('languages'))}">${icon('lang')}</button>
          <button class="icon-btn" data-soon aria-label="${esc(t('login'))}">${icon('user')}</button>
        </div>
      </header>
      ${showBanner ? `<div class="banner" id="banner"><span class="bn-deco">💌</span><span class="bn-text">${inline(S.banner)}</span><button class="icon-btn bn-x" data-banner-x="${bannerKey}" aria-label="close">${icon('close')}</button></div>` : ''}
      <div class="body">
        <main id="main"></main>
        <aside class="appearance" id="aside"></aside>
      </div>
      <footer class="footer" id="footer"></footer>
    </div>
    <div class="scrim" id="scrim" hidden></div>
    <nav class="drawer" id="drawer" aria-hidden="true"></nav>
    <div class="popover" id="popover" hidden></div>
    <div class="toast" id="toast" role="status"></div>`;
    renderAppearance();
    $('#drawer').innerHTML = drawerHTML();
    bindSearch();
  }

  /* ---------- 외관 설정 ---------- */
  function appearanceHTML(prefix, withHide) {
    const r = (k, v, label) => `<label class="radio"><input type="radio" name="${prefix}-${k}" data-set="${k}" value="${v}" ${settings[k] === v ? 'checked' : ''}><span>${esc(label)}</span></label>`;
    return `<div class="ap-head"><b>${esc(t('appearance'))}</b>${withHide ? `<button class="ap-hide" data-aside="hide">${esc(t('hide'))}</button>` : ''}</div>
      <div class="ap-group"><span>${esc(t('text'))}</span>${r('fs', 'small', t('small'))}${r('fs', 'standard', t('standard'))}${r('fs', 'large', t('large'))}</div>
      <div class="ap-group"><span>${esc(t('width'))}</span>${r('width', 'standard', t('standard'))}${r('width', 'wide', t('wide'))}</div>
      <div class="ap-group"><span>${esc(t('color'))}</span>${r('theme', 'auto', t('auto'))}${r('theme', 'light', t('light'))}${r('theme', 'dark', t('dark'))}</div>`;
  }
  function renderAppearance() {
    const a = $('#aside');
    if (a) a.innerHTML = `<div class="ap-in">${appearanceHTML('a', true)}</div>`;
    const d = $('#drawerAp');
    if (d) d.innerHTML = appearanceHTML('d', false);
  }
  function applySettings() {
    const h = document.documentElement;
    h.classList.remove('fs-small', 'fs-large');
    if (settings.fs !== 'standard') h.classList.add('fs-' + settings.fs);
    h.classList.toggle('w-wide', settings.width === 'wide');
    h.classList.toggle('aside-hidden', settings.aside === 'hide');
    const dark = settings.theme === 'dark' || (settings.theme === 'auto' && mqDark.matches);
    h.classList.toggle('dark', dark);
    h.style.colorScheme = dark ? 'dark' : 'light';
  }

  /* ---------- 서랍 메뉴 ---------- */
  function drawerHTML() {
    const nav = [['main_page', '#/'], ['all_docs', '#/all'], ['recent', '#/recent'], ['random', '#/random'], ['timeline', '#/timeline'], ['cat_list', '#/categories'], ['contributors', '#/contributors']];
    return `<div class="dr-head"><button class="icon-btn" data-close aria-label="close">${icon('close')}</button><b>${esc(t('menu'))}</b></div>
      <div class="dr-sec"><span class="dr-label">${esc(t('nav'))}</span>${nav.map(([k, h]) => `<a href="${h}">${esc(t(k))}</a>`).join('')}</div>
      <div class="dr-sec" id="drawerAp">${appearanceHTML('d', false)}</div>
      <div class="dr-sec"><span class="dr-label">${esc(t('languages'))}</span>${LANGS.map(l => `<a href="#" data-lang="${l}" class="${l === lang ? 'on' : ''}">${LANG_NAME[l]}</a>`).join('')}</div>`;
  }
  function openDrawer() { $('#drawer').classList.add('open'); $('#drawer').setAttribute('aria-hidden', 'false'); $('#scrim').hidden = false; }
  function closeDrawer() { const d = $('#drawer'); if (!d) return; d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); $('#scrim').hidden = true; }

  /* ---------- 팝업 (언어 / 도구) ---------- */
  function openPopover(anchor, html) {
    const p = $('#popover');
    p.innerHTML = html;
    p.hidden = false;
    const r = anchor.getBoundingClientRect();
    const w = p.offsetWidth;
    let left = r.right - w;
    if (left < 8) left = 8;
    if (left + w > window.innerWidth - 8) left = window.innerWidth - w - 8;
    p.style.left = (left + window.scrollX) + 'px';
    p.style.top = (r.bottom + window.scrollY + 4) + 'px';
  }
  function hidePopover() { const p = $('#popover'); if (p) p.hidden = true; }
  function langMenu() {
    return `<div class="pv-h">${esc(t('languages'))}</div>` + LANGS.map(l => `<a href="#" data-lang="${l}" class="${l === lang ? 'on' : ''}">${LANG_NAME[l]}</a>`).join('');
  }
  function toolsMenu() {
    return `<div class="pv-h">${esc(t('tools'))}</div>
      <a href="#/random">${esc(t('random'))}</a><a href="#/all">${esc(t('all_docs'))}</a><a href="#/recent">${esc(t('recent'))}</a>
      <a href="#" data-copy>${esc(t('copy_link'))}</a><a href="#" data-print>${esc(t('print'))}</a>`;
  }

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ---------- 검색 ---------- */
  function searchDocs(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    return content.map(d => {
      const titles = (d.title && typeof d.title === 'object' ? Object.values(d.title) : [d.title || '']).concat(d.id, d.aliases || []).join(' ').toLowerCase();
      const meta = [d.type || '', (d.tags || []).join(' '), (d.categories || []).join(' '), d.platform || ''].join(' ').toLowerCase();
      const body = (plain(d.summary) + ' ' + (d.sections || []).map(s => plain(s.h) + ' ' + plain(s.t)).join(' ')).toLowerCase();
      const main = titleOf(d).toLowerCase();
      let score = 0;
      if (main === q) score = 100;
      else if (main.indexOf(q) === 0) score = 60;
      else if (titles.includes(q)) score = 40;
      else if (meta.includes(q)) score = 20;
      else if (body.includes(q)) score = 10;
      return { d, score };
    }).filter(x => x.score).sort((a, b) => b.score - a.score || String(b.d.date || '').localeCompare(String(a.d.date || ''))).map(x => x.d);
  }
  function bindSearch() {
    const qi = $('#q'), sg = $('#suggest');
    const render = () => {
      const v = qi.value.trim();
      if (!v) { sg.hidden = true; return; }
      const res = searchDocs(v).slice(0, 6);
      sg.innerHTML = res.map(d => `<li><a href="${docHref(d)}"><img src="${imgOf(d)}" alt=""><span style="min-width:0"><b>${esc(titleOf(d))}</b><small>${esc([d.type, fmt(d.date)].filter(Boolean).join(' · ') || shortText(d, 30))}</small></span></a></li>`).join('')
        + `<li><a class="sg-all" href="#/search?q=${enc(v)}">${icon('search').replace('<svg', '<svg style="width:16px;height:16px;fill:currentColor"')}<span>${esc(t('search_all', { q: v }))}</span></a></li>`;
      sg.hidden = false;
    };
    qi.addEventListener('input', render);
    qi.addEventListener('focus', render);
    qi.addEventListener('keydown', e => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') { if (e.key === 'Escape') sg.hidden = true; return; }
      const items = $$('a', sg);
      if (!items.length) return;
      e.preventDefault();
      let i = items.findIndex(a => a.classList.contains('on'));
      items.forEach(a => a.classList.remove('on'));
      i = e.key === 'ArrowDown' ? (i + 1) % items.length : (i <= 0 ? items.length - 1 : i - 1);
      items[i].classList.add('on');
    });
    $('#searchForm').addEventListener('submit', e => {
      e.preventDefault();
      const v = qi.value.trim();
      if (!v) return;
      const on = $('a.on', sg);
      if (on) location.hash = on.getAttribute('href');
      else { const d = findDoc(v); location.hash = d ? docHref(d) : '#/search?q=' + enc(v); }
      qi.blur(); sg.hidden = true; $('#hdr').classList.remove('searching');
    });
  }

  /* =========================================================
     공통 조각
     ========================================================= */
  function tabs(left, right) {
    const li = it => `<li class="${it.on ? 'on' : ''}"><a href="${it.href}">${esc(it.label)}</a></li>`;
    return `<div class="tabs"><ul>${left.map(li).join('')}</ul><ul>${right.map(li).join('')}
      <li><button class="tab-btn" data-tools aria-label="${esc(t('tools'))}">${icon('dots')}</button></li>
      <li class="ap-show"><button class="tab-btn" data-aside="show" title="${esc(t('appearance'))}" aria-label="${esc(t('appearance'))}">${icon('eye')}</button></li></ul></div>`;
  }
  function pageTabs(id, act) {
    const isMain = id === '';
    const base = isMain ? '#/' : '#/wiki/' + enc(id);
    const sfx = isMain ? '' : enc(id);
    return tabs(
      [{ label: isMain ? t('main_page') : t('article'), href: base, on: act !== 'talk' }, { label: t('talk'), href: '#/talk/' + sfx, on: act === 'talk' }],
      [{ label: t('read'), href: base, on: act === 'read' }, { label: t('view_source'), href: '#/source/' + sfx, on: act === 'source' }, { label: t('view_history'), href: '#/history/' + sfx, on: act === 'history' }]
    );
  }
  function specialTabs() { return tabs([{ label: t('special'), href: location.hash || '#/', on: true }], []); }

  function layout(o) {
    return `<div class="doc-layout ${o.toc ? 'has-toc' : ''}">
      ${o.toc ? `<nav class="toc-side" aria-label="${esc(t('toc'))}"><div class="toc-in"><b>${esc(t('toc'))}</b>${o.toc}</div></nav>` : ''}
      <article class="doc">
        <div class="doc-head"><h1>${o.titleHTML || esc(o.title)}</h1>
          <button class="lang-btn" data-lang-btn>${icon('lang')}<span>${esc(t('n_langs', { n: LANGS.length }))}</span>${icon('chev')}</button></div>
        ${o.tabs || ''}
        ${o.sub ? `<div class="doc-sub">${esc(t('from_site'))}</div>` : ''}
        <div class="doc-body clear">${o.body}</div>
        ${o.cats && o.cats.length ? `<div class="catlinks"><a href="#/categories">${esc(t('categories'))}</a>: ${o.cats.map(c => `<a href="#/category/${enc(c)}">${esc(c)}</a>`).join('<span class="sep">|</span>')}</div>` : ''}
      </article></div>`;
  }

  function box(head, body, o) {
    o = o || {};
    return `<section class="mp-box ${o.cls || ''}" ${o.id ? `id="${o.id}"` : ''}>
      ${head != null ? `<div class="mp-h"><h2>${head}</h2>${o.right || ''}</div>` : ''}
      ${body ? `<div class="mp-body clear" ${o.bodyId ? `id="${o.bodyId}"` : ''}>${body}</div>` : ''}${o.after || ''}</section>`;
  }
  const moreBtn = href => `<a class="pill-btn" href="${href}">${esc(t('more'))}</a>`;
  const whatBtn = to => aTo(to, 'class="pill-btn"', esc(t('whats_this')));
  function portals(list) {
    return (list || []).map(p => `<div class="portal"><span class="p-ic">${icon(p.icon)}</span><div>${aTo(p.to, 'class="p-t"', esc(tr(p.title)))}<span class="p-d">${esc(tr(p.desc))}</span></div></div>`).join('');
  }
  function dayIndex() { const n = new Date(); return Math.floor((n - new Date(n.getFullYear(), 0, 0)) / 864e5) + n.getFullYear() * 366; }

  /* =========================================================
     대문
     ========================================================= */
  let histDate = new Date();

  function pageMain() {
    const about = S.aboutDoc ? '#/wiki/' + enc(S.aboutDoc) : '#/';
    const count = t('count_line', {
      d: `<a href="#/all"><b>${num(content.length)}</b></a>`,
      c: `<a href="#/contributors"><b>${num(contributors().length)}</b></a>`
    });
    const top = `<section class="mp-top"><div class="mp-wm" aria-hidden="true">${esc(S.watermark || '')}</div>
      <h1><a class="plain" href="${about}">${esc(tr(S.name))}</a></h1><p>${esc(tr(S.tagline))}</p><p>${count}</p></section>`;

    const left = `
      <section class="mp-box">${portals(S.portals)}</section>
      <section class="mp-box"><div class="mp-h"><h2><a href="${about}">${esc(t('join'))}</a></h2></div>${portals(S.join)}</section>
      ${box(`<a href="${about}">${esc(t('about'))}</a>`, wiki(S.about))}
      ${pictureBox()}`;
    const right = `${featuredBox()}${headerOnly(S.good, 'good')}${headerOnly(S.featuredList, 'flist')}${newsBox()}${historyBox()}${dykBox()}`;
    const sisters = box(esc(t('sister')), `<p>${inline(S.sisterIntro)}</p><div class="sisters">${(S.sisters || []).map(s => `<div class="sister" data-soon aria-disabled="true"><span class="s-ic" style="background:${esc(s.color || '#eaecf0')}">${s.emoji || ''}</span><span><b>${esc(tr(s.name))}</b>${esc(tr(s.desc))}</span></div>`).join('')}</div>`);
    const langs = `<div class="mp-langs"><a href="#" data-soon>${esc(t('all_langs'))}</a><br><button class="lang-link" data-lang-btn>${icon('lang')}${esc(t('n_langs', { n: LANGS.length }))} ▾</button></div>`;

    return {
      title: '',
      html: `${pageTabs('', 'read')}${top}<div class="mp-cols"><div>${left}</div><div>${right}</div></div>${sisters}${langs}`
    };
  }

  function pictureBox() {
    const cat = S.pictureCategory || '투샷';
    const pool0 = content.filter(d => catsOf(d).includes(cat));
    const pool = pool0.length ? pool0 : content;
    if (!pool.length) return '';
    const d = pool[dayIndex() % pool.length];
    return box(esc(t('today_pic')), `<div class="pic"><a href="${docHref(d)}"><img src="${imgOf(d)}" alt="${esc(titleOf(d))}"></a><p>${t('pic_from', { x: linkDoc(d) })}</p></div>`,
      { after: `<div class="mp-more"><a href="#/category/${enc(cat)}">${esc(t('more_dots'))}</a></div>` });
  }
  function featuredBox() {
    const d = findDoc(S.featured);
    if (!d) return '';
    const first = d.sections && d.sections[0] ? wiki(d.sections[0].t) : '';
    return box(`<a href="${docHref(d)}">${esc(t('featured'))}: ${esc(titleOf(d))}</a>`,
      `<a class="thumb-l" href="${docHref(d)}"><img src="${imgOf(d)}" alt=""></a>${wiki(d.summary)}${first}`, { right: moreBtn(docHref(d)) });
  }
  function headerOnly(id, key) {
    const d = findDoc(id);
    if (!d) return '';
    return box(`<a href="${docHref(d)}">${esc(t(key))}: ${esc(titleOf(d))}</a>`, '', { right: moreBtn(docHref(d)) });
  }
  function newsBox() {
    const list = content.filter(d => d.date).sort((a, b) => String(b.date).localeCompare(String(a.date))).slice(0, S.newsCount || 5);
    if (!list.length) return '';
    const pic = list.find(d => d.image) || list[0];
    const items = list.map(d => `<li><a href="#/timeline">${esc(fmt(d.date, MD))}</a>, ${d.news ? inline(d.news) : `<b>${linkDoc(d)}</b> — ${esc(shortText(d, 46))}`}</li>`).join('');
    const lines = (S.newsLines || []).map(l => `<p class="news-line"><b>${esc(tr(l.label))}:</b> ${(l.items || []).map(x => inline(x)).join(' · ')}</p>`).join('');
    return box(esc(t('news')), `<a class="thumb-r" href="${docHref(pic)}"><img src="${imgOf(pic)}" alt=""></a><ul>${items}</ul>${lines}`, { right: whatBtn('#/recent') });
  }
  function historyBox() {
    const btns = `<span class="pill-group"><button class="pill-btn" data-hist="-1">${esc(t('yesterday'))}</button><button class="pill-btn" data-hist="1">${esc(t('tomorrow'))}</button></span>`;
    return box(esc(t('today_history')), historyInner(), { right: btns, bodyId: 'histBody', after: `<div class="mp-more"><a href="#/timeline">${esc(t('more_dots'))}</a></div>` });
  }
  function historyInner() {
    const d = histDate, mm = d.getMonth() + 1, dd = d.getDate();
    const items = content.filter(x => { const p = pd(x.date); return p && p.getMonth() + 1 === mm && p.getDate() === dd; })
      .sort((a, b) => String(a.date).localeCompare(String(b.date)));
    const special = S.specialDays && S.specialDays[pad(mm) + '-' + pad(dd)];
    const prev = new Date(d); prev.setDate(dd - 1);
    const next = new Date(d); next.setDate(dd + 1);
    const nowY = new Date().getFullYear();
    const pic = items.find(x => x.image) || items[0];
    let html = pic ? `<a class="thumb-r" href="${docHref(pic)}"><img src="${imgOf(pic)}" alt=""></a>` : '';
    html += `<p><b><a href="#/timeline">${esc(fmt(d, MD))}</a></b>${special ? `: <b>${inline(special)}</b>` : ''}</p>`;
    html += items.length
      ? `<ul>${items.map(x => { const y = pd(x.date).getFullYear(); const ago = nowY - y; return `<li><a href="#/timeline">${esc(fmt(x.date, YR))}</a> - <b>${linkDoc(x)}</b> <span class="muted">(${esc(ago > 0 ? t('years_ago', { n: ago }) : t('this_year'))})</span></li>`; }).join('')}</ul>`
      : `<p class="muted">${esc(t('no_history'))}</p>`;
    html += `<p>${esc(t('other_dates'))}: <a href="#" data-hist="-1">${esc(fmt(prev, MD))}</a> - <b>${esc(fmt(d, MD))}</b> - <a href="#" data-hist="1">${esc(fmt(next, MD))}</a></p>`;
    return html;
  }
  function dykBox() {
    if (!S.didYouKnow || !S.didYouKnow.length) return '';
    return box(esc(t('dyk')), `<ul>${S.didYouKnow.map(x => `<li>${inline(x)}</li>`).join('')}</ul>`, { right: whatBtn('') });
  }

  /* =========================================================
     문서
     ========================================================= */
  function infoboxHTML(d) {
    const rows = [];
    if (d.type) rows.push([t('ib_type'), `<a href="#/category/${enc(d.type)}">${esc(d.type)}</a>`]);
    if (d.date) rows.push([t('ib_date'), esc(fmt(d.date))]);
    if (d.platform) rows.push([t('ib_platform'), esc(tr(d.platform))]);
    (d.info || []).forEach(r => rows.push([tr(r.label), inline(r.value)]));
    if (d.link) rows.push([t('ib_link'), `<a class="ext" href="${esc(d.link)}" target="_blank" rel="noopener">${esc(t('ib_open'))}</a>`]);
    if (d.tags && d.tags.length) rows.push([t('ib_tags'), d.tags.map(x => `<a href="#/search?q=${enc(x)}">#${esc(x)}</a>`).join(' ')]);
    return `<table class="infobox"><tr><th colspan="2" class="ib-title">${esc(titleOf(d))}</th></tr>
      <tr><td colspan="2" class="ib-img"><img src="${imgOf(d)}" alt="">${d.caption ? `<div class="ib-cap">${inline(d.caption)}</div>` : ''}</td></tr>
      ${rows.map(r => `<tr><th>${esc(r[0])}</th><td>${r[1]}</td></tr>`).join('')}</table>`;
  }

  function pageDoc(id) {
    const d = findDoc(id);
    if (!d) return pageMissing(id);
    const secs = d.sections || [];
    const title = titleOf(d);
    const tocSide = secs.length ? `<a href="#" data-jump="top">${esc(t('top'))}</a>` + secs.map((s, i) => `<a href="#" data-jump="s-${i}">${esc(plain(s.h))}</a>`).join('') : '';
    const tocInline = secs.length > 1 ? `<div class="toc-inline"><b>${esc(t('toc'))}</b><ol>${secs.map((s, i) => `<li><a href="#" data-jump="s-${i}">${esc(plain(s.h))}</a></li>`).join('')}</ol></div>` : '';
    const body = (d.infobox === false ? '' : infoboxHTML(d)) + wiki(d.summary) + tocInline +
      secs.map((s, i) => `<section class="sec" id="s-${i}"><h2 class="sec-h"><span class="sec-tg">${icon('chev')}</span><span>${inline(s.h)}</span></h2>
        <div class="sec-b clear">${s.image ? `<figure class="figure" style="margin-top:0"><img src="${esc(s.image)}" alt="">${s.caption ? `<figcaption>${inline(s.caption)}</figcaption>` : ''}</figure>` : ''}${wiki(s.t)}</div></section>`).join('');
    return {
      title, edited: d.updated || d.date,
      html: layout({ title, tabs: pageTabs(d.id, 'read'), body, toc: tocSide, cats: catsOf(d), sub: true }),
      after: setupToc
    };
  }

  function pageMissing(id) {
    const name = id || '';
    return {
      title: name,
      html: layout({
        title: name,
        tabs: tabs([{ label: t('article'), href: location.hash, on: true }, { label: t('talk'), href: '#/talk/' + enc(name) }], []),
        body: `<div class="notice">${esc(t('missing_body', { q: name }))}</div><p><a href="#/search?q=${enc(name)}">${esc(t('search_for', { q: name }))}</a></p>`
      })
    };
  }

  function docSource(d) {
    let s = tr(d.summary) + '\n';
    (d.sections || []).forEach(x => { s += `\n== ${tr(x.h)} ==\n${tr(x.t)}\n`; });
    catsOf(d).forEach(c => { s += `\n[[분류:${c}]]`; });
    return s;
  }
  function pageTalk(id) {
    const d = id ? findDoc(id) : null;
    const x = id ? (d ? titleOf(d) : id) : t('main_page');
    return {
      title: t('talk_of', { x }),
      html: layout({ title: t('talk_of', { x }), tabs: pageTabs(d ? d.id : (id || ''), 'talk'), body: `<div class="notice">${S.talkEmpty ? inline(S.talkEmpty) : esc(t('talk_empty'))}</div>` })
    };
  }
  function pageSource(id) {
    const d = id ? findDoc(id) : null;
    if (id && !d) return pageMissing(id);
    const x = d ? titleOf(d) : t('main_page');
    const raw = d ? docSource(d) : '{{대문/환영}}\n{{대문/떡밥 찾기}}\n{{대문/참여하기}}\n{{대문/소개}}\n{{대문/오늘의 투샷}}\n{{대문/알찬 글}}\n{{대문/새로 들어온 소식}}\n{{대문/오늘의 역사}}\n{{대문/알고 계십니까}}\n{{대문/자매 프로젝트}}\n\n<!-- 대문은 data.js 에서 고칠 수 있어요 -->';
    return {
      title: t('source_of', { x }),
      html: layout({ title: t('source_of', { x }), tabs: pageTabs(d ? d.id : '', 'source'), body: `<p class="muted">${esc(t('source_note'))}</p><textarea class="raw" readonly>${esc(raw)}</textarea>` })
    };
  }
  function pageHistory(id) {
    const d = id ? findDoc(id) : null;
    if (id && !d) return pageMissing(id);
    let items;
    if (d) {
      const h = d.history || [{ date: d.updated || d.date, user: [].concat(d.editors || d.editor || [])[0], note: t('hist_created') }];
      items = h.map(e => `<li>${esc(fmt(e.date) || '—')} . . <a href="#/contributors">${esc(e.user || t('anon'))}</a> <span class="muted">(${esc(tr(e.note) || '')})</span></li>`);
    } else {
      items = recentList().map(x => `<li>${esc(fmt(x.updated || x.date) || '—')} . . <b>${linkDoc(x)}</b> . . <a href="#/contributors">${esc([].concat(x.editors || x.editor || [])[0] || t('anon'))}</a></li>`);
    }
    const x = d ? titleOf(d) : t('main_page');
    return { title: t('history_of', { x }), html: layout({ title: t('history_of', { x }), tabs: pageTabs(d ? d.id : '', 'history'), body: `<ul class="hist">${items.join('')}</ul>` }) };
  }

  /* ---------- 특수 문서들 ---------- */
  function docItem(d, extra) {
    return `<li>${linkDoc(d)}${d.type ? `<span class="tl-type">${esc(d.type)}</span>` : ''}${extra || ''}</li>`;
  }
  function initial(s) {
    const c = String(s).charAt(0);
    const code = c.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) return 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'.charAt(Math.floor((code - 0xAC00) / 588)).replace(/[ㄲㄸㅃㅆㅉ]/, m => ({ 'ㄲ': 'ㄱ', 'ㄸ': 'ㄷ', 'ㅃ': 'ㅂ', 'ㅆ': 'ㅅ', 'ㅉ': 'ㅈ' })[m]);
    return c.toUpperCase();
  }
  function special(title, body) { return { title, html: layout({ title, tabs: specialTabs(), body }) }; }

  function pageAll() {
    const sorted = content.slice().sort((a, b) => titleOf(a).localeCompare(titleOf(b), LOCALE[lang]));
    const groups = {};
    sorted.forEach(d => { const k = initial(titleOf(d)); (groups[k] = groups[k] || []).push(d); });
    const body = `<p>${esc(t('all_desc', { n: num(content.length) }))}</p>` +
      Object.keys(groups).map(k => `<div class="group-h">${esc(k)}</div><ul class="list-cols">${groups[k].map(d => docItem(d)).join('')}</ul>`).join('');
    return special(t('all_docs'), body);
  }
  function recentList() {
    return content.slice().sort((a, b) => String(b.updated || b.date || '').localeCompare(String(a.updated || a.date || '')));
  }
  function pageRecent() {
    const body = `<p>${esc(t('recent_desc'))}</p><ul class="hist">${recentList().map(d => `<li>${esc(fmt(d.updated || d.date) || '—')} . . <b>${linkDoc(d)}</b>${d.type ? `<span class="tl-type">${esc(d.type)}</span>` : ''}</li>`).join('')}</ul>`;
    return special(t('recent'), body);
  }
  function pageTimeline() {
    const list = content.filter(d => d.date).sort((a, b) => String(a.date).localeCompare(String(b.date)));
    const years = {};
    list.forEach(d => { const y = pd(d.date).getFullYear(); (years[y] = years[y] || []).push(d); });
    const body = `<p>${esc(t('timeline_desc'))}</p>` + Object.keys(years).sort().map(y =>
      `<h2 class="tl-year">${esc(fmt(new Date(+y, 0, 1), YR))}</h2><ul>${years[y].map(d => `<li><b>${esc(fmt(d.date, MD))}</b> — ${linkDoc(d)}${d.type ? `<span class="tl-type">${esc(d.type)}</span>` : ''}</li>`).join('')}</ul>`).join('');
    return special(t('timeline'), body);
  }
  function pageCategory(name) {
    const list = content.filter(d => catsOf(d).includes(name)).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const body = `<p>${esc(t('cat_count', { n: num(list.length) }))}</p><ul class="list-cols">${list.map(d => docItem(d, d.date ? ` <span class="muted">(${esc(fmt(d.date))})</span>` : '')).join('')}</ul>`;
    return special(t('category_of', { x: name }), body);
  }
  function pageCategories() {
    const m = new Map();
    content.forEach(d => catsOf(d).forEach(c => m.set(c, (m.get(c) || 0) + 1)));
    const body = `<p>${esc(t('cats_desc'))}</p><ul class="list-cols">${Array.from(m.entries()).sort((a, b) => b[1] - a[1]).map(([c, n]) => `<li><a href="#/category/${enc(c)}">${esc(c)}</a> <span class="muted">(${num(n)})</span></li>`).join('')}</ul>`;
    return special(t('cat_list'), body);
  }
  function pageContributors() {
    const list = contributors();
    const body = `<p>${esc(t('contrib_desc', { n: num(list.length) }))}</p><ul class="list-cols">${list.map(([n, c]) => `<li><b>${esc(n)}</b> <span class="muted">— ${esc(t('docs_by', { n: num(c) }))}</span></li>`).join('')}</ul>`;
    return special(t('contributors'), body);
  }
  function pageSearch(q) {
    const res = searchDocs(q);
    const mark = s => {
      const e = esc(s);
      if (!q.trim()) return e;
      const qq = esc(q.trim()).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return e.replace(new RegExp(qq, 'gi'), m => `<mark>${m}</mark>`);
    };
    const snip = d => {
      const full = plain(d.summary) + ' ' + (d.sections || []).map(s => plain(s.t)).join(' ');
      const i = full.toLowerCase().indexOf(q.trim().toLowerCase());
      const start = Math.max(0, i - 30);
      return (start ? '…' : '') + full.slice(start, start + 110) + (full.length > start + 110 ? '…' : '');
    };
    const body = `<p>${res.length ? esc(t('results_for', { q, n: num(res.length) })) : esc(t('no_results', { q }))}</p>
      <ul class="results">${res.map(d => `<li><div class="r-t">${linkDoc(d)}</div><div class="r-s">${mark(snip(d))}</div><small>${esc([d.type, fmt(d.date)].filter(Boolean).join(' · '))}</small></li>`).join('')}</ul>`;
    return special(t('search_results'), body);
  }

  /* ---------- 목차: 지금 읽는 곳 표시 ---------- */
  let tocObs;
  function setupToc() {
    if (tocObs) tocObs.disconnect();
    const links = $$('.toc-in a[data-jump^="s-"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    tocObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.classList.toggle('on', a.dataset.jump === en.target.id));
      });
    }, { rootMargin: '0px 0px -70% 0px' });
    $$('.sec').forEach(s => tocObs.observe(s));
  }

  /* ---------- 바닥글 ---------- */
  function footerHTML(edited) {
    const f = S.footer || {};
    return `<div>${edited ? `<p>${esc(t('last_edited', { d: fmt(edited) }))}</p>` : ''}
      ${(f.lines || []).map(l => `<p>${inline(l)}</p>`).join('')}
      <div class="f-links">${(f.links || []).map(l => aTo(l.to, '', esc(tr(l.label)))).join('')}</div></div>
      <div class="badges">${(f.badges || []).map(b => `<span class="badge"><span class="b-e">${b.emoji || ''}</span><span>${esc(tr(b.top))}<br><b>${esc(tr(b.bottom))}</b></span></span>`).join('')}</div>`;
  }

  /* =========================================================
     주소(#/...)에 따라 화면 바꾸기
     ========================================================= */
  function route() {
    const raw = location.hash.replace(/^#/, '') || '/';
    const qi = raw.indexOf('?');
    const path = qi >= 0 ? raw.slice(0, qi) : raw;
    const q = new URLSearchParams(qi >= 0 ? raw.slice(qi + 1) : '');
    const parts = path.split('/').filter(Boolean).map(p => { try { return decodeURIComponent(p); } catch (e) { return p; } });
    const a = parts[0];
    const b = parts.slice(1).join('/');
    let page;
    switch (a) {
      case undefined: page = pageMain(); break;
      case 'wiki': page = pageDoc(b); break;
      case 'category': page = pageCategory(b); break;
      case 'categories': page = pageCategories(); break;
      case 'all': page = pageAll(); break;
      case 'recent': page = pageRecent(); break;
      case 'timeline': page = pageTimeline(); break;
      case 'contributors': page = pageContributors(); break;
      case 'search': page = pageSearch(q.get('q') || ''); break;
      case 'talk': page = pageTalk(b); break;
      case 'source': page = pageSource(b); break;
      case 'history': page = pageHistory(b); break;
      case 'random': {
        const d = content[Math.floor(Math.random() * content.length)];
        if (d) { location.replace(docHref(d)); return; }
        page = pageMain(); break;
      }
      default: page = pageDoc(parts.join('/'));
    }
    $('#main').innerHTML = page.html;
    $('#footer').innerHTML = footerHTML(page.edited);
    document.title = page.title ? `${page.title} - ${tr(S.name)}` : `${tr(S.name)}, ${tr(S.tagline)}`;
    closeDrawer(); hidePopover();
    const sg = $('#suggest'); if (sg) sg.hidden = true;
    $('#hdr').classList.remove('searching');
    if (page.after) page.after();
    window.scrollTo(0, 0);
  }

  /* ---------- 클릭 처리 ---------- */
  document.addEventListener('click', e => {
    const tg = e.target;
    if (!tg.closest('#popover') && !tg.closest('[data-lang-btn],[data-tools]')) hidePopover();
    if (!tg.closest('#searchWrap') && !tg.closest('#mSearch')) { const sg = $('#suggest'); if (sg) sg.hidden = true; }

    const el = tg.closest('[data-soon],[data-lang-btn],[data-lang],[data-tools],[data-aside],[data-jump],[data-hist],[data-copy],[data-print],[data-close],[data-banner-x],.sec-h,#menuBtn,#mSearch,#searchBack,#scrim');
    if (!el) return;

    if (el.matches('[data-soon]')) { e.preventDefault(); toast(t('coming_soon')); return; }
    if (el.matches('[data-lang-btn]')) { e.preventDefault(); openPopover(el, langMenu()); return; }
    if (el.matches('[data-tools]')) { e.preventDefault(); openPopover(el, toolsMenu()); return; }
    if (el.matches('[data-lang]')) {
      e.preventDefault();
      lang = el.dataset.lang; store.set('lang', lang);
      renderShell(); applySettings(); route();
      return;
    }
    if (el.matches('[data-aside]')) { settings.aside = el.dataset.aside; store.set('aside', settings.aside); applySettings(); return; }
    if (el.matches('[data-jump]')) {
      e.preventDefault();
      const id = el.dataset.jump;
      if (id === 'top') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      const target = document.getElementById(id);
      if (target) { target.classList.add('open'); target.scrollIntoView({ behavior: 'smooth' }); }
      return;
    }
    if (el.matches('[data-hist]')) {
      e.preventDefault();
      histDate = new Date(histDate.getFullYear(), histDate.getMonth(), histDate.getDate() + (+el.dataset.hist));
      const hb = $('#histBody'); if (hb) hb.innerHTML = historyInner();
      return;
    }
    if (el.matches('[data-copy]')) {
      e.preventDefault(); hidePopover();
      const done = () => toast(t('copied'));
      if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done); else done();
      return;
    }
    if (el.matches('[data-print]')) { e.preventDefault(); hidePopover(); window.print(); return; }
    if (el.matches('[data-banner-x]')) { store.set(el.dataset.bannerX, 'x'); const b = $('#banner'); if (b) b.remove(); return; }
    if (el.matches('.sec-h')) { if (mqPhone.matches) el.parentElement.classList.toggle('open'); return; }
    if (el.matches('#menuBtn')) { openDrawer(); return; }
    if (el.matches('[data-close],#scrim')) { closeDrawer(); return; }
    if (el.matches('#mSearch')) { $('#hdr').classList.add('searching'); setTimeout(() => $('#q').focus(), 0); return; }
    if (el.matches('#searchBack')) { $('#hdr').classList.remove('searching'); $('#suggest').hidden = true; return; }
  });

  document.addEventListener('change', e => {
    const el = e.target;
    if (!el.matches('[data-set]')) return;
    settings[el.dataset.set] = el.value;
    store.set(el.dataset.set, el.value);
    applySettings();
    renderAppearance();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); hidePopover(); } });
  if (mqDark.addEventListener) mqDark.addEventListener('change', applySettings);
  window.addEventListener('hashchange', route);

  /* ---------- 시작! ---------- */
  applySettings();
  renderShell();
  route();
})();
