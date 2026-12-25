/* ==========================================================================
   Michelle Zheng · Portfolio
   Shared behaviour for index.html and every projects/*.html page.
   No dependencies. Each block checks that its elements exist first.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     SIDEQUEST CONTENT (opened in a modal on the homepage)
     To add one: add an entry here, then a card in index.html with
     data-modal="<key>".
     ------------------------------------------------------------------------ */
  var SIDEQUESTS = {
    tbw: {
      title: 'Truss-Braced Wing Regional Jet',
      role: 'AA 141 &middot; with David Hu',
      image: 'images/tbw-hero.jpg',
      gallery: [
        { src: 'images/tbw-mk1-sketch.jpg', caption: 'Mk. 1 three-view sketch with cabin cross-section' },
        { src: 'images/tbw-mk2-cad.jpg', caption: 'Mk. 2 CAD model during layout' },
        { src: 'images/tbw-top.jpg', caption: 'Top view: 127 ft overall length, 20&deg; wing sweep' },
        { src: 'images/tbw-cl-alpha.jpg', caption: 'Lift curve for the clean wing and with flaps and slats deployed' },
        { src: 'images/tbw-drag-mach.jpg', caption: 'Parasite drag build-up versus Mach number' },
        { src: 'images/tbw-vn.jpg', caption: 'V-n diagram: maneuver envelope and FAR 25.341 gust lines' }
      ],
      paragraphs: [
        'A conceptual design of a 90-seat regional jet with a high-aspect-ratio, truss-braced wing. Struts from the lower fuselage carry part of the wing&rsquo;s bending load, which lets the wing be longer and thinner for less induced drag. The final layout pairs a high-mounted, 118 ft span wing with a T-tail and two open-fan engines mounted close to the fuselage.',
        'Over three design revisions we carried the aircraft from a hand sketch to a full CAD model, working through aerodynamics and high-lift devices, propulsion, the V-n diagram, weights and balance, stability and takeoff and landing field lengths.'
      ]
    },
    truss: {
      title: 'Minimum-Mass Truss',
      role: 'ME 104 Project 1 · 1st place in cohort for structural efficiency',
      image: 'images/structural-opt.jpg',
      fit: 'fit-contain',
      videos: [
        { src: 'videos/truss-test.mp4', poster: 'images/truss-test-poster.jpg', caption: 'Load-frame test: the truss under compression until it fails' },
        { src: 'videos/truss-presentation.mp4', poster: 'images/truss-presentation-poster.jpg', caption: 'My 2.5-minute design walkthrough' }
      ],
      gallery: [
        { src: 'images/truss-test-data.jpg', caption: 'Test result: 1,763 N peak force at 13 g, FoS 8.8' },
        { src: 'images/so-truss-sizing.jpg', caption: 'Required wall thickness vs. outer radius for stress and buckling; the design sits where they cross' },
        { src: 'images/so-truss-fbd.jpg', caption: 'Free-body diagram: 200 N at the apex, 100 N at each foot' },
        { src: 'images/so-truss-fea.jpg', caption: 'FEA under the 200 N load: stress FoS 2.7, buckling FoS 2.115' }
      ],
      paragraphs: [
        'The brief: carry 200 N with the lightest possible structure at a factor of safety of 2. I chose a trapezoid of two hollow cylindrical struts tied by two horizontal braces, and compared braced and unbraced layouts to see what the braces added.',
        'Each strut was checked for combined axial and bending stress and for Euler buckling with an end-condition factor of 4. A sizing script swept the strut outer radius and solved for the wall thickness each failure mode needs. At R = 3.04 mm (14.7° lean, 155 mm struts), stress asks for a 0.397 mm wall and buckling for 0.396 mm, so both modes run out of margin together. The bottom brace carries 27 N in tension and needs 1.08 mm² of section. FEA gave a stress FoS of 2.7 and a buckling FoS of 2.115 at a design mass of 7.3 g.',
        'Before the physical test, I thickened the strut walls beyond the theoretical minimum to meet 3D-printing manufacturing constraints, choosing a reliable, printable part over the last few grams. The printed truss weighed 13 g and carried a peak of 1,763 N on the load frame before failing: a factor of safety of 8.8 against the 200 N requirement. Its 0.678 FoS per gram placed 1st in the cohort for structural efficiency.'
      ]
    },
    theater: {
      title: 'Mechanical Theater',
      role: 'ME 102 · with Kate Morgan',
      image: 'images/sidequest-theater.jpg',
      videos: [
        { src: 'videos/theater-demo.mp4', poster: 'images/theater-demo-poster.jpg', caption: 'Demo: the escapement lets the weight turn the periaktoi', square: true },
        { src: 'videos/theater-panels.mp4', poster: 'images/theater-panels-poster.jpg', caption: 'Turning the key rotates the periaktoi together', portrait: true },
        { src: 'videos/theater-mechanism.mp4', poster: 'images/theater-mechanism-poster.jpg', caption: 'The gear train and escapement in motion', portrait: true }
      ],
      fit: 'fit-dark',
      gallery: [
        { src: 'images/theater-key-features.jpg', caption: 'Key features: weight-powered drive, speed-regulating escapement, key-shaped actuator and gear train', wide: true },
        { src: 'images/theater-sketch.jpg', caption: 'Early sketch of the theater' },
        { src: 'images/theater-cardboard.jpg', caption: 'Cardboard model with every candidate mechanism' },
        { src: 'images/theater-critical-mechanism.jpg', caption: 'Critical-mechanism prototype: belt drive into the bevel and spur train' },
        { src: 'images/theater-pulley-chain.jpg', caption: 'Pulley and chain' },
        { src: 'images/theater-proof-of-concept.jpg', caption: 'Proof of concept with kerf-bent curtains' },
        { src: 'images/theater-top-view.jpg', caption: 'Final machine from above: periaktoi gears, chain drive and escapement' },
        { src: 'images/theater-panels.jpg', caption: 'Scenic panels engraved with Dalí’s Alice illustrations' }
      ],
      links: [{ label: 'View assembly drawing ↗', href: 'images/theater-assembly-drawing.jpg' }],
      paragraphs: [
        'Bringing Salvador Dal&iacute;&rsquo;s <em>Alice in Wonderland</em> illustrations to life through motion, mechanics, and design. This self-rotating mechanical theater draws on the design of <em>periaktoi</em>, three-sided scenic devices first used in ancient Greek theater for rapid scene changes. My teammate and I reimagined the concept with a modern and whimsical twist: replacing painted flats with Salvador Dal&iacute;&rsquo;s <em>Alice in Wonderland</em> illustrations and powering the rotation entirely through mechanical motion.',
        'Power comes from a <strong>gravity-driven weight</strong>, while an <strong>escapement</strong> regulates the motion. A <strong>hand-turned key</strong> acts as the actuator, starting the sequence and engaging the custom pulley&ndash;gear system. The entire system is supported within a frame modeled after a tree trunk, tying the mechanism to Wonderland&rsquo;s whimsical yet slightly uncanny atmosphere.'
      ]
    },
    lebloon: {
      title: 'LeBloon',
      role: 'SSI Balloons',
      image: 'images/sidequest-lebloon.jpg',
      videos: [
        { src: 'videos/lebloon-stratosphere.mp4', poster: 'images/lebloon-stratosphere-poster.jpg', caption: 'Onboard footage from the stratosphere' }
      ],
      gallery: [
        { src: 'images/lebloon-payload.jpg', caption: 'The flight deck: yellow acrylic plate, pool-noodle floats, zip-tied power bank and action camera' },
        { src: 'images/lebloon-prep.jpg', caption: 'Pre-flight integration on another LeBloon attempt' },
        { src: 'images/lebloon-prediction.jpg', caption: 'Launch-day trajectory prediction: ~24 km burst, landing about 100 km away' },
        { src: 'images/lebloon-launch-prep.jpg', caption: 'Final checks with the balloon filled behind us' }
      ],
      paragraphs: [
        '<em>Just because this was a fun and silly engineering project!</em> Introducing LeBloon, a mission to send LeBron&rsquo;s Ken doll into the stratosphere. While some may see it as just a silly project, it was also an opportunity to design, build, and launch a full balloon payload that is stable, trackable, extreme cold-resistant, and recoverable...all while looking like a king at 80,000 ft.',
        'The payload is a <strong>laser-cut acrylic base</strong> with 3D printed electronics mounts and pool noodles for cushioning, balanced so LeBron stays horizontal and the footage captures the horizon line. A <strong>Featherweight GPS tracker</strong> and an Apple AirTag handle tracking, and a <strong>JollyLogic parachute release</strong> holds the 5 ft main chute in until a lower altitude, resulting in less drift. The DJI Action 5 and ThumbCam 2 both run on external batteries for longer runtime, all on a 350 g latex balloon under FAA weight requirements.'
      ]
    },
    dormbell: {
      title: 'Dorm-Bell',
      role: 'ME 103 · Manufacturing',
      image: 'images/sidequest-dormbell.jpg',
      videos: [
        { src: 'videos/dormbell-ring.mp4', poster: 'images/dormbell-ring-poster.jpg', caption: 'Ringing the finished bell' }
      ],
      gallery: [
        { src: 'images/dormbell-installed.jpg', caption: 'Installed on a dorm door' },
        { src: 'images/dormbell-prototype.jpg', caption: 'Cardboard and foam mock-up of the mechanism' },
        { src: 'images/dormbell-cad.jpg', caption: 'Fusion 360 assembly' },
        { src: 'images/dormbell-sand-mold.jpg', caption: 'Rammed cope and drag around the 3D-printed pattern' },
        { src: 'images/dormbell-casting-hands.jpg', caption: 'Sanding the bell to a mirror finish' },
        { src: 'images/dormbell-milling.jpg', caption: 'Raw bronze casting strap-clamped on the mill' },
        { src: 'images/dormbell-lathe.jpg', caption: 'Brass handle with die-cut threads on the lathe' },
        { src: 'images/dormbell-bracket-bend.jpg', caption: 'Bending the aluminum bracket in the vise' }
      ],
      paragraphs: [
        'A mechanical dorm door bell so friends can ring from the hallway, and an excuse to use nearly every process in the shop.',
        'The bell is <strong>sand-cast silicon bronze</strong> from a 3D-printed PLA pattern (cope and drag, sprue, riser and pouring cup cut by hand), then faced, center-drilled and tapped on the mill. The two brass handles were turned on the lathe with convex and concave radius cutters and die-cut threads. The bracket is laser-cut 1/16&Prime; aluminum, bent on a finger brake and sandblasted. Everything was sanded and buffed to a mirror polish.'
      ],
      links: [{ label: 'View assembly drawing ↗', href: 'images/dormbell-drawing.jpg' }]
    },
    kerf: {
      title: 'Kerf-Cut Wood',
      role: 'ME 80 · with Kate Morgan & Henry Kasulka',
      image: 'images/sidequest-kerf.jpg',
      fit: 'fit-contain',
      gallery: [
        { src: 'images/kerf-pattern-2in.jpg', caption: 'Parametric pattern, 2 per inch' },
        { src: 'images/kerf-pattern-4in.jpg', caption: 'Same model at 4 per inch' },
        { src: 'images/kerf-fea-displacement.jpg', caption: 'Fusion FEA: displacement' },
        { src: 'images/kerf-fea-stress.jpg', caption: 'Fusion FEA: von Mises stress' },
        { src: 'images/kerf-deflection-fit.jpg', caption: 'MATLAB fit of measured deflection vs. L and N' },
        { src: 'images/kerf-poster-session.jpg', caption: 'Presenting at the ME 80 poster session' }
      ],
      links: [{ label: 'View poster ↗', href: 'images/kerf-poster.jpg' }],
      paragraphs: [
        'Kerf cutting makes rigid sheet bend in one direction. We set out to predict how much, from the length of the kerfed section and the density of the pattern.',
        'We built a <strong>parametric Fusion 360 model</strong> of a hexagonal-lattice kerf pattern so all nine test panels (4, 8 and 12 in long × 2, 3 and 4 patterns per inch) regenerated from a parameter table in minutes, then laser-cut them, tested them as simply supported beams on a custom acrylic bench with a built-in ruler, and fit a surface in MATLAB:',
        '<span class="stat-inline">δ ≈ 0.0008 · L<sup>1.47</sup> · N<sup>2.81</sup> + 0.75</span>',
        'Fusion FEA (with MDF standing in for Duron) matched the 4-in panels to within a millimeter or two and put the stress concentration where four hexagons meet. The longer panels diverged because the bench ends weren’t truly pinned; the next version would fix the supports and characterize an effective modulus instead.'
      ]
    },
    rocket: {
      title: 'High Powered Rocket',
      role: 'SSI Rockets · L1 certification flight',
      image: 'images/sidequest-rocket.jpg',
      fit: 'fit-contain',
      gallery: [
        { src: 'images/rocket-pads.jpg', caption: 'On the pads at Snow Ranch with the rest of the SSI launch' },
        { src: 'images/rocket-recovery.jpg', caption: 'Descending under the main parachute after ejection' }
      ],
      paragraphs: [
        '“Not a Balloon” is my Level 1 certification rocket, flown with SSI Rockets at LUNAR’s Snow Ranch launch site on April 5, 2025.',
        'A 36-in, 66 mm cardboard airframe with wooden fins and a plastic nose cone, flown on an H135W motor and recovered under a 36-in main parachute. Built from kit to pad: motor mount, fin epoxy, recovery harness and launch-day checks.'
      ]
    },
    refabricate: {
      title: 'REFABRICATE',
      role: 'ENERGY 177B · Engineers for a Sustainable World',
      image: 'images/sidequest-refabricate.jpg',
      fit: 'fit-contain',
      gallery: [
        { src: 'images/refab-patch.jpg', caption: 'Standardized test patches sewn from Ade Dehye print fabric' },
        { src: 'images/refab-dry-clean.jpg', caption: 'Patches in the dryer with an at-home dry-cleaning cloth' },
        { src: 'images/refab-poster-session.jpg', caption: 'With Amber and Athena at the final poster session' }
      ],
      links: [{ label: 'View poster ↗', href: 'images/refab-poster.jpg' }],
      paragraphs: [
        'With Amber Leung and Athena Naylor, for Ade Dehye, a Ghana- and Oakland-based fashion brand, we tried to replace the polyester fill in their puffer jackets with their own scrap cotton.',
        'We made three fills with tools a small workshop could afford (rotary cutter, paper shredder, blender; under $110 total) and tested them against the polyester control for <strong>fill power</strong>, heat transfer on a 50 °C hot plate, and shape after at-home dry cleaning.',
        'Shredded and blended fills passed the heat test (0.8–0.9 °C rise vs. 2.7 °C for rotary-cut), but none reached the 70% fill-power requirement; the best blend, 3:1 polyester to shredded cotton, reached about 75% while only cutting polyester use by 25%. We recommended against it for puffers and toward quilted goods and bags, where loft matters less.'
      ]
    }
  };



  /* Anchor offset = exact height of the fixed top bar, so sections line up with its bottom edge */
  function setHeaderHeight() {
    var h = document.querySelector('.site-header, .case-header');
    if (h) document.documentElement.style.setProperty('--header-h', h.offsetHeight + 'px');
  }
  document.addEventListener('DOMContentLoaded', setHeaderHeight);
  window.addEventListener('resize', setHeaderHeight);

  /* Scroll reveal: fade sections up as they enter the viewport */
  document.documentElement.classList.add('js');
  document.addEventListener('DOMContentLoaded', function () {
    var targets = document.querySelectorAll('.feature-panel, .about-band-inner, .portfolio-header, .gallery-grid-3 > *, .case-section > .container-article, .footer-inner');
    if (!('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('reveal', 'is-visible'); });
      return;
    }
    var ioAlive = false;
    var io = new IntersectionObserver(function (entries) {
      ioAlive = true;
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
    // Safety net: if the observer never reports (some embedded viewers), show everything
    setTimeout(function () {
      if (!ioAlive) targets.forEach(function (el) { el.classList.add('is-visible'); });
    }, 1500);
  });

  document.addEventListener('DOMContentLoaded', function () {
    var siteHeader = document.getElementById('siteHeader');

    /* 1. Header scroll state ------------------------------------------- */
    if (siteHeader) {
      var updateHeader = function () {
        siteHeader.classList.toggle('scrolled', window.scrollY > 40);
      };
      window.addEventListener('scroll', updateHeader, { passive: true });
      updateHeader();
    }

    /* 2. Mobile nav ---------------------------------------------------- */
    var mobileToggle = document.getElementById('mobileToggle');
    if (mobileToggle && siteHeader) {
      mobileToggle.addEventListener('click', function () {
        var isOpen = siteHeader.classList.toggle('mobile-open');
        mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
      siteHeader.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
          siteHeader.classList.remove('mobile-open');
          mobileToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    /* 3. Homepage work tabs (Selected Work / More Projects) ------------ */
    var tabBtns = document.querySelectorAll('.tab-btn');
    var tabPanels = document.querySelectorAll('.tab-panel');
    function activateWorkTab(target) {
      tabBtns.forEach(function (b) {
        var active = b.getAttribute('data-tab') === target;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      tabPanels.forEach(function (p) {
        p.classList.toggle('active', p.id === 'panel-' + target);
      });
    }
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activateWorkTab(btn.getAttribute('data-tab'));
      });
    });
    document.querySelectorAll('[data-jump-tab]').forEach(function (link) {
      link.addEventListener('click', function () {
        activateWorkTab(link.getAttribute('data-jump-tab'));
      });
    });
    // index.html#more-projects (or the older #sidequests) opens the More Projects tab and scrolls to Work
    if (tabBtns.length && (window.location.hash === '#more-projects' || window.location.hash === '#sidequests')) {
      activateWorkTab('sidequests');
      var work = document.getElementById('work');
      if (work) setTimeout(function () { work.scrollIntoView(); }, 0);
    }

    /* 4. Case-study deep-dive tabs (scoped per tab group) -------------- */
    document.querySelectorAll('.deep-tabs').forEach(function (group) {
      var scope = group.parentElement;
      var btns = group.querySelectorAll('.deep-tab-btn');
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.getAttribute('data-deep-tab');
          btns.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('active', active);
            b.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          scope.querySelectorAll(':scope > .deep-panel').forEach(function (p) {
            p.classList.toggle('active', p.id === 'deep-' + target);
          });
        });
      });
    });

    /* 5. More Projects modal ------------------------------------------- */
    var backdrop = document.getElementById('modalBackdrop');
    if (backdrop) {
      var modalClose = document.getElementById('modalClose');
      var modalMedia = document.getElementById('modalMedia');
      var modalImg = document.getElementById('modalImg');
      var modalTitle = document.getElementById('modalTitle');
      var modalRole = document.getElementById('modalRole');
      var modalBody = document.getElementById('modalBody');
      var lastTrigger = null;

      var openModal = function (key, trigger) {
        var item = SIDEQUESTS[key] || (window.PAGE_MODALS && window.PAGE_MODALS[key]);
        if (!item) return;
        lastTrigger = trigger || null;
        modalTitle.innerHTML = item.title;
        modalRole.innerHTML = item.role || "";
        modalMedia.className = 'modal-media' + (item.fit ? ' ' + item.fit : '');
        modalMedia.style.display = item.image ? '' : 'none';
        modalImg.style.display = 'block';
        modalImg.src = item.image;
        modalImg.alt = item.title;

        var html = '';
        (item.paragraphs || []).forEach(function (p) {
          html += '<p class="modal-text">' + p + '</p>';
        });
        (item.sections || []).forEach(function (sec) {
          html += '<h4 class="modal-subhead">' + sec.heading + '</h4>';
          (sec.paragraphs || []).forEach(function (p) { html += '<p class="modal-text">' + p + '</p>'; });
          if (sec.points) {
            html += '<ul class="clean-list modal-points">';
            sec.points.forEach(function (pt) {
              if (typeof pt === 'string') { html += '<li>' + pt + '</li>'; return; }
              html += '<li>' + pt.text + '<ul class="modal-sublist">';
              pt.sub.forEach(function (sp) { html += '<li>' + sp + '</li>'; });
              html += '</ul></li>';
            });
            html += '</ul>';
          }
        });
        if (item.points) {
          html += '<ul class="clean-list modal-points">';
          item.points.forEach(function (pt) { html += '<li>' + pt + '</li>'; });
          html += '</ul>';
        }
        if (item.videos) {
          html += '<div class="modal-videos">';
          item.videos.forEach(function (v) {
            html += '<figure' + (v.square ? ' class="span-all"' : '') + '><video controls playsinline preload="none"' + (v.portrait ? ' class="portrait"' : (v.square ? ' class="square"' : '')) + (v.poster ? ' poster="' + v.poster + '"' : '') + '><source src="' + v.src + '" type="video/mp4" />Your browser does not support embedded video.</video><figcaption>' + v.caption + '</figcaption></figure>';
          });
          html += '</div>';
        }
        if (item.gallery) {
          html += '<div class="modal-gallery">';
          item.gallery.forEach(function (g) {
            html += '<figure' + (g.wide ? ' class="wide"' : '') + '><a href="' + g.src + '" target="_blank" rel="noopener"><img src="' + g.src + '" alt="' + g.caption + '" loading="lazy" /></a><figcaption>' + g.caption + '</figcaption></figure>';
          });
          html += '</div>';
        }
        if (item.links) {
          html += '<div class="link-row">';
          item.links.forEach(function (l) {
            var ext = /^https?:/.test(l.href) || /\.(jpg|png|pdf)$/.test(l.href);
            html += '<a class="btn-outline" href="' + l.href + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + l.label + '</a>';
          });
          html += '</div>';
        }
        modalBody.innerHTML = html;

        backdrop.classList.add('open');
        backdrop.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (modalClose) modalClose.focus();
      };

      var closeModal = function () {
        modalBody.querySelectorAll('video').forEach(function (v) { v.pause(); });
        backdrop.classList.remove('open');
        backdrop.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastTrigger) lastTrigger.focus();
      };

      document.querySelectorAll('[data-modal]').forEach(function (card) {
        card.addEventListener('click', function () {
          openModal(card.getAttribute('data-modal'), card);
        });
        card.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal(card.getAttribute('data-modal'), card);
          }
        });
      });
      if (modalClose) modalClose.addEventListener('click', closeModal);
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeModal();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && backdrop.classList.contains('open')) closeModal();
      });
    }

    /* 6. Copy email ----------------------------------------------------- */
    var copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) {
      var copyTimer = null;
      var flash = function () {
        copyBtn.textContent = 'Copied';
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () { copyBtn.textContent = 'Copy Email'; }, 2200);
      };
      var fallbackCopy = function (text) {
        var t = document.createElement('textarea');
        t.value = text;
        t.setAttribute('readonly', '');
        t.style.position = 'absolute';
        t.style.left = '-9999px';
        document.body.appendChild(t);
        t.select();
        try { document.execCommand('copy'); } catch (err) { /* ignore */ }
        document.body.removeChild(t);
      };
      copyBtn.addEventListener('click', function () {
        var email = copyBtn.getAttribute('data-email');
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(email).then(flash, function () { fallbackCopy(email); flash(); });
        } else {
          fallbackCopy(email);
          flash();
        }
      });
    }

    /* 7. Footer year ---------------------------------------------------- */
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  });
})();
