/* Builds the resume page from js/resume-data.js */
(function () {
  'use strict';
  var R = window.RESUME, doc = document;
  function h(tag, cls, txt) { var e = doc.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var sheet = doc.getElementById('sheet');

  sheet.appendChild(h('h1', '', R.name));
  sheet.appendChild(h('p', 'headline', R.headline));
  var ul = h('ul', 'contact');
  var c = R.contact;
  [['', c.location], ['', c.email, 'mailto:' + c.email], ['', c.linkedin, 'https://' + c.linkedin], ['', c.github, 'https://' + c.github]].forEach(function (x) {
    var li = h('li');
    if (x[2]) { var a = h('a', '', x[1]); a.href = x[2]; if (x[2].indexOf('http') === 0) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } li.appendChild(a); } else li.textContent = x[1];
    ul.appendChild(li);
  });
  sheet.appendChild(ul);

  function section(title) { sheet.appendChild(h('h2', '', title)); }
  function itemHead(item, title, when) {
    var r = h('div', 'row'); r.appendChild(h('h3', '', title)); if (when) r.appendChild(h('span', 'when', when)); item.appendChild(r);
  }

  section('Profile summary'); sheet.appendChild(h('p', '', R.summary));

  section('Education');
  R.education.forEach(function (e) {
    var it = h('div', 'item'), title = e.title;
    if (e.marks && R.showMarks) title += ' (' + e.marks + ')';
    itemHead(it, title, e.when);
    var org = e.org; if (e.note) org = (org ? org + ' · ' : '') + e.note;
    if (org) it.appendChild(h('p', 'org', org));
    sheet.appendChild(it);
  });

  section('Experience');
  R.experience.forEach(function (e) {
    var it = h('div', 'item'); itemHead(it, e.title, e.when); it.appendChild(h('p', 'org', e.org));
    var ul2 = h('ul'); e.points.forEach(function (p) { ul2.appendChild(h('li', '', p)); }); it.appendChild(ul2); sheet.appendChild(it);
  });

  section('Projects');
  R.projects.forEach(function (p) {
    var it = h('div', 'item'); itemHead(it, p.title, ''); it.appendChild(h('p', 'stack', p.stack)); it.appendChild(h('p', '', p.text)); sheet.appendChild(it);
  });

  section('Technical skills');
  var sk = h('ul', 'skills');
  R.skills.forEach(function (s) { var li = h('li'); li.appendChild(h('b', '', s[0] + ': ')); li.appendChild(doc.createTextNode(s[1])); sk.appendChild(li); });
  sheet.appendChild(sk);

  section('Certifications');
  var ce = h('ul', 'certs'); R.certifications.forEach(function (t) { ce.appendChild(h('li', '', t)); }); sheet.appendChild(ce);

  doc.title = R.name + ' | Resume';
  var pb = doc.getElementById('printBtn');
  pb.addEventListener('click', function () { try { window.print(); } catch (e) {} });
})();
