/*! GR2 Study © 2026 Drackson — Tous droits réservés. */
/* GR2 Study — navigation simple (01/12/2026)
   • Page « Accueil » : choix de l'année et de la matière + « Que veux-tu faire ? » (4 cartes).
   • Barre toujours visible en bas : Accueil · Cours · Exos · Tests · Plus.
   • En haut des pages Cours et Tests, une rangée d'onglets : on sait toujours où on est.
   • « Plus » : tout le reste (Arène, Chat, profil, paramètres, aide, partager, installer).
   • « 📤 Partager » : menu de partage du téléphone + QR code.
   • Bouton « retour » du téléphone : ferme la fenêtre ouverte, sinon revient à l'Accueil.
   Les anciens boutons de .nav restent dans la page (cachés) : on les « clique » pour garder
   tout leur comportement (verrou premium, connexion, onglets bonus par matière…). Rien n'est supprimé. */
(function () {
  'use strict';
  var SITE = 'https://drackson227.github.io/Math/';
  var GROUPS = {
    cours: ['synthese', 'cours', 'formules', 'methodes', 'extra1', 'extra2', 'graphiques', 'glossaire', 'erreurs'],
    exos: ['exercices'],
    tests: ['quiz', 'flashcards', 'memoformules'],
    plus: ['progression', 'journal', 'profil', 'stats', 'arene', 'chat', 'mesexos', 'notes']
  };
  var BAR = [
    { g: 'accueil', ic: '🏠', t: 'Accueil' },
    { g: 'cours', ic: '📚', t: 'Cours' },
    { g: 'exos', ic: '✏️', t: 'Exos' },
    { g: 'tests', ic: '🧠', t: 'Tests' },
    { g: 'plus', ic: '⋯', t: 'Plus' }
  ];
  var PLUS = [
    { t: 'Aide et partage', items: ['#help', '#share', '#install', '#settings'] },
    { t: 'Suivre mes progrès', items: ['progression', 'journal', 'profil', 'stats'] },
    { t: 'Jouer et discuter', items: ['arene', 'chat'] },
    { t: 'Mes outils', items: ['mesexos', 'notes', '#search'] },
    { t: 'Compte', items: ['#auth'] }
  ];
  var CONTENT = ['synthese', 'cours', 'formules', 'methodes', 'exercices', 'erreurs', 'quiz', 'flashcards', 'memoformules', 'extra1', 'extra2', 'graphiques', 'glossaire'];
  var RESUME_KEY = 'gr2_resume';
  var last = { cours: 'synthese', tests: 'quiz' };
  var bar, strip, home, homeDyn, plusSheet, shareSheet;
  var ready = false;        // la 1re matière est chargée (avant : on n'affiche rien, pour ne pas montrer la mauvaise)
  var inSubj = false;       // un changement de matière est en cours (il passe par « Synthèse » : on ne le compte pas)
  var guard = false;        // une entrée d'historique « à nous » existe (le bouton retour revient à l'Accueil)
  var sheetGuard = false;   // … et elle a été posée pour une fenêtre ouverte depuis l'Accueil
  var fromPop = false;

  // « ▶ Reprendre » : lu AVANT que le chargement de la matière n'écrase quoi que ce soit
  // (la page + la matière où on était : « Reprendre » n'apparaît que dans cette matière)
  var resumeId = '', resumeSubj = '';
  try {
    var rv = (localStorage.getItem(RESUME_KEY) || '').split('|');
    resumeId = rv[0] || localStorage.getItem('gr2_last_section') || '';
    resumeSubj = rv[1] || '';
  } catch (_) {}

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function navBtn(id) { return document.querySelector('.nav .nav-btn[onclick*="\'' + id + '\'"]'); }
  function shown(id) { var b = navBtn(id); return !!b && getComputedStyle(b).display !== 'none'; }
  function label(id) { var b = navBtn(id); return b ? b.textContent.trim().replace(/\s+/g, ' ') : id; }
  function plain(s) { return s.replace(/^[^\p{L}\p{N}]+/u, ''); }
  function groupOf(id) {
    if (id === 'accueil') return 'accueil';
    for (var g in GROUPS) if (GROUPS[g].indexOf(id) >= 0) return g;
    return '';
  }
  function activeId() { var s = document.querySelector('#gr2-main > .section.active'); return s ? s.id : ''; }
  function visibleOf(g) { return GROUPS[g].filter(shown); }

  /* ---------- historique (bouton retour du téléphone) ---------- */
  function pushGuard() {
    if (guard) return;
    try { history.pushState({ hn: 1 }, ''); guard = true; } catch (_) {}
  }
  function anySheetOpen() { return [plusSheet, shareSheet].some(function (s) { return s && !s.hidden; }); }
  // Les autres fenêtres du site (elles n'ont pas d'historique) : le bouton retour les ferme aussi.
  function vis(sel) { var e = document.querySelector(sel); if (!e) return false; var cs = getComputedStyle(e); return cs.display !== 'none' && cs.visibility !== 'hidden'; }
  function call(fn) { return function () { try { if (typeof window[fn] === 'function') window[fn](); } catch (_) {} }; }
  var OVERLAYS = [
    { open: function () { return !!$('welcome-overlay'); }, close: function () { var s = document.querySelector('#welcome-overlay .wel-skip'); if (s) s.click(); } },
    { open: function () { return !!document.querySelector('.gr2-course.open'); }, close: function () { try { window.GR2Course.close(); } catch (_) {} } },
    { open: function () { return !!document.querySelector('.gr2-toc.open'); }, close: function () { var b = document.querySelector('.gr2-toc .gr2-toc-close'); if (b) b.click(); } },
    { open: function () { return !!document.querySelector('#demo-overlay.show'); }, close: call('closeDemo') },
    { open: function () { return !!document.querySelector('#imgModal.open'); }, close: call('closeImgModal') },
    { open: function () { return !!document.querySelector('#helpModal.open'); }, close: call('closeHelp') },
    { open: function () { return !!document.querySelector('#revision-sheet.cs-open'); }, close: call('closeCheatSheet') },
    { open: function () { return vis('#search-overlay'); }, close: call('closeSearch') },
    { open: function () { return vis('#auth-overlay'); }, close: call('closeAuthModal') },
    { open: function () { return vis('#exo-review-overlay'); }, close: call('closeExoReview') },
    { open: function () { return vis('#pomodoro-overlay'); }, close: call('hidePomodoroOverlay') },
    { open: function () { return !!$('exam-timer-overlay') && vis('#exam-timer-overlay'); }, close: function () { var o = $('exam-timer-overlay'); if (o) o.remove(); } },
    { open: function () { return !!document.querySelector('#settings-panel.show'); }, close: call('toggleSettings') }
  ];
  function openOverlay() { for (var i = 0; i < OVERLAYS.length; i++) if (OVERLAYS[i].open()) return OVERLAYS[i]; return null; }
  // on marque l'entrée de départ : un « retour » qui y revient = revenir à l'Accueil / fermer la fenêtre
  try { history.replaceState(Object.assign({}, history.state || {}, { hnBase: 1 }), ''); } catch (_) {}
  window.addEventListener('popstate', function (e) {
    var st = e.state || {};
    if (st.hn) { guard = true; return; } // « avancer » de nouveau sur notre entrée
    if (!st.hnBase) return;               // simple saut vers une ancre (#…) : rien à faire
    guard = false;
    var ovl = openOverlay();
    if (ovl) {                            // une fenêtre du site est ouverte : on la ferme, on reste sur la page
      ovl.close(); sheetGuard = false;
      if (activeId() !== 'accueil' || openOverlay()) pushGuard();
      return;
    }
    if (anySheetOpen()) {
      closeSheets('pop'); sheetGuard = false;
      if (activeId() !== 'accueil') pushGuard();
      return;
    }
    sheetGuard = false;
    if (activeId() !== 'accueil') { fromPop = true; window.showSection('accueil'); fromPop = false; }
  });

  /* ---------- aller à une page ---------- */
  function go(id) {
    closeSheets('nav');
    if (id === 'accueil') {
      if (guard) { history.back(); return; } // le « popstate » ramène à l'Accueil
      window.showSection('accueil');
      return;
    }
    var b = navBtn(id);
    if (b) b.click(); else window.showSection(id);
  }
  function goGroup(g) {
    if (g === 'plus') { openPlus(); return; }
    if (g === 'accueil') { go('accueil'); return; }
    if (groupOf(activeId()) === g) { closeSheets('nav'); try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (_) {} return; }
    var vis = visibleOf(g);
    go(vis.indexOf(last[g]) >= 0 ? last[g] : (vis[0] || GROUPS[g][0]));
  }

  /* ---------- barre du bas + rangée d'onglets ---------- */
  function buildBar() {
    bar = document.createElement('nav');
    bar.id = 'hn-bar'; bar.setAttribute('aria-label', 'Navigation principale');
    bar.innerHTML = BAR.map(function (x) {
      return '<button type="button" data-g="' + x.g + '"><span class="hn-ic" aria-hidden="true">' + x.ic +
        '</span><span class="hn-tx">' + x.t + '</span></button>';
    }).join('');
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-g]'); if (b) goGroup(b.dataset.g);
    });
    document.body.appendChild(bar);
    strip = document.createElement('nav');
    strip.id = 'hn-strip'; strip.hidden = true;
    var main = $('gr2-main');
    main.parentNode.insertBefore(strip, main);
    strip.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-id]'); if (b) go(b.dataset.id);
    });
  }

  function setStripH() {
    document.body.style.setProperty('--hn-strip-h', (strip.hidden ? 0 : strip.offsetHeight) + 'px');
  }
  function renderStrip(id, g) {
    var ids = (g === 'cours' || g === 'tests') ? visibleOf(g) : [id];
    if (ids.indexOf(id) < 0) ids = [id];
    // une page seule (Exos, Arène, Chat…) a déjà son propre titre : pas de rangée d'onglets
    if (!g || g === 'accueil' || ids.length < 2) { strip.innerHTML = ''; strip.hidden = true; setStripH(); return; }
    strip.hidden = false;
    strip.setAttribute('aria-label', 'Pages de ' + (g === 'cours' ? 'Cours' : 'Tests'));
    strip.innerHTML = '<div class="hn-chips">' +
      ids.map(function (x) {
        var on = x === id;
        return '<button type="button" data-id="' + x + '"' + (on ? ' class="on" aria-current="page"' : '') + '>' + esc(label(x)) + '</button>';
      }).join('') + '</div>';
    var row = strip.firstChild, on = row.querySelector('.on');
    if (on) row.scrollLeft = Math.max(0, on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2);
    setStripH();
  }

  var prevId = '';
  function sync() {
    var id = activeId(), g = groupOf(id);
    if (g && last[g] !== undefined && id) last[g] = id;
    // on change de page pendant le mode « sans distraction » : on en sort (sinon plus d'en-tête ni de barre)
    if (id !== prevId && document.body.classList.contains('gr2-reading-focus')) { var fx = $('gr2-focus-exit'); if (fx) fx.click(); }
    prevId = id;
    if (ready && !inSubj && CONTENT.indexOf(id) >= 0) {
      resumeId = id; resumeSubj = window.currentSubject || '';
      try { localStorage.setItem(RESUME_KEY, id + '|' + resumeSubj); } catch (_) {}
    }
    if (id && id !== 'accueil' && !fromPop && !inSubj && ready) pushGuard();
    document.body.classList.toggle('hn-home', id === 'accueil');
    Array.prototype.forEach.call(bar.querySelectorAll('button'), function (b) {
      var on = b.dataset.g === g;
      b.classList.toggle('on', on);
      if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    renderStrip(id, g);
    if (id === 'accueil') renderHome();
  }

  /* ---------- page d'accueil ---------- */
  function buildHome() {
    home = document.createElement('div');
    home.id = 'accueil'; home.className = 'section';
    home.innerHTML = '<div class="hn-choose"></div><div class="hn-dyn"></div>';
    var choose = home.firstChild;
    ['year-bar', 'subj-fold', 'subject-bar'].forEach(function (k) { var el = $(k); if (el) choose.appendChild(el); });
    homeDyn = home.lastChild;
    var main = $('gr2-main');
    main.insertBefore(home, main.firstChild);
    homeDyn.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-id]'); if (b) { go(b.dataset.id); return; }
      if (e.target.closest('.hn-install')) { var ib = $('install-btn'); if (ib) ib.click(); }
    });
  }

  function subjectsInYear() {
    return Array.prototype.filter.call(document.querySelectorAll('#subject-bar .subj-btn'), function (b) {
      return b.style.display !== 'none';
    }).length;
  }

  function renderHome() {
    if (!homeDyn || !ready) return;
    var s = (window.SUBJECTS || {})[window.currentSubject] || {};
    document.body.classList.toggle('hn-one-subj', subjectsInYear() <= 1);
    var names = function (ids, n) { return ids.slice(0, n).map(function (x) { return plain(label(x)).toLowerCase(); }).join(', '); };
    var cours = visibleOf('cours').filter(function (x) { return x !== 'erreurs' && x !== 'cours'; });
    var tests = visibleOf('tests');
    // le mot de la barre (Cours, Exos, Tests) est repris dans chaque carte : un seul mot par chose
    var cards = [
      { id: cours[0] || 'synthese', ic: '📚', t: 'Apprendre', d: 'Cours : ' + names(cours, 3) },
      { id: 'exercices', ic: '✏️', t: 'M\'exercer', d: 'Exos : des exercices avec la correction' },
      { id: tests[0] || 'quiz', ic: '🧠', t: 'Me tester', d: 'Tests : ' + names(tests, 3) },
      { id: 'erreurs', ic: '⚠️', t: 'Les pièges', d: 'Les erreurs fréquentes à éviter' }
    ].filter(function (c) { return shown(c.id); });
    var sub = String(s.subtitle || '').replace(/^[^—]*—\s*/, '');
    var resume = '';
    if (resumeId && resumeId !== 'synthese' && shown(resumeId) && (!resumeSubj || resumeSubj === window.currentSubject)) {
      resume = '<button type="button" class="hn-resume" data-id="' + esc(resumeId) + '"><span aria-hidden="true">▶</span> Reprendre là où tu étais : <strong>' + esc(label(resumeId)) + '</strong></button>';
    }
    var install = $('install-btn') ? '<button type="button" class="hn-install">📲 Installer l\'appli sur ton téléphone</button>' : '';
    homeDyn.innerHTML =
      '<div class="hn-hero"><span class="hn-hero-ic" aria-hidden="true">' + esc(s.icon || '📘') + '</span>' +
        '<h2>' + esc(s.label || '') + '</h2>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>' +
      resume +
      '<h3 class="hn-q">Que veux-tu faire&nbsp;?</h3>' +
      '<div class="hn-cards">' + cards.map(function (c) {
        return '<button type="button" class="hn-card" data-id="' + c.id + '"><span class="hn-card-ic" aria-hidden="true">' + c.ic +
          '</span><span class="hn-card-t">' + esc(c.t) + '</span><span class="hn-card-d">' + esc(c.d) + '</span></button>';
      }).join('') + '</div>' + install;
  }

  /* ---------- feuilles « Plus » et « Partager » ---------- */
  function sheet(id, title) {
    var ov = document.createElement('div');
    ov.id = id; ov.className = 'hn-sheet'; ov.hidden = true;
    ov.innerHTML = '<div class="hn-sheet-card" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
      '<div class="hn-sheet-head"><strong>' + esc(title) + '</strong><button type="button" class="hn-x" aria-label="Fermer">✕</button></div>' +
      '<div class="hn-sheet-body"></div></div>';
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('.hn-x')) closeSheets('ui'); });
    document.body.appendChild(ov);
    return ov;
  }
  function openSheet(ov) {
    var wasOpen = anySheetOpen();
    [plusSheet, shareSheet].forEach(function (s) { if (s && s !== ov && !s.hidden) { s.classList.remove('show'); s.hidden = true; } });
    if (!wasOpen && !guard) { pushGuard(); sheetGuard = true; }
    ov.hidden = false;
    requestAnimationFrame(function () { ov.classList.add('show'); });
    var x = ov.querySelector('.hn-x'); if (x) try { x.focus({ preventScroll: true }); } catch (_) {}
  }
  // mode : 'ui' (✕, fond, Échap) · 'nav' (on part vers une page) · 'pop' (bouton retour)
  function closeSheets(mode) {
    if (!anySheetOpen()) return;
    [plusSheet, shareSheet].forEach(function (ov) { if (ov && !ov.hidden) { ov.classList.remove('show'); ov.hidden = true; } });
    if (mode === 'ui' && sheetGuard && guard) { sheetGuard = false; guard = false; try { history.back(); } catch (_) {} }
    else if (mode === 'nav') sheetGuard = false; // l'entrée d'historique sert maintenant à la page
  }

  var SPECIAL = {
    '#search': { ic: '🔍', t: 'Rechercher', run: function () { if (typeof window.openSearch === 'function') window.openSearch(); } },
    '#auth': { t: null, run: function () { var b = $('auth-nav-btn'); if (b) b.click(); } },
    '#settings': { ic: '⚙️', t: 'Paramètres (thème, taille du texte…)', run: function () { if (typeof window.toggleSettings === 'function') window.toggleSettings(); } },
    '#help': { ic: '❓', t: 'Comment ça marche ?', run: function () { if (typeof window.showWelcome === 'function') window.showWelcome(true); } },
    '#share': { ic: '📤', t: 'Partager l\'appli à un pote', run: function () { openShare(); } },
    '#install': { ic: '📲', t: 'Installer l\'appli sur ce téléphone', run: function () { var b = $('install-btn'); if (b) b.click(); } }
  };
  function openPlus() {
    if (!plusSheet) {
      plusSheet = sheet('hn-plus', 'Plus');
      plusSheet.querySelector('.hn-sheet-body').addEventListener('click', function (e) {
        var b = e.target.closest('button[data-k]'); if (!b) return;
        var k = b.dataset.k;
        if (SPECIAL[k]) {
          // l'entrée d'historique de « Plus » sert ensuite à la fenêtre qui s'ouvre (retour = la fermer)
          closeSheets(k === '#share' ? 'keep' : 'nav');
          SPECIAL[k].run();
        } else go(k);
      });
    }
    var cur = activeId();
    plusSheet.querySelector('.hn-sheet-body').innerHTML = PLUS.map(function (grp) {
      var rows = grp.items.map(function (k) {
        var sp = SPECIAL[k], txt;
        if (sp) {
          if (k === '#auth') { var ab = $('auth-nav-btn'); if (!ab) return ''; txt = ab.textContent.trim(); }
          else if (k === '#install' && !$('install-btn')) return '';
          else txt = sp.ic + ' ' + sp.t;
        } else {
          if (!shown(k)) return '';
          txt = label(k);
        }
        return '<button type="button" class="hn-row' + (k === cur ? ' on' : '') + '" data-k="' + esc(k) + '">' + esc(txt) + '</button>';
      }).join('');
      return rows ? '<div class="hn-grp"><div class="hn-grp-t">' + esc(grp.t) + '</div>' + rows + '</div>' : '';
    }).join('');
    openSheet(plusSheet);
  }

  function copyLink(msg) {
    function ok() { msg.textContent = '✅ Lien copié ! Colle-le où tu veux.'; }
    function ko() { msg.textContent = 'Copie impossible ici : le lien est ' + SITE; }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(SITE).then(ok, ko); return; }
    } catch (_) {}
    try {
      var t = document.createElement('textarea'); t.value = SITE; t.setAttribute('readonly', '');
      t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select();
      var done = document.execCommand('copy'); t.remove(); if (done) ok(); else ko();
    } catch (_) { ko(); }
  }
  function openShare() {
    if (!shareSheet) {
      shareSheet = sheet('hn-share', '📤 Partager GR2 Study');
      var canShare = typeof navigator.share === 'function';
      var phone = false;
      try { phone = window.matchMedia('(pointer: coarse)').matches; } catch (_) {}
      shareSheet.querySelector('.hn-sheet-body').innerHTML =
        '<p class="hn-share-tip">Un pote scanne ce code avec l\'appareil photo de son téléphone, et il a le site direct.</p>' +
        '<img class="hn-qr" src="qr-gr2.svg" width="232" height="232" alt="QR code qui ouvre GR2 Study">' +
        '<p class="hn-url">drackson227.github.io/Math</p>' +
        (canShare ? '<button type="button" class="hn-btn hn-btn-main" data-a="send">📲 Envoyer le lien' + (phone ? ' (WhatsApp, Snap…)' : '') + '</button>' : '') +
        '<button type="button" class="hn-btn" data-a="copy">🔗 Copier le lien</button>' +
        '<p class="hn-msg" aria-live="polite"></p>';
      shareSheet.querySelector('.hn-sheet-body').addEventListener('click', function (e) {
        var b = e.target.closest('button[data-a]'); if (!b) return;
        var msg = shareSheet.querySelector('.hn-msg');
        if (b.dataset.a === 'copy') { copyLink(msg); return; }
        try {
          navigator.share({ title: 'GR2 Study', text: 'Révise tes cours avec GR2 Study 📚', url: SITE })
            .catch(function (err) { if (err && err.name !== 'AbortError') copyLink(msg); });
        } catch (_) { copyLink(msg); }
      });
    }
    shareSheet.querySelector('.hn-msg').textContent = '';
    openSheet(shareSheet);
  }

  function buildShareButton() {
    var hdr = $('app-header'); if (!hdr) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'hn-share-btn'; b.className = 'hn-share-btn';
    b.setAttribute('aria-label', 'Partager GR2 Study');
    b.innerHTML = '<span aria-hidden="true">📤</span><span class="hn-share-tx">Partager</span>';
    b.addEventListener('click', openShare);
    hdr.appendChild(b);
  }

  /* ---------- branchements ---------- */
  function init() {
    if (!$('gr2-main') || $('hn-bar')) return;
    buildHome();
    buildBar();
    buildShareButton();
    document.body.classList.add('hn-on');
    var origShow = window.showSection;
    window.showSection = function () { var r = origShow.apply(this, arguments); sync(); return r; };
    var origSubj = window.setSubject;
    if (typeof origSubj === 'function') {
      window.setSubject = function () {
        var wasHome = activeId() === 'accueil', r;
        inSubj = true;
        try { r = origSubj.apply(this, arguments); } finally { inSubj = false; }
        if (!ready) { ready = true; document.body.classList.add('hn-ready'); }
        if (wasHome) window.showSection('accueil'); else sync();
        return r;
      };
    }
    var origYear = window.setYear;
    if (typeof origYear === 'function') {
      window.setYear = function () {
        var r; inSubj = true;
        try { r = origYear.apply(this, arguments); } finally { inSubj = false; }
        if (activeId() === 'accueil') renderHome();
        return r;
      };
    }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheets('ui'); });
    // une fenêtre du site s'ouvre sur l'Accueil : on pose une entrée d'historique pour que « retour » la ferme
    // (au lieu de quitter le site / l'appli)
    var ovTimer = null;
    function checkOverlay() {
      if (ovTimer) clearTimeout(ovTimer);
      ovTimer = setTimeout(function () { if (!guard && openOverlay()) pushGuard(); }, 120);
    }
    document.addEventListener('click', checkOverlay, true);
    // le bouton « Installer » (créé quand le téléphone le propose) apparaît sur l'Accueil et dans « Plus »
    try {
      new MutationObserver(function (muts) {
        checkOverlay();
        for (var i = 0; i < muts.length; i++) {
          var n = [].slice.call(muts[i].addedNodes).concat([].slice.call(muts[i].removedNodes));
          if (n.some(function (x) { return x.id === 'install-btn'; })) { if (activeId() === 'accueil') renderHome(); return; }
        }
      }).observe(document.body, { childList: true });
    } catch (_) {}
    // sécurité : si le chargement de la matière plante, l'Accueil s'affiche quand même après 3 s
    setTimeout(function () {
      if (ready) return;
      ready = true; document.body.classList.add('hn-ready');
      if (activeId() === 'accueil') renderHome();
    }, 3000);
    window.gr2OpenShare = openShare;
    window.gr2OpenPlus = openPlus;
    window.gr2GoHome = function () { go('accueil'); };
    // On démarre sur l'accueil (un lien ?go=quiz ouvre toujours directement l'onglet demandé)
    window.showSection('accueil');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
