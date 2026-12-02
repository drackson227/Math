/*! GR2 Study © 2026 Drackson — Tous droits réservés. Copie, reproduction ou réutilisation du code interdites sans autorisation écrite (Instagram @drackson227). */
/* GR2 Study — MATHS 5e (année 2026-2027, 5e éco 4 p/sem)
   1) UAA5 Fonctions trigonométriques, notation du prof : f(x) = a·sin(bx + c) + d
      (angles, radians, arcs, TVP, angles associés, sinusoïde, équations) + la feuille
      «&nbsp;Révisions de décembre&nbsp;» (exos 1 à 19) et la correction du prof (PDF, 01/12/2026).
      ⚠️ Correction du prof : erreurs aux exos 5, 15 (f₂), 17 et 18 e — corrigées et signalées ;
      exos 12 et 13 non corrigés par lui (réponses calculées, signalées).
   2) Les suites (UAA2) : arithmétiques et géométriques, avec la feuille «&nbsp;Révisions de
      décembre&nbsp;» (21 exercices) et les solutions du prof (PDF, 01/12/2026).
      ⚠️ Exo 16 : la correction du prof contient une erreur de calcul (u12 = 275 au lieu de 475),
      le site donne 4 050 et le signale.
   S'enregistre auprès de subjects.js (année 5) + ajoute sa banque au générateur
   d'exercices (generator.js → window.GEN_BANKS.maths5). */
(function () {
  'use strict';
  if (typeof window.registerSubject !== 'function') return;

  var R = String.raw;
  // une étape de calcul par ligne (comme le prof)
  function L(s) {
    return s.split('\n').map(function (x) { return x.trim(); }).filter(Boolean)
      .map(function (x) { return '<p class="m5-l">' + x + '</p>'; }).join('');
  }
  function shot(src, alt, cls) {
    return '<figure class="m5-shot ' + (cls || '') + '"><img src="' + src + '" alt="' + alt + '" loading="lazy"></figure>';
  }

  /* ════════════════ DESSINS (SVG sur fond «&nbsp;tableau&nbsp;», lisibles en clair comme en sombre) ════════════════ */
  var BOARD = '#111827', TXT = '#e5e7eb', MUTE = '#6b7280';
  var CA = '#fca5a5', CW = '#6ee7b7', CP = '#c4b5fd', CD = '#93c5fd', CW2 = '#fde68a';

  // La vague annotée : d (milieu), A (amplitude), T (une vague), Max / Min
  var SVG_WAVE = (function () {
    var mid = 105, amp = 60, x0 = 20, per = 140, pts = [];
    for (var x = x0; x <= x0 + 2 * per; x += 2) {
      pts.push((x === x0 ? 'M' : 'L') + x + ' ' + (mid - amp * Math.sin(2 * Math.PI * (x - x0) / per)).toFixed(1));
    }
    var xm = x0 + per / 4, xm2 = xm + per;
    return '<svg viewBox="0 0 380 210" width="380" style="max-width:100%;height:auto;display:block;margin:10px auto;" role="img" aria-label="Une sinusoïde : la ligne du milieu d, l\'amplitude A du milieu au sommet, la période T d\'un sommet au suivant, le Max et le Min">' +
      '<rect width="380" height="210" rx="14" fill="' + BOARD + '"/>' +
      '<line x1="12" y1="45" x2="340" y2="45" stroke="' + MUTE + '" stroke-dasharray="3 4"/>' +
      '<line x1="12" y1="165" x2="340" y2="165" stroke="' + MUTE + '" stroke-dasharray="3 4"/>' +
      '<line x1="12" y1="' + mid + '" x2="340" y2="' + mid + '" stroke="' + CD + '" stroke-width="2" stroke-dasharray="7 5"/>' +
      '<path d="' + pts.join(' ') + '" fill="none" stroke="' + CP + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<line x1="' + xm + '" y1="' + mid + '" x2="' + xm + '" y2="49" stroke="' + CA + '" stroke-width="3"/>' +
      '<path d="M' + (xm - 6) + ' 57 L' + xm + ' 47 L' + (xm + 6) + ' 57" fill="none" stroke="' + CA + '" stroke-width="3"/>' +
      '<text x="' + (xm + 9) + '" y="84" fill="' + CA + '" font-size="18" font-weight="800">|a|</text>' +
      '<line x1="' + xm + '" y1="26" x2="' + xm2 + '" y2="26" stroke="' + CW + '" stroke-width="3"/>' +
      '<line x1="' + xm + '" y1="18" x2="' + xm + '" y2="34" stroke="' + CW + '" stroke-width="3"/>' +
      '<line x1="' + xm2 + '" y1="18" x2="' + xm2 + '" y2="34" stroke="' + CW + '" stroke-width="3"/>' +
      '<text x="' + ((xm + xm2) / 2) + '" y="19" text-anchor="middle" fill="' + CW + '" font-size="15" font-weight="800">T (une vague)</text>' +
      '<text x="348" y="50" fill="' + TXT + '" font-size="15" font-weight="700">Max</text>' +
      '<text x="348" y="110" fill="' + CD + '" font-size="18" font-weight="800">d</text>' +
      '<text x="348" y="170" fill="' + TXT + '" font-size="15" font-weight="700">Min</text>' +
      '</svg>';
  })();

  // Le cercle : sin = 0,5 touche le cercle en DEUX points (α et π − α)
  var SVG_CIRCLE = (function () {
    var cx = 110, cy = 105, r = 75, y = cy - r / 2, dx = r * Math.cos(Math.PI / 6);
    var xr = (cx + dx).toFixed(1), xl = (cx - dx).toFixed(1);
    return '<svg viewBox="0 0 330 210" width="330" style="max-width:100%;height:auto;display:block;margin:10px auto;" role="img" aria-label="Cercle trigonométrique : la droite sin = 0,5 coupe le cercle en deux points, alpha à droite et pi moins alpha à gauche">' +
      '<rect width="330" height="210" rx="14" fill="' + BOARD + '"/>' +
      '<line x1="20" y1="' + cy + '" x2="200" y2="' + cy + '" stroke="' + MUTE + '"/>' +
      '<line x1="' + cx + '" y1="18" x2="' + cx + '" y2="192" stroke="' + MUTE + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + TXT + '" stroke-width="2"/>' +
      '<line x1="20" y1="' + y + '" x2="212" y2="' + y + '" stroke="' + CW2 + '" stroke-width="2" stroke-dasharray="6 5"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + xr + '" y2="' + y + '" stroke="' + CP + '" stroke-width="3"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + xl + '" y2="' + y + '" stroke="' + CA + '" stroke-width="3"/>' +
      '<circle cx="' + xr + '" cy="' + y + '" r="6" fill="' + CP + '"/>' +
      '<circle cx="' + xl + '" cy="' + y + '" r="6" fill="' + CA + '"/>' +
      '<text x="' + (cx + 22) + '" y="' + (cy - 6) + '" fill="' + CP + '" font-size="16" font-weight="800">α</text>' +
      '<text x="' + (cx - 58) + '" y="' + (cy - 6) + '" fill="' + CA + '" font-size="16" font-weight="800">π − α</text>' +
      '<text x="218" y="' + (y + 5) + '" fill="' + CW2 + '" font-size="15" font-weight="700">sin = 0,5</text>' +
      '<text x="218" y="125" fill="' + CP + '" font-size="14" font-weight="700">● α = π/6</text>' +
      '<text x="218" y="148" fill="' + CA + '" font-size="13" font-weight="700">● π − α = 5π/6</text>' +
      '</svg>';
  })();

  // Petits graphiques de croissance (points d'une suite)
  function miniGraph(f, col, aria) {
    var W = 220, H = 130, P = 18, xs = [1, 2, 3, 4, 5, 6], ys = xs.map(f);
    var lo = Math.min(0, Math.min.apply(null, ys)), hi = Math.max(0, Math.max.apply(null, ys));
    var X = function (x) { return P + x * (W - 2 * P) / 6.4; };
    var Y = function (y) { return H - P - (y - lo) * (H - 2 * P) / ((hi - lo) || 1); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" style="max-width:100%;height:auto;display:block;" role="img" aria-label="' + aria + '">' +
      '<rect width="' + W + '" height="' + H + '" rx="12" fill="' + BOARD + '"/>' +
      '<path d="M' + X(0) + ' ' + Y(0) + ' H' + (W - 6) + ' M' + X(0) + ' ' + (H - 6) + ' V6" stroke="' + MUTE + '" stroke-width="1.5" fill="none"/>';
    xs.forEach(function (x, i) { s += '<circle cx="' + X(x).toFixed(1) + '" cy="' + Y(ys[i]).toFixed(1) + '" r="5" fill="' + col + '"/>'; });
    return s + '<text x="' + (W - 10) + '" y="' + (Y(0) - 6).toFixed(1) + '" text-anchor="end" fill="' + TXT + '" font-size="12">n</text></svg>';
  }
  var GROWTH = [
    { f: function (n) { return 1 + (n - 1) * 0.8; }, c: CD, cap: R`Arithmétique, \(r > 0\)`, s: 'croissante' },
    { f: function (n) { return 5 - (n - 1) * 0.8; }, c: CD, cap: R`Arithmétique, \(r < 0\)`, s: 'décroissante' },
    { f: function (n) { return 0.4 * Math.pow(1.6, n - 1); }, c: CW, cap: R`Géométrique, \(q > 1\) et \(u_1 > 0\)`, s: 'croissante' },
    { f: function (n) { return 4 * Math.pow(0.5, n - 1); }, c: CW, cap: R`Géométrique, \(0 < q < 1\) et \(u_1 > 0\)`, s: 'décroissante' },
    { f: function (n) { return -4 * Math.pow(0.5, n - 1); }, c: CW, cap: R`Géométrique, \(0 < q < 1\) et \(u_1 < 0\)`, s: 'croissante (remonte vers 0)' }
  ];
  var GROWTH_HTML = '<div class="m5-graphs">' + GROWTH.map(function (g) {
    return '<figure class="m5-graph">' + miniGraph(g.f, g.c, g.cap.replace(/\\\(|\\\)/g, '') + ' : ' + g.s) +
      '<figcaption>' + g.cap + '<br><strong>→ ' + g.s + '</strong></figcaption></figure>';
  }).join('') + '</div>';

  /* ════════════════ TRIGO (UAA5) : tableaux et dessins — 01/12/2026, d'après la feuille «&nbsp;Révisions de
     décembre&nbsp;» et la correction du prof. Notation du prof : f(x) = a·sin(bx + c) + d. ════════════════ */
  var TVP_HTML = '<div class="m5-tablewrap"><table class="compare-table m5-tvp"><thead><tr><th>Degrés</th><th>Radians</th><th>cos</th><th>sin</th><th>tan</th></tr></thead><tbody>' +
    [['0°', '0', '1', '0', '0'],
     ['30°', R`\dfrac{\pi}{6}`, R`\dfrac{\sqrt3}{2}`, R`\dfrac12`, R`\dfrac{\sqrt3}{3}`],
     ['45°', R`\dfrac{\pi}{4}`, R`\dfrac{\sqrt2}{2}`, R`\dfrac{\sqrt2}{2}`, '1'],
     ['60°', R`\dfrac{\pi}{3}`, R`\dfrac12`, R`\dfrac{\sqrt3}{2}`, R`\sqrt3`],
     ['90°', R`\dfrac{\pi}{2}`, '0', '1', R`\nexists`],
     ['180°', R`\pi`, '-1', '0', '0'],
     ['270°', R`\dfrac{3\pi}{2}`, '0', '-1', R`\nexists`]]
    .map(function (r) { return '<tr><td><strong>' + r[0] + '</strong></td>' + r.slice(1).map(function (c) { return '<td>\\(' + c + '\\)</td>'; }).join('') + '</tr>'; }).join('') +
    '</tbody></table></div>';

  // Cercle trigonométrique : un angle, avec cos (rouge, axe x), sin (vert, axe y), tan (bleu, droite des tangentes)
  function angleCircle(deg, lab) {
    var cx = 120, cy = 150, r = 85, a = deg * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), ta = Math.tan(a);
    var px = cx + r * co, py = cy - r * si, tx = cx + r, ty = cy - r * ta;
    var F = function (v) { return v.toFixed(1); };
    var ar = 15, ex = cx + ar * co, ey = cy - ar * si;
    var o = '<svg viewBox="0 0 270 300" width="270" style="max-width:100%;height:auto;display:block;margin:8px auto;" role="img" aria-label="Cercle trigonométrique : angle ' + lab + ', avec son cosinus, son sinus et sa tangente">' +
      '<rect width="270" height="300" rx="14" fill="' + BOARD + '"/>' +
      '<line x1="12" y1="' + cy + '" x2="258" y2="' + cy + '" stroke="' + MUTE + '"/>' +
      '<line x1="' + cx + '" y1="8" x2="' + cx + '" y2="292" stroke="' + MUTE + '"/>' +
      '<line x1="' + tx + '" y1="6" x2="' + tx + '" y2="294" stroke="' + CD + '" stroke-dasharray="5 4"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + TXT + '" stroke-width="2"/>' +
      '<path d="M' + (cx + ar) + ' ' + cy + ' A' + ar + ' ' + ar + ' 0 ' + (deg > 180 ? 1 : 0) + ' ' + (deg < 0 ? 1 : 0) + ' ' + F(ex) + ' ' + F(ey) + '" fill="none" stroke="' + CW2 + '" stroke-width="2"/>' +
      '<line x1="' + F(px) + '" y1="' + F(py) + '" x2="' + tx + '" y2="' + F(ty) + '" stroke="' + TXT + '" stroke-width="1.2" stroke-dasharray="3 3"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + F(px) + '" y2="' + F(py) + '" stroke="' + CP + '" stroke-width="3"/>' +
      '<line x1="' + F(px) + '" y1="' + F(py) + '" x2="' + F(px) + '" y2="' + cy + '" stroke="' + CA + '" stroke-dasharray="3 3"/>' +
      '<line x1="' + F(px) + '" y1="' + F(py) + '" x2="' + cx + '" y2="' + F(py) + '" stroke="' + CW + '" stroke-dasharray="3 3"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + F(px) + '" y2="' + cy + '" stroke="' + CA + '" stroke-width="5"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + cx + '" y2="' + F(py) + '" stroke="' + CW + '" stroke-width="5"/>' +
      '<line x1="' + tx + '" y1="' + cy + '" x2="' + tx + '" y2="' + F(ty) + '" stroke="' + CD + '" stroke-width="5"/>' +
      '<circle cx="' + F(px) + '" cy="' + F(py) + '" r="5" fill="' + CP + '"/>' +
      '<text x="' + F((cx + px) / 2) + '" y="' + (cy + (si < 0 ? -8 : 18)) + '" text-anchor="middle" fill="' + CA + '" font-size="14" font-weight="800">cos</text>' +
      '<text x="' + (cx + (co < 0 ? 8 : -8)) + '" y="' + F((cy + py) / 2 + 5) + '" text-anchor="' + (co < 0 ? 'start' : 'end') + '" fill="' + CW + '" font-size="14" font-weight="800">sin</text>' +
      '<text x="' + (tx + 6) + '" y="' + F((cy + ty) / 2 + 4) + '" fill="' + CD + '" font-size="14" font-weight="800">tan</text>' +
      '<text x="14" y="26" fill="' + CW2 + '" font-size="15" font-weight="800">angle ' + lab + '</text>' +
      '</svg>';
    return o;
  }

  // Cercle avec les solutions principales d'une équation (points + étiquettes)
  function solCircle(pts, aria) {
    var cx = 150, cy = 125, r = 78;
    var o = '<svg viewBox="0 0 300 250" width="300" style="max-width:100%;height:auto;display:block;margin:8px auto;" role="img" aria-label="' + aria + '">' +
      '<rect width="300" height="250" rx="14" fill="' + BOARD + '"/>' +
      '<line x1="20" y1="' + cy + '" x2="280" y2="' + cy + '" stroke="' + MUTE + '"/>' +
      '<line x1="' + cx + '" y1="10" x2="' + cx + '" y2="240" stroke="' + MUTE + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + TXT + '" stroke-width="2"/>';
    pts.forEach(function (p) {
      var a = p[0], co = Math.cos(a), si = Math.sin(a), x = cx + r * co, y = cy - r * si;
      var lx = cx + (r + 14) * co, ly = cy - (r + 14) * si + 5;
      o += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + CP + '" stroke-width="2"/>' +
        '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5" fill="' + CW2 + '"/>' +
        '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="' + (co > 0.3 ? 'start' : (co < -0.3 ? 'end' : 'middle')) + '" fill="' + TXT + '" font-size="13" font-weight="700">' + p[1] + '</text>';
    });
    return o + '</svg>';
  }

  // Graphique d'une fonction sur un quadrillage (exo 17)
  function plot(c) {
    var W = 330, H = 220, L = 30, Rr = 12, Tp = 12, B = 28;
    var X = function (x) { return L + (x - c.x0) / (c.x1 - c.x0) * (W - L - Rr); };
    var Y = function (y) { return Tp + (c.y1 - y) / (c.y1 - c.y0) * (H - Tp - B); };
    var o = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" style="max-width:100%;height:auto;display:block;margin:8px auto;" role="img" aria-label="' + c.aria + '">' +
      '<rect width="' + W + '" height="' + H + '" rx="12" fill="' + BOARD + '"/>';
    c.xs.forEach(function (t) {
      var gx = X(t[0]).toFixed(1);
      o += '<line x1="' + gx + '" y1="' + Tp + '" x2="' + gx + '" y2="' + (H - B) + '" stroke="#374151"/>' +
        '<text x="' + gx + '" y="' + (H - 10) + '" text-anchor="middle" fill="' + TXT + '" font-size="12">' + t[1] + '</text>';
    });
    for (var y = c.y0; y <= c.y1; y++) {
      var gy = Y(y).toFixed(1);
      o += '<line x1="' + L + '" y1="' + gy + '" x2="' + (W - Rr) + '" y2="' + gy + '" stroke="' + (y === 0 ? MUTE : '#374151') + '"/>' +
        '<text x="' + (L - 6) + '" y="' + (+gy + 4) + '" text-anchor="end" fill="' + TXT + '" font-size="12">' + y + '</text>';
    }
    if (c.mid != null) o += '<line x1="' + L + '" y1="' + Y(c.mid).toFixed(1) + '" x2="' + (W - Rr) + '" y2="' + Y(c.mid).toFixed(1) + '" stroke="' + CD + '" stroke-width="2" stroke-dasharray="6 4"/>';
    var pts = [];
    for (var i = 0; i <= 200; i++) { var t = c.x0 + i / 200 * (c.x1 - c.x0); pts.push((i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(c.f(t)).toFixed(1)); }
    o += '<path d="' + pts.join(' ') + '" fill="none" stroke="' + CP + '" stroke-width="3"/>';
    (c.pts || []).forEach(function (p) { o += '<circle cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="5" fill="' + CW2 + '"/>'; });
    return o + '</svg>';
  }

  var sections = {};

  /* ════════════════ SYNTHÈSE ════════════════ */
  sections.synthese = R`<div id="synthese" class="section active m5">
    <div style="text-align:center; margin-bottom:1.5rem;">
      <h2 style="font-size:30px; font-weight:800; color:var(--color-nav); margin:0;">📐 Maths 5ᵉ</h2>
      <p style="color:var(--text-secondary); margin-top:6px;">UAA5 Fonctions trigonométriques · UAA2 Les suites</p>
    </div>

    <div class="synth-section">
      <h2>1. Degrés ↔ radians et mesure principale</h2>
      <div class="formula-main">$$180^\circ = \pi \text{ rad}$$</div>
      <ul style="line-height:2.4;">
        <li>Degrés → radians&nbsp;: \(\times\,\tfrac{\pi}{180^\circ}\)</li>
        <li>Radians → degrés&nbsp;: \(\times\,\tfrac{180^\circ}{\pi}\)</li>
        <li><strong>Mesure principale</strong> : l'angle ramené dans \([0\,;2\pi[\) (on ajoute ou on retire des tours&nbsp;: \(2\pi = 360^\circ\)).</li>
      </ul>
      <div class="m5-tip">${L(R`\(-560^\circ + 720^\circ = 160^\circ = \dfrac{8\pi}{9}\)
        \(-\dfrac{3\pi}{12} + 2\pi = \dfrac{21\pi}{12}\)
        \(\dfrac{25\pi}{5} = 5\pi \to \pi\)`)}</div>
    </div>

    <div class="synth-section">
      <h2>2. Arc et secteur (α en degrés)</h2>
      <div class="formula-main">$$l = \dfrac{\pi\cdot\alpha\cdot r}{180^\circ}$$</div>
      <div class="formula-main">$$A = \dfrac{\pi\cdot r^2\cdot\alpha}{360^\circ}$$</div>
      <p>l = longueur de l'arc · A = aire du secteur (la «&nbsp;section de cercle&nbsp;»). Horloge : 45 minutes = \(\tfrac34\) de tour = 270°.</p>
    </div>

    <div class="synth-section">
      <h2>3. Le cercle trigonométrique et le TVP</h2>
      ${angleCircle(60, '60°')}
      <div class="m5-legend">
        <span class="m5-chip m5-A">cos = sur l'axe x</span>
        <span class="m5-chip m5-W">sin = sur l'axe y</span>
        <span class="m5-chip m5-d">tan = sur la droite des tangentes</span>
      </div>
      <div class="m5-quad">
        <div><strong>II</strong> sin +</div><div><strong>I</strong> tout +</div>
        <div><strong>III</strong> tan +</div><div><strong>IV</strong> cos +</div>
      </div>
      <p style="color:var(--text-secondary); text-align:center;">Signes : ton prof les montre sur le cercle (exo 10).</p>
      <p><strong>TVP</strong> (tableau des valeurs particulières), à savoir sans calculatrice :</p>
      ${TVP_HTML}
    </div>

    <div class="synth-section">
      <h2>4. Les angles associés</h2>
      <div class="grid2">
        <div class="card"><h3>Opposés&nbsp;: \(-\alpha\)</h3><p>\(\sin(-\alpha) = -\sin\alpha\)</p><p>\(\cos(-\alpha) = \cos\alpha\)</p><p>\(\tan(-\alpha) = -\tan\alpha\)</p></div>
        <div class="card"><h3>Supplémentaires&nbsp;: \(\pi - \alpha\)</h3><p>\(\sin(\pi-\alpha) = \sin\alpha\)</p><p>\(\cos(\pi-\alpha) = -\cos\alpha\)</p><p>\(\tan(\pi-\alpha) = -\tan\alpha\)</p></div>
        <div class="card"><h3>Anti-supplémentaires&nbsp;: \(\pi + \alpha\)</h3><p>\(\sin(\pi+\alpha) = -\sin\alpha\)</p><p>\(\cos(\pi+\alpha) = -\cos\alpha\)</p><p>\(\tan(\pi+\alpha) = \tan\alpha\)</p></div>
        <div class="card"><h3>Complémentaires&nbsp;: \(\frac{\pi}{2} - \alpha\)</h3><p>\(\sin\left(\tfrac{\pi}{2}-\alpha\right) = \cos\alpha\)</p><p>\(\cos\left(\tfrac{\pi}{2}-\alpha\right) = \sin\alpha\)</p></div>
      </div>
      <p class="m5-tip">Comme ton prof&nbsp;: \(\sin 150^\circ = \sin(180^\circ - 30^\circ) = \sin 30^\circ = \dfrac12\)</p>
      <p style="color:var(--text-secondary);">Ces règles sont les définitions habituelles : ton prof les utilise (exo 11) mais ne les a pas écrites dans sa correction. Vérifie-les dans ton cours.</p>
    </div>

    <div class="synth-section">
      <h2>5. La sinusoïde : f(x) = a·sin(bx + c) + d</h2>
      <div class="formula-main">$$f(x) = a\cdot\sin(bx + c) + d$$</div>
      ${SVG_WAVE}
      <div class="m5-legend">
        <span class="m5-chip m5-A">amplitude \(|a|\)</span>
        <span class="m5-chip m5-W">période \(T\)</span>
        <span class="m5-chip m5-d">décalage vertical \(d\)</span>
      </div>
      <div class="m5-tablewrap"><table class="compare-table m5-sin7"><tbody>
        <tr><td><strong>amplitude</strong></td><td>\(|a|\)</td><td>graphique&nbsp;: \(\dfrac{\max - \min}{2}\)</td></tr>
        <tr><td><strong>période</strong></td><td>\(T = \dfrac{2\pi}{b}\)</td><td>s</td></tr>
        <tr><td><strong>fréquence</strong></td><td>\(f = \dfrac1T\)</td><td>Hz</td></tr>
        <tr><td><strong>vitesse angulaire</strong></td><td>\(b\)</td><td>rad/s</td></tr>
        <tr><td><strong>phase à l'origine</strong></td><td>\(c\)</td><td>rad</td></tr>
        <tr><td><strong>déphasage</strong></td><td>\(-\dfrac{c}{b}\)</td><td>\(c > 0\) → gauche</td></tr>
        <tr><td><strong>décalage vertical</strong></td><td>\(d\)</td><td>graphique&nbsp;: \(\dfrac{\max + \min}{2}\)</td></tr>
      </tbody></table></div>
      <p><strong>Les 4 manipulations</strong> à partir de \(\sin x\)&nbsp;:</p>
      ${L(R`<b>1)</b> compression horizontale de rapport \(b\)
        <b>2)</b> T.H (translation horizontale) de \(-\dfrac{c}{b}\)
        <b>3)</b> étirement vertical de rapport \(a\)
        <b>4)</b> T.V (translation verticale) de \(d\)`)}
      <p style="color:var(--text-secondary);">Dans tes notes de novembre&nbsp;: A = a, ω = b (voir la roue dans les exercices).</p>
    </div>

    <div class="synth-section">
      <h2>6. Les équations trigonométriques</h2>
      <div class="formula-main">$$\begin{gathered} \sin A = \sin B \iff \\ A = B + k2\pi \;\text{ ou }\; A = \pi - B + k2\pi \end{gathered}$$</div>
      <div class="formula-main">$$\begin{gathered} \cos A = \cos B \iff \\ A = B + k2\pi \;\text{ ou }\; A = -B + k2\pi \end{gathered}$$</div>
      <div class="formula-main">$$\tan A = \tan B \iff A = B + k\pi$$</div>
      ${SVG_CIRCLE}
      ${L(R`\(\sin x = \frac12\) → \(\frac{\pi}{6}\) et \(\frac{5\pi}{6}\)
        <strong>tan</strong> → d'abord les CE
        \(3x = \frac{\pi}{3} + k2\pi \Rightarrow x = \frac{\pi}{9} + \frac{k2\pi}{3}\)
        <strong>solutions principales</strong> → dans \([0\,;2\pi[\)
        \(\cos x = -2\) → impossible, Sol = ∅`)}
    </div>

    <div class="synth-section">
      <h2>7. Les suites : arithmétique ou géométrique ?</h2>
      <p>Une suite arithmétique avance en <strong>ajoutant</strong> toujours la même raison <strong>r</strong>. Une suite géométrique avance en <strong>multipliant</strong> toujours par la même raison <strong>q</strong>.</p>
      <div class="grid2">
        <div class="card m5-card-ar">
          <h3>➕ Arithmétique (+ r)</h3>
          <p>Reconnaître&nbsp;: \(u_n - u_{n-1} = r\) (constant)</p>
          <p>Terme général&nbsp;: \(u_n = u_1 + (n-1)\cdot r\)</p>
          <p>Depuis \(u_p\)&nbsp;: \(u_n = u_p + (n-p)\cdot r\)</p>
          <p>Raison&nbsp;: \(r = \dfrac{u_n - u_p}{n - p}\)</p>
          <p>Somme&nbsp;: \(S_n = n\cdot\dfrac{u_1 + u_n}{2}\)</p>
          <p>Fonction associée : <strong>une droite</strong></p>
        </div>
        <div class="card m5-card-geo">
          <h3>✖️ Géométrique (× q)</h3>
          <p>Reconnaître&nbsp;: \(\dfrac{u_n}{u_{n-1}} = q\) (constant)</p>
          <p>Terme général&nbsp;: \(u_n = u_1\cdot q^{\,n-1}\)</p>
          <p>Depuis \(u_p\)&nbsp;: \(u_n = u_p\cdot q^{\,n-p}\)</p>
          <p>Raison&nbsp;: \(q = \sqrt[n-p]{\dfrac{u_n}{u_p}}\)<br><small style="color:var(--text-secondary);">racine (n − p)ᵉ</small></p>
          <p>Somme&nbsp;: \(S_n = u_1\cdot\dfrac{1 - q^{\,n}}{1 - q}\)</p>
          <p>Fonction associée&nbsp;: \(f(x) = u_1\cdot q^{\,x-1}\)</p>
        </div>
      </div>
      <p><strong>«&nbsp;JUSTIFIEZ&nbsp;»</strong> : calcule 3 différences (égales → arithmétique) ou 3 quotients (égaux → géométrique). Ne réponds jamais juste «&nbsp;oui&nbsp;».</p>
    </div>

    <div class="synth-section">
      <h2>8. Lire la croissance sur un graphique</h2>
      <p>Les points d'une suite arithmétique sont sur une <strong>droite</strong>. Ceux d'une suite géométrique sont sur une <strong>courbe</strong>.</p>
      ${GROWTH_HTML}
      <p>Avec \(0 < q < 1\)&nbsp;: si \(u_1 > 0\) la suite est <strong>décroissante</strong> ; si \(u_1 < 0\) elle est <strong>croissante</strong>. Le premier terme se lit en \(x = 1\).</p>
    </div>

    <div class="synth-section">
      <h2>9. Les problèmes : du texte à la suite</h2>
      <ul style="line-height:1.9;">
        <li><strong>«&nbsp;de plus chaque mois&nbsp;»</strong>, + → suite <strong>arithmétique</strong> (r).</li>
        <li><strong>× ou %</strong> → suite <strong>géométrique</strong> (q) : +10 % → \(q = 1 + \dfrac{10}{100} = 1{,}1\) ; −2 % → \(q = 1 - \dfrac{2}{100} = 0{,}98\).</li>
        <li><strong>«&nbsp;total&nbsp;»</strong> → une <strong>somme</strong> \(S_n\).</li>
        <li>\(u_1\) = <strong>au départ</strong>. Donc «&nbsp;après 30 ans&nbsp;» → \(u_{31}\).</li>
      </ul>
      <p><strong>Trouver n :</strong></p>
      <ul style="line-height:1.9;">
        <li>avec le terme général : on remplace et on <strong>isole n</strong> ;</li>
        <li>en géométrique : on écrit en <strong>puissance</strong> (\(2187 = 3^7\)) ou on fait de l'<strong>essai-erreur</strong> ;</li>
        <li>avec une somme : on arrive à une <strong>équation du 2nd degré</strong> (\(\Delta = b^2 - 4ac\)) ; un n négatif est <strong>à rejeter</strong>.</li>
      </ul>
    </div>
  </div>`;

  /* ════════════════ FORMULES CLÉS ════════════════ */
  function fbox(tag, name, tex, note, extra) {
    return '<div class="formula-box"><h3><span class="tag ' + (tag === 'Trigono' ? 'tag-cercle' : 'tag-droite') + '">' + tag + '</span> ' + name + '</h3>' +
      // plusieurs formules → une par ligne («&nbsp;Formules par cœur&nbsp;» les sépare sur les <br>)
      '<div class="formula-main">$$' + [].concat(tex).join('$$<br>$$') + '$$</div>' + (note ? '<p class="note">' + note + '</p>' : '') + (extra || '') + '</div>';
  }
  function m5use(q, ex) { return '<div class="m5-use"><p><b>Quand l\'utiliser&nbsp;?</b> ' + q + '</p><p><b>Exemple&nbsp;:</b> ' + ex + '</p></div>'; }
  sections.formules = '<div id="formules" class="section m5">' +
    '<h2 style="font-size:30px; font-weight:800; color:var(--color-nav); margin-bottom:.4rem;">🧮 Formules clés</h2>' +
    '<p style="color:var(--text-secondary); margin-bottom:1.2rem;">Les formules de la correction de ton prof. Les angles associés sont les définitions habituelles (ton prof ne les a pas écrites) : vérifie-les dans ton cours.</p>' +
    '<h3 class="m5-h3">📐 Angles et cercle trigonométrique</h3>' +
    '<div class="formula-grid"><div>' +
      fbox('Trigono', 'Degrés → radians', R`\alpha_{rad} = \alpha^\circ\cdot\dfrac{\pi}{180^\circ}`, R`\(180^\circ = \pi\) rad. Mesure principale : on ramène l'angle dans \([0\,;2\pi[\) (−560° → 160° \(= \frac{8\pi}{9}\)).`) +
      fbox('Trigono', 'Longueur d\'arc (α en degrés)', R`l = \dfrac{\pi\cdot\alpha\cdot r}{180^\circ}`, '') +
      fbox('Trigono', 'Aire du secteur (α en degrés)', R`A = \dfrac{\pi\cdot r^2\cdot\alpha}{360^\circ}`, 'La «&nbsp;surface de la section de cercle&nbsp;».') +
    '</div><div>' +
      fbox('Trigono', 'Angles opposés', [R`\sin(-\alpha) = -\sin\alpha`, R`\cos(-\alpha) = \cos\alpha`, R`\tan(-\alpha) = -\tan\alpha`], '') +
      fbox('Trigono', 'Angles supplémentaires', [R`\sin(\pi - \alpha) = \sin\alpha`, R`\cos(\pi - \alpha) = -\cos\alpha`, R`\tan(\pi - \alpha) = -\tan\alpha`], '') +
      fbox('Trigono', 'Angles anti-supplémentaires', [R`\sin(\pi + \alpha) = -\sin\alpha`, R`\cos(\pi + \alpha) = -\cos\alpha`, R`\tan(\pi + \alpha) = \tan\alpha`], '') +
      fbox('Trigono', 'Angles complémentaires', [R`\sin\left(\tfrac{\pi}{2} - \alpha\right) = \cos\alpha`, R`\cos\left(\tfrac{\pi}{2} - \alpha\right) = \sin\alpha`], '') +
    '</div></div>' +
    '<h3 class="m5-h3">〰️ La sinusoïde</h3>' +
    '<div class="formula-grid"><div>' +
      fbox('Trigono', 'La sinusoïde', R`f(x) = a\cdot\sin(bx + c) + d`, R`Amplitude \(|a|\) · vitesse angulaire \(b\) (rad/s) · phase à l'origine \(c\) (rad) · décalage vertical \(d\)`) +
      fbox('Trigono', 'Amplitude sur un graphique', R`\text{amplitude} = \dfrac{\max - \min}{2}`, R`Avec la formule, c'est \(|a|\)`) +
      fbox('Trigono', 'Période', R`T = \dfrac{2\pi}{b}`, 'En secondes. Sur un graphique : d\'un max au max suivant.') +
    '</div><div>' +
      fbox('Trigono', 'Fréquence', R`f = \dfrac{1}{T}`, 'En Hz.') +
      fbox('Trigono', 'Décalage vertical sur un graphique', R`d = \dfrac{\max + \min}{2}`, 'La position moyenne.') +
      fbox('Trigono', 'Déphasage', R`\text{déphasage} = -\dfrac{c}{b}`, R`En secondes. \(c > 0\) → vers la gauche ; \(c < 0\) → vers la droite. Sur le graphique : là où la courbe coupe \(y = d\) en montant.`) +
    '</div></div>' +
    '<h3 class="m5-h3">🎯 Équations trigonométriques</h3>' +
    '<div class="formula-grid"><div>' +
      fbox('Trigono', 'Équation avec sin', [R`\sin A = \sin B`, R`A = B + k2\pi`, R`A = \pi - B + k2\pi`], 'Deux familles («&nbsp;ou&nbsp;»). k ∈ ℤ.') +
      fbox('Trigono', 'Équation avec cos', [R`\cos A = \cos B`, R`A = B + k2\pi`, R`A = -B + k2\pi`], 'Deux familles («&nbsp;ou&nbsp;»). k ∈ ℤ.') +
    '</div><div>' +
      fbox('Trigono', 'Équation avec tan', [R`\tan A = \tan B`, R`A = B + k\pi`], R`D'abord les CE&nbsp;: \(A \neq \frac{\pi}{2} + k\pi\) et \(B \neq \frac{\pi}{2} + k\pi\)`) +
    '</div></div>' +
    R`<p class="m5-tip"><strong>Solutions principales</strong> : celles dans \([0\,;2\pi[\) (on donne à k les valeurs 0, 1, 2…). Impossible si sin ou cos devrait dépasser 1 ou −1 : Sol = ∅ (ton prof écrit {∅}).</p>` +
    '<h3 class="m5-h3">➕ Suites arithmétiques</h3>' +
    '<div class="formula-grid"><div>' +
      fbox('Suites', 'Reconnaître (arithmétique)', R`u_n - u_{n-1} = r`, 'r constant : 3 différences égales.', m5use(R`Tu as des nombres → tu cherches le type de suite.`, R`\(20 ;\ 15 ;\ 10 ;\ 5\)&nbsp;: la différence vaut toujours −5, donc arithmétique avec \(r=-5\).`)) +
      fbox('Suites', 'Terme général (arithmétique)', R`u_n = u_1 + (n-1)\cdot r`, '', m5use(R`Tu as \(u_1\) et \(r\) → tu cherches un terme.`, R`\(u_1=5\), \(r=3\) → \(u_{12}=5+(12-1)\cdot3\) \(=5+33=38\).`)) +
      fbox('Suites', 'Depuis un autre terme (arithmétique)', R`u_n = u_p + (n-p)\cdot r`, 'Utile quand on connaît u₃, u₆… et pas u₁.', m5use(R`Tu as \(r\) et un terme qui n'est pas \(u_1\) (\(u_3\), \(u_6\)…) → tu cherches un autre terme.`, R`\(u_6=20\), \(r=3\) → \(u_{10}=20+(10-6)\cdot3\) \(=20+12=32\).`)) +
    '</div><div>' +
      fbox('Suites', 'Trouver r avec deux termes', R`r = \dfrac{u_n - u_p}{n - p}`, '', m5use(R`Tu as deux termes → tu cherches \(r\).`, R`\(u_3=10\), \(u_{11}=34\) → \(r=\dfrac{34-10}{11-3}=\dfrac{24}{8}=3\).`)) +
      fbox('Suites', 'Somme (arithmétique)', R`S_n = n\cdot\dfrac{u_1 + u_n}{2}`, 'Somme des n premiers termes. Fonction associée : une droite (points alignés).', m5use(R`Tu as \(n\), \(u_1\) et \(u_n\) → tu cherches le total \(S_n\).`, R`\(1+2+\ldots+10\)&nbsp;: \(S_{10}=10\cdot\dfrac{1+10}{2}=55\).`)) +
    '</div></div>' +
    '<h3 class="m5-h3">✖️ Suites géométriques</h3>' +
    '<div class="formula-grid"><div>' +
      fbox('Suites', 'Reconnaître (géométrique)', R`\dfrac{u_n}{u_{n-1}} = q`, 'q constant : 3 quotients égaux.', m5use(R`Tu as des nombres → tu cherches le type de suite.`, R`\(5 ;\ 10 ;\ 20 ;\ 40\)&nbsp;: le quotient vaut toujours 2, donc géométrique avec \(q=2\).`)) +
      fbox('Suites', 'Terme général (géométrique)', R`u_n = u_1\cdot q^{\,n-1}`, '', m5use(R`Tu as \(u_1\) et \(q\) → tu cherches un terme.`, R`\(u_1=3\), \(q=2\) → \(u_5=3\cdot2^{5-1}=3\cdot16=48\).`)) +
      fbox('Suites', 'Depuis un autre terme (géométrique)', R`u_n = u_p\cdot q^{\,n-p}`, '', m5use(R`Tu as \(q\) et un terme qui n'est pas \(u_1\) → tu cherches un autre terme.`, R`\(u_3=12\), \(q=2\) → \(u_6=12\cdot2^{6-3}\) \(=12\cdot8=96\).`)) +
    '</div><div>' +
      fbox('Suites', 'Trouver q avec deux termes', R`q = \sqrt[n-p]{\dfrac{u_n}{u_p}}`, 'Racine (n − p)ᵉ. Racine paire → deux réponses (±).', m5use(R`Tu as deux termes → tu cherches \(q\).`, R`\(u_2=6\), \(u_4=54\)&nbsp;: \(n-p=2\), donc racine carrée → \(q=\pm\sqrt{\dfrac{54}{6}}=\pm3\).`)) +
      fbox('Suites', 'Somme (géométrique)', R`S_n = u_1\cdot\dfrac{1 - q^{\,n}}{1 - q}`, 'Somme des n premiers termes.', m5use(R`Tu as \(u_1\), \(q\) et \(n\) → tu cherches le total \(S_n\).`, R`\(1+2+4+8+16\)&nbsp;: \(S_5=1\cdot\dfrac{1-2^{5}}{1-2}=\dfrac{-31}{-1}=31\).`)) +
      fbox('Suites', 'Fonction associée (géométrique)', R`f(x) = u_1\cdot q^{\,x-1}`, 'En arithmétique, la fonction associée est une droite.', m5use(R`Tu veux dessiner la suite comme une courbe → on remplace \(n\) par \(x\).`, R`\(u_1=3\), \(q=2\) → \(f(x)=3\cdot2^{\,x-1}\).`)) +
    '</div></div>' +
    '<h3 class="m5-h3">🧰 Outils pour les problèmes</h3>' +
    '<div class="formula-grid"><div>' +
      fbox('Suites', 'Pourcentage en plus', R`q = 1 + \dfrac{10}{100} = 1{,}1`, '+10 % par an → q = 1,1 (pas 0,1).', m5use(R`Le texte dit «&nbsp;augmente de … %&nbsp;».`, R`+3 % → \(q=1{,}03\) (pas 1,3). 200 € → \(200\cdot1{,}03=206\) €.`)) +
      fbox('Suites', 'Pourcentage en moins', R`q = 1 - \dfrac{2}{100} = 0{,}98`, '−2 % par an → q = 0,98.', m5use(R`Le texte dit «&nbsp;diminue de … %&nbsp;».`, R`−15 % → \(q=0{,}85\). 500 € → \(500\cdot0{,}85=425\) €.`)) +
    '</div><div>' +
      fbox('Suites', 'Équation du 2nd degré', [R`\Delta = b^2 - 4ac`, R`n = \dfrac{-b \pm \sqrt{\Delta}}{2a}`], 'Pour trouver n avec une somme. n négatif → à rejeter.', m5use(R`Tu as la somme \(S_n\) → tu cherches \(n\).`, R`\(1+2+\ldots+n=55\), avec \(u_1=1\) et \(u_n=n\)<br>→ \(n\cdot\dfrac{1+n}{2}=55\) → \(n^2+n-110=0\)<br>→ \(\Delta=1+440=441\), \(\sqrt{\Delta}=21\) → \(n=10\) (\(n=-11\)&nbsp;: rejeté).`)) +
    '</div></div>' +
    '<p class="m5-tip">u₁ = <strong>au départ</strong> → «&nbsp;après 30 ans&nbsp;» = <strong>u₃₁</strong> (exos 19, 21).</p>' +
  '</div>';

  /* ════════════════ MÉTHODES ════════════════ */
  function step(n, html) { return '<div class="step-item"><div class="step-num">' + n + '</div><div class="step-text">' + html + '</div></div>'; }
  var MET = [
    { t: 'Trouver uₙ', k: 'tool', has: 'u₁, r ou q, n', fx: R`\begin{gathered} u_n = u_1 + (n-1)\cdot r \\ u_n = u_1\cdot q^{\,n-1} \end{gathered}`, ref: 'exos 2, 3, 9' },
    { t: 'Trouver u₁', k: 'tool', has: 'uₚ, r ou q', fx: R`\begin{gathered} u_1 = u_p + (1-p)\cdot r \\ u_p = u_1\cdot q^{\,p-1} \to \text{isoler } u_1 \end{gathered}`, sub: 'ou reculer : − r, − r…', ref: 'exos 4, 10' },
    { t: 'Trouver r', k: 'ar', has: 'deux termes', fx: R`r = \dfrac{u_n - u_p}{n - p}`, ref: 'exo 5' },
    { t: 'Trouver q', k: 'geo', has: 'deux termes', fx: R`q = \sqrt[n-p]{\dfrac{u_n}{u_p}}`, sub: 'racine (n − p)ᵉ · paire → ±', ref: 'exos 11, 12' },
    { t: 'Trouver n', k: 'ar', has: 'uₙ', fx: R`\begin{gathered} 42{,}8 = 5 + (n-1)\cdot 2{,}1 \\ n = 19 \end{gathered}`, sub: 'remplacer puis isoler n', ref: 'exos 6, 8a, 8b, 17' },
    { t: 'n avec une puissance', k: 'geo', has: 'uₙ', fx: R`2187 = 3^{\,n-1} = 3^7 \;\Rightarrow\; n = 8`, sub: 'ou essai-erreur', ref: 'exos 13, 19b, 20' },
    { t: 'n avec la somme', k: 'ar', has: 'Sₙ', fx: R`\begin{gathered} S_n \text{ avec } u_n = u_1 + (n-1)\cdot r \\ \to \text{2nd degré} \end{gathered}`, sub: 'garder n > 0', ref: 'exos 8c, 8d' },
    { t: 'uₙ avec la somme', k: 'ar', has: 'Sₙ et u₁', fx: R`\begin{gathered} 1000 = 5\cdot(50 + u_{10}) \\ u_{10} = 150 \end{gathered}`, ref: 'exos 7, 18' },
    { t: 'Un problème', k: 'tool', has: 'un texte', fx: R`\begin{gathered} + \to r \qquad \times,\ \% \to q \\ \text{total} \to S_n \end{gathered}`, sub: 'u₁ = au départ', ref: 'exos 16 à 21' },
    { t: 'Justifier', k: 'tool', has: '«&nbsp;JUSTIFIEZ&nbsp;»', fx: R`\begin{gathered} 3 \text{ différences} = r \\ 3 \text{ quotients} = q \end{gathered}`, ref: 'exo 1a' }
  ];
  var MET_HTML = '<div class="m5-met">' + MET.map(function (m) {
    return '<div class="m5-mcard m5-k-' + m.k + '"><div class="m5-mt">' + m.t + '</div>' +
      '<div class="m5-has">tu as : ' + m.has + '</div>' +
      '<div class="m5-mfx">\\[' + m.fx + '\\]</div>' +
      (m.sub ? '<div class="m5-msub">' + m.sub + '</div>' : '') +
      '<div class="m5-ref">Feuille de révisions : ' + m.ref + '</div></div>';
  }).join('') + '</div>';

  sections.methodes = '<div id="methodes" class="section m5">' +
    '<h2 style="font-size:30px; font-weight:800; color:var(--color-nav); margin-bottom:1rem;">📝 Méthodes</h2>' +
    '<div class="synth-section"><h2>Sinusoïde : les caractéristiques avec la formule (exo 14)</h2>' +
      step(1, R`<strong>Écris</strong> \(f(x) = a\cdot\sin(bx + c) + d\) et repère \(a\), \(b\), \(c\), \(d\)`) +
      step(2, R`Amplitude \(|a|\) · vitesse angulaire \(b\) · phase à l'origine \(c\) · décalage vertical \(d\)`) +
      step(3, R`Période \(T = \dfrac{2\pi}{b}\), puis fréquence \(f = \dfrac1T\)`) +
      step(4, R`Déphasage \(-\dfrac{c}{b}\)&nbsp;: \(c > 0\) → vers la gauche ; \(c < 0\) → vers la droite.`) +
    '</div>' +
    '<div class="synth-section"><h2>Sinusoïde : du graphique à la formule (exo 17)</h2>' +
      step(1, R`<strong>Lis le max et le min</strong> (et quand ils arrivent).`) +
      step(2, R`\(d = \dfrac{\max + \min}{2}\) (position moyenne) et amplitude \(= \dfrac{\max - \min}{2}\)`) +
      step(3, R`<strong>Période</strong> : d'un max au max suivant, ou \(T = 2\cdot(t_{\min} - t_{\max})\)`) +
      step(4, R`\(b = \dfrac{2\pi}{T}\)`) +
      step(5, R`\(-\dfrac{c}{b}\) = là où la courbe coupe \(y = d\) en montant ; puis \(c = -b\cdot\left(-\dfrac{c}{b}\right)\)`) +
      step(6, R`<strong>Vérifie</strong> avec un point du graphique.`) +
    '</div>' +
    '<div class="synth-section"><h2>Représenter une sinusoïde : les 4 manipulations (exo 16)</h2>' +
      step(1, R`Compression horizontale de rapport \(b\)`) +
      step(2, R`T.H (translation horizontale) de \(-\dfrac{c}{b}\)`) +
      step(3, R`Étirement vertical de rapport \(a\)`) +
      step(4, R`T.V (translation verticale) de \(d\)`) +
    '</div>' +
    '<div class="synth-section"><h2>Résoudre une équation trigonométrique (exo 18)</h2>' +
      step(1, R`<strong>Isole</strong> le sin, le cos ou le tan.`) +
      step(2, R`Écris l'autre membre comme sin, cos ou tan d'un angle du TVP&nbsp;: \(\dfrac12 = \cos\dfrac{\pi}{3}\)`) +
      step(3, R`Applique la règle : sin → \(B\) ou \(\pi - B\) ; cos → \(B\) ou \(-B\) ; tan → \(B + k\pi\) (avec les CE).`) +
      step(4, R`<strong>Isole x</strong> en divisant aussi le \(k2\pi\)`) +
      step(5, R`\(\text{Sol} = \{\ldots\}\), \(k \in \mathbb{Z}\), puis les <strong>solutions principales</strong> dans \([0\,;2\pi[\)`) +
      step(6, R`sin ou cos égal à plus que 1 ou moins que −1 → impossible : Sol = ∅`) +
    '</div>' +
    '<div class="synth-section"><h2>Suites&nbsp;: quelle carte prendre&nbsp;?</h2>' +
      '<p style="color:var(--text-secondary);">Bleu = arithmétique · vert = géométrique · gris = les deux.</p>' + MET_HTML +
    '</div>' +
  '</div>';

  /* ════════════════ EXERCICES ════════════════ */
  // Les 21 exercices de la feuille «&nbsp;Révisions de décembre&nbsp;» (énoncés de la feuille, solutions du prof)
  var EX = [
    { n: 1, t: 'Suites A et B',
      en: R`<p>A&nbsp;: \(1 ;\ 1{,}5 ;\ 2 ;\ 2{,}5 ;\ \ldots\) &nbsp; B&nbsp;: \(1 ;\ \tfrac13 ;\ \tfrac19 ;\ \tfrac1{27} ;\ \ldots\)</p>
        <p>a) Quelle suite est une suite géométrique ? <b>JUSTIFIEZ</b><br>b) Pour A : raison ; terme général explicite ; 15ᵉ terme ; somme des 16 premiers termes<br>c) Pour B&nbsp;: \(u_n\) en fonction de n ; fonction associée ; somme des 20 premiers termes ; repère cartésien et croissance</p>`,
      ind: R`Différences égales → arithmétique. Quotients égaux → géométrique.`,
      sol: R`<p><b>a)</b> Arithmétique si \(u_n-u_{n-1}=r\) ; géométrique si \(\dfrac{u_n}{u_{n-1}}=q\)</p>
        <p>A&nbsp;: \(1{,}5-1 = 0{,}5\) ; \(2-1{,}5=0{,}5\) ; \(2{,}5-2=0{,}5\) → arithmétique</p>
        <p>B&nbsp;: \(\tfrac13-1=-\tfrac23\) ; \(\tfrac19-\tfrac13=-\tfrac29\) ; différentes → non arithmétique</p>
        <p>\(\dfrac{1/3}{1}=\tfrac13\) ; \(\dfrac{1/9}{1/3}=\tfrac13\) ; \(\dfrac{1/27}{1/9}=\tfrac13\) → <span class="rep">B est géométrique</span></p>
        <p><b>b)</b> \(r = 0{,}5\)</p>
        ${L(R`\(u_n = u_1+(n-1)\cdot r\)
          \(u_n = 1+(n-1)\cdot 0{,}5\)`)}
        ${L(R`\(u_{15} = u_1+(15-1)\cdot r\)
          \(u_{15} = 1+14\cdot0{,}5 =\) <span class="rep">8</span>`)}
        ${L(R`\(S_{16} = 16\cdot\dfrac{u_1+u_{16}}{2}\) avec \(u_{16} = 1+15\cdot0{,}5 = 8{,}5\)
          \(S_{16} = 16\cdot\dfrac{1+8{,}5}{2} = 8\cdot 9{,}5 =\) <span class="rep">76</span>`)}
        <p><b>c)</b> \(u_n = u_1\cdot q^{\,n-1} = 1\cdot\left(\tfrac13\right)^{n-1}\)</p>
        <p>\(f(x) = u_1\cdot q^{\,x-1} = 1\cdot\left(\tfrac13\right)^{x-1}\)</p>
        ${L(R`\(S_{20} = u_1\cdot\dfrac{1-q^{20}}{1-q}\)
          \(S_{20} = 1\cdot\dfrac{1-\left(\frac13\right)^{20}}{1-\frac13} =\) <span class="rep">1,5</span>`)}
        <p><b>c) repère</b> \(u_1=1\) ; \(u_2\approx0{,}33\) ; \(u_3\approx0{,}11\) ; \(u_4\approx0{,}04\)</p>
        ${shot('m5-suite-b-graphique.webp', 'Graphique du prof : les points de la suite B descendent vers 0', 'mid')}
        <p><span class="rep">suite décroissante</span>&nbsp;: \(q=\tfrac13\) (\(0&lt;q&lt;1\)) et \(u_1&gt;0\)</p>` },
    { n: 2, t: 'Calculer u₂, u₃, uₙ',
      en: R`<p>Soit \((u_n)\) une suite arithmétique. Calculez \(u_2,\ u_3,\ u_n\)&nbsp;:</p><p>a) \(u_1=-4 ;\ r=4 ;\ n=10\)<br>b) \(u_1=5 ;\ r=5 ;\ n=25\)<br>c) \(u_1=-2 ;\ r=\tfrac12 ;\ n=31\)</p>`,
      ind: R`\(u_2 = u_1+r\), \(u_3=u_2+r\), puis \(u_n = u_1+(n-1)\cdot r\)`,
      sol: R`<p><b>a)</b> \(u_2=-4+4=0\) ; \(u_3=u_2+r=0+4=4\)</p>
        ${L(R`\(u_{10}=u_1+(10-1)\cdot r\)
          \(u_{10}=-4+9\cdot4=\) <span class="rep">32</span>`)}
        <p><b>b)</b> \(u_2=5+5=10\) ; \(u_3=10+5=15\)</p>
        ${L(R`\(u_{25}=u_1+(25-1)\cdot r\)
          \(u_{25}=5+24\cdot5=\) <span class="rep">125</span>`)}
        <p><b>c)</b> \(u_2=-2+\tfrac12=-\tfrac32\) ; \(u_3=-\tfrac32+\tfrac12=-1\)</p>
        ${L(R`\(u_{31}=u_1+(31-1)\cdot r\)
          \(u_{31}=-2+30\cdot\tfrac12=-2+15=\) <span class="rep">13</span>`)}` },
    { n: 3, t: 'u₂₀ et S₁₉',
      en: R`<p>Soit \((u_n)\) une suite arithmétique dont \(u_1=3\) et \(r=2\). Déterminez le 20ᵉ terme et calculez la somme des 19 premiers termes.</p>`,
      ind: R`\(u_n = u_1+(n-1)\cdot r\) puis \(S_n = n\cdot\dfrac{u_1+u_n}{2}\) avec \(u_{19}\)`,
      sol: R`${L(R`\(u_{20}=u_1+(20-1)\cdot r\)
          \(u_{20}=3+19\cdot2=3+38=\) <span class="rep">41</span>`)}
        ${L(R`\(S_{19}=19\cdot\dfrac{u_1+u_{19}}{2}\) avec \(u_{19}=u_{20}-r=41-2=39\)
          \(S_{19}=19\cdot\dfrac{3+39}{2}=19\cdot21=\) <span class="rep">399</span>`)}` },
    { n: 4, t: 'u₁ et u₁₀ depuis u₃',
      en: R`<p>Soit \((u_n)\) une suite arithmétique dont \(u_3=25\) et \(r=-2\). Déterminez le 1ᵉʳ terme et le 10ᵉ terme.</p>`,
      ind: R`\(u_n = u_p+(n-p)\cdot r\), ou reculer&nbsp;: \(u_1 \leftarrow u_2 \leftarrow u_3\)`,
      sol: R`${L(R`\(u_n=u_p+(n-p)\cdot r\)
          \(u_1=u_3+(1-3)\cdot(-2)\)
          \(u_1=25+(-2)\cdot(-2)=25+4=\) <span class="rep">29</span>`)}
        <p>ou on recule&nbsp;: \(25 \to 27 \to 29\) (enlever \(r=-2\), c'est faire +2)</p>
        ${L(R`\(u_{10}=u_1+(10-1)\cdot r\)
          \(u_{10}=29+9\cdot(-2)=29-18=\) <span class="rep">11</span>`)}` },
    { n: 5, t: 'r et u₁ avec u₂ et u₂₀',
      en: R`<p>Soient \(u_2=4\) et \(u_{20}=76\), deux termes d'une suite arithmétique. Calculez la raison et déterminez le premier terme.</p>`,
      ind: R`\(r=\dfrac{u_n-u_p}{n-p}\)`,
      sol: R`${L(R`\(r=\dfrac{u_n-u_p}{n-p}\)
          \(r=\dfrac{u_{20}-u_2}{20-2}=\dfrac{76-4}{18}=\dfrac{72}{18}=\) <span class="rep">4</span>`)}
        <p>\(u_1=u_2-r=4-4=\) <span class="rep">0</span></p>` },
    { n: 6, t: 'S = −1 −3 −5 … −49',
      en: R`<p>Calculez&nbsp;: \(S=-1-3-5-7-\ldots-49\)</p>`,
      ind: R`\(u_1=-1\), \(r=-2\), \(u_n=-49\). Trouve d'abord n.`,
      sol: R`<p>Pour trouver n :</p>
        ${L(R`\(u_n=u_1+(n-1)\cdot r\)
          \(-49=-1+(n-1)\cdot(-2)\)
          \(-48=(n-1)\cdot(-2)\)
          \(24=n-1 \;\Leftrightarrow\; n=25\)`)}
        ${L(R`\(S_n=n\cdot\dfrac{u_1+u_n}{2}\)
          \(S_{25}=25\cdot\dfrac{-1-49}{2}=25\cdot(-25)=\) <span class="rep">−625</span>`)}` },
    { n: 7, t: 'u₁₀ avec S₁₀ = 1000',
      en: R`<p>Soit \((u_n)\) une suite arithmétique dont la somme des 10 premiers termes est \(S_{10}=1000\). Déterminez \(u_{10}\) sachant que \(u_1=50\).</p>`,
      ind: R`\(S_{10}=10\cdot\dfrac{u_1+u_{10}}{2}\), isole \(u_{10}\)`,
      sol: R`${L(R`\(S_{10}=10\cdot\dfrac{u_1+u_{10}}{2}=5\cdot(u_1+u_{10})\)
          \(1000=5\cdot(50+u_{10})\)
          \(\dfrac{1000}{5}=50+u_{10}\)
          \(200-50=u_{10}\)
          \(u_{10}=\) <span class="rep">150</span>`)}` },
    { n: 8, t: 'Nombre de termes n',
      en: R`<p>Déterminez le nombre de termes des suites arithmétiques :</p><p>a) \(u_1=5 ;\ r=2{,}1 ;\ u_n=42{,}8\)<br>b) \(u_6=2 ;\ r=10 ;\ u_n=42\)<br>c) \(u_6=6 ;\ r=-3 ;\ S_n=-81\)<br>d) \(u_1=2 ;\ r=10 ;\ S_n=199\,400\)</p>`,
      ind: R`a, b : terme général. c, d : somme → équation du 2nd degré.`,
      sol: R`<p><b>a)</b></p>
        ${L(R`\(u_n=u_1+(n-1)\cdot r\)
          \(42{,}8=5+(n-1)\cdot2{,}1\)
          \(37{,}8=(n-1)\cdot2{,}1\)
          \(\dfrac{37{,}8}{2{,}1}=n-1 \;\Rightarrow\; 18=n-1\)
          \(n=\) <span class="rep">19</span>`)}
        <p><b>b)</b></p>
        ${L(R`\(u_n=u_p+(n-p)\cdot r\)
          \(42=2+(n-6)\cdot10\)
          \(40=(n-6)\cdot10\)
          \(4=n-6\)
          \(n=\) <span class="rep">10</span>`)}
        <p><b>c)</b> D'abord \(u_1\)&nbsp;:</p>
        ${L(R`\(u_6=u_1+(6-1)\cdot r\)
          \(6=u_1+5\cdot(-3) \;\Rightarrow\; u_1=21\)`)}
        ${L(R`\(S_n=n\cdot\dfrac{u_1+u_n}{2}\) avec \(u_n=21+(n-1)\cdot(-3)\)
          \(-81=n\cdot\dfrac{21+21-3n+3}{2}\)
          \(-81=n\cdot\dfrac{45-3n}{2}\)
          \(-162=45n-3n^2\)
          \(-162-45n+3n^2=0\)
          \(\div 3\)&nbsp;: \(-54-15n+n^2=0\)
          \(\Delta=(-15)^2-4\cdot1\cdot(-54)=441\)
          \(n=\dfrac{15\pm\sqrt{441}}{2}\) → \(18\) ou <span class="no">−3</span> (à rejeter)
          \(n=\) <span class="rep">18</span>`)}
        <p><b>d)</b></p>
        ${L(R`\(S_n=n\cdot\dfrac{u_1+u_n}{2}\)
          \(S_n=n\cdot\dfrac{2+2+(n-1)\cdot10}{2}\)
          \(199\,400=n\cdot(2+5(n-1))\)
          \(199\,400=2n+5n^2-5n\)
          \(199\,400+3n-5n^2=0\)
          \(\Delta=3^2-4\cdot(-5)\cdot199\,400\)
          \(\Delta=3\,988\,009\)
          \(n=\dfrac{-3\pm1997}{-10}\) → <span class="no">−199,4</span> (à rejeter) ou \(200\)
          \(n=\) <span class="rep">200</span>`)}` },
    { n: 9, t: 'u₁₅ et S₁₆ (q = 3)',
      en: R`<p>Soit \((u_n)\) une suite géométrique dont \(u_1=3\) et \(q=3\). Déterminez le 15ᵉ terme et calculez la somme des 16 premiers termes.</p>`,
      ind: R`\(u_n=u_1\cdot q^{\,n-1}\) et \(S_n=u_1\cdot\dfrac{1-q^{\,n}}{1-q}\)`,
      sol: R`${L(R`\(u_{15}=u_1\cdot q^{15-1}\)
          \(u_{15}=3\cdot3^{14}=\) <span class="rep">14 348 907</span>`)}
        ${L(R`\(S_{16}=u_1\cdot\dfrac{1-q^{16}}{1-q}\)
          \(S_{16}=3\cdot\dfrac{1-3^{16}}{1-3}=\) <span class="rep">64 570 080</span>`)}` },
    { n: 10, t: 'u₁ et u₁₀ depuis u₅',
      en: R`<p>Soit \((u_n)\) une suite géométrique dont \(u_5=0{,}5\) et \(q=2\). Déterminez \(u_1\) et \(u_{10}\).</p>`,
      ind: R`\(u_5=u_1\cdot q^{5-1}\), isole \(u_1\)`,
      sol: R`${L(R`\(u_n=u_1\cdot q^{\,n-1}\)
          \(u_5=u_1\cdot q^{5-1}\)
          \(0{,}5=u_1\cdot2^4\)
          \(u_1=\dfrac{0{,}5}{2^4}=\) <span class="rep">0,031 25</span>`)}
        ${L(R`\(u_{10}=u_1\cdot q^{10-1}\)
          \(u_{10}=0{,}03125\cdot2^9=\) <span class="rep">16</span>`)}` },
    { n: 11, t: 'u₁₁ entre u₁₀ et u₁₂',
      en: R`<p>Soit \((u_n)\) une suite géométrique dont \(u_{10}=6{,}25\) et \(u_{12}=25\). Déterminez \(u_{11}\).</p>`,
      ind: R`\(q=\sqrt[n-p]{\dfrac{u_n}{u_p}}\) — racine paire : ±`,
      sol: R`${L(R`\(q=\sqrt[n-p]{\dfrac{u_n}{u_p}}\)
          \(q=\sqrt[12-10]{\dfrac{u_{12}}{u_{10}}}=\sqrt{\dfrac{25}{6{,}25}}=\sqrt{4}=\pm2\)
          \(u_{11}=u_{10}\cdot q=6{,}25\cdot2=\) <span class="rep">12,5</span>
          ou \(u_{11}=6{,}25\cdot(-2)=\) <span class="rep">−12,5</span>`)}` },
    { n: 12, t: 'q et u₂₀ avec u₃ et u₁₀',
      en: R`<p>Soit \((u_n)\) une suite géométrique dont \(u_3=2\) et \(u_{10}=512\). Calculez la raison et le 20ᵉ terme.</p>`,
      ind: R`\(q=\sqrt[n-p]{\dfrac{u_n}{u_p}}\) puis \(u_n=u_p\cdot q^{\,n-p}\)`,
      sol: R`${L(R`\(q=\sqrt[n-p]{\dfrac{u_n}{u_p}}=\sqrt[10-3]{\dfrac{512}{2}}=\sqrt[7]{256}\)
          \(q\approx\) <span class="rep">2,21</span>`)}
        ${L(R`\(u_n=u_p\cdot q^{\,n-p}\)
          \(u_{20}=u_3\cdot q^{20-3}=2\cdot q^{17}\)
          \(u_{20}\approx\) <span class="rep">1 411 278,64</span>`)}
        <p class="warn">Garde q exact dans la calculatrice. Avec 2,21 arrondi, tu trouves 1 431 194.</p>` },
    { n: 13, t: 'S = 1 + 3 + 9 + … + 2187',
      en: R`<p>Calculez&nbsp;: \(S=1+3+9+\ldots+2187\)</p>`,
      ind: R`\(u_1=1\), \(q=3\). Trouve n avec \(2187=3^{\,n-1}\)`,
      sol: R`<p>Calculons n :</p>
        ${L(R`\(u_n=u_1\cdot q^{\,n-1}\)
          \(2187=1\cdot3^{\,n-1}\)
          \(3^7=3^{\,n-1}\)
          \(7=n-1 \;\Rightarrow\; n=8\)`)}
        ${L(R`\(S_n=u_1\cdot\dfrac{1-q^{\,n}}{1-q}\)
          \(S_8=1\cdot\dfrac{1-3^8}{1-3}=\dfrac{1-6561}{-2}\)
          \(S_8=\dfrac{-6560}{-2}=\) <span class="rep">3 280</span>`)}` },
    { n: 14, t: 'u₁ avec S₁₀ = 80 (q = ½)',
      en: R`<p>La somme des 10 premiers termes d'une suite géométrique de raison \(q=\tfrac12\) est 80. Déterminez le premier terme de la suite.</p>`,
      ind: R`\(S_{10}=u_1\cdot\dfrac{1-q^{10}}{1-q}\), isole \(u_1\)`,
      sol: R`${L(R`\(S_{10}=80=u_1\cdot\dfrac{1-\left(\frac12\right)^{10}}{1-\frac12}\)
          \(80=u_1\cdot\dfrac{1-\frac{1}{1024}}{1-\frac12}=u_1\cdot1{,}998\)
          \(u_1=\dfrac{80}{1{,}998}=\) <span class="rep">40,04</span>`)}` },
    { n: 15, t: 'Lire 5 graphiques',
      en: R`<p>Parmi les représentations graphiques suivantes :<br>a) Lesquelles peuvent être associées à des suites géométriques de raison \(0&lt;q&lt;1\) ? <b>JUSTIFIEZ</b><br>b) Déterminez le premier terme de chaque suite arithmétique.</p>` +
        '<div class="m5-shots">' + ['a', 'b', 'c', 'd', 'e'].map(function (n) { return shot('m5-exo15-' + n + '.webp', 'Graphique de la suite ' + n.toUpperCase()); }).join('') + '</div>',
      ind: R`Une droite → arithmétique. Une courbe qui s'aplatit vers 0 → \(0&lt;q&lt;1\). Le 1ᵉʳ terme se lit en \(x=1\).`,
      sol: R`<p><b>a)</b> Les suites E et B sont des suites arithmétiques car leur fonction associée est une droite.</p>
        <p>Les suites <span class="rep">C et D</span> sont des suites géométriques de raison \(0&lt;q&lt;1\)&nbsp;:</p>
        <p>→ la suite C est décroissante avec \(u_1&gt;0\)<br>→ la suite D est croissante avec \(u_1&lt;0\)</p>
        <p><b>b)</b> Suite B : <span class="rep">u₁ = 2</span> &nbsp; Suite E : <span class="rep">u₁ = 10</span></p>` },
    { n: 16, t: 'Les seringues',
      en: R`<p>L'entreprise MOREEN produit des seringues. Le premier mois, elle a produit 200 seringues, mais l'entreprise arrive à produire 25 seringues de plus chaque mois.<br>a) Quel est le nombre de seringues produites le 5ᵉ mois ?<br>b) Quel est le nombre total de seringues produites après 1 an ?</p>`,
      ind: R`Suite arithmétique&nbsp;: \(u_1=200\), \(r=25\). Total → somme avec \(n=12\).`,
      sol: R`<p>Suite arithmétique de raison \(r=25\) et \(u_1=200\)</p>
        ${L(R`<b>a)</b> \(u_5=u_1+(5-1)\cdot r\)
          \(u_5=200+4\cdot25=200+100=\) <span class="rep">300</span>`)}
        <p><b>b)</b> Le total se calcule avec la somme, \(n=12\) (12 mois)</p>
        ${L(R`\(S_n=n\cdot\dfrac{u_1+u_n}{2}\)
          \(u_{12}=u_1+(12-1)\cdot r\)
          \(u_{12}=200+11\cdot25\)
          \(u_{12}=200+275=475\)
          \(S_{12}=12\cdot\dfrac{200+475}{2}\)
          \(S_{12}=6\cdot675=\) <span class="rep">4 050 seringues</span>`)}
        <p class="warn">La correction du prof dit 2 850 : il a écrit \(u_{12}=275\) au lieu de 475. Vérifie avec lui.</p>` },
    { n: 17, t: 'La pile de bûches',
      en: R`<p>Une pile de bûches contient 20 bûches dans la rangée du bas. Chaque rangée contient une bûche de moins, jusqu'à ce qu'il n'y ait qu'une bûche dans la rangée du haut.<br>a) Combien de rangées contient la pile ?<br>b) Combien de bûches contient la pile ?</p>`,
      ind: R`Suite arithmétique&nbsp;: \(u_1=20\), \(r=-1\), \(u_n=1\) (rangée du haut)`,
      sol: R`<p><b>a)</b> Nombre de rangées → n</p>
        ${L(R`\(u_n=u_1+(n-1)\cdot r\)
          \(1=20+(n-1)\cdot(-1)\)
          \(-19=(n-1)\cdot(-1)\)
          \(19=n-1\)
          \(n=20\) → <span class="rep">20 rangées</span>`)}
        ${L(R`<b>b)</b> \(S_n=n\cdot\dfrac{u_1+u_n}{2}\)
          \(S_{20}=20\cdot\dfrac{20+1}{2}=10\cdot21=\) <span class="rep">210 bûches</span>`)}` },
    { n: 18, t: 'Le parking',
      en: R`<p>Lors de sa première semaine d'ouverture, un parking a comptabilisé une fréquentation de 3500 voitures. Si le premier jour de son ouverture la fréquentation était de 350 voitures, combien de voitures sont passées par ce parking chaque jour de la semaine ? L'augmentation journalière de la fréquentation du parking étant constante.</p>`,
      ind: R`Suite arithmétique&nbsp;: \(n=7\), \(S_7=3500\), \(u_1=350\) → trouve \(u_7\), puis r`,
      sol: R`${L(R`\(S_7=7\cdot\dfrac{u_1+u_7}{2}\)
          \(3500=7\cdot\dfrac{350+u_7}{2}\)
          \(7000=7\cdot(350+u_7)\)
          \(1000=350+u_7\)
          \(u_7=650\) (7ᵉ jour)`)}
        ${L(R`\(r=\dfrac{u_7-u_1}{7-1}=\dfrac{650-350}{6}\)
          \(r=\dfrac{300}{6}=50\)
          +50 voitures par jour`)}
        <p><span class="rep">350</span> · <span class="rep">400</span> · <span class="rep">450</span> · <span class="rep">500</span> · <span class="rep">550</span> · <span class="rep">600</span> · <span class="rep">650</span></p>` },
    { n: 19, t: 'Le sapin (+10 %)',
      en: R`<p>Un sapin augmente sa taille de 10 % chaque année. Lors de sa plantation, le sapin mesurait 50 cm.<br>a) Quelle taille aura-t-il après 30 ans ?<br>b) Après combien d'années aura-t-il doublé sa taille ?</p>`,
      ind: R`Suite géométrique&nbsp;: \(q=1+\dfrac{10}{100}=1{,}1\), \(u_1=50\). Après 30 ans → \(u_{31}\)`,
      sol: R`<p>Suite géométrique&nbsp;: \(q=1+\dfrac{10}{100}=1{,}1\) ; \(u_1=50\) cm</p>
        ${L(R`<b>a)</b> Après 30 ans → \(u_{31}=u_1\cdot q^{31-1}=50\cdot1{,}1^{30}\)
          \(u_{31}\approx872{,}47\) cm \(=\) <span class="rep">8,725 m</span>`)}
        ${L(R`<b>b)</b> \(u_n=2\cdot u_1=100\)
          \(u_n=u_1\cdot q^{\,n-1}\)
          \(100=50\cdot1{,}1^{\,n-1}\) → on trouve n par essai-erreur`)}
        ${L(R`Si \(n=10\)&nbsp;: \(50\cdot1{,}1^{9}\approx117{,}9\) cm → trop, il faut diminuer n
          Si \(n=9\)&nbsp;: \(50\cdot1{,}1^{8}\approx107{,}18\) cm (après 8 ans)
          Si \(n=8\)&nbsp;: \(50\cdot1{,}1^{7}\approx97{,}44\) cm (après 7 ans)`)}
        <p>→ <span class="rep">après 8 ans</span>, il aura doublé de taille</p>` },
    { n: 20, t: 'La chaîne téléphonique',
      en: R`<p>Voici un diagramme en arbre représentant une chaîne téléphonique pour un voyage scolaire.</p>` +
        shot('m5-exo20-arbre.webp', 'Arbre : au niveau 1 l\'enseignant, au niveau 2 deux élèves, au niveau 3 quatre élèves', 'mid') +
        R`<p>a) À quel niveau 64 élèves auront-ils été joints ?<br>b) Combien d'élèves ont été joints au 8ᵉ niveau ?</p>`,
      ind: R`Suite géométrique&nbsp;: \(q=2\), \(u_1=1\), \(u_2=2\), \(u_3=4\)`,
      sol: R`<p>Suite géométrique&nbsp;: \(q=2\) ; \(u_1=1\) ; \(u_2=2\) ; \(u_3=4\)</p>
        ${L(R`<b>a)</b> \(u_n=64=u_1\cdot q^{\,n-1}=1\cdot2^{\,n-1}\)
          \(64=2^6=2^{\,n-1} \;\Rightarrow\; n-1=6\)
          \(n=7\) → <span class="rep">au 7ᵉ niveau</span>`)}
        ${L(R`<b>b)</b> \(u_8=u_1\cdot q^{8-1}=1\cdot2^7=\) <span class="rep">128 élèves</span>`)}` },
    { n: 21, t: 'Le plastifiant (−2 %)',
      en: R`<p>En sortant de fabrication, une pièce contient 15 g de plastifiant et on estime à 2 % les pertes annuelles en plastifiant. Le cahier des charges prévoit de garantir les propriétés physiques de cette pièce pendant 20 ans. Or, ces propriétés ne sont plus correctes lorsque la pièce contient moins de 8 g de plastifiant.<br>Calculez la masse de plastifiant dans une pièce âgée de 20 ans. La garantie est-elle satisfaisante ?</p>`,
      ind: R`Suite géométrique&nbsp;: \(q=1-\dfrac{2}{100}=0{,}98\), \(u_1=15\). Après 20 ans → \(u_{21}\)`,
      sol: R`<p>Suite géométrique&nbsp;: \(q=1-\dfrac{2}{100}=0{,}98\) ; \(u_1=15\) g</p>
        ${L(R`Après 20 ans → \(u_{21}=u_1\cdot q^{21-1}\)
          \(u_{21}=15\cdot0{,}98^{20}=\) <span class="rep">10,014 g</span>`)}
        <p>10,014 g &gt; 8 g → <span class="rep">la garantie est respectée</span></p>` }
  ];

  function exCard(x, pre) {
    return '<details class="m5-ex" id="m5-ex-' + pre + x.n + '" data-n="' + pre + x.n + '"><summary><span class="m5-num">' + x.n + '</span><span>' + x.t + '</span></summary>' +
      '<div class="m5-exb"><div class="m5-en">' + x.en + '</div>' +
      '<details class="m5-hint"><summary>💡 Indice</summary><div>' + x.ind + '</div></details>' +
      '<details class="m5-sol"><summary>✅ Voir la solution</summary><div>' + x.sol + '</div></details>' +
      '<div class="m5-mark"><span>Tu l\'as eu ?</span><button type="button" data-m5m="ok">✓ Réussi</button><button type="button" data-m5m="ko">✗ À revoir</button></div>' +
      '</div></details>';
  }
  // Une feuille d'exos : compteur «&nbsp;réussis&nbsp;» + filtre «&nbsp;à revoir&nbsp;» (marques gardées dans le navigateur)
  function exList(pre, list) {
    return '<div class="m5-exlist" data-pre="' + pre + '">' +
      '<div class="m5-exbar"><span><b class="m5-cpt">0</b>/' + list.length + ' réussis</span><button type="button" class="m5-b-ko">Seulement «&nbsp;à revoir&nbsp;»</button></div>' +
      list.map(function (x) { return exCard(x, pre); }).join('') +
      '<p class="m5-ko-vide" hidden>Aucun exo marqué «&nbsp;à revoir&nbsp;».</p></div>';
  }
  var EXKEY = 'gr2_m5_exos';
  function exSt() { try { return JSON.parse(localStorage.getItem(EXKEY) || '{}') || {}; } catch (_) { return {}; } }
  function exMaj() {
    var st = exSt();
    Array.prototype.forEach.call(document.querySelectorAll('.m5-exlist'), function (box) {
      var ok = 0, ko = 0;
      Array.prototype.forEach.call(box.querySelectorAll('.m5-ex[data-n]'), function (d) {
        var v = st[d.dataset.n];
        if (v) d.dataset.st = v; else delete d.dataset.st;
        if (v === 'ok') ok++; if (v === 'ko') ko++;
      });
      var c = box.querySelector('.m5-cpt'); if (c) c.textContent = ok;
      var vide = box.querySelector('.m5-ko-vide'); if (vide) vide.hidden = !(box.classList.contains('m5-seul-ko') && ko === 0);
    });
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var m = e.target.closest('[data-m5m]');
    if (m) {
      var d = m.closest('.m5-ex'), st = exSt();
      st[d.dataset.n] = m.dataset.m5m;
      try { localStorage.setItem(EXKEY, JSON.stringify(st)); } catch (_) {}
      exMaj(); return;
    }
    var b = e.target.closest('.m5-b-ko');
    if (b) {
      var on = b.closest('.m5-exlist').classList.toggle('m5-seul-ko');
      b.classList.toggle('on', on); b.textContent = on ? 'Tous les exos' : 'Seulement « à revoir »';
      exMaj();
    }
  });
  // (01/12/2026) toucher une image d'exercice → grande image qu'on peut faire glisser (fenêtre #imgModal du site)
  document.addEventListener('click', function (e) {
    var im = e.target.closest && e.target.closest('.m5-shot img');
    if (!im) return;
    var modal = document.getElementById('imgModal'), big = document.getElementById('imgModalImg'), body = document.getElementById('imgModalBody');
    if (!modal || !big || !body) return;
    window._infoStack = []; window._infoCurrent = null;
    var box = modal.querySelector('.img-modal-box'); if (box) box.className = 'img-modal-box';
    big.src = im.getAttribute('src'); big.alt = im.alt; big.style.display = '';
    body.textContent = ''; var p = document.createElement('p'); p.textContent = im.alt + ' — fais glisser pour voir tout le graphique.'; body.appendChild(p);
    modal.classList.add('open', 'm5-zoom');
  });
  if (typeof window.closeImgModal === 'function') {
    var _close = window.closeImgModal;
    window.closeImgModal = function () { var m = document.getElementById('imgModal'); if (m) m.classList.remove('m5-zoom'); return _close.apply(this, arguments); };
  }
  // les sections sont réinjectées à chaque changement de matière : on remet les marques à l'ouverture
  if (typeof window.showSection === 'function') {
    var _show = window.showSection;
    window.showSection = function (a, bb) {
      var r = _show.apply(this, arguments), id = (typeof a === 'string') ? a : bb;
      if (id === 'exercices' && window.currentSubject === 'maths5') { try { exMaj(); } catch (_) {} }
      return r;
    };
  }

  // Trigono (UAA5) : la feuille «&nbsp;Révisions de décembre&nbsp;» (énoncés de la feuille, solutions du prof).
  // ⚠️ La correction du prof a une autre numérotation (version 2021 : 14 → 12, 15 → 13…). Ses 4 erreurs
  // (exos 5, 15 f₂, 17, 18 e) sont corrigées ici et signalées. Exos 12 et 13 : pas corrigés par le prof.
  var PI = Math.PI;
  function T7row(a, b, c) { return '<tr><td>' + a + '</td><td>' + b + '</td><td>' + c + '</td></tr>'; }
  var TEX = [
    { n: 1, t: 'Le TVP',
      en: R`<p>Complétez le tableau des valeurs particulières (TVP) : cos, sin et tan de 0°, 30°, 45°, 60°, 90°, 180° et 270°.</p><p><b>Conseil du prof : résolvez le plus possible sans la calculatrice !</b></p>`,
      ind: R`Le cos se lit sur l'axe x, le sin sur l'axe y. \(\tan = \dfrac{\sin}{\cos}\).`,
      sol: TVP_HTML + R`<p>\(\tan 90^\circ\) et \(\tan 270^\circ\) n'existent pas (\(\nexists\)).</p>` },
    { n: 2, t: 'Cercle de rayon 3 en 4 parts',
      en: R`<p>On divise un cercle de rayon 3 en 4 parties égales. Précisez la longueur des arcs ainsi définis et la mesure en degrés de l'angle au centre correspondant.</p>`,
      ind: R`\(\alpha = \dfrac{360^\circ}{4}\), puis \(l = \dfrac{\alpha\cdot\pi\cdot r}{180^\circ}\)`,
      sol: L(R`\(l = \dfrac{\alpha\cdot\pi\cdot r}{180^\circ}\) avec \(r = 3\) et \(\alpha = \dfrac{360^\circ}{4} =\) <span class="rep">90°</span>
        \(l = \dfrac{90^\circ\cdot\pi\cdot 3}{180^\circ} =\) <span class="rep">\(\dfrac{3\pi}{2}\) ≈ 4,71</span>`) },
    { n: 3, t: 'Secteur : r = 2 cm, 60°',
      en: R`<p>Soit un cercle dont le rayon mesure 2 cm. Quelle est la surface de la section de cercle correspondant à un angle de 60° ?</p>`,
      ind: R`\(A = \dfrac{\pi\cdot r^2\cdot\alpha}{360^\circ}\)`,
      sol: L(R`\(A = \dfrac{\pi\cdot r^2\cdot\alpha}{360^\circ}\)
        \(A = \dfrac{\pi\cdot 2^2\cdot 60}{360} = \dfrac{\pi\cdot 4}{6} =\) <span class="rep">\(\dfrac{2\pi}{3}\) cm²</span>`) },
    { n: 4, t: 'Arc : r = 3 cm, 45°',
      en: R`<p>Soit un cercle dont le rayon mesure 3 cm. Quelle est la longueur de l'arc correspondant à un angle de 45° ?</p>`,
      ind: R`\(l = \dfrac{\pi\cdot\alpha\cdot r}{180^\circ}\)`,
      sol: L(R`\(l = \dfrac{\pi\cdot\alpha\cdot r}{180^\circ}\)
        \(l = \dfrac{\pi\cdot 45^\circ\cdot 3}{180^\circ} =\) <span class="rep">\(\dfrac{3\pi}{4}\) cm</span>`) },
    { n: 5, t: 'Angle : r = 9 cm, arc de 18 cm',
      en: R`<p>Soit un cercle dont le rayon mesure 9 cm. Quelle est l'amplitude de l'angle correspondant à un arc de cercle de longueur 18 cm ?</p>`,
      ind: R`Retourne la formule de l'arc&nbsp;: \(\alpha = \dfrac{l\cdot 180^\circ}{\pi\cdot r}\)`,
      sol: L(R`\(l = \dfrac{\pi\cdot\alpha\cdot r}{180^\circ} \Rightarrow \alpha = \dfrac{l\cdot 180^\circ}{\pi\cdot r}\)
        \(\alpha = \dfrac{18\cdot 180^\circ}{\pi\cdot 9} = \dfrac{360^\circ}{\pi} \approx\) <span class="rep">114,59°</span> (= 2 rad)`) +
        R`<p class="warn">La correction du prof prend r = 5 cm au lieu de 9 et trouve 41,25° (en plus, 18·36/π ne fait pas 41,25). Avec r = 9 cm : 114,59°. Vérifie avec lui.</p>` },
    { n: 6, t: 'Rayon avec l\'aire du secteur',
      en: R`<p>Soit un cercle dont la surface de la section de cercle correspondant à un angle de 30° vaut \(\pi\) cm². Que vaut le rayon de ce cercle ?</p>`,
      ind: R`Retourne la formule de l'aire&nbsp;: \(r^2 = \dfrac{A\cdot 360^\circ}{\pi\cdot\alpha}\)`,
      sol: L(R`\(A = \dfrac{\pi\cdot\alpha\cdot r^2}{360^\circ} \Rightarrow r^2 = \dfrac{A\cdot 360^\circ}{\pi\cdot\alpha}\)
        \(r^2 = \dfrac{\pi\cdot 360^\circ}{\pi\cdot 30^\circ} = 12\)
        \(r = \pm\sqrt{12}\), un rayon est positif&nbsp;: \(r =\) <span class="rep">\(2\sqrt3\) cm ≈ 3,46 cm</span>`) },
    { n: 7, t: 'Conversions et mesure principale',
      en: R`<p>Convertissez les radians en degrés et les degrés en radians. Indiquez également la mesure principale <b>en radians</b> : 45° ; \(-\dfrac{3\pi}{12}\) ; 1024° ; −560° ; \(\dfrac{25\pi}{5}\) ; \(\dfrac{17\pi}{9}\).</p>`,
      ind: R`\(\times\dfrac{\pi}{180^\circ}\) ou \(\times\dfrac{180^\circ}{\pi}\). Mesure principale : ramener dans \([0\,;2\pi[\) en ajoutant ou retirant des tours.`,
      sol: '<div class="m5-tablewrap"><table class="compare-table"><thead><tr><th>Degrés</th><th>Radians</th><th>Mesure principale</th></tr></thead><tbody>' +
        T7row('45°', R`\(\dfrac{\pi}{4}\)`, R`\(\dfrac{\pi}{4}\)`) +
        T7row('−45°', R`\(-\dfrac{3\pi}{12}\)`, R`\(\dfrac{21\pi}{12}\) \(\left(=\dfrac{7\pi}{4}\right)\)`) +
        T7row('1024°', '17,87 rad', '5,31 rad (304°)') +
        T7row('−560°', R`\(-\dfrac{28\pi}{9}\) = −9,77 rad`, R`\(\dfrac{8\pi}{9}\) (160°)`) +
        T7row('900°', R`\(\dfrac{25\pi}{5}\)`, R`\(\pi\)`) +
        T7row('340°', R`\(\dfrac{17\pi}{9}\)`, R`\(\dfrac{17\pi}{9}\)`) +
        '</tbody></table></div>' + R`<p>Ex.&nbsp;: \(-560^\circ + 2\cdot 360^\circ = 160^\circ\) ; \(1024^\circ - 2\cdot 360^\circ = 304^\circ\).</p>` },
    { n: 9, t: 'L\'horloge',
      en: R`<p>La grande aiguille de mon horloge mesure 12 cm. Quelle aire balaie-t-elle en 45 minutes ?</p>`,
      ind: R`45 minutes = \(\tfrac34\) de tour = 270°.`,
      sol: L(R`45 min = \(\tfrac34\) de tour&nbsp;: \(\alpha = 270^\circ\) ; \(r = 12\) cm
        \(A = \dfrac{\pi\cdot\alpha\cdot r^2}{360^\circ} = \pi\cdot\dfrac{270^\circ\cdot 12^2}{360^\circ} =\) <span class="rep">\(108\pi\) cm² ≈ 339,3 cm²</span>`) },
    { n: 10, t: '240° et 11π/6 sur le cercle',
      en: R`<p>Représentez dans le cercle trigonométrique les angles suivants et indiquez-y leurs nombres trigonométriques (sin, cos, tan). En déduire dans chaque cas le signe de ces nombres trigonométriques. Les angles à représenter sont : 240° et \(\dfrac{11\pi}{6}\).</p>`,
      ind: R`240° est dans le 3ᵉ quadrant. \(\dfrac{11\pi}{6} = -\dfrac{\pi}{6}\) (330°) est dans le 4ᵉ.`,
      sol: '<div class="m5-shots">' + angleCircle(240, '240°') + angleCircle(-30, '11π/6') + '</div>' +
        R`<p><b>240°</b></p>` + L(R`\(\cos 240^\circ = -\dfrac12\) <span class="rep">(−)</span>
          \(\sin 240^\circ = -\dfrac{\sqrt3}{2}\) <span class="rep">(−)</span>
          \(\tan 240^\circ = \sqrt3\) <span class="rep">(+)</span>`) +
        R`<p><b>\(\dfrac{11\pi}{6} = -\dfrac{\pi}{6}\)</b></p>` + L(R`\(\cos\dfrac{11\pi}{6} = \dfrac{\sqrt3}{2}\) <span class="rep">(+)</span>
          \(\sin\dfrac{11\pi}{6} = -\dfrac12\) <span class="rep">(−)</span>
          \(\tan\dfrac{11\pi}{6} = -\dfrac{\sqrt3}{3}\) <span class="rep">(−)</span>`) +
        R`<p style="color:var(--text-secondary);">Ton prof indique les signes ; les valeurs viennent du TVP.</p>` },
    { n: 11, t: 'Valeurs exactes',
      en: R`<p>Calculez la valeur exacte (TVP, cercle trigonométrique, angles associés) :</p><p>a) \(\sin(150^\circ)\) &nbsp; b) \(\sin\left(\dfrac{11\pi}{6}\right)\) &nbsp; c) \(\cos(-30^\circ)\) &nbsp; d) \(\cos(240^\circ)\) &nbsp; e) \(\tan\left(-\dfrac{7\pi}{6}\right)\) &nbsp; f) \(\tan\left(\dfrac{5\pi}{3}\right)\)</p>`,
      ind: R`Ramène chaque angle à 30°, 45° ou 60° avec un angle associé.`,
      sol: L(R`a) \(\sin(150^\circ) = \sin(180^\circ - 30^\circ) = \sin 30^\circ =\) <span class="rep">\(\frac12\)</span>
        b) \(\sin\left(\frac{11\pi}{6}\right) = \sin\left(-\frac{\pi}{6}\right) = -\sin\frac{\pi}{6} =\) <span class="rep">\(-\frac12\)</span>
        c) \(\cos(-30^\circ) = \cos 30^\circ =\) <span class="rep">\(\frac{\sqrt3}{2}\)</span>
        d) \(\cos(240^\circ) = \cos(180^\circ + 60^\circ) = -\cos 60^\circ =\) <span class="rep">\(-\frac12\)</span>
        e) \(\tan\left(-\frac{7\pi}{6}\right) = -\tan\left(\pi + \frac{\pi}{6}\right) = -\tan\frac{\pi}{6} =\) <span class="rep">\(-\frac{\sqrt3}{3}\)</span>
        f) \(\tan\left(\frac{5\pi}{3}\right) = \tan\left(-\frac{\pi}{3}\right) = -\tan\frac{\pi}{3} =\) <span class="rep">\(-\sqrt3\)</span>`) },
    { n: 12, t: 'Angles associés',
      en: R`<p>Donnez pour ces angles des angles associés (opposé, anti-supplémentaire, supplémentaire, complémentaire)&nbsp;: \(-\dfrac{\pi}{10}\) ; \(\dfrac{3\pi}{4}\) ; \(\dfrac{\pi}{12}\).</p>`,
      ind: R`Opposé \(-\alpha\) · anti-supplémentaire \(\pi + \alpha\) · supplémentaire \(\pi - \alpha\) · complémentaire \(\dfrac{\pi}{2} - \alpha\)`,
      sol: '<div class="m5-tablewrap"><table class="compare-table"><thead><tr><th>α</th><th>Opp.</th><th>Anti-sup.</th><th>Sup.</th><th>Comp.</th></tr></thead><tbody>' +
        [[R`-\frac{\pi}{10}`, R`\frac{\pi}{10}`, R`\frac{9\pi}{10}`, R`\frac{11\pi}{10}`, R`\frac{3\pi}{5}`],
         [R`\frac{3\pi}{4}`, R`-\frac{3\pi}{4}`, R`\frac{7\pi}{4}`, R`\frac{\pi}{4}`, R`-\frac{\pi}{4}`],
         [R`\frac{\pi}{12}`, R`-\frac{\pi}{12}`, R`\frac{13\pi}{12}`, R`\frac{11\pi}{12}`, R`\frac{5\pi}{12}`]]
        .map(function (r) { return '<tr>' + r.map(function (c) { return '<td>\\(' + c + '\\)</td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table></div><p class="warn">Ton prof n\'a pas corrigé cet exercice : ces réponses sont calculées avec les définitions ci-dessus. Vérifie avec lui.</p>' },
    { n: 13, t: 'Deux angles, même nombre trigo',
      en: R`<p>Donnez deux angles différents en radian ayant le même nombre trigonométrique :</p>` + L(R`a) \(\sin\alpha = -\dfrac{\sqrt2}{2}\)
        b) \(\cos\alpha = -\dfrac{\sqrt3}{2}\)
        c) \(\tan\alpha = -1\)
        d) \(\sin\alpha = \dfrac12\)
        e) \(\cos\alpha = \dfrac12\)
        f) \(\tan\alpha = \sqrt3\)`),
      ind: R`sin&nbsp;: \(\alpha\) et \(\pi - \alpha\) · cos&nbsp;: \(\alpha\) et \(-\alpha\) · tan&nbsp;: \(\alpha\) et \(\pi + \alpha\)`,
      sol: L(R`a) <span class="rep">\(\frac{5\pi}{4}\) et \(\frac{7\pi}{4}\)</span> &nbsp; b) <span class="rep">\(\frac{5\pi}{6}\) et \(\frac{7\pi}{6}\)</span>
        c) <span class="rep">\(\frac{3\pi}{4}\) et \(\frac{7\pi}{4}\)</span> &nbsp; d) <span class="rep">\(\frac{\pi}{6}\) et \(\frac{5\pi}{6}\)</span>
        e) <span class="rep">\(\frac{\pi}{3}\) et \(\frac{5\pi}{3}\)</span> &nbsp; f) <span class="rep">\(\frac{\pi}{3}\) et \(\frac{4\pi}{3}\)</span>`) +
        '<p class="warn">Pas corrigé par ton prof (réponses prises dans [0 ; 2π[). Vérifie avec lui.</p>' },
    { n: 14, t: 'Les 7 caractéristiques',
      en: R`<p>Précisez l'amplitude, le déphasage, la période, la fréquence, la vitesse angulaire, le décalage vertical et la phase à l'origine :</p>` + L(R`a) \(f(x) = \sin(4x) + 1\)
        b) \(f(x) = 0{,}5\sin(2x + \pi) + 3\)
        c) \(f(x) = 2\sin(x + 1)\)
        d) \(f(x) = 3\sin(0{,}5x) - 2\)`),
      ind: R`\(f(x) = a\sin(bx + c) + d\)&nbsp;: amplitude \(|a|\), \(T = \frac{2\pi}{b}\), \(f = \frac1T\), vitesse angulaire \(b\), déphasage \(-\frac{c}{b}\), phase à l'origine \(c\), décalage vertical \(d\).`,
      sol: '<div class="m5-tablewrap"><table class="compare-table m5-carac"><thead><tr><th>exo</th><th>|a|</th><th>−c/b</th><th>T</th><th>fréq.</th><th>b</th><th>d</th><th>c</th></tr></thead><tbody>' +
        [['a', '1', '0', R`\frac{\pi}{2}`, R`\frac{2}{\pi}`, '4', '+1', '0'],
         ['b', '0{,}5', R`-\frac{\pi}{2}`, R`\pi`, R`\frac{1}{\pi}`, '2', '+3', R`\pi`],
         ['c', '2', '-1', R`2\pi`, R`\frac{1}{2\pi}`, '1', '0', '1'],
         ['d', '3', '0', R`4\pi`, R`\frac{1}{4\pi}`, '0{,}5', '-2', '0']]
        .map(function (r) { return '<tr><td><b>' + r[0] + '</b></td>' + r.slice(1).map(function (c) { return '<td>\\(' + c + '\\)</td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table></div>' + R`<p>Unités : T et déphasage en s ; f en Hz ; b en rad/s ; c en rad.</p><p>Ex. b)&nbsp;: \(T = \frac{2\pi}{2} = \pi\) s ; \(-\frac{c}{b} = -\frac{\pi}{2}\) s → la courbe va vers la gauche.</p>` },
    { n: 15, t: 'Associer formule et graphique',
      en: R`<p>Associez à chaque expression son graphique en précisant amplitude, déphasage, période et décalage vertical :</p>` + L(R`a) \(f_1(x) = \sin(x) + 1\)
        b) \(f_2(x) = 2\sin\left(0{,}5x + \frac{\pi}{2}\right) - 2\)
        c) \(f_3(x) = 0{,}5\sin\left(2x + \frac{\pi}{4}\right) - 2\)
        d) \(f_4(x) = 3\sin\left(x - \frac{\pi}{2}\right)\)`) + '<p style="color:var(--text-secondary);">🔍 Touche un graphique pour l\'agrandir.</p>' +
        '<div class="m5-shots">' + [1, 2, 3, 4].map(function (k) { return '<figure class="m5-shot"><img src="m5-trigo15-g' + k + '.webp" alt="Graphique ' + k + ' de l\'exercice 15" loading="lazy"><figcaption>Graphique ' + k + '</figcaption></figure>'; }).join('') + '</div>',
      ind: R`Repère d (la position moyenne), puis l'amplitude, puis la période (d'un max au max suivant).`,
      sol: R`<p>\(f_1\) → <span class="rep">graphique 3</span> ; \(f_2\) → <span class="rep">graphique 4</span> ; \(f_3\) → <span class="rep">graphique 2</span> ; \(f_4\) → <span class="rep">graphique 1</span></p>` +
        '<div class="m5-tablewrap"><table class="compare-table"><thead><tr><th>f</th><th>ampl.</th><th>−c/b</th><th>T</th><th>d</th></tr></thead><tbody>' +
        [[R`f_1`, '1', '0', R`2\pi`, '1'], [R`f_2`, '2', R`-\pi`, R`4\pi`, '-2'], [R`f_3`, '0{,}5', R`-\frac{\pi}{8}`, R`\pi`, '-2'], [R`f_4`, '3', R`+\frac{\pi}{2}`, R`2\pi`, '0']]
        .map(function (r) { return '<tr>' + r.map(function (c) { return '<td>\\(' + c + '\\)</td>'; }).join('') + '</tr>'; }).join('') +
        '</tbody></table></div>' + R`<p class="warn">Pour \(f_2\), la correction du prof écrit \(T = 2\pi\)&nbsp;: c'est seulement du min (\(x = -2\pi\)) au max (\(x = 0\)), une demi-période. La vraie période est \(T = \dfrac{2\pi}{0{,}5} = 4\pi\).</p>` },
    { n: 16, t: 'Représenter 2 sin(2x − π/2) + 1',
      en: R`<p>Soit \(f(x) = 2\sin\left(2x - \dfrac{\pi}{2}\right) + 1\). Représentez cette fonction en indiquant les différentes manipulations.</p>`,
      ind: R`\(b = 2\), \(c = -\dfrac{\pi}{2}\) donc \(-\dfrac{c}{b} = \dfrac{\pi}{4}\) ; \(a = 2\) ; \(d = 1\).`,
      sol: L(R`Manipulations à partir de \(\sin x\)&nbsp;:
        1) compression horizontale de rapport 2 → \(\sin(2x)\)
        2) T.H de \(\frac{\pi}{4}\) → (vers la droite) → \(\sin\left(2x - \frac{\pi}{2}\right)\)
        3) étirement vertical de rapport 2 → \(2\sin\left(2x - \frac{\pi}{2}\right)\)
        4) T.V de 1 ↑ → \(2\sin\left(2x - \frac{\pi}{2}\right) + 1\)`) +
        '<figure class="m5-shot"><img src="m5-trigo16-prof.webp" alt="Graphique du prof : sin x, sin 2x, sin(2x − π/2), 2 sin(2x − π/2) et la courbe finale" loading="lazy"></figure>' +
        R`<p>Courbe finale (bleue chez le prof) : <span class="rep">max 3</span> en \(\frac{\pi}{2}\), <span class="rep">min −1</span> en 0 et \(\pi\), période \(\pi\).</p>` },
    { n: 17, t: 'L\'oscilloscope',
      en: R`<p>Lors d'un cours de physique, des étudiants ont relevé sur un oscilloscope une fonction sinusoïdale. Elle passe par une valeur maximale de 3 unités au temps t = 4 s. La valeur la plus basse est atteinte en t = 8 s et vaut 1 unité. Représentez cette fonction sur l'intervalle de 0 à 16 s.</p>`,
      ind: R`Du max au min = une demi-période. \(d = \frac{\max + \min}{2}\), amplitude \(= \frac{\max - \min}{2}\).`,
      sol: L(R`\(T = 2\cdot(8 - 4) = 8\) s
        \(b = \dfrac{2\pi}{8} = \dfrac{\pi}{4}\)
        \(d = \dfrac{3 + 1}{2} = 2\) (position moyenne)
        Amplitude \(= \dfrac{3 - 1}{2} = 1\)
        \(-\dfrac{c}{b} = 2\) s (la courbe coupe \(y = 2\) en montant en \(t = 2\))
        \(c = -2\cdot\dfrac{\pi}{4} = -\dfrac{\pi}{2}\)
        <span class="rep">\(f(x) = \sin\left(\frac{\pi}{4}x - \frac{\pi}{2}\right) + 2\)</span>`) +
        plot({ f: function (t) { return Math.sin(PI / 4 * t - PI / 2) + 2; }, x0: 0, x1: 16, y0: 0, y1: 4, mid: 2,
          xs: [[2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10'], [12, '12'], [14, '14'], [16, '16']], pts: [[4, 3], [8, 1], [12, 3], [16, 1]],
          aria: 'Graphique de sin(π/4 x − π/2) + 2 entre 0 et 16 secondes : max 3 en 4 et 12, min 1 en 8 et 16' }) +
        R`<p class="warn">La correction du prof écrit «&nbsp;amplitude \(= \dfrac{3 - 1}{2} = 2\)&nbsp;» et donc \(f(x) = 2\sin\left(\frac{\pi}{4}x - \frac{\pi}{2}\right) + 2\). C'est faux&nbsp;: \(\dfrac{3 - 1}{2} = 1\) (sinon le max serait 4). Son dessin, lui, est juste.</p>` },
    { n: 18, t: 'Équations trigonométriques',
      en: R`<p>Résolvez dans ℝ et représentez dans le cercle trigonométrique toutes les solutions principales :</p>` + L(R`a) \(\cos(3x) = \frac12\)
        b) \(2\sin(x) - \sqrt2 = 0\)
        c) \(\tan(3x + 3) = \tan(-3x)\)
        d) \(\sin(2x) = \sin\left(-\frac{\pi}{3}\right)\)
        e) \(-\cos\left(x + \frac{\pi}{4}\right) = \frac{\sqrt2}{2}\)
        f) \(\cos\left(x + \frac{\pi}{3}\right) = \cos(3x)\)
        g) \(3 - \cos(x) = 5\)
        h) \(-\sin(x) = \frac54\)
        i) \(-1 + \cos(x) = 0\)`),
      ind: R`Isole le sin/cos/tan, écris l'autre membre avec un angle du TVP, puis les deux familles. g et h : regarde si c'est possible.`,
      sol: R`<p><b>a)</b></p>` + L(R`\(\cos(3x) = \cos\left(\frac{\pi}{3}\right)\)
          \(3x = \frac{\pi}{3} + k2\pi\) ou \(3x = -\frac{\pi}{3} + k2\pi\)
          \(x = \frac{\pi}{9} + \frac{k2\pi}{3}\) ou \(x = -\frac{\pi}{9} + \frac{k2\pi}{3}\)
          \(\text{Sol} = \left\{\pm\frac{\pi}{9} + \frac{k2\pi}{3}\right\}\), \(k \in \mathbb{Z}\)
          Sol. principales : <span class="rep">\(\frac{\pi}{9}\) ; \(\frac{7\pi}{9}\) ; \(\frac{13\pi}{9}\)</span> et <span class="rep">\(\frac{5\pi}{9}\) ; \(\frac{11\pi}{9}\) ; \(\frac{17\pi}{9}\)</span>`) +
        solCircle([[PI / 9, 'π/9'], [5 * PI / 9, '5π/9'], [7 * PI / 9, '7π/9'], [11 * PI / 9, '11π/9'], [13 * PI / 9, '13π/9'], [17 * PI / 9, '17π/9']], 'Six solutions principales de cos 3x = 1/2') +
        R`<p><b>b)</b></p>` + L(R`\(2\sin x = \sqrt2 \Rightarrow \sin x = \frac{\sqrt2}{2}\)
          \(x = \frac{\pi}{4} + k2\pi\) ou \(x = \pi - \frac{\pi}{4} + k2\pi = \frac{3\pi}{4} + k2\pi\)
          Sol. principales : <span class="rep">\(\frac{\pi}{4}\) ; \(\frac{3\pi}{4}\)</span>`) +
        solCircle([[PI / 4, 'π/4'], [3 * PI / 4, '3π/4']], 'Solutions principales de sin x = racine de 2 sur 2') +
        R`<p><b>c)</b></p>` + L(R`CE&nbsp;: \(3x + 3 \neq \frac{\pi}{2} + k\pi \Rightarrow x \neq \frac{\frac{\pi}{2} - 3}{3} + \frac{k\pi}{3}\)
          CE&nbsp;: \(-3x \neq \frac{\pi}{2} + k\pi \Rightarrow x \neq -\frac{\pi}{6} + \frac{k\pi}{3}\)
          \(3x + 3 = -3x + k\pi\)
          \(6x = -3 + k\pi \Rightarrow x = -\frac{3}{6} + \frac{k\pi}{6}\)
          \(\text{Sol} = \left\{-\frac{3}{6} + \frac{k\pi}{6}\right\} \setminus \{\text{CE}\}\)
          \(-\frac12\) rad \(= -28{,}65^\circ\), puis \(+30^\circ\) à chaque k
          Sol. principales : <span class="rep">1,35° ; 31,35° ; 61,35° ; … ; 331,35°</span> (12 solutions, aucune n'est retirée par les CE)`) +
        R`<p><b>d)</b></p>` + L(R`\(2x = -\frac{\pi}{3} + k2\pi\) ou \(2x = \pi + \frac{\pi}{3} + k2\pi\)
          \(x = -\frac{\pi}{6} + k\pi\) ou \(x = \frac{2\pi}{3} + k\pi\)
          Sol. principales : <span class="rep">\(\frac{5\pi}{6}\) ; \(\frac{11\pi}{6}\)</span> et <span class="rep">\(\frac{2\pi}{3}\) ; \(\frac{5\pi}{3}\)</span>`) +
        solCircle([[2 * PI / 3, '2π/3'], [5 * PI / 6, '5π/6'], [5 * PI / 3, '5π/3'], [11 * PI / 6, '11π/6']], 'Solutions principales de sin 2x = sin(−π/3)') +
        R`<p><b>e)</b></p>` + L(R`\(\cos\left(x + \frac{\pi}{4}\right) = -\frac{\sqrt2}{2} = \cos\left(\frac{3\pi}{4}\right)\)
          \(x + \frac{\pi}{4} = \frac{3\pi}{4} + k2\pi\) ou \(x + \frac{\pi}{4} = -\frac{3\pi}{4} + k2\pi\)
          \(x = \frac{\pi}{2} + k2\pi\) ou \(x = -\pi + k2\pi\)
          Sol. principales : <span class="rep">\(\frac{\pi}{2}\) ; \(\pi\)</span>`) +
        solCircle([[PI / 2, 'π/2'], [PI, 'π']], 'Solutions principales de −cos(x + π/4) = racine de 2 sur 2') +
        R`<p class="warn">La correction du prof perd le signe «&nbsp;−&nbsp;» : il écrit \(\cos\left(x + \frac{\pi}{4}\right) = \cos\frac{\pi}{4}\) et trouve 0 et \(\frac{3\pi}{2}\). C'est faux : avec \(x = 0\), \(-\cos\frac{\pi}{4} = -\frac{\sqrt2}{2}\). Les bonnes solutions sont \(\frac{\pi}{2}\) et \(\pi\).</p>` +
        R`<p><b>f)</b></p>` + L(R`\(x + \frac{\pi}{3} = 3x + k2\pi\) ou \(x + \frac{\pi}{3} = -3x + k2\pi\)
          \(x = \frac{\pi}{6} + k\pi\) ou \(x = -\frac{\pi}{12} + \frac{k\pi}{2}\)
          Sol. principales : <span class="rep">\(\frac{\pi}{6}\) ; \(\frac{7\pi}{6}\)</span> et <span class="rep">\(\frac{5\pi}{12}\) ; \(\frac{11\pi}{12}\) ; \(\frac{17\pi}{12}\) ; \(\frac{23\pi}{12}\)</span>`) +
        solCircle([[PI / 6, 'π/6'], [5 * PI / 12, '5π/12'], [11 * PI / 12, '11π/12'], [7 * PI / 6, '7π/6'], [17 * PI / 12, '17π/12'], [23 * PI / 12, '23π/12']], 'Solutions principales de cos(x + π/3) = cos 3x') +
        R`<p><b>g)</b> \(-\cos x = 2 \Rightarrow \cos x = -2\)&nbsp;: <span class="rep">impossible, Sol = ∅</span></p>
          <p><b>h)</b> \(\sin x = -\frac54\)&nbsp;: <span class="rep">impossible, Sol = ∅</span></p>
          <p style="color:var(--text-secondary);">Ton prof écrit «&nbsp;Sol = {∅}&nbsp;».</p>` +
        R`<p><b>i)</b></p>` + L(R`\(\cos x = 1 \Rightarrow x = 0 + k2\pi\)
          \(\text{Sol} = \{2\pi k\}\), \(k \in \mathbb{Z}\) ; Sol. principale : <span class="rep">0</span>`) },
    { n: 19, t: 'Résoudre avec un graphique',
      en: R`<p>Résolvez graphiquement et déterminez les solutions principales :</p><p>1) \(\sin\left(2x + \frac{\pi}{4}\right) - 2 = -2\)</p>` +
        '<p style="color:var(--text-secondary);">🔍 Touche un graphique pour l\'agrandir.</p><figure class="m5-shot"><img src="m5-trigo19-g1.webp" alt="Graphique de sin(2x + π/4) − 2" loading="lazy"></figure>' +
        R`<p>2) \(2\sin\left(0{,}5x + \frac{\pi}{4}\right) = 0\)</p>` +
        '<figure class="m5-shot"><img src="m5-trigo19-g2.webp" alt="Graphique de 2 sin(0,5x + π/4)" loading="lazy"></figure>',
      ind: R`Trace la droite horizontale (y = −2, puis y = 0), lis \(x_1\) et \(x_2\) sur une période, puis ajoute \(kT\).`,
      sol: L(R`1) \(T = \frac{2\pi}{2} = \pi\) ; on lit \(x_1 = \frac{3\pi}{8}\) et \(x_2 = \frac{7\pi}{8}\)
          \(\text{Sol} = \left\{\frac{3\pi}{8} + k\pi\ ;\ \frac{7\pi}{8} + k\pi\right\}\)
          Sol. principales : <span class="rep">\(\frac{3\pi}{8}\) ; \(\frac{11\pi}{8}\) ; \(\frac{7\pi}{8}\) ; \(\frac{15\pi}{8}\)</span>`) +
        L(R`2) \(T = \frac{2\pi}{0{,}5} = 4\pi\) ; on lit \(x_1 = -\frac{\pi}{2}\) et \(x_2 = \frac{3\pi}{2}\)
          \(\text{Sol} = \left\{-\frac{\pi}{2} + k4\pi\ ;\ \frac{3\pi}{2} + k4\pi\right\}\)
          Sol. principale : <span class="rep">\(\frac{3\pi}{2}\)</span>`) }
  ];

  // Tes 2 problèmes de novembre (notes de cours), réécrits avec la notation du prof
  var NOV = [
    { n: 1, t: 'La roue dans l\'eau',
      en: R`<p>Une roue de rayon 2,2 m a son centre à 1,1 m au-dessus de l'eau. Elle fait 10 tours par minute. À \(t = 0\), le point est à 2,2 m de haut. On cherche \(f(x) = a\sin(bx + c) + d\).</p>`,
      ind: R`max = centre + rayon, min = centre − rayon. 10 tours par minute → b en rad/s. Pour c : deux angles, la correction de ton prof garde celui où le point monte.`,
      sol: L(R`max \(= 1{,}1 + 2{,}2 = 3{,}3\) m ; min \(= 1{,}1 - 2{,}2 = -1{,}1\) m (sous l'eau)
          \(d = \frac{3{,}3 + (-1{,}1)}{2} = 1{,}1\) m (le centre) ; amplitude \(= \frac{3{,}3 - (-1{,}1)}{2} = 2{,}2\) m (le rayon)
          10 tours/min \(= 20\pi\) par minute \(= \frac{\pi}{3}\) rad/s → \(b = \frac{\pi}{3}\) ; \(T = \frac{2\pi}{\pi/3} = 6\) s
          À \(t = 0\)&nbsp;: \(2{,}2 = 2{,}2\sin(c) + 1{,}1 \Rightarrow \sin c = 0{,}5\)
          \(c = \frac{\pi}{6}\) ou \(c = \frac{5\pi}{6}\) ; le point monte → \(c = \frac{\pi}{6}\)
          <span class="rep">\(f(x) = 2{,}2\sin\left(\frac{\pi}{3}x + \frac{\pi}{6}\right) + 1{,}1\)</span>
          Déphasage \(-\frac{c}{b} = -\frac{\pi/6}{\pi/3} = -0{,}5\) s → la courbe va d'une demi-seconde vers la gauche`) +
        R`<p class="warn">Ta correction de novembre écrivait \(\sin(\omega t - \varphi)\) et trouvait un décalage de \(\frac12\)&nbsp;: c'est la même courbe, écrite autrement (son \(\varphi\) a le signe opposé de notre c).</p>` },
    { n: 2, t: 'Les températures sur une journée',
      en: R`<p>Max = 18 °C, min = 3 °C, et ça se répète toutes les 24 h. Trouve le décalage vertical, l'amplitude, la période et la vitesse angulaire.</p>`,
      ind: R`d et amplitude avec le max et le min ; une journée = une période.`,
      sol: L(R`\(d = \frac{18 + 3}{2} = 10{,}5\) °C ; amplitude \(= \frac{18 - 3}{2} = 7{,}5\) °C
          \(T = 24\) h ; \(b = \frac{2\pi}{24} = \frac{\pi}{12}\)`) +
        '<p>Pour c, il faut l\'heure du max dans l\'énoncé.</p>' }
  ];

  sections.exercices = '<div id="exercices" class="section m5">' +
    '<h2 style="font-size:30px; font-weight:800; color:var(--color-nav); margin-bottom:.4rem;">✏️ Exercices</h2>' +
    '<p style="color:var(--text-secondary); margin-bottom:1.2rem;">Cherche d\'abord seul, puis ouvre l\'indice ou la solution.</p>' +
    '<div class="gen-panel">' +
      '<div class="gen-head"><h3>🎲 Exercices sans fin</h3><button type="button" class="gen-new" onclick="genNew()">🔄 Nouvel exercice</button></div>' +
      '<p class="gen-sub">Des exercices avec d\'autres nombres à chaque fois, et la correction pas à pas. Choisis un type ou laisse en aléatoire.</p>' +
      '<div id="gen-chips" class="gen-chips"></div>' +
      '<div id="gen-output"></div>' +
    '</div>' +
    '<h3 class="m5-h3">📄 Trigono : la feuille «&nbsp;Révisions de décembre&nbsp;» (UAA5)</h3>' +
    '<p style="color:var(--text-secondary);">Énoncés de ta feuille, solutions de ton prof. Ses 4 erreurs (exos 5, 15, 17, 18 e) sont corrigées et signalées.</p>' +
    '<p class="m5-tip">⚠️ La correction de ton prof est numérotée autrement (feuille de 2021)&nbsp;: <strong>ses exos 12 à 17 = tes exos 14 à 19</strong>. Tes exos 12 et 13 n\'y sont pas. Ici, les numéros sont ceux de TA feuille.</p>' +
    exList('t', TEX) +
    '<h3 class="m5-h3">〰️ Tes 2 problèmes de novembre</h3>' +
    exList('n', NOV) +
    '<h3 class="m5-h3">📄 Suites : la feuille «&nbsp;Révisions de décembre&nbsp;» (21 exos)</h3>' +
    '<p style="color:var(--text-secondary);">Énoncés de ta feuille, solutions écrites comme ton prof : la ligne de formule d\'abord, puis le calcul.</p>' +
    exList('s', EX) +
  '</div>';

  /* ════════════════ ERREURS FRÉQUENTES ════════════════ */
  function trap(bad, good) {
    return '<div class="m5-trap"><p class="m5-bad">❌ ' + bad + '</p><p class="m5-good">✅ ' + good + '</p></div>';
  }
  sections.erreurs = '<div id="erreurs" class="section m5">' +
    '<h2 style="font-size:30px; font-weight:800; color:var(--color-nav); margin-bottom:1rem;">⚠️ Erreurs fréquentes</h2>' +
    '<h3 class="m5-h3">〰️ Trigonométrie</h3>' +
    '<div class="m5-traps">' +
      trap('Mesurer T d\'un max à un min.', 'T se mesure d\'un max au max suivant. Max → min = T/2 (exo 15, f₂ : T = 4π).') +
      trap('Amplitude = max − min.', R`Amplitude \(= \dfrac{\max - \min}{2}\) (exo 17&nbsp;: \(\frac{3-1}{2} = 1\)).`) +
      trap('Déphasage = c.', R`Déphasage \(= -\dfrac{c}{b}\) ; c, c'est la phase à l'origine.`) +
      trap(R`\(c > 0\) → la courbe va à droite.`, R`\(c > 0\) → déphasage négatif → vers la <strong>gauche</strong>.`) +
      trap('Oublier la 2e famille de solutions.', R`sin&nbsp;: \(B\) et \(\pi - B\) · cos&nbsp;: \(B\) et \(-B\)`) +
      trap(R`\(3x = \frac{\pi}{3} + k2\pi \Rightarrow x = \frac{\pi}{9} + k2\pi\)`, R`On divise aussi le \(k2\pi\)&nbsp;: \(x = \frac{\pi}{9} + \frac{k2\pi}{3}\)`) +
      trap(R`Perdre le «&nbsp;−&nbsp;»&nbsp;: \(-\cos(\ldots) = \frac{\sqrt2}{2}\)`, R`\(\cos(\ldots) = -\frac{\sqrt2}{2} = \cos\frac{3\pi}{4}\) (exo 18 e).`) +
      trap('Solutions principales négatives.', R`Les solutions principales sont dans \([0\,;2\pi[\)&nbsp;: on ajoute \(2\pi\)`) +
      trap('tan : oublier les CE.', R`D'abord \(A \neq \frac{\pi}{2} + k\pi\), puis on retire ces valeurs.`) +
      trap(R`\(\cos x = -2\) → chercher un angle.`, 'sin et cos restent entre −1 et 1 : impossible, Sol = ∅.') +
      trap('Arc et secteur avec α en radians.', 'Les formules du prof utilisent α en degrés (180°, 360°).') +
      trap('Calculatrice en degrés pour des radians.', 'Vérifie le mode (RAD ou DEG) avant de calculer.') +
    '</div>' +
    '<h3 class="m5-h3">🔢 Suites</h3>' +
    '<div class="m5-traps">' +
      trap(R`«&nbsp;Après 30 ans&nbsp;» → \(u_{30}\)`, R`\(u_{31}\)&nbsp;: \(u_1\) = au départ (exos 19, 21).`) +
      trap(R`\(q = \sqrt{4} = 2\)`, R`Racine paire&nbsp;: \(q = \pm 2\), deux réponses (exo 11).`) +
      trap(R`Garder \(n = -3\).`, 'Un nombre de termes est un entier positif : n négatif → à rejeter (exos 8c, 8d).') +
      trap(R`+10 % → \(q = 0{,}1\)`, R`\(q = 1 + \dfrac{10}{100} = 1{,}1\) (exo 19).`) +
      trap(R`−2 % → \(q = -0{,}02\)`, R`\(q = 1 - \dfrac{2}{100} = 0{,}98\) (exo 21).`) +
      trap(R`\(S = -1-3-5\ldots\) avec \(u_1 = 1\)`, R`Que des moins&nbsp;: \(u_1 = -1\) et \(r = -2\) (exo 6).`) +
      trap(R`\(u_6\) donné → \(u_n = u_1 + (n-1)\cdot r\)`, R`\(u_n = u_6 + (n-6)\cdot r\) (exo 8b).`) +
      trap(R`Arrondir \(q = \sqrt[7]{256}\) à 2,21 avant de continuer.`, 'Garde q exact dans la calculatrice (exo 12).') +
      trap('«&nbsp;JUSTIFIEZ&nbsp;» → répondre «&nbsp;oui&nbsp;».', 'Montre 3 calculs : 3 différences ou 3 quotients (exo 1a).') +
    '</div>' +
  '</div>';

  /* ════════════════ QUIZ ════════════════ */
  var questions = [
    // -- Angles et cercle trigonométrique --
    { q: '180° = ?', opts: [R`\(\pi\) rad`, R`\(2\pi\) rad`, R`\(\dfrac{\pi}{2}\) rad`, '360 rad'], ans: 0, chapter: 'angles', difficulty: 'facile', exp: R`\(180^\circ = \pi\) rad, donc \(\times\dfrac{\pi}{180^\circ}\) pour passer en radians.` },
    { q: '45° en radians :', opts: [R`\(\dfrac{\pi}{4}\)`, R`\(\dfrac{\pi}{2}\)`, R`\(\dfrac{\pi}{3}\)`, R`\(4\pi\)`], ans: 0, chapter: 'angles', difficulty: 'facile', exp: R`\(45\cdot\dfrac{\pi}{180} = \dfrac{\pi}{4}\)` },
    { q: 'Mesure principale de −560° :', opts: [R`\(\dfrac{8\pi}{9}\)`, R`\(-\dfrac{8\pi}{9}\)`, R`\(\dfrac{10\pi}{9}\)`, R`\(\dfrac{28\pi}{9}\)`], ans: 0, chapter: 'angles', difficulty: 'intermediaire', exp: R`\(-560^\circ + 720^\circ = 160^\circ = \dfrac{8\pi}{9}\), dans \([0\,;2\pi[\).` },
    { q: "Longueur d'arc (α en degrés) :", opts: [R`\(l = \dfrac{\pi\cdot\alpha\cdot r}{180^\circ}\)`, R`\(l = \dfrac{\pi\cdot r^2\cdot\alpha}{360^\circ}\)`, R`\(l = \dfrac{\alpha\cdot r}{360^\circ}\)`, R`\(l = 2\pi r\cdot\alpha\)`], ans: 0, chapter: 'angles', difficulty: 'facile', exp: R`La formule avec \(r^2\) et 360° est l'aire du secteur.` },
    { q: 'Cercle de rayon 2 cm, angle de 60° : aire du secteur ?', opts: [R`\(\dfrac{2\pi}{3}\) cm²`, R`\(\dfrac{4\pi}{3}\) cm²`, R`\(\dfrac{\pi}{3}\) cm²`, R`\(2\pi\) cm²`], ans: 0, chapter: 'angles', difficulty: 'intermediaire', exp: R`\(\dfrac{\pi\cdot 2^2\cdot 60}{360} = \dfrac{4\pi}{6} = \dfrac{2\pi}{3}\)` },
    { q: R`\(\sin 150^\circ\) = ?`, opts: [R`\(\dfrac12\)`, R`\(-\dfrac12\)`, R`\(\dfrac{\sqrt3}{2}\)`, R`\(-\dfrac{\sqrt3}{2}\)`], ans: 0, chapter: 'angles', difficulty: 'intermediaire', exp: R`\(\sin(180^\circ - 30^\circ) = \sin 30^\circ = \dfrac12\)` },
    { q: R`\(\cos 240^\circ\) = ?`, opts: [R`\(-\dfrac12\)`, R`\(\dfrac12\)`, R`\(-\dfrac{\sqrt3}{2}\)`, R`\(\dfrac{\sqrt3}{2}\)`], ans: 0, chapter: 'angles', difficulty: 'intermediaire', exp: R`\(\cos(180^\circ + 60^\circ) = -\cos 60^\circ = -\dfrac12\)` },
    { q: R`\(\tan\left(\dfrac{5\pi}{3}\right)\) = ?`, opts: [R`\(-\sqrt3\)`, R`\(\sqrt3\)`, R`\(-\dfrac{\sqrt3}{3}\)`, R`\(\dfrac{\sqrt3}{3}\)`], ans: 0, chapter: 'angles', difficulty: 'difficile', exp: R`\(\tan\left(-\dfrac{\pi}{3}\right) = -\tan\dfrac{\pi}{3} = -\sqrt3\)` },
    { q: "L'angle supplémentaire de α :", opts: [R`\(\pi - \alpha\)`, R`\(\pi + \alpha\)`, R`\(-\alpha\)`, R`\(\dfrac{\pi}{2} - \alpha\)`], ans: 0, chapter: 'angles', difficulty: 'facile', exp: R`\(\pi + \alpha\) = anti-supplémentaire ; \(-\alpha\) = opposé ; \(\dfrac{\pi}{2} - \alpha\) = complémentaire.` },
    { q: 'Dans le 3ᵉ quadrant (ex. 240°), quel nombre est positif ?', opts: ['tan', 'sin', 'cos', 'aucun'], ans: 0, chapter: 'angles', difficulty: 'intermediaire', exp: 'cos et sin sont négatifs, donc tan = sin/cos est positif (exo 10).' },
    // -- La sinusoïde --
    { q: R`\(f(x) = 0{,}5\sin(2x + \pi) + 3\)&nbsp;: période ?`, opts: [R`\(\pi\)`, R`\(2\pi\)`, R`\(\dfrac{\pi}{2}\)`, R`\(4\pi\)`], ans: 0, chapter: 'sinus', difficulty: 'facile', exp: R`\(T = \dfrac{2\pi}{b} = \dfrac{2\pi}{2} = \pi\)` },
    { q: R`\(f(x) = 0{,}5\sin(2x + \pi) + 3\)&nbsp;: déphasage ?`, opts: [R`\(-\dfrac{\pi}{2}\)`, R`\(\dfrac{\pi}{2}\)`, R`\(\pi\)`, R`\(-\pi\)`], ans: 0, chapter: 'sinus', difficulty: 'intermediaire', exp: R`\(-\dfrac{c}{b} = -\dfrac{\pi}{2}\)&nbsp;: la courbe va vers la gauche.` },
    { q: R`\(f(x) = 0{,}5\sin(2x + \pi) + 3\)&nbsp;: phase à l'origine ?`, opts: [R`\(\pi\)`, R`\(-\dfrac{\pi}{2}\)`, '2', '3'], ans: 0, chapter: 'sinus', difficulty: 'intermediaire', exp: R`La phase à l'origine, c'est \(c = \pi\) (le nombre ajouté dans la parenthèse).` },
    { q: R`\(f(x) = \sin(4x) + 1\)&nbsp;: fréquence ?`, opts: [R`\(\dfrac{2}{\pi}\) Hz`, R`\(\dfrac{\pi}{2}\) Hz`, '4 Hz', R`\(\dfrac14\) Hz`], ans: 0, chapter: 'sinus', difficulty: 'difficile', exp: R`\(T = \dfrac{\pi}{2}\), donc \(f = \dfrac1T = \dfrac{2}{\pi}\) Hz.` },
    { q: R`\(f(x) = 3\sin(0{,}5x) - 2\)&nbsp;: vitesse angulaire ?`, opts: ['0,5 rad/s', '3 rad/s', '−2 rad/s', R`\(4\pi\) rad/s`], ans: 0, chapter: 'sinus', difficulty: 'facile', exp: R`La vitesse angulaire, c'est \(b = 0{,}5\) rad/s. \(4\pi\), c'est la période.` },
    { q: 'Un graphique va de min = 1 à max = 3 : amplitude ?', opts: ['1', '2', '3', '4'], ans: 0, chapter: 'sinus', difficulty: 'intermediaire', exp: R`\(\dfrac{3 - 1}{2} = 1\) (exo 17).` },
    { q: 'Un graphique va de min = 1 à max = 3 : décalage vertical ?', opts: ['2', '1', '3', '4'], ans: 0, chapter: 'sinus', difficulty: 'facile', exp: R`\(d = \dfrac{3 + 1}{2} = 2\)&nbsp;: la position moyenne.` },
    { q: R`Si \(c > 0\), la courbe est décalée :`, opts: ['vers la gauche', 'vers la droite', 'vers le haut', 'vers le bas'], ans: 0, chapter: 'sinus', difficulty: 'intermediaire', exp: R`Le déphasage \(-\dfrac{c}{b}\) est alors négatif → vers la gauche.` },
    { q: 'Les 4 manipulations, dans l\'ordre :', opts: ['compression horizontale (b) → T.H (−c/b) → étirement vertical (a) → T.V (d)', 'T.V (d) → T.H (−c/b) → compression (b) → étirement (a)', 'étirement (a) → compression (b) → T.V (d) → T.H (−c/b)', 'T.H (−c/b) → T.V (d) → compression (b) → étirement (a)'], ans: 0, chapter: 'sinus', difficulty: 'difficile', exp: "C'est l'ordre de ton prof (exo 16)." },
    // -- Équations --
    { q: R`\(\sin A = \sin B \iff\)`, opts: [R`\(A = B + k2\pi\) ou \(A = \pi - B + k2\pi\)`, R`\(A = \pm B + k2\pi\)`, R`\(A = B + k\pi\)`, R`\(A = \pi + B + k2\pi\)`], ans: 0, chapter: 'equations', difficulty: 'facile', exp: R`Pour cos, c'est \(\pm B\) ; pour tan, \(B + k\pi\).` },
    { q: R`\(\cos A = \cos B \iff\)`, opts: [R`\(A = B + k2\pi\) ou \(A = -B + k2\pi\)`, R`\(A = B + k2\pi\) ou \(A = \pi - B + k2\pi\)`, R`\(A = B + k\pi\)`, R`\(A = \dfrac{\pi}{2} - B\)`], ans: 0, chapter: 'equations', difficulty: 'facile', exp: R`Le cos ne change pas avec l'opposé&nbsp;: \(\cos(-B) = \cos B\).` },
    { q: R`\(\cos(3x) = \dfrac12\)&nbsp;:`, opts: [R`\(x = \pm\dfrac{\pi}{9} + \dfrac{k2\pi}{3}\)`, R`\(x = \pm\dfrac{\pi}{3} + k2\pi\)`, R`\(x = \pm\dfrac{\pi}{9} + k2\pi\)`, R`\(x = \dfrac{\pi}{9} + k\pi\)`], ans: 0, chapter: 'equations', difficulty: 'difficile', exp: R`\(3x = \pm\dfrac{\pi}{3} + k2\pi\), puis on divise tout par 3, le \(k2\pi\) aussi.` },
    { q: R`\(3 - \cos x = 5\)&nbsp;:`, opts: ['impossible', R`\(x = \pi\)`, R`\(x = 0\)`, R`\(x = \dfrac{\pi}{2}\)`], ans: 0, chapter: 'equations', difficulty: 'intermediaire', exp: R`\(\cos x = -2\)&nbsp;: un cos reste entre −1 et 1. Sol = ∅.` },
    { q: 'Les solutions principales sont dans :', opts: [R`\([0\,;2\pi[\)`, R`\([-\pi\,;\pi]\)`, R`\([0\,;\pi]\)`, 'ℝ'], ans: 0, chapter: 'equations', difficulty: 'facile', exp: 'Comme la mesure principale : un tour, de 0 à 2π.' },
    { q: R`\(\sin x = \dfrac{\sqrt2}{2}\)&nbsp;: solutions principales ?`, opts: [R`\(\dfrac{\pi}{4}\) et \(\dfrac{3\pi}{4}\)`, R`\(\dfrac{\pi}{4}\) et \(\dfrac{7\pi}{4}\)`, R`\(\dfrac{\pi}{4}\) seulement`, R`\(\dfrac{\pi}{4}\) et \(\dfrac{5\pi}{4}\)`], ans: 0, chapter: 'equations', difficulty: 'intermediaire', exp: R`\(\dfrac{\pi}{4}\) et \(\pi - \dfrac{\pi}{4} = \dfrac{3\pi}{4}\) (exo 18 b).` },
    // -- Suites (demande 601 : vraies phrases + explication pas à pas) --
    { q: R`Voici le début d'une suite&nbsp;: \(2 ;\ 6 ;\ 18 ;\ 54 ;\ \ldots\) De quel type est-elle&nbsp;?<br><span style='font-weight:400;font-size:.9em'>(+ toujours le même nombre = arithmétique ; × toujours le même nombre = géométrique)</span>`, opts: [R`arithmétique, r = 4`, R`géométrique, q = 3`, R`ni l'une ni l'autre`, R`géométrique, q = 4`], ans: 1, chapter: 'suites', difficulty: 'facile', exp: R`On divise chaque nombre par celui d'avant&nbsp;: \(6\div2=3\), \(18\div6=3\), \(54\div18=3\). C'est toujours 3, donc géométrique avec \(q=3\).` },
    { q: R`Voici le début d'une suite&nbsp;: \(7 ;\ 4 ;\ 1 ;\ -2 ;\ \ldots\) De quel type est-elle&nbsp;?<br><span style='font-weight:400;font-size:.9em'>(+ toujours le même nombre = arithmétique ; × toujours le même nombre = géométrique)</span>`, opts: [R`arithmétique, r = −3`, R`arithmétique, r = 3`, R`géométrique, q = −3`, R`ni l'une ni l'autre`], ans: 0, chapter: 'suites', difficulty: 'facile', exp: R`On fait «&nbsp;un nombre moins celui d'avant&nbsp;»&nbsp;: \(4-7=-3\), \(1-4=-3\), \(-2-1=-3\). C'est toujours −3, donc arithmétique avec \(r=-3\) (négatif, car la suite descend).` },
    { q: R`Un prix augmente de 5 % chaque année. Par quel nombre \(q\) multiplie-t-on le prix chaque année&nbsp;?`, opts: [R`0,05`, R`1,05`, R`5`, R`1,5`], ans: 1, chapter: 'suites', difficulty: 'facile', exp: R`Formule&nbsp;: \(q=1+\dfrac{\text{pourcentage}}{100}\). Ici \(q=1+\dfrac{5}{100}=1{,}05\). On garde tout le prix (le 1) et on ajoute 5 %. 0,05, c'est seulement l'augmentation.` },
    { q: R`Une voiture perd 20 % de sa valeur chaque année. Par quel nombre \(q\) multiplie-t-on sa valeur chaque année&nbsp;?`, opts: [R`0,8`, R`−0,2`, R`1,2`, R`0,2`], ans: 0, chapter: 'suites', difficulty: 'intermediaire', exp: R`Formule&nbsp;: \(q=1-\dfrac{\text{pourcentage}}{100}\). Ici \(q=1-\dfrac{20}{100}=0{,}8\)&nbsp;: elle garde 80 % de sa valeur.` },
    { q: R`Dans un problème, \(u_1\) est la valeur au départ. Quel terme donne la valeur après 10 ans&nbsp;?`, opts: [R`\(u_{10}\)`, R`\(u_{11}\)`, R`\(u_{9}\)`, R`\(u_{12}\)`], ans: 1, chapter: 'suites', difficulty: 'intermediaire', exp: R`Au départ&nbsp;: \(u_1\). Après 1 an&nbsp;: \(u_2\). Après 2 ans&nbsp;: \(u_3\). On ajoute toujours 1, donc après 10 ans&nbsp;: \(u_{11}\).` },
    { q: R`En cherchant la raison, tu arrives à \(q^2=9\). Que vaut \(q\)&nbsp;?`, opts: [R`\(3\)`, R`\(3\) ou \(-3\)`, R`\(4{,}5\)`, R`\(4{,}5\) ou \(-4{,}5\)`], ans: 1, chapter: 'suites', difficulty: 'intermediaire', exp: R`Quels nombres au carré donnent 9&nbsp;? \(3\cdot3=9\) et \((-3)\cdot(-3)=9\). Il faut garder les deux&nbsp;: \(q=\pm3\).` },
    { q: R`Tu cherches le nombre de termes \(n\). Ton équation du 2nd degré donne \(n=18\) ou \(n=-3\). Quelle est la réponse&nbsp;?`, opts: [R`n = 18`, R`n = −3`, R`les deux`, R`aucun des deux`], ans: 0, chapter: 'suites', difficulty: 'facile', exp: R`\(n\) compte des termes (le 1er, le 2e, le 3e…), il ne peut pas être négatif. On rejette −3&nbsp;: \(n=18\).` },
    { q: R`Quelle formule calcule la somme des \(n\) premiers termes d'une suite <b>arithmétique</b>&nbsp;?`, opts: [R`\(S_n=n\cdot\dfrac{u_1+u_n}{2}\)`, R`\(S_n=u_1\cdot\dfrac{1-q^{\,n}}{1-q}\)`, R`\(S_n=u_1+(n-1)\cdot r\)`, R`\(S_n=n\cdot(u_1+u_n)\)`], ans: 0, chapter: 'suites', difficulty: 'facile', exp: R`Somme arithmétique = nombre de termes × (premier + dernier) ÷ 2. La formule avec \(q\), c'est la somme géométrique. Et \(u_1+(n-1)\cdot r\) donne un seul terme, pas une somme.` },
    { q: R`Quelle formule calcule la somme des \(n\) premiers termes d'une suite <b>géométrique</b>&nbsp;?`, opts: [R`\(S_n=n\cdot\dfrac{u_1+u_n}{2}\)`, R`\(S_n=u_1\cdot\dfrac{1-q^{\,n}}{1-q}\)`, R`\(S_n=u_1\cdot q^{\,n-1}\)`, R`\(S_n=u_1\cdot\dfrac{1-q^{\,n-1}}{1-q}\)`], ans: 1, chapter: 'suites', difficulty: 'facile', exp: R`En géométrique, il y a toujours \(q\)&nbsp;: \(S_n=u_1\cdot\dfrac{1-q^{\,n}}{1-q}\), avec \(q^{\,n}\) (et pas \(q^{\,n-1}\)). Attention&nbsp;: \(u_1\cdot q^{\,n-1}\) donne un seul terme, pas la somme.` },
    { q: R`Suite géométrique&nbsp;: quelle formule donne le terme \(u_n\) quand on connaît \(u_1\) et \(q\)&nbsp;?`, opts: [R`\(u_n=u_1\cdot q^{\,n}\)`, R`\(u_n=u_1\cdot q^{\,n-1}\)`, R`\(u_n=u_1+(n-1)\cdot q\)`, R`\(u_n=u_1\cdot q\cdot(n-1)\)`], ans: 1, chapter: 'suites', difficulty: 'facile', exp: R`Pour aller de \(u_1\) à \(u_n\), on multiplie \(n-1\) fois par \(q\). Exemple&nbsp;: de \(u_1\) à \(u_3\), on multiplie 2 fois, donc \(u_3=u_1\cdot q^{2}\).` },
    { q: R`Sur un graphique, les points d'une suite sont alignés (sur une droite). Quel type de suite est-ce&nbsp;?`, opts: [R`arithmétique`, R`géométrique`, R`ni l'une ni l'autre`, R`les deux`], ans: 0, chapter: 'suites', difficulty: 'facile', exp: R`Dans une suite arithmétique, on ajoute toujours \(r\)&nbsp;: on monte (ou on descend) toujours de la même hauteur, donc les points forment une droite (suites B et E de l'exo 15).` },
    { q: R`Suite géométrique avec \(u_1\) positif et \(q\) entre 0 et 1 (par exemple \(u_1=100\) et \(q=0{,}5\)). Comment est la suite&nbsp;?`, opts: [R`croissante`, R`décroissante`, R`constante`, R`on ne peut pas savoir`], ans: 1, chapter: 'suites', difficulty: 'intermediaire', exp: R`On multiplie par un nombre plus petit que 1&nbsp;: 100 → 50 → 25 → 12,5… Les nombres diminuent, donc la suite est décroissante (suite C de l'exo 15).` },
    { q: R`Suite géométrique avec \(u_1\) négatif et \(q\) entre 0 et 1 (par exemple \(u_1=-100\) et \(q=0{,}5\)). Comment est la suite&nbsp;?`, opts: [R`croissante`, R`décroissante`, R`constante`, R`on ne peut pas savoir`], ans: 0, chapter: 'suites', difficulty: 'difficile', exp: R`−100 → −50 → −25 → −12,5… On remonte vers 0&nbsp;: les nombres augmentent, donc la suite est croissante (suite D de l'exo 15).` },
    { q: R`Suite arithmétique&nbsp;: \(u_2=4\) et \(u_{20}=76\). Que vaut la raison \(r\)&nbsp;?`, opts: [R`4`, R`3,8`, R`72`, R`18`], ans: 0, chapter: 'suites', difficulty: 'intermediaire', exp: R`Formule&nbsp;: \(r=\dfrac{u_n-u_p}{n-p}\). Ici \(r=\dfrac{76-4}{20-2}=\dfrac{72}{18}=4\). (De \(u_2\) à \(u_{20}\), il y a 18 pas, pas 19.)` },
    { q: R`Suite arithmétique&nbsp;: \(u_1=3\) et \(r=2\). Que vaut \(u_{20}\)&nbsp;?`, opts: [R`43`, R`41`, R`40`, R`39`], ans: 1, chapter: 'suites', difficulty: 'facile', exp: R`Formule&nbsp;: \(u_n=u_1+(n-1)\cdot r\). Ici \(u_{20}=3+(20-1)\cdot2=3+38=41\). Le piège&nbsp;: faire \(20\cdot2\).` },
    { q: R`Suite géométrique&nbsp;: \(u_1=1\) et \(q=2\). Que vaut \(u_8\)&nbsp;?`, opts: [R`256`, R`128`, R`16`, R`14`], ans: 1, chapter: 'suites', difficulty: 'intermediaire', exp: R`Formule&nbsp;: \(u_n=u_1\cdot q^{\,n-1}\). Ici \(u_8=1\cdot2^{8-1}=2^{7}=128\). Le piège&nbsp;: \(2^{8}=256\).` },
    { q: R`Pour trouver \(n\), tu dois résoudre \(3^{\,n-1}=2187\). Que vaut \(n\)&nbsp;?`, opts: [R`7`, R`8`, R`9`, R`6`], ans: 1, chapter: 'suites', difficulty: 'intermediaire', exp: R`On écrit 2187 comme une puissance de 3&nbsp;: \(3^1=3\), \(3^2=9\), \(3^3=27\), \(3^4=81\), \(3^5=243\), \(3^6=729\), \(3^7=2187\). Donc \(n-1=7\) et \(n=8\).` },
    { q: R`Suite arithmétique&nbsp;: tu connais \(u_6\) et \(r\), mais pas \(u_1\). Quelle formule prends-tu pour trouver un autre terme \(u_n\)&nbsp;?`, opts: [R`\(u_n=u_1+(n-1)\cdot r\)`, R`\(u_n=u_6+(n-6)\cdot r\)`, R`\(u_n=u_6+(n-1)\cdot r\)`, R`\(u_n=u_1+(n-6)\cdot r\)`], ans: 1, chapter: 'suites', difficulty: 'intermediaire', exp: R`Formule&nbsp;: \(u_n=u_p+(n-p)\cdot r\). On part du terme qu'on connaît, donc \(p=6\)&nbsp;: \(u_n=u_6+(n-6)\cdot r\).` },
    { q: R`Dans un problème, on te demande le «&nbsp;total&nbsp;» (par exemple tout ce qui a été vendu en 12 mois). Que dois-tu calculer&nbsp;?`, opts: [R`un terme \(u_n\)`, R`une somme \(S_n\)`, R`la raison`, R`le premier terme \(u_1\)`], ans: 1, chapter: 'suites', difficulty: 'facile', exp: R`«&nbsp;Total&nbsp;» veut dire qu'on additionne tous les mois&nbsp;: c'est une somme. Pour 12 mois&nbsp;: \(S_{12}\) (exo 16).` },
    { q: R`Suite arithmétique&nbsp;: \(u_3=25\) et \(r=-2\). Que vaut \(u_1\)&nbsp;?`, opts: [R`21`, R`29`, R`27`, R`23`], ans: 1, chapter: 'suites', difficulty: 'intermediaire', exp: R`Pour reculer d'un terme, on enlève \(r\)&nbsp;: \(u_2=25-(-2)=27\), puis \(u_1=27-(-2)=29\). Avec la formule&nbsp;: \(u_1=u_3+(1-3)\cdot(-2)=25+4=29\).` }
  ];

  /* ════════════════ FLASHCARDS ════════════════ */
  var flashcards = [
    { front: 'Degrés → radians ?', back: R`$$\alpha_{rad} = \alpha^\circ\cdot\dfrac{\pi}{180^\circ}$$ 180° = π rad.`, chapter: 'angles' },
    { front: 'Mesure principale ?', back: R`L'angle ramené dans \([0\,;2\pi[\)&nbsp;: on ajoute ou on retire des tours (2π = 360°).`, chapter: 'angles' },
    { front: "Longueur d'arc ?", back: R`$$l = \dfrac{\pi\cdot\alpha\cdot r}{180^\circ}$$ (α en degrés)`, chapter: 'angles' },
    { front: 'Aire du secteur ?', back: R`$$A = \dfrac{\pi\cdot r^2\cdot\alpha}{360^\circ}$$ (α en degrés)`, chapter: 'angles' },
    { front: 'sin et cos de 30°, 45°, 60° ?', back: R`30°&nbsp;: \(\cos = \frac{\sqrt3}{2}\), \(\sin = \frac12\) · 45°&nbsp;: \(\frac{\sqrt2}{2}\) et \(\frac{\sqrt2}{2}\) · 60°&nbsp;: \(\cos = \frac12\), \(\sin = \frac{\sqrt3}{2}\)`, chapter: 'angles' },
    { front: 'tan de 30°, 45°, 60°, 90° ?', back: R`\(\frac{\sqrt3}{3}\) · 1 · \(\sqrt3\) · n'existe pas`, chapter: 'angles' },
    { front: 'Angles opposés ?', back: R`\(-\alpha\)&nbsp;: \(\sin(-\alpha) = -\sin\alpha\) ; \(\cos(-\alpha) = \cos\alpha\) ; \(\tan(-\alpha) = -\tan\alpha\)`, chapter: 'angles' },
    { front: 'Angles supplémentaires ?', back: R`\(\pi - \alpha\)&nbsp;: même sin ; cos et tan changent de signe.`, chapter: 'angles' },
    { front: 'Angles anti-supplémentaires ?', back: R`\(\pi + \alpha\)&nbsp;: sin et cos changent de signe ; même tan.`, chapter: 'angles' },
    { front: 'Angles complémentaires ?', back: R`\(\frac{\pi}{2} - \alpha\)&nbsp;: le sin devient le cos et le cos devient le sin.`, chapter: 'angles' },
    { front: 'Signes dans les 4 quadrants ?', back: 'I : tout + · II : sin + · III : tan + · IV : cos +', chapter: 'angles' },
    { front: 'La forme de la sinusoïde (ton prof) ?', back: R`$$f(x) = a\cdot\sin(bx + c) + d$$`, chapter: 'sinus' },
    { front: 'Amplitude ?', back: R`\(|a|\). Sur un graphique&nbsp;: \(\dfrac{\max - \min}{2}\).`, chapter: 'sinus' },
    { front: 'Période et fréquence ?', back: R`$$T = \dfrac{2\pi}{b} \qquad f = \dfrac1T$$ T en s, f en Hz.`, chapter: 'sinus' },
    { front: "Vitesse angulaire et phase à l'origine ?", back: R`Vitesse angulaire = \(b\) (rad/s) · phase à l'origine = \(c\) (rad).`, chapter: 'sinus' },
    { front: 'Décalage vertical ?', back: R`\(d\). Sur un graphique&nbsp;: \(\dfrac{\max + \min}{2}\) (la position moyenne).`, chapter: 'sinus' },
    { front: 'Déphasage ?', back: R`$$-\dfrac{c}{b}$$ \(c > 0\) → vers la gauche ; \(c < 0\) → vers la droite.`, chapter: 'sinus' },
    { front: 'Les 4 manipulations ?', back: R`1) compression horizontale de rapport \(b\) · 2) T.H de \(-\frac{c}{b}\) · 3) étirement vertical de rapport \(a\) · 4) T.V de \(d\)`, chapter: 'sinus' },
    { front: R`\(\sin A = \sin B\) ⇔ ?`, back: R`\(A = B + k2\pi\) ou \(A = \pi - B + k2\pi\)`, chapter: 'equations' },
    { front: R`\(\cos A = \cos B\) ⇔ ?`, back: R`\(A = B + k2\pi\) ou \(A = -B + k2\pi\)`, chapter: 'equations' },
    { front: R`\(\tan A = \tan B\) ⇔ ?`, back: R`\(A = B + k\pi\), avec d'abord les CE&nbsp;: \(A \neq \frac{\pi}{2} + k\pi\).`, chapter: 'equations' },
    { front: 'Solutions principales ?', back: R`Les solutions dans \([0\,;2\pi[\) (on donne à k les valeurs 0, 1, 2…).`, chapter: 'equations' },
    { front: 'Quand une équation est-elle impossible ?', back: 'Quand sin ou cos devrait valoir plus que 1 ou moins que −1. Sol = ∅.', chapter: 'equations' },
    { front: 'Reconnaître une suite arithmétique ?', back: R`$$u_n - u_{n-1} = r$$ r constant : 3 différences égales.`, chapter: 'suites' },
    { front: 'Reconnaître une suite géométrique ?', back: R`$$\dfrac{u_n}{u_{n-1}} = q$$ q constant : 3 quotients égaux.`, chapter: 'suites' },
    { front: 'Terme général arithmétique ?', back: R`$$u_n = u_1 + (n-1)\cdot r$$`, chapter: 'suites' },
    { front: 'Terme général géométrique ?', back: R`$$u_n = u_1\cdot q^{\,n-1}$$`, chapter: 'suites' },
    { front: R`Depuis \(u_p\) (arithmétique) ?`, back: R`$$u_n = u_p + (n-p)\cdot r$$`, chapter: 'suites' },
    { front: R`Depuis \(u_p\) (géométrique) ?`, back: R`$$u_n = u_p\cdot q^{\,n-p}$$`, chapter: 'suites' },
    { front: 'Trouver r avec deux termes ?', back: R`$$r = \dfrac{u_n - u_p}{n - p}$$`, chapter: 'suites' },
    { front: 'Trouver q avec deux termes ?', back: R`$$q = \sqrt[n-p]{\dfrac{u_n}{u_p}}$$ Racine paire → ±.`, chapter: 'suites' },
    { front: 'Somme arithmétique ?', back: R`$$S_n = n\cdot\dfrac{u_1 + u_n}{2}$$`, chapter: 'suites' },
    { front: 'Somme géométrique ?', back: R`$$S_n = u_1\cdot\dfrac{1 - q^{\,n}}{1 - q}$$`, chapter: 'suites' },
    { front: 'Fonction associée : arithmétique / géométrique ?', back: R`Arithmétique : <strong>une droite</strong>. Géométrique&nbsp;: \(f(x) = u_1\cdot q^{\,x-1}\).`, chapter: 'suites' },
    { front: '+10 % par an → q = ?', back: R`$$q = 1 + \dfrac{10}{100} = 1{,}1$$`, chapter: 'suites' },
    { front: '−2 % par an → q = ?', back: R`$$q = 1 - \dfrac{2}{100} = 0{,}98$$`, chapter: 'suites' },
    { front: '«&nbsp;Après 30 ans&nbsp;» → quel terme ?', back: R`\(u_{31}\)&nbsp;: \(u_1\) = au départ.`, chapter: 'suites' },
    { front: R`\(0 < q < 1\)&nbsp;: croissante ou décroissante ?`, back: R`\(u_1 > 0\) → <strong>décroissante</strong> ; \(u_1 < 0\) → <strong>croissante</strong>.`, chapter: 'suites' },
    { front: 'Tu trouves un n négatif ?', back: 'À <strong>rejeter</strong> : un nombre de termes est un entier positif.', chapter: 'suites' }
  ];

  /* ════════════════ EXERCICES SANS FIN (banque du générateur) ════════════════
     Chaque exercice donne aussi «&nbsp;values&nbsp;» : les VALEURS attendues (nombres). La feuille de
     réponse les compare à ce que l'élève tape, calculé (π, fractions, √, ± acceptés) — 01/12/2026. */
  function ri(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
  function rinz(min, max) { var v; do { v = ri(min, max); } while (v === 0); return v; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function par(v) { return v < 0 ? '(' + v + ')' : String(v); }               // (-3) entre parenthèses
  var SUB = '₀₁₂₃₄₅₆₇₈₉';
  function sub(n) { return String(n).split('').map(function (c) { return SUB[+c]; }).join(''); }
  // affichage d'une réponse : entier en MathJax (vrai signe moins), décimal en texte «&nbsp;268,02&nbsp;»
  function ans(v) { return Number.isInteger(v) ? '\\(' + v + '\\)' : String(v).replace('.', ','); }
  function texNum(v) { return String(v).replace('.', '{,}'); }
  function r2(v) { return Math.round(v * 100) / 100; }
  // «&nbsp;A sin(ωt + φ) + d&nbsp;» propre : pas de «&nbsp;1 sin&nbsp;», pas de «&nbsp;+ 0&nbsp;»
  function sinTex(A, w, ph, d) {
    return (A === 1 ? '' : A) + '\\sin' + (ph ? '\\left(' + (w === 1 ? '' : texNum(w)) + 'x ' + ph + '\\right)' : '(' + (w === 1 ? '' : texNum(w)) + 'x)') +
      (d === 0 ? '' : (d < 0 ? ' - ' + (-d) : ' + ' + d));
  }
  var PI = Math.PI;

  // Graphique d'une sinusoïde (2 vagues visibles, quadrillage) pour «&nbsp;graphique → formule&nbsp;»
  function sinGraph(A, w, phi, d) {
    var W = 330, H = 220, L = 34, Rr = 12, Tp = 12, B = 30;
    var xmax = 4 * PI / w, ylo = d - A - 1, yhi = d + A + 1;
    var X = function (t) { return L + t / xmax * (W - L - Rr); };
    var Y = function (y) { return Tp + (yhi - y) / (yhi - ylo) * (H - Tp - B); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" style="max-width:100%;height:auto;display:block;margin:8px auto;" role="img" aria-label="Graphique d\'une sinusoïde avec un quadrillage">' +
      '<rect width="' + W + '" height="' + H + '" rx="12" fill="' + BOARD + '"/>';
    for (var k = 0; k <= 8; k++) {
      var gx = X(k * xmax / 8).toFixed(1);
      s += '<line x1="' + gx + '" y1="' + Tp + '" x2="' + gx + '" y2="' + (H - B) + '" stroke="#374151" stroke-width="1"/>';
      if (k > 0 && k % 2 === 0) {
        var lab = w === 1 ? ['', 'π', '2π', '3π', '4π'][k / 2] : ['', 'π/2', 'π', '3π/2', '2π'][k / 2];
        s += '<text x="' + gx + '" y="' + (H - 10) + '" text-anchor="middle" fill="' + TXT + '" font-size="12">' + lab + '</text>';
      }
    }
    for (var y = ylo; y <= yhi; y++) {
      var gy = Y(y).toFixed(1);
      s += '<line x1="' + L + '" y1="' + gy + '" x2="' + (W - Rr) + '" y2="' + gy + '" stroke="' + (y === 0 ? MUTE : '#374151') + '" stroke-width="' + (y === 0 ? 1.6 : 1) + '"/>' +
        '<text x="' + (L - 6) + '" y="' + (+gy + 4) + '" text-anchor="end" fill="' + TXT + '" font-size="12">' + y + '</text>';
    }
    var pts = [];
    for (var i = 0; i <= 160; i++) { var t = i / 160 * xmax; pts.push((i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(A * Math.sin(w * t + phi) + d).toFixed(1)); }
    return s + '<path d="' + pts.join(' ') + '" fill="none" stroke="' + CP + '" stroke-width="3"/>' +
      '<text x="' + (W - Rr) + '" y="' + (H - B - 4) + '" text-anchor="end" fill="' + MUTE + '" font-size="11">x</text></svg>';
  }

  var GEN5 = {
    ar_terme: function () {
      var u1 = ri(-10, 20), r = rinz(-6, 8), n = ri(8, 40), un = u1 + (n - 1) * r;
      return { chapter: 'suites', title: 'Suite arithmétique : un terme', values: [un],
        statement: 'Suite arithmétique&nbsp;: \\(u_1 = ' + u1 + '\\) et \\(r = ' + r + '\\). Calcule \\(u_{' + n + '}\\).',
        answer: 'u' + sub(n) + ' = ' + ans(un),
        steps: ['Formule&nbsp;: \\(u_n = u_1 + (n-1)\\cdot r\\)',
          '\\(u_{' + n + '} = ' + u1 + ' + (' + n + '-1)\\cdot ' + par(r) + '\\)',
          '\\(u_{' + n + '} = ' + u1 + ' + ' + (n - 1) + '\\cdot ' + par(r) + ' = ' + un + '\\)'] };
    },
    ar_raison: function () {
      var p = ri(2, 6), n = p + ri(4, 15), r = rinz(-5, 7), u1 = ri(-10, 15);
      var up = u1 + (p - 1) * r, un = u1 + (n - 1) * r;
      return { chapter: 'suites', title: 'Suite arithmétique : r et u₁', values: [r, u1],
        statement: 'Suite arithmétique&nbsp;: \\(u_{' + p + '} = ' + up + '\\) et \\(u_{' + n + '} = ' + un + '\\). Calcule la raison r, puis le premier terme \\(u_1\\).',
        answer: 'r = ' + ans(r) + ' ; u₁ = ' + ans(u1),
        steps: ['Formule&nbsp;: \\(r = \\dfrac{u_n - u_p}{n - p}\\)',
          '\\(r = \\dfrac{' + un + ' - ' + par(up) + '}{' + n + ' - ' + p + '} = \\dfrac{' + (un - up) + '}{' + (n - p) + '} = ' + r + '\\)',
          'Premier terme&nbsp;: \\(u_n = u_p + (n-p)\\cdot r\\) avec \\(n = 1\\)',
          '\\(u_1 = ' + up + ' + (1 - ' + p + ')\\cdot ' + par(r) + ' = ' + up + ' + ' + par(1 - p) + '\\cdot ' + par(r) + ' = ' + u1 + '\\)'] };
    },
    ar_somme: function () {
      var u1 = ri(-5, 20), r = rinz(-4, 6), n = ri(8, 30), un = u1 + (n - 1) * r, S = n * (u1 + un) / 2;
      return { chapter: 'suites', title: 'Suite arithmétique : une somme', values: [S],
        statement: 'Suite arithmétique&nbsp;: \\(u_1 = ' + u1 + '\\) et \\(r = ' + r + '\\). Calcule la somme des ' + n + ' premiers termes.',
        answer: 'S' + sub(n) + ' = ' + ans(S),
        steps: ['D\'abord le dernier terme&nbsp;: \\(u_{' + n + '} = u_1 + (' + n + '-1)\\cdot r = ' + u1 + ' + ' + (n - 1) + '\\cdot ' + par(r) + ' = ' + un + '\\)',
          'Formule&nbsp;: \\(S_n = n\\cdot\\dfrac{u_1 + u_n}{2}\\)',
          '\\(S_{' + n + '} = ' + n + '\\cdot\\dfrac{' + u1 + ' + ' + par(un) + '}{2} = ' + n + '\\cdot\\dfrac{' + (u1 + un) + '}{2} = ' + S + '\\)'] };
    },
    ar_n: function () {
      var u1 = ri(-10, 20), r = rinz(-5, 6), n = ri(8, 40), un = u1 + (n - 1) * r;
      return { chapter: 'suites', title: 'Suite arithmétique : trouver n', values: [n],
        statement: 'Suite arithmétique&nbsp;: \\(u_1 = ' + u1 + '\\), \\(r = ' + r + '\\) et \\(u_n = ' + un + '\\). Trouve n.',
        answer: 'n = ' + ans(n),
        steps: ['Formule&nbsp;: \\(u_n = u_1 + (n-1)\\cdot r\\)',
          '\\(' + un + ' = ' + u1 + ' + (n-1)\\cdot ' + par(r) + '\\)',
          '\\(' + (un - u1) + ' = (n-1)\\cdot ' + par(r) + '\\)',
          '\\(n - 1 = \\dfrac{' + (un - u1) + '}{' + r + '} = ' + (n - 1) + '\\)',
          '\\(n = ' + n + '\\)'] };
    },
    ar_n_somme: function () {
      // comme les exos 8c et 8d : la somme mène à une équation du 2nd degré
      var u1 = ri(1, 10), r = ri(1, 5), n = ri(6, 25), S = n * (2 * u1 + (n - 1) * r) / 2;
      var a = r, b = 2 * u1 - r, c = -2 * S, D = b * b - 4 * a * c, sq = Math.round(Math.sqrt(D));
      var n2 = r2((-b - sq) / (2 * a));
      var bTex = b === 0 ? '' : (b > 0 ? ' + ' + b + 'n' : ' - ' + (-b) + 'n');
      return { chapter: 'suites', title: 'Suite arithmétique : n avec la somme', values: [n],
        statement: 'Suite arithmétique&nbsp;: \\(u_1 = ' + u1 + '\\), \\(r = ' + r + '\\) et \\(S_n = ' + S + '\\). Combien de termes (n) ?',
        answer: 'n = ' + ans(n),
        steps: ['Formule&nbsp;: \\(S_n = n\\cdot\\dfrac{u_1 + u_n}{2}\\) avec \\(u_n = u_1 + (n-1)\\cdot r\\)',
          '\\(' + S + ' = n\\cdot\\dfrac{' + u1 + ' + ' + u1 + ' + (n-1)\\cdot ' + r + '}{2}\\)',
          '\\(' + (2 * S) + ' = n\\,(' + b + ' + ' + r + 'n)\\)',
          '2nd degré&nbsp;: \\(' + (a === 1 ? '' : a) + 'n^2' + bTex + ' - ' + (2 * S) + ' = 0\\)',
          '\\(\\Delta = b^2 - 4ac = ' + par(b) + '^2 - 4\\cdot ' + a + '\\cdot(' + c + ') = ' + D + '\\)',
          '\\(n = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a} = \\dfrac{' + (-b) + ' \\pm ' + sq + '}{' + (2 * a) + '}\\) → \\(' + n + '\\) ou \\(' + texNum(n2) + '\\) (négatif : à rejeter)'] };
    },
    geo_terme: function () {
      var q = pick([2, 3, -2, -3, 4, 5]), u1 = pick([1, 2, 3, 4, 5, -2, -3]);
      var n = Math.abs(q) >= 4 ? ri(3, 6) : ri(4, 9), pw = Math.pow(q, n - 1), un = u1 * pw;
      return { chapter: 'suites', title: 'Suite géométrique : un terme', values: [un],
        statement: 'Suite géométrique&nbsp;: \\(u_1 = ' + u1 + '\\) et \\(q = ' + q + '\\). Calcule \\(u_{' + n + '}\\).',
        answer: 'u' + sub(n) + ' = ' + ans(un),
        steps: ['Formule&nbsp;: \\(u_n = u_1\\cdot q^{\\,n-1}\\)',
          '\\(u_{' + n + '} = ' + u1 + '\\cdot ' + par(q) + '^{' + (n - 1) + '}\\)',
          '\\(u_{' + n + '} = ' + u1 + '\\cdot ' + par(pw) + ' = ' + un + '\\)'] };
    },
    geo_raison: function () {
      var k = pick([2, 3]), q = k === 2 ? pick([2, 3, 4]) : pick([2, 3, -2, -3]);
      var p = ri(1, 4), n = p + k, u1 = pick([1, 2, 3]);
      var up = u1 * Math.pow(q, p - 1), un = up * Math.pow(q, k), ratio = un / up;
      var root = k === 2 ? '\\sqrt{' + ratio + '}' : '\\sqrt[3]{' + ratio + '}';
      return { chapter: 'suites', title: 'Suite géométrique : la raison q', values: k === 2 ? [q, -q] : [q],
        statement: 'Suite géométrique&nbsp;: \\(u_{' + p + '} = ' + up + '\\) et \\(u_{' + n + '} = ' + un + '\\). Calcule la raison q.',
        answer: k === 2 ? 'q = \\(\\pm ' + q + '\\)' : 'q = ' + ans(q),
        steps: ['Formule&nbsp;: \\(q = \\sqrt[n-p]{\\dfrac{u_n}{u_p}}\\)',
          '\\(q = \\sqrt[' + n + '-' + p + ']{\\dfrac{' + un + '}{' + par(up) + '}} = ' + root + '\\)',
          k === 2 ? 'Racine paire → deux réponses&nbsp;: \\(q = \\pm ' + q + '\\)' : 'Racine 3ᵉ (impaire) → une seule réponse&nbsp;: \\(q = ' + q + '\\)'] };
    },
    geo_somme: function () {
      var q = pick([2, 3, -2]), u1 = pick([1, 2, 3, 5]), n = q === 3 ? ri(4, 8) : ri(4, 9);
      var qn = Math.pow(q, n), S = u1 * (1 - qn) / (1 - q);
      return { chapter: 'suites', title: 'Suite géométrique : une somme', values: [S],
        statement: 'Suite géométrique&nbsp;: \\(u_1 = ' + u1 + '\\) et \\(q = ' + q + '\\). Calcule la somme des ' + n + ' premiers termes.',
        answer: 'S' + sub(n) + ' = ' + ans(S),
        steps: ['Formule&nbsp;: \\(S_n = u_1\\cdot\\dfrac{1 - q^{\\,n}}{1 - q}\\)',
          '\\(S_{' + n + '} = ' + u1 + '\\cdot\\dfrac{1 - ' + par(q) + '^{' + n + '}}{1 - ' + par(q) + '}\\)',
          '\\(S_{' + n + '} = ' + u1 + '\\cdot\\dfrac{1 - ' + par(qn) + '}{' + (1 - q) + '} = ' + u1 + '\\cdot\\dfrac{' + (1 - qn) + '}{' + (1 - q) + '} = ' + S + '\\)'] };
    },
    geo_n: function () {
      // comme les exos 13 et 20 : écrire en puissance
      var q = pick([2, 3]), u1 = pick([1, 2, 3, 5]), n = q === 3 ? ri(4, 8) : ri(4, 11), un = u1 * Math.pow(q, n - 1);
      return { chapter: 'suites', title: 'Suite géométrique : trouver n', values: [n],
        statement: 'Suite géométrique&nbsp;: \\(u_1 = ' + u1 + '\\), \\(q = ' + q + '\\) et \\(u_n = ' + un + '\\). Trouve n.',
        answer: 'n = ' + ans(n),
        steps: ['Formule&nbsp;: \\(u_n = u_1\\cdot q^{\\,n-1}\\)',
          '\\(' + un + ' = ' + u1 + '\\cdot ' + q + '^{\\,n-1}\\)',
          (u1 === 1 ? '' : '\\(\\dfrac{' + un + '}{' + u1 + '} = ' + q + '^{\\,n-1}\\) → ') + '\\(' + (un / u1) + ' = ' + q + '^{\\,n-1}\\)',
          'En puissance&nbsp;: \\(' + (un / u1) + ' = ' + q + '^{' + (n - 1) + '}\\) donc \\(n - 1 = ' + (n - 1) + '\\)',
          '\\(n = ' + n + '\\)'] };
    },
    geo_u1_somme: function () {
      // comme l'exo 14 : retrouver u₁ avec la somme
      var q = pick([2, 3, -2]), n = ri(4, 7), u1 = ri(1, 6);
      var qn = Math.pow(q, n), K = (1 - qn) / (1 - q), S = u1 * K;
      return { chapter: 'suites', title: 'Suite géométrique : u₁ avec la somme', values: [u1],
        statement: 'Suite géométrique de raison \\(q = ' + q + '\\)&nbsp;: la somme des ' + n + ' premiers termes vaut ' + S + '. Trouve le premier terme \\(u_1\\).',
        answer: 'u₁ = ' + ans(u1),
        steps: ['Formule&nbsp;: \\(S_n = u_1\\cdot\\dfrac{1 - q^{\\,n}}{1 - q}\\)',
          '\\(' + S + ' = u_1\\cdot\\dfrac{1 - ' + par(q) + '^{' + n + '}}{1 - ' + par(q) + '} = u_1\\cdot\\dfrac{' + (1 - qn) + '}{' + (1 - q) + '} = u_1\\cdot ' + K + '\\)',
          'On isole \\(u_1\\)&nbsp;: \\(u_1 = \\dfrac{' + S + '}{' + K + '} = ' + u1 + '\\)'] };
    },
    pourcent: function () {
      var up = Math.random() < 0.6;
      var ctx = up ? pick([
        { t: 'Un placement de {X} € rapporte {p} % par an.', u: '€', x: [500, 1000, 1500, 2000] },
        { t: 'Une plante mesure {X} cm et grandit de {p} % par an.', u: 'cm', x: [20, 50, 80] },
        { t: 'Une ville compte {X} habitants ; la population augmente de {p} % par an.', u: 'habitants', x: [1500, 4000, 12000] }
      ]) : pick([
        { t: 'Une voiture vaut {X} € et perd {p} % de sa valeur chaque année.', u: '€', x: [8000, 12000, 20000] },
        { t: 'Une pièce contient {X} g de plastifiant et en perd {p} % par an.', u: 'g', x: [10, 15, 25] }
      ]);
      var p = up ? pick([2, 3, 4, 5, 8, 10]) : pick([2, 3, 5, 10, 15, 20]);
      var X = pick(ctx.x), k = ri(3, 15), q = r2(up ? 1 + p / 100 : 1 - p / 100), val = r2(X * Math.pow(q, k));
      if (ctx.u === 'habitants') val = Math.round(X * Math.pow(q, k));
      return { chapter: 'suites', title: 'Problème avec un pourcentage', values: [val],
        statement: ctx.t.replace('{X}', X).replace('{p}', p) + ' Combien après ' + k + ' ans ?',
        answer: 'u' + sub(k + 1) + ' ≈ ' + String(val).replace('.', ',') + ' ' + ctx.u,
        steps: ['Un pourcentage → suite géométrique&nbsp;: \\(q = 1 ' + (up ? '+' : '-') + ' \\dfrac{' + p + '}{100} = ' + texNum(q) + '\\)',
          'Au départ&nbsp;: \\(u_1 = ' + X + '\\). Après ' + k + ' ans → \\(u_{' + (k + 1) + '}\\)',
          '\\(u_{' + (k + 1) + '} = u_1\\cdot q^{' + k + '} = ' + X + '\\cdot ' + texNum(q) + '^{' + k + '}\\)',
          '\\(u_{' + (k + 1) + '} \\approx ' + texNum(val) + '\\) ' + ctx.u] };
    },
    // ── Trigo (UAA5), notation du prof : f(x) = a·sin(bx + c) + d ──
    deg_rad: function () {
      if (Math.random() < 0.5) {
        var dg = pick([15, 20, 30, 36, 40, 45, 60, 72, 75, 80, 90, 100, 120, 135, 150, 210, 225, 240, 270, 300, 315, 330]) * pick([1, 1, 1, -1]);
        var g = gcd(Math.abs(dg), 180), p = dg / g, q = 180 / g;
        return { chapter: 'angles', title: 'Degrés → radians', values: [dg * PI / 180],
          statement: 'Convertis \\(' + dg + '^\\circ\\) en radians.',
          answer: '\\(' + fracPi(p, q) + '\\)',
          steps: ['\\(\\alpha_{rad} = \\alpha^\\circ\\cdot\\dfrac{\\pi}{180^\\circ}\\)',
            '\\(' + dg + '\\cdot\\dfrac{\\pi}{180} = ' + fracPi(p, q) + '\\)'] };
      }
      var qq = pick([3, 4, 5, 6, 9, 10, 12]), pp = rinz(-11, 23); if (gcd(Math.abs(pp), qq) !== 1) pp = 1;
      var deg = 180 * pp / qq;
      return { chapter: 'angles', title: 'Radians → degrés', values: [deg],
        statement: 'Convertis \\(' + fracPi(pp, qq) + '\\) en degrés.',
        answer: ans(r2(deg)) + '°',
        steps: ['\\(\\alpha^\\circ = \\alpha_{rad}\\cdot\\dfrac{180^\\circ}{\\pi}\\)',
          '\\(' + fracPi(pp, qq) + '\\cdot\\dfrac{180^\\circ}{\\pi} = \\dfrac{' + pp + '\\cdot 180^\\circ}{' + qq + '} = ' + texNum(r2(deg)) + '^\\circ\\)'] };
    },
    mes_princ: function () {
      var q = pick([3, 4, 6, 9, 12]), base = ri(1, 2 * q - 1), k = pick([-2, -1, 1, 2]);
      if (gcd(base, q) !== 1) base = 1;
      var p = base + 2 * q * k, inDeg = Math.random() < 0.4, deg = 180 * p / q;
      var st = inDeg ? '\\(' + r2(deg) + '^\\circ\\)' : '\\(' + fracPi(p, q) + '\\)';
      return { chapter: 'angles', title: 'Mesure principale', values: [base * PI / q],
        statement: 'Donne la mesure principale (en radians, dans \\([0\\,;2\\pi[\\)) de ' + st + '.',
        answer: '\\(' + fracPi(base, q) + '\\)',
        steps: [inDeg ? 'En radians&nbsp;: \\(' + r2(deg) + '\\cdot\\dfrac{\\pi}{180} = ' + fracPi(p, q) + '\\)' : 'On part de \\(' + fracPi(p, q) + '\\)',
          (k > 0 ? 'On retire ' : 'On ajoute ') + Math.abs(k) + ' tour' + (Math.abs(k) > 1 ? 's' : '') + ' (\\(2\\pi = ' + fracPi(2 * q, q, true) + '\\))&nbsp;: \\(' + fracPi(p, q) + (k > 0 ? ' - ' : ' + ') + fracPi(2 * q * Math.abs(k), q, true) + ' = ' + fracPi(base, q) + '\\)'] };
    },
    arc: function () {
      var r = ri(2, 12), a = pick([30, 45, 60, 90, 120, 135, 150, 270]);
      if (Math.random() < 0.5) {
        var g = gcd(a * r, 180), n = a * r / g, dd = 180 / g;
        return { chapter: 'angles', title: "Longueur d'arc", values: [n * PI / dd],
          statement: 'Cercle de rayon ' + r + ' cm. Longueur de l\'arc pour un angle de ' + a + '° ?',
          answer: '\\(' + fracPi(n, dd) + '\\) cm',
          steps: ['\\(l = \\dfrac{\\pi\\cdot\\alpha\\cdot r}{180^\\circ}\\)', '\\(l = \\dfrac{\\pi\\cdot ' + a + '\\cdot ' + r + '}{180} = ' + fracPi(n, dd) + '\\) cm \\(\\approx ' + texNum(r2(n * PI / dd)) + '\\) cm'] };
      }
      var g2 = gcd(a * r * r, 360), n2 = a * r * r / g2, d2 = 360 / g2;
      return { chapter: 'angles', title: 'Aire du secteur', values: [n2 * PI / d2],
        statement: 'Cercle de rayon ' + r + ' cm. Aire du secteur (section de cercle) pour un angle de ' + a + '° ?',
        answer: '\\(' + fracPi(n2, d2) + '\\) cm²',
        steps: ['\\(A = \\dfrac{\\pi\\cdot r^2\\cdot\\alpha}{360^\\circ}\\)', '\\(A = \\dfrac{\\pi\\cdot ' + r + '^2\\cdot ' + a + '}{360} = ' + fracPi(n2, d2) + '\\) cm² \\(\\approx ' + texNum(r2(n2 * PI / d2)) + '\\) cm²'] };
    },
    tvp: function () {
      var b = pick([30, 45, 60]), fn = pick(['sin', 'cos', 'tan']);
      var tr = pick([{ a: 180 - b, how: '180^\\circ - ' + b + '^\\circ', nom: 'supplémentaire' }, { a: 180 + b, how: '180^\\circ + ' + b + '^\\circ', nom: 'anti-supplémentaire' },
        { a: -b, how: '-' + b + '^\\circ', nom: 'opposé' }, { a: 360 - b, how: '360^\\circ - ' + b + '^\\circ', nom: 'un tour moins ' + b + '°' }]);
      var rad = tr.a * PI / 180, v = fn === 'sin' ? Math.sin(rad) : fn === 'cos' ? Math.cos(rad) : Math.tan(rad);
      var base = { sin: { 30: '\\frac12', 45: '\\frac{\\sqrt2}{2}', 60: '\\frac{\\sqrt3}{2}' }, cos: { 30: '\\frac{\\sqrt3}{2}', 45: '\\frac{\\sqrt2}{2}', 60: '\\frac12' }, tan: { 30: '\\frac{\\sqrt3}{3}', 45: '1', 60: '\\sqrt3' } }[fn][b];
      var neg = v < 0, res = (neg ? '-' : '') + base;
      return { chapter: 'angles', title: 'Valeur exacte (TVP + angles associés)', values: [v],
        statement: 'Calcule la valeur exacte de \\(\\' + fn + '(' + tr.a + '^\\circ)\\), sans calculatrice.',
        answer: '\\(' + res + '\\)',
        steps: ['\\(' + tr.a + '^\\circ = ' + tr.how + '\\) (' + tr.nom + ')',
          '\\(\\' + fn + '(' + tr.a + '^\\circ) = ' + (neg ? '-' : '') + '\\' + fn + ' ' + b + '^\\circ = ' + res + '\\)'] };
    },
    sin_dA: function () {
      var d = ri(-4, 12), A = ri(1, 9), Mx = d + A, Mn = d - A;
      return { chapter: 'sinus', title: 'Décalage vertical et amplitude', values: [d, A],
        statement: 'Sur le graphique d\'une sinusoïde, le max vaut \\(' + Mx + '\\) et le min \\(' + Mn + '\\). Calcule le décalage vertical d et l\'amplitude.',
        answer: 'd = ' + ans(d) + ' ; amplitude = ' + ans(A),
        steps: ['\\(d = \\dfrac{\\max + \\min}{2} = \\dfrac{' + Mx + ' + ' + par(Mn) + '}{2} = ' + d + '\\) (position moyenne)',
          'amplitude \\(= \\dfrac{\\max - \\min}{2} = \\dfrac{' + Mx + ' - ' + par(Mn) + '}{2} = ' + A + '\\)'] };
    },
    sin_maxmin: function () {
      var A = ri(1, 6), d = rinz(-5, 6), w = ri(1, 4), ph = pick(['\\dfrac{\\pi}{4}', '\\dfrac{\\pi}{2}', '\\dfrac{\\pi}{3}', '\\pi']);
      return { chapter: 'sinus', title: 'Max et min', values: [d + A, d - A],
        statement: 'Donne le max et le min de \\(f(x) = ' + sinTex(A, w, pick(['+', '-']) + ' ' + ph, d) + '\\).',
        answer: 'max = ' + ans(d + A) + ' ; min = ' + ans(d - A),
        steps: ['On lit : amplitude \\(|a| = ' + A + '\\) et \\(d = ' + d + '\\) (b et c ne changent ni le max ni le min)',
          '\\(\\max = d + |a| = ' + d + ' + ' + A + ' = ' + (d + A) + '\\)', '\\(\\min = d - |a| = ' + d + ' - ' + A + ' = ' + (d - A) + '\\)'] };
    },
    sin_T: function () {
      var w = pick([2, 3, 4, 6, 0.5]);
      var T = { 2: '\\pi', 3: '\\dfrac{2\\pi}{3}', 4: '\\dfrac{\\pi}{2}', 6: '\\dfrac{\\pi}{3}', 0.5: '4\\pi' }[w];
      var Fq = { 2: '\\dfrac{1}{\\pi}', 3: '\\dfrac{3}{2\\pi}', 4: '\\dfrac{2}{\\pi}', 6: '\\dfrac{3}{\\pi}', 0.5: '\\dfrac{1}{4\\pi}' }[w];
      return { chapter: 'sinus', title: 'Période et fréquence', values: [2 * PI / w, w / (2 * PI)],
        statement: 'Calcule la période T et la fréquence f de \\(f(x) = ' + sinTex(ri(1, 5), w, '', ri(-3, 4)) + '\\).',
        answer: 'T = \\(' + T + '\\) s ; f = \\(' + Fq + '\\) Hz',
        steps: ['\\(T = \\dfrac{2\\pi}{b} = \\dfrac{2\\pi}{' + texNum(w) + '} = ' + T + '\\) s', '\\(f = \\dfrac{1}{T} = ' + Fq + '\\) Hz \\(\\approx ' + texNum(r2(w / (2 * PI))) + '\\) Hz'] };
    },
    sin_b: function () {
      var c = pick([{ T: 24, t: 'Une température se répète toutes les 24 h.', w: '\\dfrac{\\pi}{12}' }, { T: 8, t: 'Sur un oscilloscope, un max revient toutes les 8 s.', w: '\\dfrac{\\pi}{4}' },
        { T: 6, t: 'Une roue fait un tour en 6 s.', w: '\\dfrac{\\pi}{3}' }, { T: 4, t: 'Un mouvement se répète toutes les 4 s.', w: '\\dfrac{\\pi}{2}' }, { T: 12, t: 'Une marée se répète toutes les 12 h.', w: '\\dfrac{\\pi}{6}' }]);
      return { chapter: 'sinus', title: 'Vitesse angulaire b', values: [2 * PI / c.T],
        statement: c.t + ' Calcule la vitesse angulaire b.',
        answer: 'b = \\(' + c.w + '\\)',
        steps: ['Une période&nbsp;: \\(T = ' + c.T + '\\)', '\\(T = \\dfrac{2\\pi}{b} \\Rightarrow b = \\dfrac{2\\pi}{T} = \\dfrac{2\\pi}{' + c.T + '} = ' + c.w + '\\)'] };
    },
    sin_tours: function () {
      var c = pick([{ n: 5, w: '\\dfrac{\\pi}{6}' }, { n: 10, w: '\\dfrac{\\pi}{3}' }, { n: 15, w: '\\dfrac{\\pi}{2}' }, { n: 20, w: '\\dfrac{2\\pi}{3}' }, { n: 30, w: '\\pi' }]);
      return { chapter: 'sinus', title: 'Roue : tours par minute → b', values: [c.n * PI / 30],
        statement: 'Une roue fait ' + c.n + ' tours par minute. Calcule la vitesse angulaire b en rad/s.',
        answer: 'b = \\(' + c.w + '\\) rad/s',
        steps: ['1 tour = \\(2\\pi\\)&nbsp;: ' + c.n + ' tours = \\(' + (2 * c.n) + '\\pi\\) par minute',
          'Par seconde (1 min = 60 s)&nbsp;: \\(b = \\dfrac{' + (2 * c.n) + '\\pi}{60} = ' + c.w + '\\) rad/s'] };
    },
    sin_dephasage: function () {
      var b = pick([1, 2, 4, 0.5]);
      // c = s·(num/den)·π, ou c = s·1 (en radians)
      var cc = pick([{ t: '\\pi', n: 1, d: 1 }, { t: '\\dfrac{\\pi}{2}', n: 1, d: 2 }, { t: '\\dfrac{\\pi}{4}', n: 1, d: 4 }, { t: '1', one: true }]), s = pick([1, -1]);
      var cv = cc.one ? s : s * cc.n * PI / cc.d, deph = -cv / b;
      var cTex = (s < 0 ? '-' : '') + cc.t;
      var dTex = cc.one ? texNum(r2(deph)) : (b === 0.5 ? fracPi(-s * cc.n * 2, cc.d) : fracPi(-s * cc.n, cc.d * b));
      return { chapter: 'sinus', title: "Phase à l'origine et déphasage", values: [cv, deph],
        statement: 'Donne la phase à l\'origine c et le déphasage de \\(f(x) = ' + sinTex(ri(1, 4), b, (s < 0 ? '- ' : '+ ') + cc.t, ri(-3, 3)) + '\\) et dis vers où la courbe est décalée',
        answer: 'c = \\(' + cTex + '\\) ; déphasage = \\(' + dTex + '\\) s → ' + (deph < 0 ? 'vers la gauche' : 'vers la droite'),
        steps: ['Phase à l\'origine (rad)&nbsp;: \\(c = ' + cTex + '\\)',
          'Déphasage&nbsp;: \\(-\\dfrac{c}{b} = -\\dfrac{' + cTex + '}{' + texNum(b) + '} = ' + dTex + '\\) s',
          (deph < 0 ? 'Négatif (\\(c > 0\\)) → la courbe va vers la gauche' : 'Positif (\\(c < 0\\)) → la courbe va vers la droite')] };
    },
    sin_c: function () {
      // comme la roue : un point en x = 0 → sin c = … → deux angles → «&nbsp;ça monte&nbsp;» ou «&nbsp;ça descend&nbsp;»
      var A = 2 * ri(1, 3), d = ri(-2, 4), w = ri(1, 3);
      var k = pick([
        { s: '0{,}5', k: 0.5, a: '\\dfrac{\\pi}{6}', b: '\\dfrac{5\\pi}{6}', av: PI / 6, bv: 5 * PI / 6 },
        { s: '-0{,}5', k: -0.5, a: '-\\dfrac{\\pi}{6}', b: '\\dfrac{7\\pi}{6}', av: -PI / 6, bv: 7 * PI / 6 },
        { s: '0', k: 0, a: '0', b: '\\pi', av: 0, bv: PI },
        { s: '1', k: 1, one: '\\dfrac{\\pi}{2}', ov: PI / 2, quoi: 'c\'est un max' },
        { s: '-1', k: -1, one: '-\\dfrac{\\pi}{2}', ov: -PI / 2, quoi: 'c\'est un min' }
      ]);
      var f0 = d + A * k.k, monte = Math.random() < 0.5;
      var etat = k.one ? k.quoi : (monte ? 'la courbe monte' : 'la courbe descend');
      var res = k.one ? k.one : (monte ? k.a : k.b), val = k.one ? k.ov : (monte ? k.av : k.bv);
      var steps = ['On remplace \\(x = 0\\)&nbsp;: \\(' + f0 + ' = ' + A + '\\sin(c) ' + (d < 0 ? '- ' + (-d) : '+ ' + d) + '\\)',
        'On isole le sin&nbsp;: \\(\\sin c = \\dfrac{' + f0 + ' - ' + par(d) + '}{' + A + '} = ' + k.s + '\\)'];
      if (k.one) steps.push('Un seul angle&nbsp;: \\(c = ' + k.one + '\\)');
      else {
        steps.push('Deux angles&nbsp;: \\(' + k.a + '\\) ou \\(\\pi - \\left(' + k.a + '\\right) = ' + k.b + '\\)');
        steps.push((monte ? 'Ça monte → ' : 'Ça descend → ') + '\\(c = ' + res + '\\)');
      }
      return { chapter: 'sinus', title: "Phase à l'origine avec un point", values: [val], mod: 2 * PI,
        statement: '\\(f(x) = a\\sin(bx + c) + d\\) avec \\(a = ' + A + '\\), \\(b = ' + w + '\\), \\(d = ' + d + '\\). En \\(x = 0\\), \\(f(0) = ' + f0 + '\\) et ' + etat + '. Trouve c',
        answer: 'c = \\(' + res + '\\) (à un tour près)', steps: steps };
    },
    sin_graph: function () {
      // comme les exos 15 et 17 : tout lire sur le graphique, −c/b compris
      var A = ri(1, 4), d = ri(-2, 3), w = pick([1, 2]), shift = pick([0, 1]);   // shift : c = −π/2
      var phi = shift ? -PI / 2 : 0, T = w === 1 ? '2\\pi' : '\\pi';
      var dc = shift ? (w === 1 ? '\\dfrac{\\pi}{2}' : '\\dfrac{\\pi}{4}') : '0', cT = shift ? '-\\dfrac{\\pi}{2}' : '0';
      return { chapter: 'sinus', title: 'Graphique → formule complète', values: [A, d, 2 * PI / w, w, -phi / w, phi],
        statement: 'Trouve l\'amplitude, d, T, b, \\(-\\frac{c}{b}\\) et c de cette sinusoïde \\(f(x) = a\\sin(bx + c) + d\\)' + sinGraph(A, w, phi, d),
        answer: 'amplitude = ' + ans(A) + ' ; d = ' + ans(d) + ' ; T = \\(' + T + '\\) ; b = ' + ans(w) + ' ; \\(-\\frac{c}{b} = ' + dc + '\\) ; c = \\(' + cT + '\\)<br>\\(f(x) = ' + sinTex(A, w, shift ? '- \\dfrac{\\pi}{2}' : '', d) + '\\)',
        steps: ['On lit&nbsp;: max \\(= ' + (d + A) + '\\) et min \\(= ' + (d - A) + '\\)',
          '\\(d = \\dfrac{' + (d + A) + ' + ' + par(d - A) + '}{2} = ' + d + '\\) et amplitude \\(= \\dfrac{' + (d + A) + ' - ' + par(d - A) + '}{2} = ' + A + '\\)',
          'D\'un max au max suivant&nbsp;: \\(T = ' + T + '\\), donc \\(b = \\dfrac{2\\pi}{T} = ' + w + '\\)',
          'La courbe coupe \\(y = ' + d + '\\) en montant en \\(x = ' + dc + '\\)&nbsp;: \\(-\\dfrac{c}{b} = ' + dc + '\\)',
          '\\(c = -b\\cdot\\left(-\\dfrac{c}{b}\\right) = ' + cT + '\\)'] };
    },
    eq_trig: function () {
      // comme l'exo 18 : sin(bx) = v, cos(bx) = v ou tan x = v → solutions principales dans [0 ; 2π[
      var fn = pick(['sin', 'cos', 'sin', 'cos', 'tan']);
      if (fn === 'tan') {
        var t = pick([{ v: '1', n: 3 }, { v: '-1', n: -3 }, { v: '\\sqrt3', n: 4 }, { v: '-\\sqrt3', n: -4 }, { v: '\\frac{\\sqrt3}{3}', n: 2 }, { v: '-\\frac{\\sqrt3}{3}', n: -2 }]);
        var s1 = ((t.n % 24) + 24) % 24, s2 = (t.n + 12 + 24) % 24, ts = [s1, s2].sort(function (x, y) { return x - y; });
        return { chapter: 'equations', title: 'Équation avec tan : solutions principales', values: ts.map(function (m) { return m * PI / 12; }),
          statement: 'Résous \\(\\tan x = ' + t.v + '\\) et donne les solutions principales (dans \\([0\\,;2\\pi[\\))',
          answer: ts.map(function (m) { return 'x = \\(' + fracPi(m, 12) + '\\)'; }).join(' ou '),
          steps: ['CE&nbsp;: \\(x \\neq \\dfrac{\\pi}{2} + k\\pi\\)',
            '\\(\\tan x = \\tan\\left(' + fracPi(t.n, 12) + '\\right) \\Rightarrow x = ' + fracPi(t.n, 12) + ' + k\\pi\\)',
            'Dans \\([0\\,;2\\pi[\\) (k = 0, 1…)&nbsp;: \\(' + ts.map(function (m) { return fracPi(m, 12); }).join('\\ ;\\ ') + '\\)'] };
      }
      var c = pick([{ v: '\\frac12', n: 2 }, { v: '\\frac{\\sqrt2}{2}', n: 3 }, { v: '\\frac{\\sqrt3}{2}', n: 4 }, { v: '-\\frac12', n: -2 }, { v: '-\\frac{\\sqrt2}{2}', n: -3 }, { v: '-\\frac{\\sqrt3}{2}', n: -4 }]);
      var asin = { 2: 2, 3: 3, 4: 4, '-2': -2, '-3': -3, '-4': -4 }[c.n], acos = { 2: 4, 3: 3, 4: 2, '-2': 8, '-3': 9, '-4': 10 }[c.n];
      var B = fn === 'sin' ? asin : acos, S2 = fn === 'sin' ? 12 - B : -B, b = pick([1, 1, 2, 3]);
      // x = (B + 24k)/(12b) π : toutes les solutions dans [0 ; 2π[, en «&nbsp;12b-ièmes&nbsp;» de π
      var den = 12 * b, sols = [];
      [B, S2].forEach(function (m) { for (var k = -3; k <= 3 * b + 3; k++) { var p = m + 24 * k; if (p >= 0 && p < 2 * den && sols.indexOf(p) < 0) sols.push(p); } });
      sols.sort(function (x, y) { return x - y; });
      var bx = b === 1 ? 'x' : b + 'x';
      var fam = fn === 'sin' ? [B, S2] : [B, -B];
      var steps = ['\\(\\' + fn + '(' + bx + ') = \\' + fn + '\\left(' + fracPi(B, 12) + '\\right)\\)',
        '\\(' + bx + ' = ' + fracPi(fam[0], 12) + ' + k2\\pi\\) ou \\(' + bx + ' = ' + fracPi(fam[1], 12) + ' + k2\\pi\\)'];
      if (b > 1) steps.push('On divise tout par ' + b + ', le \\(k2\\pi\\) aussi&nbsp;: \\(x = ' + fracPi(fam[0], den) + ' + \\dfrac{k2\\pi}{' + b + '}\\) ou \\(x = ' + fracPi(fam[1], den) + ' + \\dfrac{k2\\pi}{' + b + '}\\)');
      steps.push('Dans \\([0\\,;2\\pi[\\)&nbsp;: \\(' + sols.map(function (m) { return fracPi(m, den); }).join('\\ ;\\ ') + '\\)');
      return { chapter: 'equations', title: 'Équation : solutions principales', values: sols.map(function (m) { return m * PI / den; }),
        statement: 'Résous \\(\\' + fn + '(' + bx + ') = ' + c.v + '\\) et donne toutes les solutions principales (dans \\([0\\,;2\\pi[\\))',
        answer: sols.map(function (m) { return '\\(' + fracPi(m, den) + '\\)'; }).join(' ; '),
        steps: steps };
    }
  };
  // fraction × π en LaTeX : fracPi(5, 6) → 5π/6 ; keep = ne pas simplifier
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function fracPi(p, q, keep) {
    if (p === 0) return '0';
    var g = keep ? 1 : gcd(p, q); p /= g; q /= g;
    var s = p < 0 ? '-' : '', n = Math.abs(p), num = (n === 1 ? '' : n) + '\\pi';
    return q === 1 ? s + num : s + '\\dfrac{' + num + '}{' + q + '}';
  }
  var TYPES5 = [
    { id: 'deg_rad', label: '📐 Degrés ↔ radians' }, { id: 'mes_princ', label: '📐 Mesure principale' }, { id: 'arc', label: '📐 Arc / secteur' },
    { id: 'tvp', label: '📐 Valeur exacte (TVP)' }, { id: 'sin_dA', label: '〰️ Amplitude et d' }, { id: 'sin_maxmin', label: '〰️ Max et min' },
    { id: 'sin_T', label: '〰️ Période et fréquence' }, { id: 'sin_b', label: '〰️ Vitesse angulaire b' }, { id: 'sin_tours', label: '🎡 Tours/min → b' },
    { id: 'sin_dephasage', label: '〰️ Déphasage' }, { id: 'sin_c', label: '〰️ Phase à l\'origine (point)' }, { id: 'sin_graph', label: '📈 Graphique → formule' },
    { id: 'eq_trig', label: '🎯 Équations (sin, cos, tan)' },
    { id: 'ar_terme', label: '➕ Arith. : uₙ' }, { id: 'ar_raison', label: '➕ Arith. : r et u₁' }, { id: 'ar_somme', label: '➕ Arith. : somme' },
    { id: 'ar_n', label: '➕ Arith. : trouver n' }, { id: 'ar_n_somme', label: '➕ Arith. : n avec la somme' },
    { id: 'geo_terme', label: '✖️ Géo. : uₙ' }, { id: 'geo_raison', label: '✖️ Géo. : q' }, { id: 'geo_somme', label: '✖️ Géo. : somme' },
    { id: 'geo_n', label: '✖️ Géo. : trouver n' }, { id: 'geo_u1_somme', label: '✖️ Géo. : u₁ avec la somme' }, { id: 'pourcent', label: '% Pourcentage' }
  ];
  window.GEN_BANKS = window.GEN_BANKS || {};
  window.GEN_BANKS.maths5 = { types: TYPES5, gen: GEN5 };

  window.registerSubject('maths5', {
    label: 'Maths 5ᵉ',
    icon: '📐',
    year: 5,
    subtitle: 'Maths (5ᵉ) — UAA5 Fonctions trigonométriques · UAA2 Les suites',
    content: {
      sections: sections,
      coursAuto: true,
      questions: questions,
      flashcards: flashcards,
      demos: {},
      chapOrder: ['angles', 'sinus', 'equations', 'suites'],
      chapLabels: { angles: 'Angles et cercle trigo', sinus: 'La sinusoïde', equations: 'Équations trigo', suites: 'Les suites (UAA2)' }
    }
  });
})();
