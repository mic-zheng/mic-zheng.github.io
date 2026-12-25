/* CASE ASCENT: project pages. Stars, lift-off title, section numerals, flight gauge, film reveals, comet cursor, big "next". */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.classList.add('case-ascent');

  /* Lift-off title (by word so lines still wrap naturally) */
  var t = document.querySelector('.case-title');
  if (t && !reduce) {
    t.setAttribute('aria-label', t.textContent.replace(/\s+/g, ' ').trim());
    var words = t.textContent.trim().split(/\s+/), n = 0; t.textContent = '';
    words.forEach(function (w, wi) {
      var ws = document.createElement('span'); ws.className = 'ct-word'; ws.setAttribute('aria-hidden', 'true');
      w.split('').forEach(function (ch) { var c = document.createElement('span'); c.className = 'ct-char'; c.textContent = ch; c.style.animationDelay = (0.1 + n++ * 0.035) + 's'; ws.appendChild(c); });
      t.appendChild(ws); if (wi < words.length - 1) t.appendChild(document.createTextNode(' '));
    });
  }

  /* Section eyebrows "03 / Thermal Analysis" -> big outlined numeral + label */
  document.querySelectorAll('.case-section-eyebrow').forEach(function (e) {
    var m = e.textContent.match(/^\s*(\d{1,2})\s*\/\s*(.+)$/);
    if (!m) return;
    e.classList.add('split'); e.setAttribute('aria-label', m[1] + ' ' + m[2]);
    e.innerHTML = '<span class="cs-num" aria-hidden="true">' + m[1] + '</span><span class="cs-name" aria-hidden="true">' + m[2] + '</span>';
  });

  /* Big "Next" in the bottom bar */
  var acts = document.querySelectorAll('.case-bottom-inner .case-nav-action');
  acts.forEach(function (a) {
    var m = a.textContent.match(/^\s*Next:\s*(.+?)\s*\u2192?\s*$/);
    if (m) { a.classList.add('next-big'); a.innerHTML = '<small>Next project</small>' + m[1] + ' &rarr;'; }
  });

  /* Stars */
  var sky = document.createElement('div'); sky.id = 'ascentSky'; document.body.prepend(sky);
  var cv = document.createElement('canvas'); cv.id = 'ascentStars'; document.body.prepend(cv);
  var ctx = cv.getContext && cv.getContext('2d'), stars = [], W, H, DPR = Math.min(window.devicePixelRatio || 1, 2);
  function sizeStars() {
    W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR; stars = [];
    var k = Math.round(innerWidth * innerHeight / 3200);
    for (var i = 0; i < k; i++) stars.push({ x: Math.random() * W, y: Math.random() * H * 1.6, r: (Math.random() * 1.1 + 0.25) * DPR, a: Math.random() * 0.7 + 0.2, t: Math.random() * 6.28, s: Math.random() * 0.6 + 0.2, d: Math.random() * 0.5 + 0.1 });
  }
  function draw(time) {
    if (!ctx) return; ctx.clearRect(0, 0, W, H); var sy = scrollY * DPR;
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i], y = (s.y - sy * s.d) % (H * 1.6); if (y < 0) y += H * 1.6; if (y > H) continue;
      ctx.globalAlpha = s.a * (reduce ? 1 : 0.65 + 0.35 * Math.sin((time || 0) * 0.001 * s.s + s.t)); ctx.fillStyle = '#DCE6FF';
      ctx.beginPath(); ctx.arc(s.x, y, s.r, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1; if (!reduce) requestAnimationFrame(draw);
  }
  sizeStars(); requestAnimationFrame(draw); addEventListener('resize', sizeStars);
  if (reduce) addEventListener('scroll', function () { requestAnimationFrame(draw); }, { passive: true });

  /* Flight gauge: page progress as altitude, sections as waypoints */
  var secs = Array.prototype.slice.call(document.querySelectorAll('main > .case-section[data-nav]'));
  var gauge = document.createElement('aside'); gauge.className = 'altimeter'; gauge.setAttribute('aria-hidden', 'true');
  var html = '<div class="alt-track"></div>';
  for (var k = 0; k <= 12; k++) html += '<div class="alt-tick" style="top:' + (k / 12 * 100) + '%"></div>';
  secs.forEach(function (s, i) { html += '<button class="alt-section" data-i="' + i + '" data-label="' + s.getAttribute('data-nav').replace(/"/g, '&quot;') + '" aria-label="' + s.getAttribute('data-nav').replace(/"/g, '&quot;') + '"></button>'; });
  html += '<div class="alt-marker"><svg viewBox="0 0 24 40" fill="none" stroke="currentColor" stroke-width="1.3"><g class="balloon"><ellipse cx="12" cy="10" rx="8" ry="9.5" fill="currentColor" fill-opacity="0.18"/><line x1="12" y1="19.5" x2="12" y2="31"/></g><g class="chute"><path d="M3 15 Q12 2 21 15 Z" fill="currentColor" fill-opacity="0.18"/><line x1="3" y1="15" x2="12" y2="31"/><line x1="21" y1="15" x2="12" y2="31"/><line x1="12" y1="15" x2="12" y2="31"/></g><rect x="9" y="31" width="6" height="6" rx="1" fill="currentColor" fill-opacity="0.35"/></svg></div>';
  gauge.innerHTML = html; document.body.appendChild(gauge);
  var marker = gauge.querySelector('.alt-marker'), labels = gauge.querySelectorAll('.alt-section');
  labels.forEach(function (b) { b.addEventListener('click', function () { secs[+b.dataset.i].scrollIntoView({ behavior: 'smooth' }); }); });
  function place() {
    var docH = document.documentElement.scrollHeight - innerHeight;
    secs.forEach(function (s, i) { var y = s.getBoundingClientRect().top + scrollY; labels[i].style.top = (100 - Math.min(1, y / docH) * 100) + '%'; labels[i]._p = y; });
  }
  function update() {
    var docH = Math.max(1, document.documentElement.scrollHeight - innerHeight), p = Math.min(1, scrollY / docH);
    marker.style.top = (100 - p * 100) + '%';
    marker.classList.toggle('burst', p > 0.985);
    gauge.classList.toggle('visible', scrollY > innerHeight * 0.4);
    var probe = scrollY + innerHeight * 0.35, cur = -1;
    secs.forEach(function (s, i) { if (labels[i]._p <= probe) cur = i; });
    labels.forEach(function (b, i) { b.classList.toggle('current', i === cur); });
    var hit = document.elementFromPoint ? document.elementFromPoint(innerWidth - 60, innerHeight / 2) : null;
    var under = hit && hit.closest ? hit.closest('.case-section, .case-hero, .case-bottom-bar') : null;
    gauge.classList.toggle('on-light', !!(under && under.classList.contains('case-section')));
  }
  place(); update();
  addEventListener('scroll', function () { requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', function () { place(); update(); });
  addEventListener('load', function () { place(); update(); });
  setTimeout(function () { place(); update(); }, 1500);

  /* Film reveals on section figures */
  var targets = document.querySelectorAll('main > .case-section .figure-frame, main > .case-section .figure-block');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); } }); }, { threshold: 0.15 });
    targets.forEach(function (el) { io.observe(el); });
  } else { targets.forEach(function (el) { el.classList.add('in-view'); }); }
  /* Deep-dive tabs: reveal figures in newly shown panels right away */
  document.querySelectorAll('.deep-tab-btn').forEach(function (b) { b.addEventListener('click', function () { setTimeout(function () { document.querySelectorAll('.deep-panel.active .figure-frame, .deep-panel.active .figure-block').forEach(function (el) { el.classList.add('in-view'); }); }, 30); }); });
  setTimeout(function () { targets.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add('in-view'); }); }, 2500);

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
