/* Sanjo: the mascot. Spring physics, cloth (hoodie hem and drawstrings), cursor-following eyes and reactions. */
(function () {
  'use strict';
  var root = document.getElementById('sanjo');
  if (!root) return;
  var RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var TXT = (window.SITE && window.SITE.sanjo) || {};
  function tx(k, d) { return TXT[k] || d; }

  var SVG = '' +
'<svg id="bot" viewBox="0 0 300 320" role="img" aria-label="Sanjo, a blue fox-cat mascot in a hoodie and headphones">' +
'<ellipse id="shadow" cx="150" cy="313" rx="58" ry="6" fill="#000" opacity=".25"/>' +
'<g id="char"><g id="bob">' +
'<g id="tail"><path d="M205 262 Q276 258 268 180 Q258 232 202 238 Z" fill="#3C8FD4"/><path d="M268 180 Q272 205 262 222 Q256 200 268 180Z" fill="#E6F1FB"/></g>' +
'<ellipse cx="120" cy="302" rx="22" ry="9" fill="#3C8FD4"/><ellipse cx="180" cy="302" rx="22" ry="9" fill="#3C8FD4"/>' +
'<g id="torso">' +
'<path id="hoodie" d="M86 232 Q84 198 150 194 Q216 198 214 232 L212 296 L88 296Z" fill="#1F4E8C"/>' +
'<path id="hemband" d="M88 287 L212 287" fill="none" stroke="#2A62AA" stroke-width="7" stroke-linecap="round"/>' +
'<rect x="118" y="250" width="64" height="32" rx="12" fill="#2A62AA"/>' +
'<path d="M122 256 Q150 262 178 256" fill="none" stroke="#163E73" stroke-width="2" opacity=".7"/>' +
'<g id="folds"><path d="M100 240 Q112 262 104 284 M200 240 Q188 262 196 284 M126 226 Q120 240 126 248" fill="none" stroke="#163E73" stroke-width="2.5" stroke-linecap="round" opacity=".7"/></g>' +
'<path id="s1" d="M138 206 L138 230" fill="none" stroke="#BDE5FB" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
'<path id="s2" d="M162 206 L162 230" fill="none" stroke="#BDE5FB" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
'<circle id="t1" class="ac" cx="138" cy="238" r="4"/><circle id="t2" class="ac" cx="162" cy="238" r="4"/>' +
'<text class="ac" x="150" y="271" text-anchor="middle" font-size="13" font-weight="500">ML</text>' +
'</g>' +
'<g><ellipse cx="88" cy="250" rx="13" ry="27" transform="rotate(14 88 250)" fill="#1F4E8C"/><path d="M80 236 Q88 244 84 252" fill="none" stroke="#163E73" stroke-width="2" opacity=".7"/><ellipse cx="83" cy="268" rx="11" ry="5" transform="rotate(14 83 268)" fill="#2A62AA"/><circle cx="80" cy="277" r="10" fill="#5BB4F0"/><circle cx="76" cy="281" r="1.8" fill="#3C8FD4"/><circle cx="80" cy="283" r="1.8" fill="#3C8FD4"/><circle cx="84" cy="281" r="1.8" fill="#3C8FD4"/></g>' +
'<g id="arm"><ellipse cx="214" cy="248" rx="13" ry="27" transform="rotate(-14 214 248)" fill="#1F4E8C"/><path d="M220 234 Q212 242 216 250" fill="none" stroke="#163E73" stroke-width="2" opacity=".7"/><ellipse cx="218" cy="266" rx="11" ry="5" transform="rotate(-14 218 266)" fill="#2A62AA"/><circle cx="220" cy="275" r="10" fill="#5BB4F0"/><circle cx="216" cy="279" r="1.8" fill="#3C8FD4"/><circle cx="220" cy="281" r="1.8" fill="#3C8FD4"/><circle cx="224" cy="279" r="1.8" fill="#3C8FD4"/>' +
'<g id="trophy" style="opacity:0;transition:opacity .3s" transform="translate(222 301) rotate(180)"><path d="M-9 -12H9V-3Q9 6 0 8Q-9 6-9 -3Z" class="ac"/><path d="M-9 -9Q-17 -9-14 -2Q-12 3-8 3M9 -9Q17 -9 14 -2Q12 3 8 3" class="acs" fill="none" stroke-width="2.2"/><rect x="-2" y="8" width="4" height="6" class="ac"/><rect x="-8" y="14" width="16" height="3" rx="1" class="ac"/></g>' +
'</g>' +
'<g id="hood"><ellipse cx="150" cy="198" rx="62" ry="22" fill="#163E73"/><path d="M96 204 Q150 224 204 204" fill="none" stroke="#2A62AA" stroke-width="3" stroke-linecap="round"/></g>' +
'<g id="head">' +
'<path d="M80 118 Q150 -8 220 118" fill="none" stroke="#0C447C" stroke-width="8" stroke-linecap="round"/>' +
'<g id="earL"><path d="M88 88 L80 24 L134 64 Z" fill="#5BB4F0"/><path d="M94 78 L90 42 L122 64 Z" fill="#9FD6FA"/></g>' +
'<g id="earR"><path d="M212 88 L220 24 L166 64 Z" fill="#5BB4F0"/><path d="M206 78 L210 42 L178 64 Z" fill="#9FD6FA"/></g>' +
'<ellipse cx="150" cy="128" rx="72" ry="62" fill="#5BB4F0"/>' +
'<path d="M140 68 Q150 44 160 68 Q150 60 140 68Z M130 70 Q134 56 142 68Z M158 68 Q166 56 170 70Z" fill="#3C8FD4"/>' +
'<ellipse cx="100" cy="152" rx="26" ry="20" fill="#BDE5FB"/><ellipse cx="200" cy="152" rx="26" ry="20" fill="#BDE5FB"/>' +
'<path d="M80 158 L66 164 L82 170 Z M220 158 L234 164 L218 170 Z" fill="#BDE5FB"/>' +
'<ellipse cx="150" cy="154" rx="30" ry="22" fill="#E6F1FB"/>' +
'<path d="M88 150 L66 144 M88 156 L64 158 M88 162 L68 170 M212 150 L234 144 M212 156 L236 158 M212 162 L232 170" stroke="#3C8FD4" stroke-width="2" stroke-linecap="round" fill="none"/>' +
'<ellipse cx="78" cy="130" rx="11" ry="22" fill="#0C447C"/><ellipse class="cup ac" cx="76" cy="130" rx="5" ry="12"/>' +
'<ellipse cx="222" cy="130" rx="11" ry="22" fill="#0C447C"/><ellipse class="cup ac" cx="224" cy="130" rx="5" ry="12" style="animation-delay:-.45s"/>' +
'<g id="brows"><path id="brL" d="M105 99 Q122 91 138 99" fill="none" stroke="#1F4E8C" stroke-width="4" stroke-linecap="round" style="transform-box:fill-box;transform-origin:center"/><path id="brR" d="M162 99 Q178 91 195 99" fill="none" stroke="#1F4E8C" stroke-width="4" stroke-linecap="round" style="transform-box:fill-box;transform-origin:center"/></g>' +
'<g id="eyeL" style="transform-box:fill-box;transform-origin:center"><ellipse cx="122" cy="124" rx="17" ry="20" fill="#FFFFFF"/><g id="pL"><circle cx="122" cy="125" r="12" fill="#0C447C"/><circle cx="122" cy="125" r="6" fill="#04204A"/><circle class="tw" cx="117" cy="119" r="4.5" fill="#FFFFFF"/><circle cx="127" cy="131" r="2" fill="#FFFFFF"/></g></g>' +
'<g id="eyeR" style="transform-box:fill-box;transform-origin:center"><ellipse cx="178" cy="124" rx="17" ry="20" fill="#FFFFFF"/><g id="pR"><circle cx="178" cy="125" r="12" fill="#0C447C"/><circle cx="178" cy="125" r="6" fill="#04204A"/><circle class="tw" cx="173" cy="119" r="4.5" fill="#FFFFFF"/><circle cx="183" cy="131" r="2" fill="#FFFFFF"/></g></g>' +
'<ellipse cx="150" cy="148" rx="7.5" ry="5" fill="#0C447C"/>' +
'<path id="mouth" d="M138 160 Q150 171 162 160" fill="none" stroke="#0C447C" stroke-width="3.5" stroke-linecap="round"/>' +
'<circle class="ac" cx="106" cy="148" r="6" opacity=".3"/><circle class="ac" cx="194" cy="148" r="6" opacity=".3"/>' +
'<g id="cap" style="opacity:0;transition:opacity .3s"><path d="M120 52 V72 Q150 86 180 72 V52Z" fill="#123A6B"/><path d="M150 20 L206 40 L150 62 L94 40Z" fill="#0C447C" class="acs" stroke-width="2"/><path d="M206 40 V66" class="acs" fill="none" stroke-width="3" stroke-linecap="round"/><circle class="ac" cx="206" cy="70" r="4"/></g>' +
'</g></g></g></svg>';

  root.innerHTML = '<div class="bubble" id="sbubble" aria-hidden="true"></div><span class="zzz" id="szzz" aria-hidden="true">Z z z</span>' + SVG;

  function $(id) { return document.getElementById(id); }
  var bot = $('bot'), char = $('char'), shadow = $('shadow'), head = $('head'), pL = $('pL'), pR = $('pR'),
    eyeL = $('eyeL'), eyeR = $('eyeR'), arm = $('arm'), earL = $('earL'), earR = $('earR'), brL = $('brL'), brR = $('brR'),
    mouth = $('mouth'), tail = $('tail'), hood = $('hood'), hoodie = $('hoodie'), hemband = $('hemband'), folds = $('folds'),
    trophy = $('trophy'), cap = $('cap'), bubble = $('sbubble'), zzz = $('szzz');

  var SMILE = 'M138 160 Q150 171 162 160', OPEN = 'M143 160 Q150 176 157 160 Q150 155 143 160Z',
    YAWN = 'M140 158 Q150 186 160 158 Q150 152 140 158Z', WORRY = 'M140 167 Q150 157 160 167';
  function now() { return Date.now(); }
  function cl(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function anim(el, k, o) { return el.animate ? el.animate(k, o) : null; }

  /* springs */
  function Sp(k, d, x) { this.k = k; this.d = d; this.x = x || 0; this.v = 0; this.t = 0; }
  Sp.prototype.step = function () { this.v += (this.t - this.x) * this.k; this.v *= this.d; this.x += this.v; return this.x; };
  var armS = new Sp(.14, .8), earLS = new Sp(.12, .82), earRS = new Sp(.12, .82), hoodS = new Sp(.1, .8),
    headYS = new Sp(.12, .78), swayS = new Sp(.1, .82), introS = new Sp(.05, .86, RM ? 0 : 340);
  function seq(sp, list) { list.forEach(function (p) { setTimeout(function () { sp.t = p[0]; }, p[1]); }); }

  var tgt = { a: 0, dx: 0, dy: 0 }, cur = { a: 0, dx: 0, dy: 0 }, jy = 0, jv = 0, prevY = introS.x, prevLean = 0;
  var perkAmt = 0, lastMove = 0, lastAct = 0, lastNear = 0, bt, mt, ti, enabled = true, lastScroll = window.scrollY || 0;

  /* ---- particles ---- */
  var ICON = {
    spark: '<svg viewBox="0 0 24 24" width="S" height="S"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="S" height="S"><path d="M12 21s-7-4.6-9.3-9.1C1 8.5 3 5 6.4 5c2 0 3.5 1.2 4.4 2.6h.4C12.1 6.2 13.6 5 15.6 5 19 5 21 8.5 19.3 11.9 19 12.4 12 21 12 21z"/></svg>'
  };
  function fx(kind, x, y, o) {
    if (RM) return;
    o = o || {};
    var s = document.createElement('div');
    s.className = 'fx' + (kind === 'dot' ? ' dot' : '');
    if (kind !== 'dot') s.innerHTML = (ICON[kind] || ICON.spark).replace(/"S"/g, '"' + (o.size || 14) + '"');
    if (o.color) s.style.color = o.color;
    s.style.left = x + 'px'; s.style.top = y + 'px';
    document.body.appendChild(s);
    var a = anim(s, [{ transform: 'translate(0,0) scale(.6)', opacity: 1 }, { transform: 'translate(' + (o.dx || 0) + 'px,' + (o.dy || 0) + 'px) scale(1.2)', opacity: 0 }], { duration: o.d || 900, easing: 'ease-out' });
    if (a) a.onfinish = function () { s.remove(); }; else s.remove();
  }
  function burst(x, y, n) {
    for (var i = 0; i < (n || 7); i++) {
      var ang = Math.random() * 6.28, dist = 30 + Math.random() * 44;
      fx(i % 3 === 0 ? 'heart' : 'spark', x, y, { dx: Math.cos(ang) * dist, dy: Math.sin(ang) * dist - 20, size: 12 + Math.random() * 10, color: i % 3 === 0 ? '#F4A7C0' : null });
    }
  }
  function rect() { return bot.getBoundingClientRect(); }

  /* ---- speech ---- */
  function say(t) {
    if (!enabled) return;
    lastAct = now(); clearInterval(ti); clearTimeout(bt);
    bubble.textContent = ''; bubble.style.opacity = 1;
    if (RM) { bubble.textContent = t; bt = setTimeout(function () { bubble.style.opacity = 0; }, 2800); return; }
    var i = 0;
    ti = setInterval(function () {
      i++; bubble.textContent = t.slice(0, i);
      if (i >= t.length) { clearInterval(ti); bt = setTimeout(function () { bubble.style.opacity = 0; }, 2400); }
    }, 26);
  }
  function setMouth(d, fill, ms) {
    mouth.setAttribute('d', d); mouth.setAttribute('fill', fill ? '#0C447C' : 'none');
    clearTimeout(mt);
    mt = setTimeout(function () { mouth.setAttribute('d', SMILE); mouth.setAttribute('fill', 'none'); }, ms);
  }

  /* ---- gestures ---- */
  function look(x, y) {
    var r = rect(), cx = r.left + r.width / 2, cy = r.top + r.height * 0.4;
    var dx = (x - cx) / 20, dy = (y - cy) / 20, m = Math.sqrt(dx * dx + dy * dy);
    if (m > 5) { dx = dx / m * 5; dy = dy / m * 5; }
    tgt.dx = dx; tgt.dy = dy; tgt.a = cl((x - cx) / 30, -8, 8);
  }
  function blink() { [eyeL, eyeR].forEach(function (e) { anim(e, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.08)' }, { transform: 'scaleY(1)' }], { duration: 220 }); }); }
  function eyesTo(s, ms) { [eyeL, eyeR].forEach(function (e) { anim(e, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(' + s + ')', offset: .25 }, { transform: 'scaleY(' + s + ')', offset: .75 }, { transform: 'scaleY(1)' }], { duration: ms }); }); }
  function browsUp(ms) { [brL, brR].forEach(function (b) { anim(b, [{ transform: 'translateY(0)' }, { transform: 'translateY(-7px)', offset: .2 }, { transform: 'translateY(-7px)', offset: .8 }, { transform: 'translateY(0)' }], { duration: ms }); }); }
  function worry(ms) {
    [[brL, -14], [brR, 14]].forEach(function (p) { anim(p[0], [{ transform: 'rotate(0deg)' }, { transform: 'rotate(' + p[1] + 'deg)', offset: .15 }, { transform: 'rotate(' + p[1] + 'deg)', offset: .85 }, { transform: 'rotate(0deg)' }], { duration: ms }); });
    setMouth(WORRY, false, ms);
  }
  function perk() { perkAmt = 16; setTimeout(function () { perkAmt = 0; }, 1200); }
  function jump() { if (jy > -1 && jv < 1) jv = -12.5; }
  function nod() { headYS.v += 5; setTimeout(function () { headYS.v += 5; }, 350); }
  function wave() { seq(armS, [[-150, 0], [-112, 380], [-150, 760], [-112, 1140], [0, 1550]]); }
  function point() { seq(armS, [[-70, 0], [-70, 900], [0, 1300]]); nod(); }
  function stretch() { seq(armS, [[-172, 0], [0, 1500]]); headYS.v -= 4; }
  function yawn() { setMouth(YAWN, true, 1500); eyesTo(.4, 1800); zzz.style.opacity = 1; setTimeout(function () { zzz.style.opacity = 0; }, 2200); }
  function prop(name, ms) {
    trophy.style.opacity = name === 'trophy' ? 1 : 0;
    cap.style.opacity = name === 'cap' ? 1 : 0;
    if (name && ms) setTimeout(function () { prop(null); }, ms);
  }
  function sparklesAbove(n) {
    var r = rect();
    for (var i = 0; i < n; i++) fx('spark', r.left + r.width * (.2 + .6 * i / Math.max(1, n - 1)), r.top + r.height * .12, { dx: (i - n / 2) * 8, dy: -50 - Math.random() * 30, size: 16 + Math.random() * 6, d: 1200 });
  }

  var R = {
    hero: function () { wave(); perk(); say(tx('hero', "Hi, I'm Sanjo!")); },
    about: function () { nod(); perk(); say(tx('about', 'Meet my human!')); },
    skills: function () { point(); say(tx('skills', 'Python, C, Arduino...')); },
    projects: function () { jump(); perk(); browsUp(1000); setMouth(OPEN, true, 1000); sparklesAbove(6); say(tx('projects', 'Ooh, shiny projects!')); },
    experience: function () { seq(armS, [[-172, 0], [-172, 2300], [0, 2500]]); prop('trophy', 2800); jump(); sparklesAbove(4); say(tx('experience', 'Interned, led, built!')); },
    credentials: function () { prop('cap', 3400); perk(); nod(); say(tx('credentials', 'So many badges!')); },
    journey: function () { headYS.v += 6; seq(armS, [[-60, 0], [0, 1100]]); say(tx('journey', 'Step by step!')); },
    contact: function () { wave(); perk(); say(tx('contact', 'Got a message for her?')); },
    sendStart: function () { seq(armS, [[-60, 0], [-60, 1800]]); setMouth(OPEN, true, 900); say('Packing your message...'); },
    sendOk: function () { seq(armS, [[0, 0]]); jump(); sparklesAbove(6); browsUp(900); setMouth(OPEN, true, 1000); say('Message sent!'); },
    sendFail: function () { seq(armS, [[0, 0]]); worry(2400); say("Hmm, that didn't go through."); },
    themeLight: function () { eyesTo(.2, 1100); browsUp(1100); setMouth(OPEN, true, 1100); zzz.style.opacity = 0; say('Whoa, so bright!'); },
    themeDark: function () { yawn(); say('Ahh, cozy dark mode.'); },
    poke: function () { browsUp(800); setMouth(OPEN, true, 800); headYS.v += 4; say('Boop!'); },
    hello: function () { browsUp(700); setMouth(OPEN, true, 700); perk(); say('Hey there!'); }
  };

  /* ---- input ---- */
  document.addEventListener('mousemove', function (e) {
    lastMove = now(); look(e.clientX, e.clientY);
    var r = rect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * .5);
    if (enabled && dx * dx + dy * dy < 60 * 60 && now() - lastNear > 5000) { lastNear = now(); R.hello(); }
  }, { passive: true });
  document.addEventListener('touchmove', function (e) { var t = e.touches[0]; if (t) { lastMove = now(); look(t.clientX, t.clientY); } }, { passive: true });
  root.addEventListener('mouseenter', function () { tail.style.animationDuration = '.45s'; });
  root.addEventListener('mouseleave', function () { tail.style.animationDuration = '1.6s'; });
  root.addEventListener('click', function (e) {
    var r = rect(); burst(e.clientX, e.clientY, 7);
    if (e.target.closest && e.target.closest('#head')) R.poke(); else { jump(); say('Wheee!'); }
    void r;
  });

  /* ---- idle life ---- */
  setInterval(blink, 3400);
  setInterval(function () {
    var s = Math.random() < .5 ? earLS : earRS; s.v += (Math.random() < .5 ? -1 : 1) * 3;
  }, 3800);
  var idle = tx('idle', null) || ['Hello, world!'];
  setInterval(function () {
    if (RM || !enabled || now() - lastAct < 6500) return;
    var a = document.activeElement;
    if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA')) return;
    lastAct = now();
    var p = Math.floor(Math.random() * 5), line = idle[Math.floor(Math.random() * idle.length)];
    if (p === 0) { wave(); say(line); } else if (p === 1) { yawn(); } else if (p === 2) { stretch(); } else if (p === 3) { jump(); say(line); } else { perk(); browsUp(700); say(line); }
  }, 7000);

  /* ---- cloth and body physics ---- */
  var N = 8, hx = [], ox = [], oy = [], vx = [], vy = [];
  for (var i = 0; i < N; i++) { hx.push(88 + i * (124 / (N - 1))); ox.push(0); oy.push(0); vx.push(0); vy.push(0); }
  var ropes = [{ ax: 138, pts: [] }, { ax: 162, pts: [] }];
  ropes.forEach(function (r) { for (var k = 0; k < 5; k++) r.pts.push({ x: r.ax, y: 206 + k * 8, px: r.ax, py: 206 + k * 8 }); });
  function ropeStep(r, ax, ay) {
    var p = r.pts, k, it;
    for (k = 1; k < 5; k++) { var q = p[k], ux = (q.x - q.px) * .95, uy = (q.y - q.py) * .95; q.px = q.x; q.py = q.y; q.x += ux - ax * .8; q.y += uy + .32 - ay * .8; }
    for (it = 0; it < 5; it++) {
      p[0].x = r.ax; p[0].y = 206;
      for (k = 0; k < 4; k++) {
        var a = p[k], b = p[k + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || .001, df = (d - 8) / d;
        if (k === 0) { b.x -= dx * df; b.y -= dy * df; } else { a.x += dx * df * .5; a.y += dy * df * .5; b.x -= dx * df * .5; b.y -= dy * df * .5; }
      }
    }
  }
  function ropeD(r) { var d = 'M' + r.pts[0].x.toFixed(1) + ' ' + r.pts[0].y.toFixed(1); for (var k = 1; k < 5; k++) d += ' L' + r.pts[k].x.toFixed(1) + ' ' + r.pts[k].y.toFixed(1); return d; }
  function sm(pts, dy) {
    var d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (var i = 1; i < pts.length; i++) { var a = pts[i - 1], b = pts[i]; d += ' Q' + a[0].toFixed(1) + ' ' + (a[1] + dy).toFixed(1) + ' ' + ((a[0] + b[0]) / 2).toFixed(1) + ' ' + ((a[1] + b[1]) / 2).toFixed(1); }
    return d + ' L' + pts[pts.length - 1][0].toFixed(1) + ' ' + pts[pts.length - 1][1].toFixed(1);
  }

  function frame(t) {
    requestAnimationFrame(frame);
    if (!enabled) return;
    cur.dx += (tgt.dx - cur.dx) * .14; cur.dy += (tgt.dy - cur.dy) * .14; cur.a += (tgt.a - cur.a) * .1;
    var tr = 'translate(' + cur.dx.toFixed(2) + ' ' + cur.dy.toFixed(2) + ')';
    pL.setAttribute('transform', tr); pR.setAttribute('transform', tr);
    var lean = cur.a * .6; bot.style.transform = 'translateX(' + lean.toFixed(2) + 'px)';
    jv += .75; jy += jv; if (jy > 0) { jy = 0; if (jv > 3) jv = -jv * .28; else jv = 0; }
    var y = jy + introS.step(), sy = 1 - cl(jv * .008, -.08, .08), sx = 1 + (1 - sy) * .6;
    char.setAttribute('transform', 'translate(0 ' + y.toFixed(2) + ') translate(150 313) scale(' + sx.toFixed(3) + ' ' + sy.toFixed(3) + ') translate(-150 -313)');
    shadow.setAttribute('rx', (58 - Math.min(30, Math.abs(y) * .12)).toFixed(1));
    var cs = window.scrollY || 0, ds = cl(cs - lastScroll, -60, 60); lastScroll = cs;
    var ay = cl(y - prevY, -25, 25) + cl(ds * .06, -4, 4), ax = cl((lean - prevLean) / .6, -6, 6);
    prevY = y; prevLean = lean;
    headYS.v += -ay * .15; hoodS.v += -ay * .25; swayS.v += -ax * .6; earLS.v += -ay * .08; earRS.v += -ay * .08;
    head.setAttribute('transform', 'translate(0 ' + cl(headYS.step(), -10, 10).toFixed(2) + ') rotate(' + cur.a.toFixed(2) + ' 150 190)');
    earLS.t = -cur.a * .7 - perkAmt; earRS.t = -cur.a * .7 + perkAmt;
    earL.setAttribute('transform', 'rotate(' + earLS.step().toFixed(2) + ' 112 75)');
    earR.setAttribute('transform', 'rotate(' + earRS.step().toFixed(2) + ' 188 75)');
    hood.setAttribute('transform', 'translate(0 ' + cl(hoodS.step(), -8, 8).toFixed(2) + ')');
    arm.setAttribute('transform', 'rotate(' + armS.step().toFixed(2) + ' 210 215)');
    folds.setAttribute('transform', 'translate(150 240) skewX(' + cl(swayS.step(), -6, 6).toFixed(2) + ') translate(-150 -240)');
    var i;
    for (i = 0; i < N; i++) {
      var up = i > 0 ? oy[i - 1] : oy[i], dn = i < N - 1 ? oy[i + 1] : oy[i];
      vy[i] += -oy[i] * .1 + (up + dn - 2 * oy[i]) * .08 - ay * .28 + Math.sin(t * .002 + i * .7) * .012; vy[i] *= .88; oy[i] = cl(oy[i] + vy[i], -12, 16);
      vx[i] += -ox[i] * .1 - ax * .5; vx[i] *= .88; ox[i] = cl(ox[i] + vx[i], -8, 8);
    }
    var hp = [], bp = [];
    for (i = N - 1; i >= 0; i--) hp.push([hx[i] + ox[i], 296 + oy[i]]);
    for (i = 0; i < N; i++) bp.push([hx[i] + ox[i], 287 + oy[i]]);
    hoodie.setAttribute('d', 'M86 232 Q84 198 150 194 Q216 198 214 232 ' + sm(hp, 4).replace('M', 'L') + ' L86 232Z');
    hemband.setAttribute('d', sm(bp, 3));
    ropes.forEach(function (r, n) {
      ropeStep(r, ax, ay); $('s' + (n + 1)).setAttribute('d', ropeD(r));
      var e = r.pts[4]; $('t' + (n + 1)).setAttribute('cx', e.x.toFixed(1)); $('t' + (n + 1)).setAttribute('cy', (e.y + 3).toFixed(1));
    });
    if (now() - lastMove > 2600) look(window.innerWidth / 2, window.innerHeight * .35);
  }
  requestAnimationFrame(frame);

  /* ---- public API ---- */
  window.Sanjo = {
    react: function (name) { if (enabled && R[name]) R[name](); },
    say: say,
    look: look,
    fx: fx,
    handPoint: function () { var r = rect(); return { x: r.left + r.width * .76, y: r.top + r.height * .5 }; },
    setEnabled: function (on) { enabled = !!on; root.hidden = !on; if (!on) { clearInterval(ti); bubble.style.opacity = 0; } }
  };

  setTimeout(function () { if (enabled) R.hero(); }, RM ? 400 : 1500);
})();
