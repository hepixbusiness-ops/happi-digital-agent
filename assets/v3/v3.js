/* Pharel Studio — v3 « cinéma »
   GSAP + ScrollTrigger + Lenis. Sans JS ou en mouvement réduit, tout reste lisible. */
(function () {
  'use strict';

  var REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var HOVER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var HAS_GSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  /* ── Données ─────────────────────────────────────────── */
  var VIDEOS = [
    { n: 48, t: 'Et si c’était juste une conversation', k: 'Lancement · 16:9', d: '0:31', wide: true },
    { n: 49, t: 'Le studio digital pour votre marque', k: 'Film de marque · 16:9', d: '0:52', wide: true },
    { n: 51, t: 'Votre projet commence ici', k: 'Landing animée', d: '0:38' },
    { n: 50, t: 'Prêt à grandir', k: 'Promo', d: '0:46' },
    { n: 47, t: 'Un seul studio, du site à l’affiche', k: 'Promo néon', d: '0:42' },
    { n: 45, t: 'De votre idée à un contenu prêt à vendre', k: 'Explication', d: '0:36' },
    { n: 46, t: 'Tout a évolué. Ton image, non ?', k: 'Pub fintech', d: '0:22' },
    { n: 44, t: 'Votre studio digital personnel', k: 'Présentation', d: '0:52' },
    { n: 43, t: 'Devis gratuit, ta marque sans limites', k: 'Promo', d: '0:48' },
    { n: 41, t: 'Ta marque sans effort', k: 'Promo', d: '0:19' },
    { n: 40, t: 'Trouver des clients ne doit plus être compliqué', k: 'Pub', d: '0:42' },
    { n: 42, t: 'Une idée, une forme, une marque', k: 'Logo 3D · 9:16', d: '0:14', vert: true }
  ];
  var FEATURE = { n: 52, t: 'Passez au niveau supérieur', k: 'Film de lancement · 16:9' };
  var POSTERS = [
    ['mariseal', 'Pourquoi choisir Mariseal', 'BTP'], ['cri', 'CRI Pumps', 'Industrie'], ['sante', 'Centre de santé', 'Santé'],
    ['etancheite', 'Étanchéité polyuréthane', 'BTP'], ['pharel', 'pharel.cloud', 'Studio'], ['beaute', 'Maison de la beauté', 'Beauté'],
    ['soprema', 'Soprema · Toit sec', 'BTP'], ['allemand', 'Cours d’allemand', 'Formation'], ['maris', 'Maris · Étanchéité', 'BTP'],
    ['novembre', 'Akademika · Rentrée', 'Éducation'], ['motopompe', 'Dreams Building', 'BTP'], ['formations', 'Formations certifiantes', 'Formation'],
    ['cri-solutions', 'CRI · Pompage', 'Industrie'], ['ban-mariseal', 'Bannière Mariseal', 'Bannière'], ['bts', 'Admission BTS', 'Éducation'],
    ['toitures', 'Étanchéité des toitures', 'BTP'], ['semaine', 'Akademika · Coaching', 'Éducation'], ['maris-details', 'Maris · Détails', 'BTP'],
    ['ban-soprema', 'Bannière Soprema', 'Bannière'], ['ban-maris', 'Bannière Mariseal Détail', 'Bannière']
  ];
  var TRAIL = ['img/m-restaurant', 'aff/pharel', 'img/s-cafe', 'aff/mariseal', 'img/m-mode', 'aff/beaute', 'img/m-hotel', 'aff/cri', 'img/s-shop', 'aff/sante', 'img/m-immo', 'aff/soprema'];
  var V = 'assets/v3/vid/', A = 'assets/v3/aff/', R = 'assets/v3/';

  /* ── Grille vidéo ────────────────────────────────────── */
  var grid = document.getElementById('vgrid');
  VIDEOS.forEach(function (v) {
    var el = document.createElement('article');
    el.className = 'vtile' + (v.wide ? ' wide' : '') + (v.vert ? ' vert' : '');
    el.setAttribute('data-video', v.n);
    el.setAttribute('data-cursor', 'Regarder');
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', 'Regarder la vidéo : ' + v.t);
    el.innerHTML = '<div class="vtile-media"><img class="poster" src="' + V + v.n + '.webp" alt="" loading="lazy" decoding="async">' +
      '<video muted loop playsinline preload="none" data-lazy-src="' + V + v.n + '-loop.mp4"></video>' +
      '<span class="play-btn" aria-hidden="true"><svg><use href="#i-play"/></svg></span></div>' +
      '<div class="vtile-meta"><h3>' + v.t + '</h3><span>' + v.k + ' · ' + v.d + '</span></div>';
    grid.appendChild(el);
  });

  /* ── Rangées d'affiches ──────────────────────────────── */
  function posterHTML(p) {
    return '<figure class="poster" data-poster="' + p[0] + '" data-title="' + p[1] + '" data-tag="' + p[2] + '" data-cursor="Agrandir">' +
      '<img src="' + A + p[0] + '.webp" alt="Affiche ' + p[1] + '" loading="lazy" decoding="async">' +
      '<figcaption><span>' + p[1] + '</span><em>' + p[2] + '</em></figcaption></figure>';
  }
  var half = Math.ceil(POSTERS.length / 2);
  [['row-a', POSTERS.slice(0, half)], ['row-b', POSTERS.slice(half)]].forEach(function (r) {
    var html = r[1].map(posterHTML).join('');
    document.getElementById(r[0]).innerHTML = html + html;
  });

  /* ── Services : chaque élément reçoit sa propre image (affichée sur mobile) ── */
  var splitItems = document.querySelectorAll('.split-item');
  var splitMedia = document.querySelectorAll('.split-media');
  splitItems.forEach(function (item, i) {
    var m = splitMedia[i]; if (!m) return;
    var clone = m.cloneNode(true);
    clone.className = 'm-media' + (m.classList.contains('split-posters') ? ' split-posters' : '');
    item.insertBefore(clone, item.firstChild);
  });

  /* Tiroir : décalage en cascade */
  document.querySelectorAll('.nav-drawer-panel a').forEach(function (a, i) { a.style.setProperty('--i', i); });

  /* ── Découpe en mots et en lettres ───────────────────── */
  function textNodes(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), out = [];
    while (w.nextNode()) out.push(w.currentNode);
    return out;
  }
  function splitChars(root) {
    if (root._chars) return root._chars;
    var label = root.textContent.replace(/\s+/g, ' ').trim();
    textNodes(root).forEach(function (node) {
      var frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
        var w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
        Array.prototype.forEach.call(part, function (ch) {
          var c = document.createElement('span'); c.className = 'c'; c.textContent = ch; w.appendChild(c);
        });
        frag.appendChild(w);
      });
      node.parentNode.replaceChild(frag, node);
    });
    var sr = document.createElement('span'); sr.className = 'sr-only'; sr.textContent = label;
    root.appendChild(sr);
    root._chars = root.querySelectorAll('.c');
    return root._chars;
  }
  function splitWords(root) {
    if (root._words) return root._words;
    textNodes(root).forEach(function (node) {
      var frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
        var s = document.createElement('span'); s.className = 'sw'; s.textContent = part; frag.appendChild(s);
      });
      node.parentNode.replaceChild(frag, node);
    });
    root._words = root.querySelectorAll('.sw');
    return root._words;
  }
  document.querySelectorAll('[data-chars]').forEach(splitChars);
  document.querySelectorAll('[data-scrub-words]').forEach(splitWords);

  /* ── Visionneuse ─────────────────────────────────────── */
  var lb = document.getElementById('lightbox'), lbStage = lb.querySelector('.lb-stage'), lbCap = lb.querySelector('.lb-caption');
  var lenis = null, lastFocus = null;
  function openLightbox(node, caption) {
    lastFocus = document.activeElement;
    lbStage.innerHTML = ''; lbStage.appendChild(node); lbCap.innerHTML = caption;
    lb.hidden = false; document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    requestAnimationFrame(function () { requestAnimationFrame(function () { lb.classList.add('open'); }); });
    lb.querySelector('.lb-close').focus();
    pauseAll(true);
  }
  function closeLightbox() {
    lb.classList.remove('open');
    var v = lbStage.querySelector('video'); if (v) v.pause();
    setTimeout(function () { lb.hidden = true; lbStage.innerHTML = ''; }, 500);
    document.body.style.overflow = '';
    if (lenis) lenis.start();
    pauseAll(false);
    if (lastFocus) lastFocus.focus();
  }
  lb.querySelector('.lb-close').addEventListener('click', closeLightbox);
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target === lbStage) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLightbox(); });
  function openVideo(n) {
    var d = VIDEOS.filter(function (v) { return v.n === n; })[0] || FEATURE;
    var v = document.createElement('video');
    v.src = V + n + '-full.mp4'; v.poster = V + n + '.webp'; v.controls = true; v.autoplay = true; v.playsInline = true;
    openLightbox(v, d.t + '<small>' + d.k + ' · Réalisé par Pharel Studio</small>');
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  document.querySelectorAll('[data-video]').forEach(function (el) {
    var n = parseInt(el.getAttribute('data-video'), 10);
    el.addEventListener('click', function () { openVideo(n); });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openVideo(n); } });
  });
  document.querySelectorAll('.poster').forEach(function (el) {
    el.addEventListener('click', function () {
      var img = document.createElement('img');
      img.src = A + el.dataset.poster + '.webp'; img.alt = 'Affiche ' + el.dataset.title;
      openLightbox(img, el.dataset.title + '<small>' + el.dataset.tag + ' · Affiche réalisée par Pharel Studio</small>');
    });
  });

  /* ── Vidéos en boucle : chargées et lues seulement à l'écran ── */
  var approachVideo = document.querySelector('.approach-video');
  approachVideo.setAttribute('data-lazy-src', approachVideo.getAttribute(window.matchMedia('(max-width: 700px)').matches ? 'data-src-m' : 'data-src'));
  var loops = Array.prototype.slice.call(document.querySelectorAll('video[data-lazy-src]'));
  var paused = false;
  function tryPlay(v) {
    if (paused || REDUCED) return;
    if (!v.getAttribute('src')) v.src = v.getAttribute('data-lazy-src');
    var p = v.play();
    if (p && p.then) p.then(function () { var t = v.closest('.vtile'); if (t) t.classList.add('playing'); }).catch(function () {});
  }
  function pauseAll(state) {
    paused = state;
    loops.forEach(function (v) { if (state) v.pause(); else if (v._vis) tryPlay(v); });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { var v = en.target; v._vis = en.isIntersecting; if (en.isIntersecting) tryPlay(v); else v.pause(); });
    }, { threshold: 0.15, rootMargin: '150px 0px' });
    loops.forEach(function (v) { io.observe(v); });
  }

  /* ── Barre de nav et bouton WhatsApp ─────────────────── */
  var wa = document.getElementById('wa-float'), nav = document.querySelector('.nav'), drawer = document.getElementById('nav-drawer');
  var lastY = 0;
  function onScroll(y) {
    wa.classList.toggle('show', y > window.innerHeight * 1.5);
    nav.classList.toggle('scrolled', y > 40);
    nav.classList.toggle('hide', y > lastY + 2 && y > window.innerHeight && !drawer.classList.contains('open'));
    if (y < lastY - 2) nav.classList.remove('hide');
    lastY = y;
  }
  window.addEventListener('scroll', function () { if (!lenis) onScroll(window.scrollY); }, { passive: true });

  function finishLoader() {
    document.body.classList.remove('is-loading');
    var l = document.querySelector('.loader'); if (l) l.remove();
  }

  /* ── Sans GSAP ou mouvement réduit : tout visible ────── */
  if (!HAS_GSAP || REDUCED) {
    finishLoader();
    document.querySelectorAll('.pillar, .split-item').forEach(function (el) { el.classList.add('is-on'); });
    return;
  }

  /* ════════════════ Mise en mouvement ════════════════ */
  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);
  gsap.defaults({ ease: 'power3.out' });
  var mm = gsap.matchMedia();

  if (typeof window.Lenis !== 'undefined') {
    lenis = window.__lenis = new window.Lenis({ duration: 1.2, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); } });
    lenis.on('scroll', function (e) { ST.update(); onScroll(e.scroll); });
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href'); if (id.length < 2) return;
        var t = document.querySelector(id); if (!t) return;
        e.preventDefault(); lenis.scrollTo(t, { duration: 1.8 });
      });
    });
  }

  /* Lettre à lettre : flou → net, de gauche à droite */
  function charsIn(chars, o) {
    o = o || {};
    return gsap.fromTo(chars, { opacity: 0, filter: 'blur(10px)', x: -6 },
      { opacity: 1, filter: 'blur(0px)', x: 0, duration: o.d || 1.1, ease: 'power2.out', stagger: o.s || .028, delay: o.delay || 0, overwrite: true });
  }
  function charsOut(chars) {
    return gsap.to(chars, { opacity: 0, filter: 'blur(10px)', x: 6, duration: .5, ease: 'power2.in', stagger: .012, overwrite: true });
  }

  /* ── Ouverture ───────────────────────────────────────── */
  gsap.set('.intro-copy .c', { opacity: 0 });
  gsap.set('.intro-sub, .intro-hint, .nav', { opacity: 0 });
  var nEl = document.getElementById('loader-n'), cnt = { v: 0 };
  gsap.timeline()
    .from('.loader-logo span', { yPercent: 110, duration: 1, ease: 'expo.out', stagger: .08 })
    .to(cnt, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: function () { nEl.textContent = Math.round(cnt.v); } }, 0)
    .to('.loader-logo, .loader-count', { opacity: 0, filter: 'blur(12px)', duration: .7, ease: 'power2.in' }, '+=.1')
    .to('.loader', { opacity: 0, duration: .8, ease: 'power2.inOut', onComplete: function () { finishLoader(); burst(); } }, '-=.2')
    .add(function () { charsIn(document.querySelectorAll('.intro-copy .micro .c'), { s: .02 }); }, '-=.5')
    .add(function () { charsIn(document.querySelectorAll('.intro-title .c'), { s: .03, d: 1.3 }); }, '-=.35')
    .to('.intro-sub', { opacity: 1, duration: 1.4, ease: 'power2.out' }, '+=.6')
    .to('.nav, .intro-hint', { opacity: 1, duration: 1.2 }, '<');

  /* Images qui jaillissent autour de la phrase, puis suivent le pointeur */
  var trail = document.querySelector('.intro-trail'), trailIdx = 0, introP = 0;
  function spawn(x, y, o) {
    o = o || {};
    var box = document.createElement('div'); box.className = 'trail-img';
    box.innerHTML = '<img src="' + R + TRAIL[trailIdx++ % TRAIL.length] + '.webp" alt="">';
    trail.appendChild(box);
    var w = box.offsetWidth || 150;
    gsap.set(box, { x: x - w / 2, y: y - w * .6, rotate: gsap.utils.random(-5, 5) });
    gsap.timeline({ onComplete: function () { box.remove(); } })
      .fromTo(box, { opacity: 0, scale: .6, filter: 'blur(12px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: .6, ease: 'expo.out' })
      .to(box, { opacity: 0, scale: .85, filter: 'blur(10px)', y: '+=' + (o.drift || 30), duration: .9, ease: 'power2.in' }, o.hold || .9);
  }
  function burst() {
    var r = trail.getBoundingClientRect();
    var pts = r.width < 700
      ? [[.22, .2], [.76, .18], [.5, .82], [.2, .78], [.8, .8], [.55, .12]]
      : [[.62, .44], [.7, .36], [.76, .5], [.68, .6], [.58, .62], [.34, .3], [.28, .62], [.4, .7], [.8, .28]];
    pts.forEach(function (p, i) { gsap.delayedCall(i * .12, function () { spawn(p[0] * r.width, p[1] * r.height, { hold: 1.1 - i * .04 }); }); });
  }
  if (HOVER) {
    var last = { x: -999, y: -999 };
    document.querySelector('.intro').addEventListener('mousemove', function (e) {
      var r = trail.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (introP < .03 && Math.hypot(x - last.x, y - last.y) > 110) { spawn(x, y, { hold: .35, drift: 18 }); last = { x: x, y: y }; }
    });
  } else {
    ST.create({ trigger: '.intro', start: 'top top', end: 'bottom top', onEnterBack: function () { if (introP < .03) burst(); } });
  }
  /* La phrase s'élargit, une vidéo s'ouvre derrière elle jusqu'au plein écran,
     puis la caméra recule sur le mur des vidéos motion design */
  (function () {
    var intro = document.querySelector('.intro'), grid = document.querySelector('.wall-grid'), mid = grid.querySelector('.is-center');
    var g = {};
    function geo() {
      var gw = grid.offsetWidth, gh = grid.offsetHeight, tw = mid.offsetWidth, th = mid.offsetHeight;
      g.S = Math.max(innerWidth / tw, innerHeight / th) * 1.02;
      var cx = (mid.offsetLeft / gw) * 100, cy = (mid.offsetTop / gh) * 100;
      var rx = 100 - cx - (tw / gw) * 100, ry = 100 - cy - (th / gh) * 100;
      g.tile = 'inset(' + cy + '% ' + rx + '% ' + ry + '% ' + cx + '% round 0px)';
      var cw = Math.min(innerWidth * (innerWidth < 901 ? .62 : .3), 520) / g.S, ch = cw * 9 / 16;
      var sx = ((gw - cw) / 2 / gw) * 100, sy = ((gh - ch) / 2 / gh) * 100;
      g.card = 'inset(' + sy + '% ' + sx + '% ' + sy + '% ' + sx + '% round ' + (6 / g.S).toFixed(2) + 'px)';
    }
    geo();
    var tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: '.intro-pin', start: 'top top', end: '+=260%', pin: true, scrub: 1, invalidateOnRefresh: true,
        onRefreshInit: geo,
        onUpdate: function (self) { introP = self.progress; intro.classList.toggle('is-wall', self.progress > .88); }
      }
    });
    gsap.set(grid, { opacity: 0 });
    tl.to(grid, { opacity: 1, duration: .1 }, .02)
      .fromTo(grid, { scale: function () { return g.S; }, clipPath: function () { return g.card; } },
        { scale: function () { return g.S; }, clipPath: function () { return g.tile; }, duration: .45, ease: 'power2.inOut' }, 0)
      .to('.intro-hint, .intro-trail', { opacity: 0, duration: .08 }, 0)
      .to('.intro-copy .micro, .intro-sub', { opacity: 0, filter: 'blur(10px)', duration: .2 }, 0)
      .fromTo('.intro-title', { letterSpacing: '-0.02em', scale: 1 }, { letterSpacing: function () { return innerWidth < 901 ? '0.02em' : '0.09em'; }, scale: function () { return innerWidth < 901 ? 1.02 : 1.14; }, duration: .45, ease: 'power1.inOut' }, 0)
      .to('.wall-shade', { opacity: 1, duration: .14 }, 0)
      .to(grid, { scale: 1, clipPath: 'inset(0% 0% 0% 0% round 4px)', duration: .5, ease: 'power3.inOut' }, .5)
      .to('.intro-title', { letterSpacing: function () { return innerWidth < 901 ? '0.12em' : '0.24em'; }, scale: 1.3, opacity: 0, filter: 'blur(16px)', duration: .4, ease: 'power2.in' }, .5)
      .to('.wall-shade', { opacity: .28, duration: .3, ease: 'power1.in' }, .68)
      .fromTo('.intro-end', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .12 }, .88);
  })();

  /* ── Approche : le showreel s'ouvre ──────────────────── */
  gsap.fromTo('.approach-media', { clipPath: 'inset(14% 10% 14% 10% round 6px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '.approach', start: 'top bottom', end: 'top top', scrub: true } });
  gsap.fromTo('.approach-video', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.approach', start: 'top bottom', end: 'bottom top', scrub: true } });
  var apChars = document.querySelectorAll('.approach .title-l .c');
  gsap.set(apChars, { opacity: 0 });
  ST.create({ trigger: '.approach', start: 'top 45%', once: true, onEnter: function () { charsIn(apChars, { s: .025 }); } });
  gsap.from('.approach-clients span', { opacity: 0, filter: 'blur(8px)', y: 12, stagger: .07, duration: 1, scrollTrigger: { trigger: '.approach-clients', start: 'top 95%', once: true } });

  /* ── Piliers : collant, trois temps ──────────────────── */
  (function () {
    var bgs = document.querySelectorAll('.pillars-bg img'), cards = document.querySelectorAll('.pillars-card img');
    var items = document.querySelectorAll('.pillar'), num = document.querySelector('.pc-n'), cur = -1;
    items.forEach(function (it) { gsap.set(it.querySelectorAll('.c'), { opacity: 0 }); });
    function set(i) {
      if (i === cur) return;
      var prev = cur; cur = i;
      bgs.forEach(function (b, j) { b.classList.toggle('is-on', j === i); });
      cards.forEach(function (c, j) { c.classList.toggle('is-on', j === i); c.classList.toggle('is-out', j < i); });
      items.forEach(function (it, j) { it.classList.toggle('is-on', j === i); });
      if (prev >= 0) charsOut(items[prev].querySelectorAll('.c'));
      charsIn(items[i].querySelectorAll('.c'), { delay: prev >= 0 ? .25 : 0, s: .045 });
      num.textContent = '0' + (i + 1);
    }
    ST.create({
      trigger: '.pillars', start: 'top top', end: '+=260%', pin: '.pillars-pin', anticipatePin: 1,
      onUpdate: function (s) { set(Math.min(2, Math.floor(s.progress * 3))); gsap.set('.pillars-bar i', { scaleX: s.progress }); },
      onEnter: function () { if (cur < 0) set(0); }
    });
  })();

  /* ── Déclaration ─────────────────────────────────────── */
  document.querySelectorAll('[data-scrub-words]').forEach(function (el) {
    gsap.to(el._words, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 50%', scrub: true } });
  });
  gsap.utils.toArray('[data-parallax-img]').forEach(function (img) {
    gsap.fromTo(img, { yPercent: -12 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.fromTo('.statement-media', { clipPath: 'inset(18% 12% 18% 12%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.statement-media', start: 'top bottom', end: 'center center', scrub: true } });

  /* ── Services : écran partagé (ordinateur) ───────────── */
  mm.add('(min-width: 901px)', function () {
    var cur = -1, num = document.querySelector('.sl-n');
    var texts = document.querySelectorAll('.split-item');
    texts.forEach(function (it) { gsap.set(it.querySelectorAll('h3 .c'), { opacity: 0 }); });
    gsap.set(splitMedia, { clipPath: 'inset(100% 0% 0% 0%)' });
    gsap.set(splitMedia[0], { clipPath: 'inset(0% 0% 0% 0%)' });
    function set(i) {
      if (i === cur) return;
      var prev = cur; cur = i;
      texts.forEach(function (t, j) { t.classList.toggle('is-on', j === i); });
      if (prev >= 0) charsOut(texts[prev].querySelectorAll('h3 .c'));
      charsIn(texts[i].querySelectorAll('h3 .c'), { delay: prev >= 0 ? .2 : 0, s: .03 });
      num.textContent = '0' + (i + 1);
      if (prev < 0) return;
      var k;
      if (i > prev) {
        for (k = prev + 1; k <= i; k++) {
          gsap.to(splitMedia[k], { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut', overwrite: true });
          gsap.fromTo(splitMedia[k].querySelectorAll('img, video'), { scale: 1.25 }, { scale: 1, duration: 1.6, ease: 'expo.out' });
        }
      } else {
        for (k = prev; k > i; k--) gsap.to(splitMedia[k], { clipPath: 'inset(100% 0% 0% 0%)', duration: 1, ease: 'expo.inOut', overwrite: true });
      }
    }
    var st = ST.create({
      trigger: '.split', start: 'top top', end: '+=' + (texts.length * 70) + '%', pin: '.split-pin', anticipatePin: 1,
      onUpdate: function (s) { set(Math.min(texts.length - 1, Math.floor(s.progress * texts.length))); gsap.set('.split-bar i', { scaleX: s.progress }); },
      onEnter: function () { if (cur < 0) set(0); }
    });
    return function () { st.kill(); gsap.set(splitMedia, { clearProps: 'clipPath' }); };
  });
  mm.add('(max-width: 900px)', function () {
    gsap.utils.toArray('.split-item').forEach(function (it) {
      gsap.fromTo(it.querySelector('.m-media'), { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: it, start: 'top 85%', once: true } });
      var ch = it.querySelectorAll('h3 .c');
      gsap.set(ch, { opacity: 0 });
      ST.create({ trigger: it, start: 'top 65%', once: true, onEnter: function () { charsIn(ch); } });
    });
  });

  /* ── L'ordinaire s'arrête ici ────────────────────────── */
  (function () {
    var a = document.querySelectorAll('.ord-a .c'), b = document.querySelectorAll('.ord-b .c'), rv = document.querySelectorAll('.ord-reveal-copy .title-l .c');
    gsap.set(b, { opacity: 0, filter: 'blur(12px)' });
    gsap.set(rv, { opacity: 0, filter: 'blur(12px)' });
    var vh = function () { return window.innerHeight; };
    var colH = function (sel) { return document.querySelector(sel).offsetHeight; };
    gsap.timeline({ scrollTrigger: { trigger: '.ordinary', start: 'top top', end: '+=300%', pin: '.ordinary-pin', scrub: 1, anticipatePin: 1, invalidateOnRefresh: true } })
      .fromTo('.ord-center', { y: function () { return vh() * 1.02; } }, { y: function () { return -colH('.ord-center') * .72; }, ease: 'none', duration: 1 }, 0)
      .fromTo('.ord-l', { y: function () { return vh() * .5; } }, { y: function () { return -colH('.ord-l') * .55; }, ease: 'none', duration: 1 }, 0)
      .fromTo('.ord-r', { y: function () { return vh() * .7; } }, { y: function () { return -colH('.ord-r') * .5; }, ease: 'none', duration: 1 }, 0)
      .to(a, { opacity: 0, filter: 'blur(12px)', x: 8, stagger: .012, duration: .12, ease: 'power1.in' }, .3)
      .to(b, { opacity: 1, filter: 'blur(0px)', x: 0, stagger: .014, duration: .14, ease: 'power1.out' }, .42)
      .to('.ord-sub', { opacity: 1, duration: .1 }, .52)
      .to('.ord-reveal', { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: .3 }, .72)
      .fromTo('.ord-reveal img', { scale: 1.3 }, { scale: 1, ease: 'none', duration: .3 }, .72)
      .to(rv, { opacity: 1, filter: 'blur(0px)', stagger: .015, duration: .1 }, .9);
  })();

  /* ── Apparitions génériques ──────────────────────────── */
  var managed = '.intro, .approach, .pillars, .split, .ordinary';
  document.querySelectorAll('[data-chars]').forEach(function (el) {
    if (el.closest(managed)) return;
    var ch = el._chars; gsap.set(ch, { opacity: 0 });
    ST.create({ trigger: el, start: 'top 88%', once: true, onEnter: function () { charsIn(ch); } });
  });
  gsap.utils.toArray('[data-fade]').forEach(function (el) {
    if (el.closest('.intro')) return;
    gsap.from(el, { opacity: 0, y: 24, filter: 'blur(10px)', duration: 1.4, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  gsap.set('[data-rise]', { opacity: 0 });
  ST.batch('[data-rise]', { start: 'top 92%', once: true, onEnter: function (els) { gsap.fromTo(els, { opacity: 0, y: 40, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.3, stagger: .08, overwrite: true }); } });

  document.querySelectorAll('[data-count]').forEach(function (el) {
    var o = { v: 0 }, to = parseFloat(el.getAttribute('data-count'));
    el.textContent = '0';
    gsap.to(o, { v: to, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true }, onUpdate: function () { el.textContent = Math.round(o.v); } });
  });

  /* ── Réalisations ────────────────────────────────────── */
  mm.add('(min-width: 901px)', function () {
    var cards = gsap.utils.toArray('.case');
    cards.forEach(function (c, i) {
      if (i === cards.length - 1) return;
      gsap.to(c.querySelector('.case-inner'), { scale: .9, opacity: .3, filter: 'blur(6px)', ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 10%', scrub: true } });
    });
  });
  gsap.utils.toArray('.case-inner').forEach(function (c) {
    gsap.from(c.querySelectorAll('.case-copy > *'), { opacity: 0, y: 30, filter: 'blur(8px)', stagger: .07, duration: 1.2, scrollTrigger: { trigger: c, start: 'top 75%', once: true } });
  });
  gsap.utils.toArray('[data-parallax]').forEach(function (el) {
    var amt = parseFloat(el.getAttribute('data-parallax'));
    gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.fromTo('.feature', { clipPath: 'inset(10% 12% 10% 12% round 4px)' }, { clipPath: 'inset(0% 0% 0% 0% round 4px)', ease: 'none', scrollTrigger: { trigger: '.feature', start: 'top 95%', end: 'top 30%', scrub: true } });
  gsap.fromTo('.feature video', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.feature', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.set('.vtile', { opacity: 0 });
  ST.batch('.vtile', { start: 'top 92%', once: true, onEnter: function (els) { gsap.fromTo(els, { opacity: 0, y: 60, filter: 'blur(14px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.4, stagger: .1, overwrite: true }); } });

  /* Affiches : défilement continu, accéléré par le scroll */
  var rows = gsap.utils.toArray('.poster-row').map(function (row) { return { track: row.querySelector('.poster-track'), dir: parseFloat(row.getAttribute('data-dir')), x: 0, w: 0 }; });
  function measure() { rows.forEach(function (r) { r.w = r.track.scrollWidth / 2; }); }
  measure(); window.addEventListener('load', measure); window.addEventListener('resize', measure);
  var vel = 0, hovering = false, visible = false;
  var skewTo = gsap.quickTo('.poster-track', 'skewX', { duration: .6, ease: 'power3' });
  var pr = document.querySelector('.poster-rows');
  pr.addEventListener('mouseenter', function () { hovering = true; });
  pr.addEventListener('mouseleave', function () { hovering = false; });
  ST.create({ trigger: '.posters', start: 'top bottom', end: 'bottom top', onToggle: function (s) { visible = s.isActive; }, onUpdate: function (s) { vel = s.getVelocity(); } });
  gsap.ticker.add(function (t, dt) {
    if (!visible) return;
    var boost = gsap.utils.clamp(-12, 12, vel / 150);
    rows.forEach(function (r) {
      if (!r.w) return;
      r.x += ((hovering ? .12 : .55) + Math.abs(boost)) * r.dir * (dt / 16.67);
      if (r.x <= -r.w) r.x += r.w; if (r.x > 0) r.x -= r.w;
      r.track.style.transform = 'translate3d(' + r.x.toFixed(2) + 'px,0,0)';
    });
    vel *= .9; skewTo(gsap.utils.clamp(-5, 5, -boost * .45));
  });
  gsap.from('.poster-rows', { opacity: 0, filter: 'blur(16px)', y: 60, duration: 1.8, scrollTrigger: { trigger: '.poster-rows', start: 'top 88%', once: true } });

  /* Méthode */
  gsap.to('.step-line i', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 60%', end: 'bottom 60%', scrub: true } });
  gsap.utils.toArray('.step').forEach(function (s) {
    ST.create({ trigger: s, start: 'top 60%', onEnter: function () { s.classList.add('on'); }, onLeaveBack: function () { s.classList.remove('on'); } });
  });

  /* Portrait et guide */
  gsap.fromTo('.me-photo', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.me-photo', start: 'top 85%', once: true } });
  gsap.fromTo('.me-photo img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.me-photo', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.guide-cover img', { y: 60, opacity: 0, filter: 'blur(12px)', duration: 1.6, scrollTrigger: { trigger: '.guide-cover', start: 'top 88%', once: true } });

  /* Final : les trois visuels montent */
  gsap.from('.final-trio img', { yPercent: 60, opacity: 0, filter: 'blur(10px)', stagger: .12, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.final-trio', start: 'top 98%', once: true } });

  gsap.to('.page-progress i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true } });

  /* ── Pointeur (ordinateur) ───────────────────────────── */
  if (HOVER) {
    var cur = document.querySelector('.cursor'), label = cur.querySelector('.cursor-label');
    var cx = gsap.quickTo(cur, 'x', { duration: .4, ease: 'power3' }), cy = gsap.quickTo(cur, 'y', { duration: .4, ease: 'power3' });
    window.addEventListener('mousemove', function (e) { cx(e.clientX); cy(e.clientY); });
    document.addEventListener('mouseover', function (e) {
      var m = e.target.closest('[data-cursor]'), l = e.target.closest('a, button');
      cur.classList.toggle('is-media', !!m); cur.classList.toggle('is-link', !m && !!l);
      label.textContent = m ? m.getAttribute('data-cursor') : '';
    });
    document.querySelectorAll('[data-magnetic]').forEach(function (b) {
      var bx = gsap.quickTo(b, 'x', { duration: .7, ease: 'elastic.out(1,.45)' }), by = gsap.quickTo(b, 'y', { duration: .7, ease: 'elastic.out(1,.45)' });
      b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); bx((e.clientX - r.left - r.width / 2) * .22); by((e.clientY - r.top - r.height / 2) * .3); });
      b.addEventListener('mouseleave', function () { bx(0); by(0); });
    });
    document.querySelectorAll('.plan').forEach(function (p) {
      p.addEventListener('mousemove', function (e) { var r = p.getBoundingClientRect(); p.style.setProperty('--mx', (e.clientX - r.left) + 'px'); p.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
    });
    var cover = document.querySelector('[data-tilt] img');
    if (cover) {
      cover.parentNode.addEventListener('mousemove', function (e) { var r = cover.getBoundingClientRect(); cover.style.transform = 'rotateY(' + (((e.clientX - r.left) / r.width - .5) * 20 - 6) + 'deg) rotateX(' + (-((e.clientY - r.top) / r.height - .5) * 12) + 'deg)'; });
      cover.parentNode.addEventListener('mouseleave', function () { cover.style.transform = ''; });
    }
  }

  window.addEventListener('load', function () { ST.refresh(); });
})();
