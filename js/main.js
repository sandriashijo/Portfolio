/* Portfolio page logic: renders content from data.js, text effects, background, contact form. */
(function () {
  'use strict';
  var D = window.SITE, doc = document, root = doc.documentElement;
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var S = window.Sanjo || { react: function () {}, say: function () {}, look: function () {}, fx: function () {}, setEnabled: function () {}, handPoint: function () { return { x: innerWidth - 60, y: innerHeight - 120 }; } };
  root.classList.add('js');

  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function h(tag, cls, txt) { var e = doc.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } return null; }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- theme ---------- */
  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>';
  var themeBtn = $('#themeBtn');
  function isLight() { return root.dataset.theme === 'light'; }
  function paintThemeBtn() {
    themeBtn.innerHTML = isLight() ? MOON : SUN;
    themeBtn.setAttribute('aria-label', isLight() ? 'Switch to dark theme' : 'Switch to light theme');
  }
  paintThemeBtn();
  themeBtn.addEventListener('click', function () {
    root.dataset.theme = isLight() ? 'dark' : 'light';
    store('sj-theme', root.dataset.theme);
    paintThemeBtn(); readAcc(); drawStatic();
    var m = doc.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', isLight() ? '#EAF3FC' : '#0B1F3A');
    Term.push('$ toggle --theme', '> mode: ' + (isLight() ? 'light' : 'dark'));
    S.react(isLight() ? 'themeLight' : 'themeDark');
  });

  /* ---------- Sanjo on/off ---------- */
  var sjBtn = $('#sjToggle');
  function paintSj(on) { sjBtn.setAttribute('aria-pressed', on ? 'true' : 'false'); $('.sj-state', sjBtn).textContent = on ? 'on' : 'off'; }
  var sjOn = store('sj-sanjo') !== 'off';
  S.setEnabled(sjOn); paintSj(sjOn);
  sjBtn.addEventListener('click', function () { sjOn = !sjOn; store('sj-sanjo', sjOn ? 'on' : 'off'); S.setEnabled(sjOn); paintSj(sjOn); if (sjOn) S.react('hero'); });

  /* ---------- terminal ---------- */
  var Term = (function () {
    var el = $('#term'), lines = [], q = [], busy = false;
    function trim() { while (lines.length > 6) lines.shift(); }
    function render() { el.textContent = lines.join('\n') + '_'; }
    function next() {
      if (!q.length) { busy = false; return; }
      busy = true; var s = q.shift(); lines.push(''); var i = 0;
      if (RM) { lines[lines.length - 1] = s; trim(); render(); next(); return; }
      var iv = setInterval(function () {
        i++; lines[lines.length - 1] = s.slice(0, i); trim(); render();
        if (i >= s.length) { clearInterval(iv); setTimeout(next, 140); }
      }, 18);
    }
    return { push: function () { for (var i = 0; i < arguments.length; i++) q.push(arguments[i]); if (q.length > 8) q.splice(0, q.length - 8); if (!busy) next(); } };
  })();

  /* ---------- render content ---------- */
  var nameEl = $('#name'), chars = [];
  var CH = '01#$%&*<>/=+';
  [D.name.first, D.name.last].forEach(function (w, li) {
    var ln = h('span', 'ln');
    for (var i = 0; i < w.length; i++) {
      var c = h('span', 'ch', w[i]); c.setAttribute('data-c', w[i]); c.style.animationDelay = ((li * 7 + i) * .14) + 's';
      (function (c) { c.addEventListener('mouseenter', function () { if (RM) return; var n = 0, iv = setInterval(function () { n++; c.textContent = n < 4 ? CH[Math.floor(Math.random() * CH.length)] : c.getAttribute('data-c'); if (n >= 4) clearInterval(iv); }, 50); }); })(c);
      ln.appendChild(c); chars.push(c);
    }
    nameEl.appendChild(ln);
  });
  nameEl.setAttribute('aria-label', D.name.first + ' ' + D.name.last);
  $$('.ch', nameEl).forEach(function (c) { c.setAttribute('aria-hidden', 'true'); });

  $('#intro').innerHTML = D.intro;
  D.heroChips.forEach(function (t) { $('#heroChips').appendChild(h('span', 'pill', t)); });

  D.about.paragraphs.forEach(function (p) { var e = h('p'); e.innerHTML = p; $('#aboutText').appendChild(e); });
  D.about.facts.forEach(function (f) { var r = h('div', 'fact'); r.appendChild(h('span', 'lbl', f[0])); r.appendChild(h('span', '', f[1])); $('#facts').appendChild(r); });
  D.about.focus.forEach(function (f, i) {
    var c = h('div', 'card reveal'); c.style.setProperty('--rd', (i * 90) + 'ms');
    c.appendChild(h('span', 'n', '0' + (i + 1))); c.appendChild(h('h3', '', f.title)); c.appendChild(h('p', '', f.text)); $('#focus').appendChild(c);
  });
  $('#aim').innerHTML = '<b>// what I am aiming for</b>' + D.about.aim;

  D.skills.forEach(function (g, i) {
    var c = h('div', 'card reveal'); c.style.setProperty('--rd', (i * 80) + 'ms');
    c.appendChild(h('div', 'lbl', g.title));
    var row = h('div', 'chip-row');
    g.items.forEach(function (it) { row.appendChild(h('span', 'chip' + (g.learn ? ' learn' : ''), it)); });
    c.appendChild(row); $('#skills-grid').appendChild(c);
  });

  D.projects.forEach(function (p, i) {
    var c = h('article', 'card proj reveal' + (p.featured ? ' feat' : '')); c.style.setProperty('--rd', (i * 80) + 'ms');
    if (p.featured) c.appendChild(h('span', 'badge-feat', 'featured'));
    c.appendChild(h('span', 'tag', p.tag)); c.appendChild(h('h3', '', p.title)); c.appendChild(h('p', '', p.text));
    var st = h('div', 'stack'); p.stack.forEach(function (s) { st.appendChild(h('span', '', s)); }); c.appendChild(st);
    if (p.link) { var l = h('div', 'links'), a = h('a', '', 'View on GitHub ↗'); a.href = p.link; a.target = '_blank'; a.rel = 'noopener noreferrer'; l.appendChild(a); c.appendChild(l); }
    $('#proj-grid').appendChild(c);
  });

  D.experience.forEach(function (e, i) {
    var c = h('article', 'card exp reveal'); c.style.setProperty('--rd', (i * 90) + 'ms');
    c.appendChild(h('div', 'when', e.when));
    var b = h('div'); b.appendChild(h('h3', '', e.role)); b.appendChild(h('p', 'org', e.org));
    var ul = h('ul'); e.points.forEach(function (p) { ul.appendChild(h('li', '', p)); }); b.appendChild(ul);
    c.appendChild(b); $('#exp-list').appendChild(c);
  });

  D.credentials.forEach(function (k, i) {
    var c = h('article', 'card cred reveal'); c.style.setProperty('--rd', (i * 70) + 'ms');
    c.appendChild(h('span', 'iss', k.issuer)); c.appendChild(h('h3', '', k.title));
    if (k.note) c.appendChild(h('p', 'note', k.note));
    if (k.grade) c.appendChild(h('span', 'grade', k.grade));
    $('#cred-grid').appendChild(c);
  });

  D.journey.forEach(function (j, i) {
    var it = h('div', 'tli reveal'); it.style.setProperty('--rd', (i * 60) + 'ms');
    it.appendChild(h('div', 'when', j.when)); it.appendChild(h('h3', '', j.title)); it.appendChild(h('p', '', j.text)); $('#tl-items').appendChild(it);
  });

  $('#contactText').textContent = D.contact.text;
  (function () {
    var box = $('#links-list');
    function row(label, build) { var r = h('div', 'lrow'); r.appendChild(h('span', 'lbl', label)); var v = h('div', 'val'); build(v); r.appendChild(v); box.appendChild(r); }
    row('Email', function (v) {
      var a = h('a', '', D.links.email); a.href = 'mailto:' + D.links.email; v.appendChild(a);
      var b = h('button', 'copy', 'copy'); b.type = 'button'; b.setAttribute('aria-label', 'Copy email address');
      b.addEventListener('click', function () {
        function done(ok) { b.textContent = ok ? 'copied' : 'select it'; setTimeout(function () { b.textContent = 'copy'; }, 1600); }
        try { navigator.clipboard.writeText(D.links.email).then(function () { done(true); }, function () { sel(); done(false); }); } catch (e) { sel(); done(false); }
        function sel() { try { var r = doc.createRange(); r.selectNodeContents(a); var s = getSelection(); s.removeAllRanges(); s.addRange(r); } catch (e) {} }
      });
      v.appendChild(b);
    });
    row('LinkedIn', function (v) { var a = h('a', '', D.links.linkedinLabel + ' ↗'); a.href = D.links.linkedin; a.target = '_blank'; a.rel = 'noopener noreferrer'; v.appendChild(a); });
    row('GitHub', function (v) { var a = h('a', '', D.links.githubLabel + ' ↗'); a.href = D.links.github; a.target = '_blank'; a.rel = 'noopener noreferrer'; v.appendChild(a); });
  })();
  $('#heroGit').href = D.links.github;
  $('#footerText').textContent = D.footer;

  /* ---------- hero text effects ---------- */
  var dtick = null, tiv = null, lastGl = 0;
  function glitch() { if (RM) return; lastGl = Date.now(); nameEl.classList.remove('gl'); void nameEl.offsetWidth; nameEl.classList.add('gl'); setTimeout(function () { nameEl.classList.remove('gl'); }, 480); }
  function decode() {
    clearInterval(dtick);
    if (RM) { chars.forEach(function (c) { c.textContent = c.getAttribute('data-c'); }); return; }
    var t0 = 0;
    chars.forEach(function (c) { c.textContent = CH[Math.floor(Math.random() * CH.length)]; });
    dtick = setInterval(function () {
      t0 += 45; var done = 0;
      chars.forEach(function (c, i) { if (t0 > 350 + i * 80) { c.textContent = c.getAttribute('data-c'); done++; } else c.textContent = CH[Math.floor(Math.random() * CH.length)]; });
      if (done === chars.length) { clearInterval(dtick); glitch(); }
    }, 45);
  }
  function typeInto(el, s, sp) {
    clearInterval(tiv);
    if (RM) { el.textContent = s; return; }
    el.textContent = ''; var i = 0;
    tiv = setInterval(function () { i++; el.textContent = s.slice(0, i); if (i >= s.length) clearInterval(tiv); }, sp);
  }
  var ri = 0, rj = 0, del = false, rt, roleEl = $('#role');
  function typeRole() {
    var s = D.roles[ri];
    if (RM) { roleEl.textContent = D.roles[0]; return; }
    if (!del) { rj++; roleEl.textContent = s.slice(0, rj); if (rj === s.length) { del = true; rt = setTimeout(typeRole, 1700); return; } rt = setTimeout(typeRole, 65); }
    else { rj--; roleEl.textContent = s.slice(0, rj); if (rj === 0) { del = false; ri = (ri + 1) % D.roles.length; rt = setTimeout(typeRole, 300); return; } rt = setTimeout(typeRole, 32); }
  }
  function intro() { decode(); typeInto($('#eb'), D.eyebrow, 28); clearTimeout(rt); ri = 0; rj = 0; del = false; roleEl.textContent = ''; rt = setTimeout(typeRole, 1500); }
  nameEl.addEventListener('click', function () { intro(); S.react('hero'); Term.push('$ ./replay_intro.sh'); });
  setInterval(function () { if (!RM && scrollY < 600 && Date.now() - lastGl > 7000) glitch(); }, 7000);
  intro();
  Term.push.apply(Term, D.terminal);

  var mvQueued = false, mvE = null;
  doc.addEventListener('mousemove', function (e) {
    mvE = e;
    if (!RM && S.fx && Date.now() - (doc._lt || 0) > 70) { doc._lt = Date.now(); S.fx('dot', e.clientX - 3, e.clientY - 3, { dx: 0, dy: 10, d: 600 }); }
    if (mvQueued || window.scrollY > 700) return; mvQueued = true;
    requestAnimationFrame(function () {
      mvQueued = false;
      chars.forEach(function (c) { var b = c.getBoundingClientRect(), d = Math.hypot(mvE.clientX - (b.left + b.width / 2), mvE.clientY - (b.top + b.height / 2)); c.style.setProperty('--k', Math.max(0, 1 - d / 110).toFixed(2)); });
    });
  }, { passive: true });
  doc.addEventListener('mouseleave', function () { chars.forEach(function (c) { c.style.setProperty('--k', 0); }); });

  /* ---------- background that fills the whole page ---------- */
  var cv = $('#bgc'), ctx = cv.getContext('2d'), W = 0, H = 0, VH = 0, dpr = 1, paths = [], dust = [], acc = '127,240,255', lastW = 0;
  function readAcc() { acc = (getComputedStyle(root).getPropertyValue('--ac-rgb') || '').trim() || '127,240,255'; }
  function build() {
    dpr = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight; VH = Math.round(H * 1.8); lastW = W;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paths = []; dust = [];
    var n = cl(Math.round(W * VH / 55000), 18, 50), p, s;
    for (p = 0; p < n; p++) {
      var gx = Math.floor(Math.random() * (W / 32)) * 32, gy = Math.floor(Math.random() * (VH / 32)) * 32, pts = [[gx, gy]], hz = Math.random() < .5, x = gx, y = gy;
      for (s = 0; s < 6; s++) {
        var len = 32 * (1 + Math.floor(Math.random() * 4)) * (Math.random() < .5 ? -1 : 1);
        if (hz) x = cl(x + len, 0, W); else y = cl(y + len, 0, VH);
        pts.push([x, y]); hz = !hz;
      }
      var L = 0, segs = [];
      for (s = 1; s < pts.length; s++) { var l = Math.abs(pts[s][0] - pts[s - 1][0]) + Math.abs(pts[s][1] - pts[s - 1][1]); segs.push(l); L += l; }
      if (L < 64) { p--; continue; }
      paths.push({ pts: pts, segs: segs, L: L, pos: Math.random() * L, sp: .6 + Math.random() * 1.3 });
    }
    for (p = 0; p < cl(Math.round(W * VH / 28000), 24, 70); p++) dust.push({ x: Math.random() * W, y: Math.random() * VH, r: .8 + Math.random() * 1.6, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 });
  }
  function posAt(p, d) {
    var i = 0; while (i < p.segs.length - 1 && d > p.segs[i]) { d -= p.segs[i]; i++; }
    var a = p.pts[i], b = p.pts[i + 1], f = p.segs[i] ? Math.min(1, d / p.segs[i]) : 0;
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
  }
  function drawLayer(animate) {
    var k, q, j, p;
    ctx.strokeStyle = 'rgba(' + acc + ',.2)'; ctx.lineWidth = 1.4; ctx.beginPath();
    for (k = 0; k < paths.length; k++) { p = paths[k]; ctx.moveTo(p.pts[0][0], p.pts[0][1]); for (q = 1; q < p.pts.length; q++) ctx.lineTo(p.pts[q][0], p.pts[q][1]); }
    ctx.stroke();
    ctx.beginPath();
    for (k = 0; k < paths.length; k++) { var e = paths[k].pts[paths[k].pts.length - 1]; ctx.moveTo(e[0] + 3.5, e[1]); ctx.arc(e[0], e[1], 3.5, 0, 6.28); }
    ctx.stroke();
    for (k = 0; k < paths.length; k++) {
      p = paths[k]; if (animate) p.pos = (p.pos + p.sp) % p.L;
      for (j = 0; j < 8; j++) {
        var d = p.pos - j * 5; if (d < 0) continue;
        var pt = posAt(p, d); ctx.fillStyle = 'rgba(' + acc + ',' + ((1 - j / 8) * .95).toFixed(2) + ')';
        ctx.beginPath(); ctx.arc(pt[0], pt[1], 2.9 - j * .3, 0, 6.28); ctx.fill();
      }
    }
    ctx.fillStyle = 'rgba(' + acc + ',.3)';
    for (k = 0; k < dust.length; k++) {
      var d2 = dust[k];
      if (animate) { d2.x += d2.vx; d2.y += d2.vy; if (d2.x < 0 || d2.x > W) d2.vx *= -1; if (d2.y < 0 || d2.y > VH) d2.vy *= -1; }
      ctx.beginPath(); ctx.arc(d2.x, d2.y, d2.r, 0, 6.28); ctx.fill();
    }
  }
  function draw(animate) {
    ctx.clearRect(0, 0, W, H);
    var off = ((window.scrollY || 0) * .45) % VH;
    ctx.save(); ctx.translate(0, -off); drawLayer(animate); ctx.restore();
    ctx.save(); ctx.translate(0, VH - off); drawLayer(false); ctx.restore();
  }
  function drawStatic() { if (RM) draw(false); }
  function loop() { draw(true); requestAnimationFrame(loop); }
  readAcc(); build();
  if (RM) draw(false); else requestAnimationFrame(loop);
  window.addEventListener('resize', function () { if (Math.abs(innerWidth - lastW) > 40 || RM) { build(); drawStatic(); } });
  if (RM) window.addEventListener('scroll', function () { draw(false); }, { passive: true });

  /* ---------- scroll: progress bar, nav, reveal, section reactions ---------- */
  var prog = $('#prog'), tl = $('.tl'), tlFill = $('.tl-fill'), tlItems = $$('.tli');
  var scQueued = false;
  function onScroll() {
    scQueued = false;
    var max = doc.documentElement.scrollHeight - innerHeight;
    prog.style.width = (max > 0 ? cl(scrollY / max, 0, 1) * 100 : 0).toFixed(1) + '%';
    var r = tl.getBoundingClientRect(), line = innerHeight * .65;
    tlFill.style.height = cl(line - r.top - 6, 0, r.height - 12) + 'px';
    tlItems.forEach(function (it) { it.classList.toggle('on', it.getBoundingClientRect().top < line); });
  }
  window.addEventListener('scroll', function () { if (!scQueued) { scQueued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  var revealIO = null;
  if ('IntersectionObserver' in window) {
    revealIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } }); }, { threshold: .1, rootMargin: '0px 0px -6% 0px' });
  }
  $$('.reveal').forEach(function (el) {
    var r = el.getBoundingClientRect();
    if (!revealIO || RM || r.top < innerHeight * .95) el.classList.add('in'); else { el.classList.add('pre'); revealIO.observe(el); }
  });

  function scramble(el) {
    var fin = el.getAttribute('data-final') || el.textContent; el.setAttribute('data-final', fin);
    if (RM) { el.textContent = fin; return; }
    var f = 0, iv = setInterval(function () {
      f++; var out = '';
      for (var i = 0; i < fin.length; i++) out += (fin[i] === ' ' || i < f / 1.5) ? fin[i] : CH[Math.floor(Math.random() * CH.length)];
      el.textContent = out; if (f > fin.length * 1.5 + 2) { clearInterval(iv); el.textContent = fin; }
    }, 28);
  }
  var seen = {}, headIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting && !seen[e.target.id]) { seen[e.target.id] = 1; scramble($('h2', e.target)); } });
  }, { threshold: .3 });
  $$('.sec').forEach(function (s) { headIO.observe(s); });

  var navLinks = $$('.menu a[href^="#"]'), lastSec = '', lastReact = 0;
  var secIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var id = e.target.id; if (id === lastSec) return; lastSec = id;
      navLinks.forEach(function (a) { a.classList.toggle('act', a.getAttribute('href') === '#' + id); });
      var react = e.target.getAttribute('data-react'), cmd = e.target.getAttribute('data-cmd');
      if (cmd) Term.push('$ ' + cmd);
      if (react && Date.now() - lastReact > 3500) { lastReact = Date.now(); S.react(react); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section[id]').forEach(function (s) { secIO.observe(s); });

  /* ---------- cards and chips ---------- */
  doc.addEventListener('pointermove', function (e) {
    var c = e.target.closest ? e.target.closest('.card') : null;
    if (c) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
  }, { passive: true });
  doc.addEventListener('mouseover', function (e) {
    var c = e.target.closest ? e.target.closest('.chip') : null;
    if (c) { var r = c.getBoundingClientRect(); S.look(r.left + r.width / 2, r.top + r.height / 2); }
  });

  /* ---------- nav (mobile) ---------- */
  var burger = $('#burger'), menu = $('#menu');
  burger.addEventListener('click', function () { var o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o ? 'true' : 'false'); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });

  /* ---------- contact form ---------- */
  var form = $('#cform'), btn = $('#sendBtn'), status = $('#status'), busy = false;
  var ids = ['name', 'email', 'message'];
  function setErr(id, msg) {
    var f = $('#f-' + id).closest('.field'); f.classList.toggle('bad', !!msg); $('.err', f).textContent = msg || '';
  }
  function validate() {
    var n = $('#f-name').value.trim(), m = $('#f-email').value.trim(), g = $('#f-message').value.trim(), ok = true;
    var en = n ? '' : 'Enter your name', em = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m) ? '' : 'Enter a valid email address', eg = g.length >= 5 ? '' : 'Write a little more..';
    setErr('name', en); setErr('email', em); setErr('message', eg);
    if (en || em || eg) { ok = false; var first = en ? 'name' : em ? 'email' : 'message'; $('#f-' + first).focus(); }
    return ok;
  }
  ids.forEach(function (id) {
    var el = $('#f-' + id);
    el.addEventListener('input', function () { if (el.closest('.field').classList.contains('bad')) setErr(id, ''); });
    el.addEventListener('focus', function () { var r = el.getBoundingClientRect(); S.look(r.left + r.width / 2, r.top + 10); });
  });
  function say(t, cls) { status.className = 'status' + (cls ? ' ' + cls : ''); status.textContent = t; }

  function flyPlane() {
    var p = $('#plane');
    if (RM || !p.animate) return;
    var s = S.handPoint(), dx = innerWidth - s.x + 90, dy = -(s.y + 100);
    p.style.left = (s.x - 17) + 'px'; p.style.top = (s.y - 17) + 'px';
    var a = p.animate([
      { transform: 'translate(0,0) rotate(0deg) scale(1)', opacity: 0 },
      { transform: 'translate(0,0) rotate(0deg) scale(1)', opacity: 1, offset: .16 },
      { transform: 'translate(' + (dx * .4) + 'px,' + (dy * .1) + 'px) rotate(-8deg) scale(.95)', opacity: 1, offset: .5 },
      { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(-22deg) scale(.4)', opacity: 0 }
    ], { duration: 2100, easing: 'ease-in' });
    var tr = setInterval(function () { var b = p.getBoundingClientRect(); if (+getComputedStyle(p).opacity > .2) S.fx('dot', b.left + 14, b.top + 20, { dx: -8, dy: 10, d: 700 }); }, 90);
    a.onfinish = function () { clearInterval(tr); };
  }

  async function send() {
    if (busy) return;
    if (form.botcheck.value) { form.reset(); return; }
    if (!validate()) return;
    busy = true; btn.disabled = true; btn.querySelector('span').textContent = 'Sending…';
    var key = D.web3formsKey, demo = !key || /^YOUR_/.test(key);
    var payload = { access_key: key, subject: D.formSubject, from_name: 'Portfolio contact', name: $('#f-name').value.trim(), email: $('#f-email').value.trim(), message: $('#f-message').value.trim(), botcheck: '' };
    say('> sending… packing your message'); Term.push('$ send --message', '> packing…'); S.react('sendStart');
    var ok = false;
    try {
      if (demo) { await sleep(1300); ok = true; }
      else {
        var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, to = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
        var res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload), signal: ctl ? ctl.signal : undefined });
        clearTimeout(to);
        var data = await res.json(); ok = res.ok && data && data.success;
      }
    } catch (err) { ok = false; }
    if (ok) {
      flyPlane();
      setTimeout(function () { S.react('sendOk'); }, RM ? 0 : 900);
      say(demo ? '> delivered ✓ (demo mode: add your Web3Forms key in js/data.js to receive real emails)' : '> delivered ✓ Thanks! Sandria will reply by email.', 'ok');
      Term.push('> status: delivered');
      setTimeout(function () { form.reset(); ids.forEach(function (id) { setErr(id, ''); }); }, 900);
    } else {
      S.react('sendFail'); Term.push('> status: failed');
      say("> failed ✗ Couldn't send. Check your connection and try again, or email " + D.links.email + '.', 'bad');
    }
    btn.disabled = false; btn.querySelector('span').textContent = 'Send message'; busy = false;
  }
  form.addEventListener('submit', function (e) { e.preventDefault(); send(); });
})();
