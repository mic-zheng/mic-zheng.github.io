/* ASCENT: altimeter, starfield, film reveals, lift-off title, comet cursor */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.classList.add('ascent');

  /* ---- Lift-off title ---- */
  var nameEl = document.querySelector('.intro-title .t-bold');
  if (nameEl && !reduce) {
    var title = document.querySelector('.intro-title');
    title.setAttribute('aria-label', title.textContent.replace(/\s+/g, ' ').trim());
    var text = nameEl.textContent; nameEl.textContent = '';
    text.split('').forEach(function (ch, i) {
      var s = document.createElement('span'); s.className = 'lift-char'; s.setAttribute('aria-hidden', 'true');
      s.textContent = ch; s.style.animationDelay = (0.15 + i * 0.055) + 's'; nameEl.appendChild(s);
    });
  }

  /* ---- Sky + stars ---- */
  var sky = document.createElement('div'); sky.id = 'ascentSky'; document.body.prepend(sky);
  var cv = document.createElement('canvas'); cv.id = 'ascentStars'; document.body.prepend(cv);
  var ctx = cv.getContext('2d'), stars = [], W, H, DPR = Math.min(window.devicePixelRatio || 1, 2);
  function sizeStars() {
    W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR;
    stars = []; var n = Math.round(innerWidth * innerHeight / 3200);
    for (var i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: Math.random() * H * 1.6, r: (Math.random() * 1.1 + 0.25) * DPR, a: Math.random() * 0.7 + 0.2, t: Math.random() * 6.28, s: Math.random() * 0.6 + 0.2, d: Math.random() * 0.5 + 0.1 });
  }
  function drawStars(time) {
    ctx.clearRect(0, 0, W, H);
    var sy = scrollY * DPR;
    for (var i = 0; i < stars.length; i++) {
      var st = stars[i], y = (st.y - sy * st.d) % (H * 1.6); if (y < 0) y += H * 1.6; if (y > H) continue;
      var tw = reduce ? 1 : 0.65 + 0.35 * Math.sin(time * 0.001 * st.s + st.t);
      ctx.globalAlpha = st.a * tw; ctx.fillStyle = '#DCE6FF';
      ctx.beginPath(); ctx.arc(st.x, y, st.r, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!reduce) requestAnimationFrame(drawStars);
  }
  sizeStars(); requestAnimationFrame(drawStars);
  addEventListener('resize', sizeStars);
  if (reduce) addEventListener('scroll', function () { requestAnimationFrame(drawStars); }, { passive: true });

  /* ---- Altimeter ---- */
  var MAX = 30;
  var stops = [
    { id: 'about', alt: 0, label: null },
    { id: 'about-me', alt: 2, label: 'About', light: true },
    { id: 'experience', alt: 7, label: 'Internships' },
    { id: 'work', alt: 13, label: 'Work' },
    { id: 'contact', alt: 30, label: 'Contact' }
  ];
  var alt = document.createElement('aside'); alt.className = 'altimeter'; alt.setAttribute('aria-hidden', 'true');
  var html = '<div class="alt-track"></div>';
  for (var k = 0; k <= MAX; k += 2.5) {
    var major = k % 5 === 0;
    html += '<div class="alt-tick' + (major ? ' major' : '') + '" style="top:' + (100 - k / MAX * 100) + '%">' + (major ? '<span>' + k + '</span>' : '') + '</div>';
  }
  stops.forEach(function (s) { if (s.label) html += '<button class="alt-section" data-target="' + s.id + '" style="top:' + (100 - s.alt / MAX * 100) + '%">' + s.label + '</button>'; });
  html += '<div class="alt-readout"><span class="alt-val">0.0 km</span><small class="alt-layer">Ground</small></div>';
  html += '<div class="alt-marker"><svg viewBox="0 0 24 40" fill="none" stroke="currentColor" stroke-width="1.3">' +
    '<g class="balloon"><ellipse cx="12" cy="10" rx="8" ry="9.5" fill="currentColor" fill-opacity="0.18"/><line x1="12" y1="19.5" x2="12" y2="31"/></g>' +
    '<g class="chute"><path d="M3 15 Q12 2 21 15 Z" fill="currentColor" fill-opacity="0.18"/><line x1="3" y1="15" x2="12" y2="31"/><line x1="21" y1="15" x2="12" y2="31"/><line x1="12" y1="15" x2="12" y2="31"/></g>' +
    '<rect x="9" y="31" width="6" height="6" rx="1" fill="currentColor" fill-opacity="0.35"/></svg></div>';
  alt.innerHTML = html; document.body.appendChild(alt);
  var marker = alt.querySelector('.alt-marker'), readout = alt.querySelector('.alt-readout'),
      val = alt.querySelector('.alt-val'), layer = alt.querySelector('.alt-layer'), secs = alt.querySelectorAll('.alt-section');
  secs.forEach(function (b) { b.addEventListener('click', function () { var t = document.getElementById(b.dataset.target); if (t) t.scrollIntoView({ behavior: 'smooth' }); }); });

  function layerName(a) { return a < 0.3 ? 'Ground' : a < 11 ? 'Troposphere' : a < 13 ? 'Tropopause' : a < 29.5 ? 'Stratosphere' : 'Burst \u00b7 Recovery'; }
  function update() {
    var probe = scrollY + innerHeight * 0.5, pts = [];
    stops.forEach(function (s) { var el = document.getElementById(s.id); if (el) pts.push({ y: el.getBoundingClientRect().top + scrollY, alt: s.alt, s: s }); });
    var docEnd = document.documentElement.scrollHeight - innerHeight * 0.5;
    pts[pts.length - 1].y = Math.min(pts[pts.length - 1].y, docEnd);
    var a = 0, cur = pts[0].s;
    for (var i = 0; i < pts.length - 1; i++) {
      if (probe >= pts[i].y) { cur = pts[i].s; var f = Math.min(1, (probe - pts[i].y) / Math.max(1, pts[i + 1].y - pts[i].y)); a = pts[i].alt + f * (pts[i + 1].alt - pts[i].alt); }
    }
    if (probe >= pts[pts.length - 1].y) { a = MAX; cur = pts[pts.length - 1].s; }
    var pct = 100 - a / MAX * 100;
    marker.style.top = pct + '%'; readout.style.top = pct + '%';
    val.textContent = 'ALT ' + a.toFixed(1) + ' km'; layer.textContent = layerName(a);
    marker.classList.toggle('burst', a >= 29.5);
    alt.classList.toggle('visible', scrollY > innerHeight * 0.55);
    var under = null; alt.style.visibility = 'hidden';
    var hit = document.elementFromPoint ? document.elementFromPoint(innerWidth - 60, innerHeight / 2) : null; alt.style.visibility = '';
    if (hit && hit.closest) under = hit.closest('section, footer');
    alt.classList.toggle('on-light', !!(under && under.classList.contains('about-band') && !under.classList.contains('exp-band')));
    secs.forEach(function (b) {
      b.classList.toggle('current', b.dataset.target === cur.id);
      var t = parseFloat(b.style.top); b.style.opacity = Math.abs(t - pct) < 6 ? '0' : '';
    });
  }
  addEventListener('scroll', function () { requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', update); update();

  /* ---- Film reveals ---- */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } }); }, { threshold: 0.18 });
  document.querySelectorAll('.feature-panel, .sidequest-card').forEach(function (el) { io.observe(el); });
  document.querySelectorAll('.tab-btn').forEach(function (b) { b.addEventListener('click', function () { setTimeout(function () { document.querySelectorAll('.tab-panel.active .sidequest-card, .tab-panel.active .feature-panel').forEach(function (el, i) { setTimeout(function () { el.classList.add('in-view'); }, i * 70); }); }, 30); }); });
  setTimeout(function () { document.querySelectorAll('.feature-panel, .sidequest-card').forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add('in-view'); }); }, 2500);

  /* ---- Comet cursor: soft glowing dot, lagging halo, stardust trail ---- */
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var halo = document.createElement('div'); halo.className = 'cursor-halo';
    var dot = document.createElement('div'); dot.className = 'cursor-dot';
    dot.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.55 5.98 6.45.56-4.9 4.25 1.47 6.33L12 16.4l-5.57 3.32 1.47-6.33L3 9.14l6.45-.56z" stroke-linejoin="round"/></svg>';
    document.body.appendChild(halo); document.body.appendChild(dot);
    var mx = -100, my = -100, hx = -100, hy = -100, last = 0, live = 0;
    addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY; dot.classList.add('active'); halo.classList.add('active');
      var hot = !!(e.target.closest && e.target.closest('a, button, [role="button"], .sidequest-card, .feature-media'));
      halo.classList.toggle('hot', hot); dot.classList.toggle('hot', hot);
      var now = performance.now();
      if (now - last > 28 && live < 26) {
        last = now; live++;
        var p = document.createElement('span'); p.className = 'cursor-dust';
        var sz = 2 + Math.random() * 3;
        p.style.cssText = 'left:' + (mx + (Math.random() - 0.5) * 6) + 'px;top:' + (my + (Math.random() - 0.5) * 6) + 'px;width:' + sz + 'px;height:' + sz + 'px;';
        document.body.appendChild(p);
        setTimeout(function () { p.remove(); live--; }, 700);
      }
    });
    document.addEventListener('mouseleave', function () { dot.classList.remove('active'); halo.classList.remove('active'); });
    (function loop() {
      hx += (mx - hx) * 0.16; hy += (my - hy) * 0.16;
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
      halo.style.transform = 'translate(' + hx + 'px,' + hy + 'px)';
      requestAnimationFrame(loop);
    })();
  }
})();

/* ===== ASCENT TYPE ===== */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function fit(el, varName, target, min, max) {
    if (!el || !target) return;
    var root = el.closest('.intro-title, #work, .site-footer') || document.documentElement;
    el.style.setProperty('font-size', '100px');
    var w = 0; try { var rg = document.createRange(); rg.selectNodeContents(el); w = rg.getBoundingClientRect().width; } catch (err) { w = 0; } el.style.removeProperty('font-size');
    if (!w) return;
    var size = Math.max(min, Math.min(max, 100 * target / w));
    root.style.setProperty(varName, size + 'px');
  }
  function fitAll() {
    var t = document.querySelector('.intro-title'), name = t && t.querySelector('.t-bold'), greet = t && t.querySelector('.t-light');
    var col = document.querySelector('.intro-text');
    if (col) {
      var cw = col.getBoundingClientRect().width;
      fit(name, '--fit-name', cw, 56, 260);
      fit(greet, '--fit-greet', cw * 0.55, 40, 150);
    }
    var wk = document.querySelector('#work .mt-outline'), wc = document.querySelector('#work .container');
    if (wk && wc) { var cs = getComputedStyle(wc); fit(wk, '--fit-work', (wc.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)) * 0.42, 72, 170); }
    var fh = document.querySelector('.site-footer .footer-heading'), fc = document.querySelector('.site-footer .container');
    if (fh && fc) { var fs = getComputedStyle(fc); fit(fh, '--fit-connect', fc.clientWidth - parseFloat(fs.paddingLeft) - parseFloat(fs.paddingRight), 56, 420); }
  }
  fitAll(); addEventListener('resize', fitAll);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);
  setTimeout(fitAll, 1600);

  /* Scroll-driven: WORK fills as you climb in; the layer band drifts */
  var mt = document.querySelector('#work .mega-title'), band = document.querySelector('.layer-band .lb-track');
  function onScroll() {
    if (mt) {
      var r = mt.getBoundingClientRect(), vh = innerHeight;
      var p = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.55)));
      mt.style.setProperty('--fill-top', ((1 - p) * 100) + '%');
    }
    if (band) {
      var br = band.parentElement.getBoundingClientRect();
      var q = (innerHeight - br.top) / (innerHeight + br.height);
      band.style.setProperty('--lb-x', (-q * band.scrollWidth * 0.35) + 'px');
    }
  }
  addEventListener('scroll', function () { requestAnimationFrame(onScroll); }, { passive: true }); onScroll();

  /* Hero name: letters swell toward the cursor (variable width + weight) */
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var chars = document.querySelectorAll('.intro-title .t-bold .lift-char');
    var hero = document.querySelector('.intro');
    if (chars.length && hero) {
      hero.addEventListener('mousemove', function (e) {
        chars.forEach(function (c) {
          var r = c.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          var d = Math.hypot(e.clientX - cx, (e.clientY - cy) * 0.6), k = Math.max(0, 1 - d / 260);
          c.style.setProperty('--w', (62 + 12 * k).toFixed(1)); c.style.setProperty('--g', (800 - 160 * k).toFixed(0));
          c.classList.toggle('near', k > 0.55);
        });
      });
      hero.addEventListener('mouseleave', function () { chars.forEach(function (c) { c.style.setProperty('--w', 62); c.style.setProperty('--g', 800); c.classList.remove('near'); }); });
    }
  }
})();
