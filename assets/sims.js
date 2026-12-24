(function (kok) {
  var SITE = kok.SITE = kok.SITE || {};

  /* ================================================================
     İSTATİSTİKSEL DAĞILIMLAR (Student-t ve Fisher-F — Tam Hassasiyet)
     ================================================================ */
  function logGamma(z) {
    var g = 7;
    var p = [
      0.99999999999980993, 676.5203681218851, -1259.1392167224028,
      771.32342877765313, -176.61502916214059, 12.507343278686905,
      -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    if (z < 0.5) {
      return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
    }
    z -= 1;
    var x = p[0];
    for (var i = 1; i < g + 2; i++) x += p[i] / (z + i);
    var t = z + g + 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }

  function betacf(x, a, b) {
    var MAXIT = 200, EPS = 3e-12, FPMIN = 1e-30;
    var qab = a + b, qap = a + 1, qam = a - 1;
    var c = 1, d = 1 - qab * x / qap;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    d = 1 / d;
    var h = d;
    for (var m = 1; m <= MAXIT; m++) {
      var m2 = 2 * m;
      var aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d;
      h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
      c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
      d = 1 / d;
      var del = d * c;
      h *= del;
      if (Math.abs(del - 1) < EPS) break;
    }
    return h;
  }

  function betainc(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    var bt = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
    if (x < (a + 1) / (a + b + 2)) return bt * betacf(x, a, b) / a;
    return 1 - bt * betacf(1 - x, b, a) / b;
  }

  function tPDF(t, df) {
    var logc = logGamma((df + 1) / 2) - logGamma(df / 2) - 0.5 * Math.log(df * Math.PI);
    return Math.exp(logc - ((df + 1) / 2) * Math.log(1 + (t * t) / df));
  }

  function tCDF(t, df) {
    var x = df / (df + t * t);
    var ib = 0.5 * betainc(x, df / 2, 0.5);
    return t >= 0 ? 1 - ib : ib;
  }

  function tCrit(alphaTail, df) {
    var target = 1 - alphaTail;
    var lo = 0, hi = 60;
    for (var i = 0; i < 60; i++) {
      var mid = (lo + hi) / 2;
      if (tCDF(mid, df) < target) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }

  function fPDF(x, d1, d2) {
    if (x <= 0) return d1 === 2 ? 1 : 0;
    var logNum = (d1 / 2) * Math.log(d1) + (d2 / 2) * Math.log(d2) + (d1 / 2 - 1) * Math.log(x);
    var logDen = ((d1 + d2) / 2) * Math.log(d1 * x + d2) + logGamma(d1 / 2) + logGamma(d2 / 2) - logGamma((d1 + d2) / 2);
    return Math.exp(logNum - logDen);
  }

  function fCDF(x, d1, d2) {
    if (x <= 0) return 0;
    var z = (d1 * x) / (d1 * x + d2);
    return betainc(z, d1 / 2, d2 / 2);
  }

  function fCrit(alpha, d1, d2) {
    var target = 1 - alpha;
    var lo = 0, hi = 1;
    while (fCDF(hi, d1, d2) < target && hi < 500) hi *= 2;
    for (var i = 0; i < 60; i++) {
      var mid = (lo + hi) / 2;
      if (fCDF(mid, d1, d2) < target) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }

  function normalPDF(x, mu, sd) {
    var z = (x - mu) / sd;
    return Math.exp(-0.5 * z * z) / (sd * Math.sqrt(2 * Math.PI));
  }

  function tr(n, d) {
    if (!isFinite(n)) return '—';
    var s = Number(n).toFixed(d === undefined ? 2 : d);
    return s.replace('.', ',');
  }

  /* Deterministik PRNG (Box-Muller ile normal örnekleme) */
  function makeRng(seed) {
    var s = seed >>> 0;
    function next() {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function gauss() {
      var u1 = Math.max(1e-9, next()), u2 = next();
      return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    }
    return { next: next, gauss: gauss };
  }

  /* SVG Yardımcıları */
  function svgEksen(opts) {
    var W = opts.W || 640, H = opts.H || 320;
    var pad = opts.pad || { l: 52, r: 22, t: 18, b: 42 };
    var xMin = opts.xMin, xMax = opts.xMax, yMin = opts.yMin, yMax = opts.yMax;
    function sx(x) { return pad.l + ((x - xMin) / (xMax - xMin)) * (W - pad.l - pad.r); }
    function sy(y) { return H - pad.b - ((y - yMin) / (yMax - yMin)) * (H - pad.t - pad.b); }
    var out = [];
    var nx = opts.xTicks || 5, ny = opts.yTicks || 5;
    for (var i = 0; i <= nx; i++) {
      var xv = xMin + (i / nx) * (xMax - xMin);
      var px = sx(xv);
      out.push('<line x1="' + px.toFixed(1) + '" y1="' + pad.t + '" x2="' + px.toFixed(1) + '" y2="' + (H - pad.b) + '" stroke="var(--izgara)" stroke-width="1"/>');
      out.push('<text x="' + px.toFixed(1) + '" y="' + (H - pad.b + 17) + '" text-anchor="middle" font-size="11.5" fill="var(--eksen)">' + (opts.xFmt ? opts.xFmt(xv) : tr(xv, opts.xDec || 0)) + '</text>');
    }
    for (var j = 0; j <= ny; j++) {
      var yv = yMin + (j / ny) * (yMax - yMin);
      var py = sy(yv);
      out.push('<line x1="' + pad.l + '" y1="' + py.toFixed(1) + '" x2="' + (W - pad.r) + '" y2="' + py.toFixed(1) + '" stroke="var(--izgara)" stroke-width="1"/>');
      if (!opts.hideYNums) {
        out.push('<text x="' + (pad.l - 8) + '" y="' + (py + 4).toFixed(1) + '" text-anchor="end" font-size="11.5" fill="var(--eksen)">' + (opts.yFmt ? opts.yFmt(yv) : tr(yv, opts.yDec || 0)) + '</text>');
      }
    }
    out.push('<line x1="' + pad.l + '" y1="' + (H - pad.b) + '" x2="' + (W - pad.r) + '" y2="' + (H - pad.b) + '" stroke="var(--eksen)" stroke-width="1.4"/>');
    out.push('<line x1="' + pad.l + '" y1="' + pad.t + '" x2="' + pad.l + '" y2="' + (H - pad.b) + '" stroke="var(--eksen)" stroke-width="1.4"/>');
    if (opts.xLabel) {
      out.push('<text x="' + ((pad.l + W - pad.r) / 2).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--metin)">' + opts.xLabel + '</text>');
    }
    if (opts.yLabel) {
      out.push('<text x="15" y="' + ((pad.t + H - pad.b) / 2).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--metin)" transform="rotate(-90 15 ' + ((pad.t + H - pad.b) / 2).toFixed(1) + ')">' + opts.yLabel + '</text>');
    }
    return { W: W, H: H, pad: pad, sx: sx, sy: sy, bg: out.join('') };
  }

  function olsFit(pts) {
    var n = pts.length, sx = 0, sy = 0;
    for (var i = 0; i < n; i++) { sx += pts[i].x; sy += pts[i].y; }
    var mx = sx / n, my = sy / n, num = 0, den = 0;
    for (var j = 0; j < n; j++) {
      num += (pts[j].x - mx) * (pts[j].y - my);
      den += (pts[j].x - mx) * (pts[j].x - mx);
    }
    var b2 = den > 1e-12 ? num / den : 0;
    var b1 = my - b2 * mx;
    var kkt = 0, tkt = 0;
    for (var k = 0; k < n; k++) {
      var yhat = b1 + b2 * pts[k].x;
      kkt += Math.pow(pts[k].y - yhat, 2);
      tkt += Math.pow(pts[k].y - my, 2);
    }
    var r2 = tkt > 1e-12 ? 1 - kkt / tkt : 0;
    return { b1: b1, b2: b2, mx: mx, my: my, kkt: kkt, tkt: tkt, akt: tkt - kkt, r2: r2, sxx: den };
  }

  /* ================================================================
     SİMÜLASYON KAYIT DEFTERİ
     ================================================================ */
  var SIMS = {};

  /* 1. ARF vs ÖRF Örnekleme Simülatörü (Bölüm 01) */
  SIMS['sim-arf-orf'] = function (kap) {
    var durum = { n: 24, sigma: 6, seed: 101 };
    var trueB1 = 10, trueB2 = 0.75;

    kap.innerHTML =
      '<div class="sim-ust"><h3 class="sim-baslik">ARF ile ÖRF: Örneklem Değişince Regresyon Doğrusu Nasıl Oynar?</h3><span class="sim-etiket">Simülasyon</span></div>' +
      '<p class="gorev"><strong>Deneyin:</strong> Gerçek anakütle doğrusu (ARF, mavi kesikli) $E(Y\\mid X) = 10 + 0{,}75X$ sabit durur. <em>Yeni örneklem çek</em> düğmesine birkaç kez basın; sonra $\\sigma$ (hata yayılımı) ve $n$ (gözlem sayısı) kaydırıcılarıyla ÖRF\'nin ARF\'ye ne kadar yaklaştığını gözlemleyin.</p>' +
      '<div class="kaydiricilar">' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s1-n">Örneklem büyüklüğü ($n$)</label><span class="kay-deger" id="s1-nv">24</span></div><input id="s1-n" type="range" min="8" max="60" step="2" value="24"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s1-s">Hata terimi standart sapması ($\\sigma$)</label><span class="kay-deger" id="s1-sv">6,0</span></div><input id="s1-s" type="range" min="1" max="14" step="0.5" value="6"></div>' +
      '</div>' +
      '<figure class="sekil"><svg id="s1-svg" viewBox="0 0 640 310" role="img" aria-label="ARF ve ÖRF karşılaştırma grafiği"></svg>' +
      '<figcaption>Mavi kesikli doğru: Gerçek ARF ($10 + 0{,}75X$). Kırmızı düz doğru: Çekilen örneklemden tahmin edilen ÖRF.</figcaption></figure>' +
      '<dl class="sonuclar" id="s1-out"></dl>' +
      '<div class="sim-alt">' +
        '<div class="secim-dugmeler"><button type="button" class="ana-dugme" id="s1-yeni">Yeni örneklem çek</button><button type="button" class="secim-btn" id="s1-reset">Sıfırla</button></div>' +
      '</div>';

    function ciz() {
      var rng = makeRng(durum.seed);
      var pts = [];
      for (var i = 0; i < durum.n; i++) {
        var x = 10 + (i / (durum.n - 1)) * 80;
        var y = trueB1 + trueB2 * x + rng.gauss() * durum.sigma;
        pts.push({ x: x, y: y });
      }
      var fit = olsFit(pts);
      var ax = svgEksen({ W: 640, H: 310, xMin: 0, xMax: 100, yMin: 0, yMax: 100, xLabel: 'Gelir (X, bin TL)', yLabel: 'Tüketim (Y, bin TL)' });
      var s = [ax.bg];
      // ARF
      s.push('<line x1="' + ax.sx(0) + '" y1="' + ax.sy(trueB1) + '" x2="' + ax.sx(100) + '" y2="' + ax.sy(trueB1 + trueB2 * 100) + '" stroke="var(--seri-1)" stroke-width="2.4" stroke-dasharray="7 5"/>');
      // ÖRF
      s.push('<line x1="' + ax.sx(0) + '" y1="' + ax.sy(fit.b1) + '" x2="' + ax.sx(100) + '" y2="' + ax.sy(fit.b1 + fit.b2 * 100) + '" stroke="var(--seri-2)" stroke-width="2.6"/>');
      // Kalıntılar & noktalar
      for (var j = 0; j < pts.length; j++) {
        var cx = ax.sx(pts[j].x), cy = ax.sy(Math.max(0, Math.min(100, pts[j].y)));
        var cyHat = ax.sy(Math.max(0, Math.min(100, fit.b1 + fit.b2 * pts[j].x)));
        s.push('<line x1="' + cx.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + cx.toFixed(1) + '" y2="' + cyHat.toFixed(1) + '" stroke="var(--seri-2)" stroke-opacity="0.32" stroke-width="1.2"/>');
        s.push('<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="4.2" fill="var(--seri-1)" fill-opacity="0.82" stroke="var(--yuzey)" stroke-width="1"/>');
      }
      // Lejant
      s.push('<g transform="translate(70, 26)">' +
        '<rect x="-8" y="-12" width="212" height="44" rx="6" fill="var(--yuzey)" fill-opacity="0.92" stroke="var(--cizgi)"/>' +
        '<line x1="2" y1="2" x2="26" y2="2" stroke="var(--seri-1)" stroke-width="2.4" stroke-dasharray="6 4"/><text x="34" y="6" font-size="12" fill="var(--metin)">ARF: E(Y|X) = 10 + 0,75X</text>' +
        '<line x1="2" y1="21" x2="26" y2="21" stroke="var(--seri-2)" stroke-width="2.6"/><text x="34" y="25" font-size="12" fill="var(--metin)">ÖRF: Ŷ = ' + tr(fit.b1, 2) + ' + ' + tr(fit.b2, 2) + 'X</text>' +
        '</g>');
      kap.querySelector('#s1-svg').innerHTML = s.join('');
      kap.querySelector('#s1-nv').textContent = durum.n;
      kap.querySelector('#s1-sv').textContent = tr(durum.sigma, 1);
      kap.querySelector('#s1-out').innerHTML =
        '<div><dt>Gerçek eğim (β₂)</dt><dd class="vurgu-mavi">0,75</dd></div>' +
        '<div><dt>Tahmin edilen eğim (β̂₂)</dt><dd class="vurgu-kirmizi">' + tr(fit.b2, 3) + '</dd></div>' +
        '<div><dt>Tahmin edilen sabit (β̂₁)</dt><dd>' + tr(fit.b1, 2) + '</dd></div>' +
        '<div><dt>Eğim hatası (β̂₂ − β₂)</dt><dd>' + (fit.b2 - trueB2 >= 0 ? '+' : '') + tr(fit.b2 - trueB2, 3) + '</dd></div>';
    }

    kap.querySelector('#s1-n').addEventListener('input', function (e) { durum.n = +e.target.value; ciz(); });
    kap.querySelector('#s1-s').addEventListener('input', function (e) { durum.sigma = +e.target.value; ciz(); });
    kap.querySelector('#s1-yeni').addEventListener('click', function () { durum.seed += 17; ciz(); });
    kap.querySelector('#s1-reset').addEventListener('click', function () {
      durum = { n: 24, sigma: 6, seed: 101 };
      kap.querySelector('#s1-n').value = 24;
      kap.querySelector('#s1-s').value = 6;
      ciz();
    });
    ciz();
  };

  /* 2. SEKK (OLS) Kalıntı Kareleri Oyun Alanı (Bölüm 02) */
  SIMS['sim-ols'] = function (kap) {
    // Defterdeki gerçek 5 gözlemli tablo: (3,7), (2,5), (6,11), (4,5), (8,13)
    var pts = [{ x: 2, y: 5 }, { x: 3, y: 7 }, { x: 4, y: 5 }, { x: 6, y: 11 }, { x: 8, y: 13 }];
    var opt = olsFit(pts);
    var durum = { b1: 3.5, b2: 0.9, kareGoster: true };

    kap.innerHTML =
      '<div class="sim-ust"><h3 class="sim-baslik">SEKK Oyun Alanı: Kalıntı Karelerini En Küçük Yapın</h3><span class="sim-etiket">Simülasyon</span></div>' +
      '<p class="gorev"><strong>Deneyin:</strong> Grafikte ders defterindeki 5 gözlem $(2,5), (3,7), (4,5), (6,11), (8,13)$ yer alır. Sabit ($b_1$) ve eğim ($b_2$) kaydırıcılarını oynatarak kırmızı karelerin toplam alanını ($KKT = \\sum \\hat{u}_i^2$) küçültmeye çalışın; ardından <em>SEKK en iyisine kilitle</em> düğmesiyle karşılaştırın.</p>' +
      '<div class="kaydiricilar">' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s2-b1">Sabit terim ($b_1$)</label><span class="kay-deger" id="s2-b1v">3,50</span></div><input id="s2-b1" type="range" min="-2" max="8" step="0.05" value="3.5"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s2-b2">Eğim ($b_2$)</label><span class="kay-deger" id="s2-b2v">0,90</span></div><input id="s2-b2" type="range" min="0" max="2.5" step="0.02" value="0.9"></div>' +
      '</div>' +
      '<figure class="sekil"><svg id="s2-svg" viewBox="0 0 640 330" role="img" aria-label="SEKK kalıntı kareleri grafiği"></svg>' +
      '<figcaption>Her noktanın doğruya dikey uzaklığı kalıntı ($\\hat{u}_i$), kenarı $|\\hat{u}_i|$ olan kare ise $KKT$\'ye katkısıdır ($\\hat{u}_i^2$). Yeşil çarpı $(\\bar{X}, \\bar{Y}) = (4{,}6;\\;8{,}2)$ ortalama noktasıdır.</figcaption></figure>' +
      '<dl class="sonuclar" id="s2-out"></dl>' +
      '<div class="sim-alt">' +
        '<div class="secim-dugmeler">' +
          '<button type="button" class="ana-dugme" id="s2-opt">SEKK en iyisine kilitle</button>' +
          '<button type="button" class="secim-btn" id="s2-kare" aria-pressed="true">Kalıntı kareleri: Açık</button>' +
          '<button type="button" class="secim-btn" id="s2-reset">Sıfırla</button>' +
        '</div>' +
      '</div>';

    function ciz() {
      var ax = svgEksen({ W: 640, H: 330, xMin: 0, xMax: 10, yMin: 0, yMax: 16, xTicks: 5, yTicks: 4, xLabel: 'X', yLabel: 'Y' });
      var s = [ax.bg];
      // Optimal SEKK hayalet çizgi
      s.push('<line x1="' + ax.sx(0) + '" y1="' + ax.sy(opt.b1) + '" x2="' + ax.sx(10) + '" y2="' + ax.sy(opt.b1 + opt.b2 * 10) + '" stroke="var(--seri-3)" stroke-width="1.6" stroke-dasharray="5 5" opacity="0.65"/>');

      var kkt = 0, sumU = 0;
      for (var i = 0; i < pts.length; i++) {
        var yh = durum.b1 + durum.b2 * pts[i].x;
        var u = pts[i].y - yh;
        kkt += u * u;
        sumU += u;
        var px = ax.sx(pts[i].x), py = ax.sy(pts[i].y), pyh = ax.sy(yh);
        var dyPx = Math.abs(py - pyh);
        if (durum.kareGoster && dyPx > 1) {
          var topY = Math.min(py, pyh);
          var leftX = u >= 0 ? px : px - dyPx;
          s.push('<rect x="' + leftX.toFixed(1) + '" y="' + topY.toFixed(1) + '" width="' + dyPx.toFixed(1) + '" height="' + dyPx.toFixed(1) + '" fill="var(--seri-2)" fill-opacity="0.16" stroke="var(--seri-2)" stroke-opacity="0.45" stroke-width="1"/>');
        }
        s.push('<line x1="' + px.toFixed(1) + '" y1="' + py.toFixed(1) + '" x2="' + px.toFixed(1) + '" y2="' + pyh.toFixed(1) + '" stroke="var(--seri-2)" stroke-width="2"/>');
      }
      // Kullanıcı doğrusu
      s.push('<line x1="' + ax.sx(0) + '" y1="' + ax.sy(durum.b1) + '" x2="' + ax.sx(10) + '" y2="' + ax.sy(durum.b1 + durum.b2 * 10) + '" stroke="var(--seri-1)" stroke-width="2.8"/>');
      // Ortalama noktası (Xbar, Ybar)
      var mxp = ax.sx(opt.mx), myp = ax.sy(opt.my);
      s.push('<circle cx="' + mxp.toFixed(1) + '" cy="' + myp.toFixed(1) + '" r="6" fill="none" stroke="var(--seri-3)" stroke-width="2.2"/>');
      s.push('<text x="' + (mxp + 9).toFixed(1) + '" y="' + (myp + 14).toFixed(1) + '" font-size="11.5" font-weight="600" fill="var(--seri-3)">(X̄, Ȳ)</text>');
      // Noktalar
      for (var j = 0; j < pts.length; j++) {
        s.push('<circle cx="' + ax.sx(pts[j].x).toFixed(1) + '" cy="' + ax.sy(pts[j].y).toFixed(1) + '" r="5" fill="var(--koyu)" stroke="var(--yuzey)" stroke-width="1.5"/>');
      }

      kap.querySelector('#s2-svg').innerHTML = s.join('');
      kap.querySelector('#s2-b1v').textContent = tr(durum.b1, 2);
      kap.querySelector('#s2-b2v').textContent = tr(durum.b2, 2);
      var fark = kkt - opt.kkt;
      var kktSinif = fark < 0.08 ? 'vurgu-yesil' : 'vurgu-kirmizi';
      kap.querySelector('#s2-out').innerHTML =
        '<div><dt>Sizin KKT (∑ûᵢ²)</dt><dd class="' + kktSinif + '">' + tr(kkt, 2) + '</dd></div>' +
        '<div><dt>Minimum SEKK KKT*</dt><dd class="vurgu-yesil">' + tr(opt.kkt, 2) + '</dd></div>' +
        '<div><dt>Kalıntılar toplamı (∑ûᵢ)</dt><dd>' + tr(sumU, 2) + '</dd></div>' +
        '<div><dt>SEKK Doğrusu</dt><dd>Ŷ = ' + tr(opt.b1, 2) + ' + ' + tr(opt.b2, 2) + 'X</dd></div>';
    }

    kap.querySelector('#s2-b1').addEventListener('input', function (e) { durum.b1 = +e.target.value; ciz(); });
    kap.querySelector('#s2-b2').addEventListener('input', function (e) { durum.b2 = +e.target.value; ciz(); });
    kap.querySelector('#s2-opt').addEventListener('click', function () {
      durum.b1 = opt.b1; durum.b2 = opt.b2;
      kap.querySelector('#s2-b1').value = opt.b1.toFixed(2);
      kap.querySelector('#s2-b2').value = opt.b2.toFixed(2);
      ciz();
    });
    kap.querySelector('#s2-kare').addEventListener('click', function (e) {
      durum.kareGoster = !durum.kareGoster;
      e.target.setAttribute('aria-pressed', String(durum.kareGoster));
      e.target.textContent = 'Kalıntı kareleri: ' + (durum.kareGoster ? 'Açık' : 'Kapalı');
      ciz();
    });
    kap.querySelector('#s2-reset').addEventListener('click', function () {
      durum.b1 = 3.5; durum.b2 = 0.9;
      kap.querySelector('#s2-b1').value = 3.5;
      kap.querySelector('#s2-b2').value = 0.9;
      ciz();
    });
    ciz();
  };

  /* 3. KDRM Varsayımları & BLUE Laboratuvarı (Bölüm 03) */
  SIMS['sim-kdrm'] = function (kap) {
    var senaryo = 'ideal';
    var BILGI = {
      ideal: {
        ad: 'Tüm Varsayımlar Sağlıklı (BLUE)',
        sapmasiz: 'Evet — E(β̂₂) = β₂',
        etkin: 'Evet — En küçük varyans',
        tTest: 'Geçerli',
        yorum: 'KDRM 1–6 varsayımları sağlandığında kalıntılar X boyunca sabit bantta rastgele dağılır. SEKK tahmincisi hem sapmasız hem en etkindir (BLUE).'
      },
      hetero: {
        ad: 'Değişen Varyans (Varsayım 5 İhlali)',
        sapmasiz: 'Evet — E(β̂₂) = β₂',
        etkin: 'Hayır — BLUE bozulur',
        tTest: 'Standart hatalar hatalı',
        yorum: 'X arttıkça hataların yayılımı huni gibi açılır (heteroskedastisite). SEKK hâlâ sapmasızdır ama en etkin değildir ve klasik t/F testleri güvenilmez hâle gelir.'
      },
      endo: {
        ad: 'Dışsallık İhlali: E(u|X) ≠ 0 (Varsayım 4)',
        sapmasiz: 'Hayır — SAPMALI!',
        etkin: 'Sapmalı (geçersiz)',
        tTest: 'Yanıltıcı',
        yorum: 'Hata terimi X ile pozitif ilişkili olduğunda (örn. dışlanmış değişken veya ölçüm hatası), SEKK eğimi sistematik olarak gerçek β₂\'den sapar; örneklem büyüse bile düzelmez.'
      },
      darx: {
        ad: 'Düşük X Değişkenliği (Varsayım 3.1 Sınırı)',
        sapmasiz: 'Evet — E(β̂₂) = β₂',
        etkin: 'Çok yüksek varyans',
        tTest: 'Güç çok düşük',
        yorum: 'X değerleri dar bir aralığa sıkıştığında ∑(Xᵢ − X̄)² küçülür. Var(β̂₂) = σ² / ∑(Xᵢ − X̄)² formülü gereği tahmin edicinin varyansı büyür ve eğim örneklemden örnekleme çok oynar.'
      }
    };

    kap.innerHTML =
      '<div class="sim-ust"><h3 class="sim-baslik">KDRM Varsayım Laboratuvarı: Hangi İhlal Neyi Bozar?</h3><span class="sim-etiket">Simülasyon</span></div>' +
      '<p class="gorev"><strong>Deneyin:</strong> Aşağıdaki 4 senaryo arasında geçiş yapın. Sol grafikte veri bulutu ve tahmin doğrusunu, sağ grafikte ise $\\hat{\\beta}_2$ tahmincisinin örnekleme dağılımının gerçek $\\beta_2 = 1{,}0$ değerine göre konumunu ve genişliğini inceleyin.</p>' +
      '<div class="secim-dugmeler" id="s3-btns">' +
        '<button type="button" class="secim-btn" data-k="ideal" aria-pressed="true">1. Sağlıklı (BLUE)</button>' +
        '<button type="button" class="secim-btn" data-k="hetero" aria-pressed="false">2. Değişen Varyans</button>' +
        '<button type="button" class="secim-btn" data-k="endo" aria-pressed="false">3. Dışsallık İhlali</button>' +
        '<button type="button" class="secim-btn" data-k="darx" aria-pressed="false">4. Dar X Varyansı</button>' +
      '</div>' +
      '<figure class="sekil"><svg id="s3-svg" viewBox="0 0 640 270" role="img" aria-label="KDRM varsayım ihlali görselleştirmesi"></svg></figure>' +
      '<dl class="sonuclar" id="s3-out"></dl>' +
      '<p class="sim-yorum" id="s3-yorum"></p>';

    function ciz() {
      var rng = makeRng(42);
      var pts = [];
      for (var i = 0; i < 36; i++) {
        var x = senaryo === 'darx' ? 4.2 + (i / 35) * 1.6 : 1 + (i / 35) * 8;
        var u;
        if (senaryo === 'ideal') u = rng.gauss() * 1.1;
        else if (senaryo === 'hetero') u = rng.gauss() * (0.25 + 0.35 * x);
        else if (senaryo === 'endo') u = 0.45 * (x - 5) + rng.gauss() * 1.0;
        else u = rng.gauss() * 1.1;
        pts.push({ x: x, y: 2 + 1.0 * x + u });
      }
      var fit = olsFit(pts);

      // Sol panel: Serpilme (0..320), Sağ panel: β̂2 Dağılımı (340..640)
      var axL = svgEksen({ W: 315, H: 265, pad: { l: 42, r: 12, t: 24, b: 36 }, xMin: 0, xMax: 10, yMin: 0, yMax: 16, xTicks: 5, yTicks: 4, xLabel: 'X', yLabel: 'Y' });
      var s = [axL.bg];
      s.push('<text x="175" y="15" text-anchor="middle" font-size="12" font-weight="600" fill="var(--koyu)">Veri ve Regresyon Doğrusu</text>');
      s.push('<line x1="' + axL.sx(0) + '" y1="' + axL.sy(2) + '" x2="' + axL.sx(10) + '" y2="' + axL.sy(12) + '" stroke="var(--seri-1)" stroke-width="2" stroke-dasharray="5 4"/>');
      s.push('<line x1="' + axL.sx(0) + '" y1="' + axL.sy(fit.b1) + '" x2="' + axL.sx(10) + '" y2="' + axL.sy(fit.b1 + fit.b2 * 10) + '" stroke="var(--seri-2)" stroke-width="2.2"/>');
      for (var j = 0; j < pts.length; j++) {
        var cy = Math.max(0.2, Math.min(15.8, pts[j].y));
        s.push('<circle cx="' + axL.sx(pts[j].x).toFixed(1) + '" cy="' + axL.sy(cy).toFixed(1) + '" r="3.4" fill="var(--seri-1)" fill-opacity="0.78"/>');
      }

      // Sağ panel: β̂2 örnekleme dağılımı
      var mu = senaryo === 'endo' ? 1.45 : 1.0;
      var sd = senaryo === 'ideal' ? 0.14 : (senaryo === 'hetero' ? 0.28 : (senaryo === 'darx' ? 0.42 : 0.16));
      var gR = '<g transform="translate(325, 0)">';
      var axR = svgEksen({ W: 315, H: 265, pad: { l: 24, r: 16, t: 24, b: 36 }, xMin: 0, xMax: 2.2, yMin: 0, yMax: 3.2, xTicks: 4, yTicks: 3, xDec: 1, hideYNums: true, xLabel: 'β̂₂ Örnekleme Dağılımı' });
      gR += axR.bg;
      gR += '<text x="165" y="15" text-anchor="middle" font-size="12" font-weight="600" fill="var(--koyu)">β̂₂ Tahmincisinin Dağılımı</text>';
      // Referans (ideal) eğri soluk
      var pathRef = [], pathCur = [];
      for (var t = 0; t <= 110; t++) {
        var xv = (t / 110) * 2.2;
        var yRef = normalPDF(xv, 1.0, 0.14);
        var yCur = normalPDF(xv, mu, sd);
        pathRef.push((t === 0 ? 'M' : 'L') + axR.sx(xv).toFixed(1) + ',' + axR.sy(Math.min(3.1, yRef)).toFixed(1));
        pathCur.push((t === 0 ? 'M' : 'L') + axR.sx(xv).toFixed(1) + ',' + axR.sy(Math.min(3.1, yCur)).toFixed(1));
      }
      if (senaryo !== 'ideal') {
        gR += '<path d="' + pathRef.join(' ') + '" fill="none" stroke="var(--yardimci)" stroke-width="1.4" stroke-dasharray="4 4"/>';
      }
      var curColor = senaryo === 'ideal' ? 'var(--seri-3)' : (senaryo === 'endo' ? 'var(--seri-2)' : 'var(--seri-4)');
      gR += '<path d="' + pathCur.join(' ') + ' L' + axR.sx(2.2).toFixed(1) + ',' + axR.sy(0).toFixed(1) + ' L' + axR.sx(0).toFixed(1) + ',' + axR.sy(0).toFixed(1) + ' Z" fill="' + curColor + '" fill-opacity="0.22"/>';
      gR += '<path d="' + pathCur.join(' ') + '" fill="none" stroke="' + curColor + '" stroke-width="2.4"/>';
      // Gerçek β2 = 1.0 çizgisi
      gR += '<line x1="' + axR.sx(1.0).toFixed(1) + '" y1="' + axR.pad.t + '" x2="' + axR.sx(1.0).toFixed(1) + '" y2="' + axR.sy(0).toFixed(1) + '" stroke="var(--seri-1)" stroke-width="2" stroke-dasharray="5 3"/>';
      gR += '<text x="' + (axR.sx(1.0) + 4).toFixed(1) + '" y="' + (axR.pad.t + 14) + '" font-size="11.5" font-weight="600" fill="var(--seri-1)">Gerçek β₂ = 1</text>';
      if (senaryo === 'endo') {
        gR += '<line x1="' + axR.sx(mu).toFixed(1) + '" y1="' + axR.pad.t + '" x2="' + axR.sx(mu).toFixed(1) + '" y2="' + axR.sy(0).toFixed(1) + '" stroke="var(--seri-2)" stroke-width="1.8"/>';
        gR += '<text x="' + (axR.sx(mu) + 4).toFixed(1) + '" y="' + (axR.pad.t + 30) + '" font-size="11.5" font-weight="600" fill="var(--seri-2)">E(β̂₂) = 1,45</text>';
      }
      gR += '</g>';

      kap.querySelector('#s3-svg').innerHTML = s.join('') + gR;
      var b = BILGI[senaryo];
      kap.querySelector('#s3-out').innerHTML =
        '<div><dt>Sapmasızlık</dt><dd class="' + (senaryo === 'endo' ? 'vurgu-kirmizi' : 'vurgu-yesil') + '">' + b.sapmasiz + '</dd></div>' +
        '<div><dt>Etkinlik (BLUE)</dt><dd class="' + (senaryo === 'ideal' ? 'vurgu-yesil' : 'vurgu-kehribar') + '">' + b.etkin + '</dd></div>' +
        '<div><dt>Klasik t / F Testi</dt><dd class="' + (senaryo === 'ideal' ? 'vurgu-yesil' : 'vurgu-kirmizi') + '">' + b.tTest + '</dd></div>';
      kap.querySelector('#s3-yorum').textContent = b.yorum;
    }

    kap.querySelectorAll('#s3-btns button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        senaryo = btn.getAttribute('data-k');
        kap.querySelectorAll('#s3-btns button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        ciz();
      });
    });
    ciz();
  };

  /* 4. Varyans, Etkinlik ve R² / Düzeltilmiş R² Simülatörü (Bölüm 04) */
  SIMS['sim-varyans-r2'] = function (kap) {
    var d = { sigma: 4, sxx: 40, n: 25, k: 2, kkt: 240 };
    var TKT = 1000;

    kap.innerHTML =
      '<div class="sim-ust"><h3 class="sim-baslik">Varyansın Belirleyicileri ve $R^2$ ile $\\bar{R}^2$ Yarışı</h3><span class="sim-etiket">Simülasyon</span></div>' +
      '<p class="gorev"><strong>Deneyin:</strong> Üstteki 2 kaydırıcıyla $\\text{Var}(\\hat{\\beta}_2) = \\sigma^2 / \\sum(X_i - \\bar{X})^2$ dağılımının nasıl daralıp genişlediğini izleyin. Sonra alttaki <em>katsayı sayısı ($k$)</em> kaydırıcısını artırırken $KKT$\'yi neredeyse sabit bırakın: $R^2$ yükselirken <strong>düzeltilmiş $\\bar{R}^2$\'nin düştüğünü</strong> görün!</p>' +
      '<div class="kaydiricilar">' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s4-sig">Hata standart sapması ($\\sigma$)</label><span class="kay-deger" id="s4-sigv">4,0</span></div><input id="s4-sig" type="range" min="1" max="10" step="0.5" value="4"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s4-sxx">$X$ yayılımı $\\sum(X_i-\\bar{X})^2$</label><span class="kay-deger" id="s4-sxxv">40</span></div><input id="s4-sxx" type="range" min="10" max="200" step="5" value="40"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s4-n">Gözlem sayısı ($n$)</label><span class="kay-deger" id="s4-nv">25</span></div><input id="s4-n" type="range" min="10" max="100" step="1" value="25"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s4-k">Toplam katsayı sayısı ($k$, sabit dâhil)</label><span class="kay-deger" id="s4-kv">2</span></div><input id="s4-k" type="range" min="2" max="12" step="1" value="2"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s4-kkt">Kalıntı Kareler Toplamı ($KKT$, $TKT=1000$)</label><span class="kay-deger" id="s4-kktv">240</span></div><input id="s4-kkt" type="range" min="50" max="800" step="10" value="240"></div>' +
      '</div>' +
      '<figure class="sekil"><svg id="s4-svg" viewBox="0 0 640 250" role="img" aria-label="Varyans eğrisi ve R² çubuk grafiği"></svg></figure>' +
      '<dl class="sonuclar" id="s4-out"></dl>' +
      '<p class="sim-yorum" id="s4-yorum"></p>';

    function ciz() {
      if (d.k >= d.n - 1) { d.k = d.n - 2; kap.querySelector('#s4-k').value = d.k; }
      var varB = (d.sigma * d.sigma) / d.sxx;
      var seB = Math.sqrt(varB);
      var r2 = 1 - d.kkt / TKT;
      var adjR2 = 1 - (d.kkt / (d.n - d.k)) / (TKT / (d.n - 1));

      // Sol: β̂2 çan eğrisi (gerçek β2=2)
      var axL = svgEksen({ W: 340, H: 245, pad: { l: 24, r: 16, t: 24, b: 36 }, xMin: -1, xMax: 5, yMin: 0, yMax: 1.8, xTicks: 6, yTicks: 3, hideYNums: true, xLabel: 'β̂₂ Tahmincisinin Yayılımı (merkez β₂ = 2)' });
      var s = [axL.bg];
      s.push('<text x="175" y="15" text-anchor="middle" font-size="12" font-weight="600" fill="var(--koyu)">Etkinlik: Var(β̂₂) = σ² / ∑(Xᵢ − X̄)²</text>');
      var pts = [];
      for (var i = 0; i <= 120; i++) {
        var xv = -1 + (i / 120) * 6;
        var yv = normalPDF(xv, 2, seB);
        pts.push((i === 0 ? 'M' : 'L') + axL.sx(xv).toFixed(1) + ',' + axL.sy(Math.min(1.75, yv)).toFixed(1));
      }
      s.push('<path d="' + pts.join(' ') + ' L' + axL.sx(5).toFixed(1) + ',' + axL.sy(0).toFixed(1) + ' L' + axL.sx(-1).toFixed(1) + ',' + axR_y0(axL) + ' Z" fill="var(--seri-1)" fill-opacity="0.22"/>');
      s.push('<path d="' + pts.join(' ') + '" fill="none" stroke="var(--seri-1)" stroke-width="2.4"/>');
      s.push('<line x1="' + axL.sx(2).toFixed(1) + '" y1="' + axL.pad.t + '" x2="' + axL.sx(2).toFixed(1) + '" y2="' + axL.sy(0).toFixed(1) + '" stroke="var(--seri-3)" stroke-width="1.8" stroke-dasharray="5 4"/>');

      // Sağ: TKT = AKT + KKT ile R² ve Düzeltilmiş R² çubukları
      var gR = '<g transform="translate(360, 0)">';
      gR += '<text x="135" y="15" text-anchor="middle" font-size="12" font-weight="600" fill="var(--koyu)">Uyum İyiliği: R² vs. Düzeltilmiş R̄²</text>';
      var barY = 48, barH = 26, maxW = 220;
      var aktW = (1 - d.kkt / TKT) * maxW;
      gR += '<text x="10" y="' + (barY - 6) + '" font-size="11.5" fill="var(--ikincil)">TKT = 1000 ayrışımı (AKT + KKT)</text>';
      gR += '<rect x="10" y="' + barY + '" width="' + aktW.toFixed(1) + '" height="' + barH + '" rx="4" fill="var(--seri-3)" fill-opacity="0.82"/>';
      gR += '<rect x="' + (10 + aktW).toFixed(1) + '" y="' + barY + '" width="' + (maxW - aktW).toFixed(1) + '" height="' + barH + '" rx="4" fill="var(--seri-2)" fill-opacity="0.72"/>';
      gR += '<text x="16" y="' + (barY + 17) + '" font-size="11" font-weight="600" fill="#fff">AKT=' + (TKT - d.kkt) + '</text>';
      gR += '<text x="' + (10 + maxW - 4) + '" y="' + (barY + 17) + '" text-anchor="end" font-size="11" font-weight="600" fill="#fff">KKT=' + d.kkt + '</text>';

      // R2 ve Adj R2 barları
      var y2 = 114, y3 = 166;
      gR += '<text x="10" y="' + (y2 - 6) + '" font-size="12" fill="var(--metin)">Belirlilik Katsayısı R² = ' + tr(r2, 4) + '</text>';
      gR += '<rect x="10" y="' + y2 + '" width="' + maxW + '" height="22" rx="4" fill="var(--notr)"/>';
      gR += '<rect x="10" y="' + y2 + '" width="' + (Math.max(0, r2) * maxW).toFixed(1) + '" height="22" rx="4" fill="var(--seri-1)"/>';

      gR += '<text x="10" y="' + (y3 - 6) + '" font-size="12" fill="var(--metin)">Düzeltilmiş R̄² = ' + tr(adjR2, 4) + ' (sd = ' + (d.n - d.k) + ')</text>';
      gR += '<rect x="10" y="' + y3 + '" width="' + maxW + '" height="22" rx="4" fill="var(--notr)"/>';
      gR += '<rect x="10" y="' + y3 + '" width="' + (Math.max(0, adjR2) * maxW).toFixed(1) + '" height="22" rx="4" fill="' + (adjR2 < r2 - 0.08 ? 'var(--seri-4)' : 'var(--seri-3)') + '"/>';
      gR += '<text x="10" y="218" font-size="11.5" fill="var(--silik-metin)">Fark (R² − R̄²) = ' + tr(r2 - adjR2, 4) + '</text>';
      gR += '</g>';

      kap.querySelector('#s4-svg').innerHTML = s.join('') + gR;
      kap.querySelector('#s4-sigv').textContent = tr(d.sigma, 1);
      kap.querySelector('#s4-sxxv').textContent = d.sxx;
      kap.querySelector('#s4-nv').textContent = d.n;
      kap.querySelector('#s4-kv').textContent = d.k;
      kap.querySelector('#s4-kktv').textContent = d.kkt;

      kap.querySelector('#s4-out').innerHTML =
        '<div><dt>Var(β̂₂)</dt><dd class="vurgu-mavi">' + tr(varB, 3) + '</dd></div>' +
        '<div><dt>Standart Hata se(β̂₂)</dt><dd>' + tr(seB, 3) + '</dd></div>' +
        '<div><dt>R² (Açıklama oranı)</dt><dd class="vurgu-yesil">%' + tr(r2 * 100, 1) + '</dd></div>' +
        '<div><dt>Düzeltilmiş R̄²</dt><dd class="' + (adjR2 < 0 ? 'vurgu-kirmizi' : 'vurgu-kehribar') + '">' + tr(adjR2, 4) + '</dd></div>';

      kap.querySelector('#s4-yorum').textContent =
        'Serbestlik derecesi sd = n − k = ' + d.n + ' − ' + d.k + ' = ' + (d.n - d.k) +
        '. Modele yeni değişken ekleyip k\'yi büyüttüğünüzde KKT yeterince düşmezse R̄² geriler — hatta küçük örneklemlerde negatif bile çıkabilir!';
    }
    function axR_y0(ax) { return ax.sy(0).toFixed(1); }

    ['sig', 'sxx', 'n', 'k', 'kkt'].forEach(function (id) {
      kap.querySelector('#s4-' + id).addEventListener('input', function (e) {
        d[id === 'sig' ? 'sigma' : id] = +e.target.value;
        ciz();
      });
    });
    ciz();
  };

  /* 5. Fonksiyon Kalıpları & Polinom Eğri Keşifçisi (Bölüm 05) */
  SIMS['sim-fonksiyon'] = function (kap) {
    var tip = 'linlin';
    var d = { b1: 2, b2: 0.6, b3: -0.05, x0: 4 };

    kap.innerHTML =
      '<div class="sim-ust"><h3 class="sim-baslik">Fonksiyon Kalıpları ve Polinom Eğri Keşifçisi</h3><span class="sim-etiket">Simülasyon</span></div>' +
      '<p class="gorev"><strong>Deneyin:</strong> 5 farklı model kalıbı arasında geçiş yapın. İnceleme noktası $X_0$\'ı kaydırdığınızda <strong>eğimin ($dY/dX$)</strong> ve <strong>esnekliğin ($\\varepsilon_{YX}$)</strong> hangi modellerde sabit kaldığını, hangilerinde $X$\'e bağlı değiştiğini görün.</p>' +
      '<div class="secim-dugmeler" id="s5-btns">' +
        '<button type="button" class="secim-btn" data-t="linlin" aria-pressed="true">Lin–Lin</button>' +
        '<button type="button" class="secim-btn" data-t="loglin" aria-pressed="false">Log–Lin (Büyüme)</button>' +
        '<button type="button" class="secim-btn" data-t="linlog" aria-pressed="false">Lin–Log</button>' +
        '<button type="button" class="secim-btn" data-t="loglog" aria-pressed="false">Log–Log (Sabit Esneklik)</button>' +
        '<button type="button" class="secim-btn" data-t="quad" aria-pressed="false">Karesel (Polinom)</button>' +
      '</div>' +
      '<div class="kaydiricilar">' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s5-b2">Katsayı ($\\beta_2$)</label><span class="kay-deger" id="s5-b2v">0,60</span></div><input id="s5-b2" type="range" min="0.1" max="3" step="0.05" value="0.6"></div>' +
        '<div class="kay-satir" id="s5-b3-kap" hidden><div class="kay-ust"><label for="s5-b3">Karesel terim ($\\beta_3$, $X^2$ katsayısı)</label><span class="kay-deger" id="s5-b3v">-0,20</span></div><input id="s5-b3" type="range" min="-0.45" max="0.25" step="0.01" value="-0.20"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s5-x0">İnceleme noktası ($X_0$)</label><span class="kay-deger" id="s5-x0v">4,0</span></div><input id="s5-x0" type="range" min="1" max="9.5" step="0.25" value="4"></div>' +
      '</div>' +
      '<figure class="sekil"><svg id="s5-svg" viewBox="0 0 640 290" role="img" aria-label="Fonksiyon kalıbı ve teğet eğimi grafiği"></svg></figure>' +
      '<dl class="sonuclar" id="s5-out"></dl>' +
      '<p class="sim-yorum" id="s5-yorum"></p>';

    function evalModel(x) {
      if (tip === 'linlin') return { y: 2 + d.b2 * x, dy: d.b2 };
      if (tip === 'loglin') {
        var r = Math.min(0.35, d.b2 * 0.25);
        var y = Math.exp(0.8 + r * x);
        return { y: y, dy: r * y, effB2: r };
      }
      if (tip === 'linlog') {
        var y3 = 3 + d.b2 * 3 * Math.log(x);
        return { y: y3, dy: (d.b2 * 3) / x, effB2: d.b2 * 3 };
      }
      if (tip === 'loglog') {
        var y4 = 2 * Math.pow(x, d.b2);
        return { y: y4, dy: d.b2 * y4 / x };
      }
      // quad
      var b2q = d.b2 * 1.4;
      var y5 = 2 + b2q * x + d.b3 * x * x;
      return { y: y5, dy: b2q + 2 * d.b3 * x, effB2: b2q };
    }

    function ciz() {
      var ys = [];
      for (var k = 0; k <= 60; k++) {
        var xk = 0.5 + (k / 60) * 9.5;
        ys.push(evalModel(xk).y);
      }
      var yMax = Math.max(12, Math.ceil(Math.max.apply(null, ys) * 1.12));
      var yMin = Math.min(0, Math.floor(Math.min.apply(null, ys) - 1));
      var ax = svgEksen({ W: 640, H: 290, xMin: 0, xMax: 10, yMin: yMin, yMax: yMax, xLabel: 'X', yLabel: 'Y' });
      var s = [ax.bg];

      var path = [];
      for (var i = 0; i <= 100; i++) {
        var xv = 0.5 + (i / 100) * 9.5;
        var mv = evalModel(xv);
        path.push((i === 0 ? 'M' : 'L') + ax.sx(xv).toFixed(1) + ',' + ax.sy(mv.y).toFixed(1));
      }
      s.push('<path d="' + path.join(' ') + '" fill="none" stroke="var(--seri-1)" stroke-width="2.8"/>');

      var cur = evalModel(d.x0);
      var t1x = Math.max(0.4, d.x0 - 1.6), t2x = Math.min(9.9, d.x0 + 1.6);
      var t1y = cur.y + cur.dy * (t1x - d.x0), t2y = cur.y + cur.dy * (t2x - d.x0);
      s.push('<line x1="' + ax.sx(t1x).toFixed(1) + '" y1="' + ax.sy(t1y).toFixed(1) + '" x2="' + ax.sx(t2x).toFixed(1) + '" y2="' + ax.sy(t2y).toFixed(1) + '" stroke="var(--seri-2)" stroke-width="2.2" stroke-dasharray="6 4"/>');
      s.push('<circle cx="' + ax.sx(d.x0).toFixed(1) + '" cy="' + ax.sy(cur.y).toFixed(1) + '" r="5.5" fill="var(--seri-2)" stroke="var(--yuzey)" stroke-width="1.8"/>');

      var turnTxt = '';
      if (tip === 'quad' && Math.abs(d.b3) > 0.005) {
        var xStar = -cur.effB2 / (2 * d.b3);
        if (xStar > 0.5 && xStar < 10) {
          var yStar = evalModel(xStar).y;
          s.push('<line x1="' + ax.sx(xStar).toFixed(1) + '" y1="' + ax.pad.t + '" x2="' + ax.sx(xStar).toFixed(1) + '" y2="' + ax.sy(yMin) + '" stroke="var(--seri-5)" stroke-width="1.6" stroke-dasharray="4 4"/>');
          s.push('<circle cx="' + ax.sx(xStar).toFixed(1) + '" cy="' + ax.sy(yStar).toFixed(1) + '" r="5" fill="var(--seri-5)"/>');
          s.push('<text x="' + (ax.sx(xStar) + 6).toFixed(1) + '" y="' + (ax.pad.t + 14) + '" font-size="11.5" font-weight="600" fill="var(--seri-5)">Dönüm X* = ' + tr(xStar, 2) + '</text>');
          turnTxt = ' Dönüm noktası X* = −β₂/(2β₃) = ' + tr(xStar, 2) + '.';
        }
      }

      kap.querySelector('#s5-svg').innerHTML = s.join('');
      var elast = cur.y !== 0 ? cur.dy * (d.x0 / cur.y) : 0;
      var effB2 = cur.effB2 !== undefined ? cur.effB2 : d.b2;
      kap.querySelector('#s5-b2v').textContent = tr(effB2, 2);
      kap.querySelector('#s5-b3v').textContent = tr(d.b3, 2);
      kap.querySelector('#s5-x0v').textContent = tr(d.x0, 2);

      var yorum = '';
      if (tip === 'linlin') yorum = 'Doğrusal–Doğrusal: X 1 birim arttığında Y sabit olarak ' + tr(effB2, 2) + ' birim artar. Eğim sabittir ama esneklik X₀ boyunca değişir.';
      else if (tip === 'loglin') yorum = 'Log–Doğrusal (Büyüme): X 1 birim arttığında Y ortalama %' + tr(effB2 * 100, 1) + ' artar (yarı-esneklik sabit, eğim Y ile büyür).';
      else if (tip === 'linlog') yorum = 'Doğrusal–Log: X %1 arttığında Y mutlak olarak ' + tr(effB2 / 100, 3) + ' birim (β₂/100) değişir; X büyüdükçe eğim azalır.';
      else if (tip === 'loglog') yorum = 'Çift Logaritmik: X %1 arttığında Y her noktada sabit olarak %' + tr(effB2, 2) + ' değişir (esneklik = β₂ = ' + tr(effB2, 2) + ' sabittir!).';
      else yorum = 'Karesel (Polinom): Marjinal etki ∂Y/∂X = β₂ + 2β₃X = ' + tr(cur.dy, 2) + ' (X₀ = ' + tr(d.x0, 1) + ' noktasında).' + turnTxt;

      kap.querySelector('#s5-out').innerHTML =
        '<div><dt>Y(X₀)</dt><dd>' + tr(cur.y, 2) + '</dd></div>' +
        '<div><dt>Eğim (dY/dX)</dt><dd class="vurgu-kirmizi">' + tr(cur.dy, 3) + '</dd></div>' +
        '<div><dt>Esneklik (ε_YX)</dt><dd class="vurgu-mavi">' + tr(elast, 3) + '</dd></div>';
      kap.querySelector('#s5-yorum').textContent = yorum;
    }

    kap.querySelectorAll('#s5-btns button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        tip = btn.getAttribute('data-t');
        kap.querySelectorAll('#s5-btns button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        kap.querySelector('#s5-b3-kap').hidden = tip !== 'quad';
        ciz();
      });
    });
    kap.querySelector('#s5-b2').addEventListener('input', function (e) { d.b2 = +e.target.value; ciz(); });
    kap.querySelector('#s5-b3').addEventListener('input', function (e) { d.b3 = +e.target.value; ciz(); });
    kap.querySelector('#s5-x0').addEventListener('input', function (e) { d.x0 = +e.target.value; ciz(); });
    ciz();
  };

  /* 6. İnteraktif t Testi ve Güven Aralığı Laboratuvarı (Bölüm 06) */
  SIMS['sim-t-test'] = function (kap) {
    var d = { bhat: 0.012, a: 0, se: 0.004, df: 1195, alpha: 0.05, yon: 'cift' };
    var PRESETS = {
      deneyim: { bhat: 0.012, a: 0, se: 0.004, df: 1195, alpha: 0.05, yon: 'cift' },
      egitim010: { bhat: 0.085, a: 0.10, se: 0.007, df: 1195, alpha: 0.05, yon: 'cift' },
      kidem: { bhat: 0.006, a: 0, se: 0.005, df: 1195, alpha: 0.05, yon: 'cift' },
      tekyon: { bhat: 0.012, a: 0, se: 0.004, df: 1195, alpha: 0.05, yon: 'sag' },
      esitlik: { bhat: 0.006, a: 0, se: 0.005, df: 1195, alpha: 0.05, yon: 'cift' }
    };

    kap.innerHTML =
      '<div class="sim-ust"><h3 class="sim-baslik">İnteraktif $t$ Testi ve Güven Aralığı Laboratuvarı</h3><span class="sim-etiket">Simülasyon</span></div>' +
      '<p class="gorev"><strong>Deneyin:</strong> Dersteki hazır örneklerden (s. 35–37 Model 1) birini seçin veya $\\hat{\\beta}_j$, hipotez değeri $a$, $\\text{se}(\\hat{\\beta}_j)$ ve $\\alpha$ değerlerini değiştirip $t_{\\text{hes}}$\'in ret bölgesine düşüp düşmediğini görün.</p>' +
      '<div class="secim-dugmeler" id="s6-pre">' +
        '<button type="button" class="secim-btn" data-p="deneyim">Deneyim (β₃=0)</button>' +
        '<button type="button" class="secim-btn" data-p="egitim010">Eğitim (β₂=0,10)</button>' +
        '<button type="button" class="secim-btn" data-p="kidem">Kıdem (β₄=0)</button>' +
        '<button type="button" class="secim-btn" data-p="tekyon">Tek yönlü (β₃&gt;0)</button>' +
      '</div>' +
      '<div class="kaydiricilar">' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s6-b">Tahmin ($\\hat{\\beta}_j$)</label></div><input id="s6-b" type="number" step="0.001" value="0.012"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s6-a">Hipotez değeri ($a$)</label></div><input id="s6-a" type="number" step="0.005" value="0"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s6-se">Standart hata ($\\text{se}$)</label></div><input id="s6-se" type="number" step="0.001" min="0.0005" value="0.004"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s6-df">Serbestlik derecesi ($n-k$)</label></div><input id="s6-df" type="number" min="2" max="5000" step="1" value="1195"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s6-al">Anlamlılık ($\\alpha$)</label></div><select id="s6-al"><option value="0.10">%10 (0,10)</option><option value="0.05" selected>%5 (0,05)</option><option value="0.01">%1 (0,01)</option></select></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s6-yon">Test yönü</label></div><select id="s6-yon"><option value="cift" selected>Çift yönlü (H₁: β ≠ a)</option><option value="sag">Sağ kuyruk (H₁: β &gt; a)</option><option value="sol">Sol kuyruk (H₁: β &lt; a)</option></select></div>' +
      '</div>' +
      '<figure class="sekil"><svg id="s6-svg" viewBox="0 0 640 250" role="img" aria-label="Student t dağılımı ret ve kabul bölgeleri"></svg></figure>' +
      '<dl class="sonuclar" id="s6-out"></dl>' +
      '<p class="sim-yorum" id="s6-yorum"></p>';

    function ciz() {
      var se = Math.max(1e-6, d.se);
      var df = Math.max(2, Math.round(d.df));
      var tHes = (d.bhat - d.a) / se;
      var tTab = d.yon === 'cift' ? tCrit(d.alpha / 2, df) : tCrit(d.alpha, df);
      var red = false, pVal = 1;
      if (d.yon === 'cift') {
        red = Math.abs(tHes) > tTab;
        pVal = 2 * (1 - tCDF(Math.abs(tHes), df));
      } else if (d.yon === 'sag') {
        red = tHes > tTab;
        pVal = 1 - tCDF(tHes, df);
      } else {
        red = tHes < -tTab;
        pVal = tCDF(tHes, df);
      }

      var xLim = Math.max(4.5, Math.min(9, Math.ceil(Math.max(Math.abs(tHes), tTab) + 1)));
      var ax = svgEksen({ W: 640, H: 250, pad: { l: 26, r: 22, t: 24, b: 38 }, xMin: -xLim, xMax: xLim, yMin: 0, yMax: 0.44, xTicks: 6, yTicks: 3, hideYNums: true, xLabel: 't istatistiği (sd = ' + df + ')' });
      var s = [ax.bg];

      function shade(x1, x2, color) {
        var pts = ['M' + ax.sx(x1).toFixed(1) + ',' + ax.sy(0).toFixed(1)];
        var N = 50;
        for (var i = 0; i <= N; i++) {
          var xv = x1 + (i / N) * (x2 - x1);
          pts.push('L' + ax.sx(xv).toFixed(1) + ',' + ax.sy(tPDF(xv, df)).toFixed(1));
        }
        pts.push('L' + ax.sx(x2).toFixed(1) + ',' + ax.sy(0).toFixed(1) + ' Z');
        return '<path d="' + pts.join(' ') + '" fill="' + color + '" fill-opacity="0.32"/>';
      }

      if (d.yon === 'cift') {
        s.push(shade(-xLim, -tTab, 'var(--seri-2)'));
        s.push(shade(tTab, xLim, 'var(--seri-2)'));
        s.push(shade(-tTab, tTab, 'var(--seri-3)'));
      } else if (d.yon === 'sag') {
        s.push(shade(tTab, xLim, 'var(--seri-2)'));
        s.push(shade(-xLim, tTab, 'var(--seri-3)'));
      } else {
        s.push(shade(-xLim, -tTab, 'var(--seri-2)'));
        s.push(shade(-tTab, xLim, 'var(--seri-3)'));
      }

      // PDF eğrisi
      var curve = [];
      for (var k = 0; k <= 160; k++) {
        var xk = -xLim + (k / 160) * (2 * xLim);
        curve.push((k === 0 ? 'M' : 'L') + ax.sx(xk).toFixed(1) + ',' + ax.sy(tPDF(xk, df)).toFixed(1));
      }
      s.push('<path d="' + curve.join(' ') + '" fill="none" stroke="var(--koyu)" stroke-width="2.2"/>');

      // Kritik çizgiler
      function critLine(val, label) {
        var px = ax.sx(val);
        s.push('<line x1="' + px.toFixed(1) + '" y1="' + ax.pad.t + '" x2="' + px.toFixed(1) + '" y2="' + ax.sy(0).toFixed(1) + '" stroke="var(--seri-2)" stroke-width="1.6" stroke-dasharray="5 4"/>');
        s.push('<text x="' + px.toFixed(1) + '" y="' + (ax.pad.t - 6) + '" text-anchor="middle" font-size="11" font-weight="600" fill="var(--seri-2)">' + label + '</text>');
      }
      if (d.yon === 'cift') { critLine(-tTab, '−' + tr(tTab, 2)); critLine(tTab, '+' + tr(tTab, 2)); }
      else if (d.yon === 'sag') critLine(tTab, '+' + tr(tTab, 2));
      else critLine(-tTab, '−' + tr(tTab, 2));

      // t_hes iğnesi
      var clampedT = Math.max(-xLim + 0.15, Math.min(xLim - 0.15, tHes));
      var pxT = ax.sx(clampedT);
      s.push('<line x1="' + pxT.toFixed(1) + '" y1="' + (ax.pad.t + 16) + '" x2="' + pxT.toFixed(1) + '" y2="' + ax.sy(0).toFixed(1) + '" stroke="var(--seri-1)" stroke-width="2.8"/>');
      s.push('<circle cx="' + pxT.toFixed(1) + '" cy="' + (ax.pad.t + 16) + '" r="5" fill="var(--seri-1)"/>');
      s.push('<text x="' + pxT.toFixed(1) + '" y="' + (ax.pad.t + 34) + '" text-anchor="' + (clampedT > xLim * 0.6 ? 'end' : (clampedT < -xLim * 0.6 ? 'start' : 'middle')) + '" font-size="12" font-weight="600" fill="var(--seri-1)">t_hes = ' + tr(tHes, 2) + '</text>');

      kap.querySelector('#s6-svg').innerHTML = s.join('');
      var tTwo = tCrit(d.alpha / 2, df);
      var gaAlt = d.bhat - tTwo * se, gaUst = d.bhat + tTwo * se;
      kap.querySelector('#s6-out').innerHTML =
        '<div><dt>Hesaplanan t</dt><dd class="vurgu-mavi">' + tr(tHes, 3) + '</dd></div>' +
        '<div><dt>Tablo kritik t</dt><dd>' + (d.yon === 'cift' ? '±' : (d.yon === 'sol' ? '−' : '+')) + tr(tTab, 3) + '</dd></div>' +
        '<div><dt>p-değeri</dt><dd>' + (pVal < 0.0001 ? '< 0,0001' : tr(pVal, 4)) + '</dd></div>' +
        '<div><dt>Karar (α=' + tr(d.alpha, 2) + ')</dt><dd class="' + (red ? 'vurgu-kirmizi' : 'vurgu-yesil') + '">' + (red ? 'H₀ REDDEDİLİR' : 'H₀ REDDEDİLEMEZ') + '</dd></div>';
      kap.querySelector('#s6-yorum').textContent =
        '1. Aşama: t_hes = (' + tr(d.bhat, 4) + ' − ' + tr(d.a, 4) + ') / ' + tr(se, 4) + ' = ' + tr(tHes, 3) +
        '.   %' + Math.round((1 - d.alpha) * 100) + ' Güven Aralığı: [' + tr(gaAlt, 4) + ' ; ' + tr(gaUst, 4) + ']. ' +
        (red ? 'Hesaplanan t kırmızı ret bölgesine düştüğü için H₀ reddedilir (istatistiksel olarak anlamlı).' : 'Hesaplanan t yeşil reddetmeme bölgesinde kaldığı için H₀ reddedilemez.');
    }

    function syncInputs() {
      kap.querySelector('#s6-b').value = d.bhat;
      kap.querySelector('#s6-a').value = d.a;
      kap.querySelector('#s6-se').value = d.se;
      kap.querySelector('#s6-df').value = d.df;
      kap.querySelector('#s6-al').value = String(d.alpha);
      kap.querySelector('#s6-yon').value = d.yon;
    }

    kap.querySelectorAll('#s6-pre button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = PRESETS[btn.getAttribute('data-p')];
        d = Object.assign({}, p);
        syncInputs();
        ciz();
      });
    });
    ['b', 'a', 'se', 'df', 'al', 'yon'].forEach(function (id) {
      kap.querySelector('#s6-' + id).addEventListener('input', function (e) {
        var map = { b: 'bhat', a: 'a', se: 'se', df: 'df', al: 'alpha', yon: 'yon' };
        d[map[id]] = id === 'yon' ? e.target.value : +e.target.value;
        ciz();
      });
    });
    ciz();
  };

  /* 7. İnteraktif F Testi Laboratuvarı (Bölüm 07) */
  SIMS['sim-f-test'] = function (kap) {
    var d = { mod: 'coklu', r2ur: 0.38, r2r: 0.35, q: 2, n: 1200, k: 5, alpha: 0.05 };
    var PRESETS = {
      m1m2: { mod: 'coklu', r2ur: 0.38, r2r: 0.35, q: 2, n: 1200, k: 5, alpha: 0.05 },
      butunsel: { mod: 'butunsel', r2ur: 0.38, r2r: 0, q: 4, n: 1200, k: 5, alpha: 0.05 },
      final20: { mod: 'coklu', r2ur: 0.90, r2r: 0.75, q: 2, n: 1000, k: 5, alpha: 0.05 },
      zayif: { mod: 'coklu', r2ur: 0.41, r2r: 0.39, q: 3, n: 60, k: 6, alpha: 0.05 }
    };

    kap.innerHTML =
      '<div class="sim-ust"><h3 class="sim-baslik">İnteraktif $F$ Testi: Kısıtlı–Kısıtlanmamış ve Bütünsel Anlamlılık</h3><span class="sim-etiket">Simülasyon</span></div>' +
      '<p class="gorev"><strong>Deneyin:</strong> Dersteki hazır örneklerden (s. 38 Model 1–2 veya 2020–21 Final 1. Soru) birini seçin ya da $R^2_{UR}, R^2_R, q, n, k$ değerlerini değiştirerek sağa çarpık $F$ dağılımındaki karar eşiklerini gözlemleyin.</p>' +
      '<div class="secim-dugmeler" id="s7-pre">' +
        '<button type="button" class="secim-btn" data-p="m1m2">Model 1 vs 2 (s.38)</button>' +
        '<button type="button" class="secim-btn" data-p="butunsel">Bütünsel (s.38)</button>' +
        '<button type="button" class="secim-btn" data-p="final20">2020–21 Final Q1</button>' +
        '<button type="button" class="secim-btn" data-p="zayif">Reddedilemeyen Örnek</button>' +
      '</div>' +
      '<div class="kaydiricilar">' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s7-rur">$R^2_{UR}$ (Kısıtlanmamış)</label><span class="kay-deger" id="s7-rurv">0,38</span></div><input id="s7-rur" type="range" min="0.05" max="0.98" step="0.01" value="0.38"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s7-rr">$R^2_{R}$ (Kısıtlanmış)</label><span class="kay-deger" id="s7-rrv">0,35</span></div><input id="s7-rr" type="range" min="0" max="0.95" step="0.01" value="0.35"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s7-q">Kısıt sayısı ($q = sd_1$)</label></div><input id="s7-q" type="number" min="1" max="15" step="1" value="2"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s7-n">Gözlem sayısı ($n$)</label></div><input id="s7-n" type="number" min="15" max="5000" step="1" value="1200"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s7-k">$UR$ parametre sayısı ($k$)</label></div><input id="s7-k" type="number" min="2" max="20" step="1" value="5"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s7-al">Anlamlılık ($\\alpha$)</label></div><select id="s7-al"><option value="0.10">%10 (0,10)</option><option value="0.05" selected>%5 (0,05)</option><option value="0.01">%1 (0,01)</option></select></div>' +
      '</div>' +
      '<figure class="sekil"><svg id="s7-svg" viewBox="0 0 640 245" role="img" aria-label="F dağılımı ret ve kabul bölgesi grafiği"></svg></figure>' +
      '<dl class="sonuclar" id="s7-out"></dl>' +
      '<p class="sim-yorum" id="s7-yorum"></p>';

    function ciz() {
      if (d.r2r > d.r2ur) { d.r2r = d.r2ur; kap.querySelector('#s7-rr').value = d.r2r; }
      var q = Math.max(1, Math.round(d.q));
      var sd2 = Math.max(2, Math.round(d.n - d.k));
      var num = (d.r2ur - d.r2r) / q;
      var den = (1 - d.r2ur) / sd2;
      var fHes = den > 1e-12 ? num / den : 0;
      var fTab = fCrit(d.alpha, q, sd2);
      var pVal = 1 - fCDF(fHes, q, sd2);
      var red = fHes > fTab;

      var xMax = Math.max(8, Math.ceil(fTab * 2.4));
      var yPeak = 0;
      for (var t = 1; t <= 100; t++) yPeak = Math.max(yPeak, fPDF((t / 100) * xMax, q, sd2));
      var ax = svgEksen({ W: 640, H: 245, pad: { l: 26, r: 22, t: 24, b: 38 }, xMin: 0, xMax: xMax, yMin: 0, yMax: Math.max(0.5, yPeak * 1.18), xTicks: 6, yTicks: 3, hideYNums: true, xLabel: 'F istatistiği (sd₁ = ' + q + ', sd₂ = ' + sd2 + ')' });
      var s = [ax.bg];

      function shade(x1, x2, col) {
        var pts = ['M' + ax.sx(x1).toFixed(1) + ',' + ax.sy(0).toFixed(1)];
        for (var i = 0; i <= 60; i++) {
          var xv = Math.max(0.01, x1 + (i / 60) * (x2 - x1));
          pts.push('L' + ax.sx(xv).toFixed(1) + ',' + ax.sy(Math.min(ax.pad.t ? yPeak * 1.15 : 1, fPDF(xv, q, sd2))).toFixed(1));
        }
        pts.push('L' + ax.sx(x2).toFixed(1) + ',' + ax.sy(0).toFixed(1) + ' Z');
        return '<path d="' + pts.join(' ') + '" fill="' + col + '" fill-opacity="0.32"/>';
      }
      s.push(shade(0.01, fTab, 'var(--seri-3)'));
      s.push(shade(fTab, xMax, 'var(--seri-2)'));

      var curve = [];
      for (var j = 1; j <= 150; j++) {
        var xv = (j / 150) * xMax;
        curve.push((j === 1 ? 'M' : 'L') + ax.sx(xv).toFixed(1) + ',' + ax.sy(Math.min(yPeak * 1.15, fPDF(xv, q, sd2))).toFixed(1));
      }
      s.push('<path d="' + curve.join(' ') + '" fill="none" stroke="var(--koyu)" stroke-width="2.2"/>');

      var pxCrit = ax.sx(fTab);
      s.push('<line x1="' + pxCrit.toFixed(1) + '" y1="' + ax.pad.t + '" x2="' + pxCrit.toFixed(1) + '" y2="' + ax.sy(0).toFixed(1) + '" stroke="var(--seri-2)" stroke-width="1.8" stroke-dasharray="5 4"/>');
      s.push('<text x="' + pxCrit.toFixed(1) + '" y="' + (ax.pad.t - 6) + '" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--seri-2)">F_tablo = ' + tr(fTab, 2) + '</text>');

      var clipped = fHes > xMax - 0.3;
      var pxF = ax.sx(clipped ? xMax - 0.25 : fHes);
      s.push('<line x1="' + pxF.toFixed(1) + '" y1="' + (ax.pad.t + 18) + '" x2="' + pxF.toFixed(1) + '" y2="' + ax.sy(0).toFixed(1) + '" stroke="var(--seri-1)" stroke-width="2.8"/>');
      s.push('<circle cx="' + pxF.toFixed(1) + '" cy="' + (ax.pad.t + 18) + '" r="5" fill="var(--seri-1)"/>');
      s.push('<text x="' + (pxF - (clipped ? 8 : 0)).toFixed(1) + '" y="' + (ax.pad.t + 36) + '" text-anchor="' + (clipped ? 'end' : 'middle') + '" font-size="12" font-weight="600" fill="var(--seri-1)">F_hes = ' + tr(fHes, 2) + (clipped ? ' →' : '') + '</text>');

      kap.querySelector('#s7-svg').innerHTML = s.join('');
      kap.querySelector('#s7-rurv').textContent = tr(d.r2ur, 2);
      kap.querySelector('#s7-rrv').textContent = tr(d.r2r, 2);
      kap.querySelector('#s7-out').innerHTML =
        '<div><dt>Hesaplanan F</dt><dd class="vurgu-mavi">' + tr(fHes, 2) + '</dd></div>' +
        '<div><dt>Tablo F (α=' + tr(d.alpha, 2) + ')</dt><dd>' + tr(fTab, 2) + '</dd></div>' +
        '<div><dt>p-değeri</dt><dd>' + (pVal < 0.0001 ? '< 0,0001' : tr(pVal, 4)) + '</dd></div>' +
        '<div><dt>Karar</dt><dd class="' + (red ? 'vurgu-kirmizi' : 'vurgu-yesil') + '">' + (red ? 'H₀ REDDEDİLİR' : 'H₀ REDDEDİLEMEZ') + '</dd></div>';
      kap.querySelector('#s7-yorum').textContent =
        'F_hes = [(' + tr(d.r2ur, 2) + ' − ' + tr(d.r2r, 2) + ') / ' + q + '] / [(1 − ' + tr(d.r2ur, 2) + ') / ' + sd2 + '] = ' + tr(fHes, 2) + '. ' +
        (red ? 'F_hes > F_tablo olduğu için H₀ reddedilir: sınanan değişkenler birlikte istatistiksel olarak anlamlıdır.' : 'F_hes ≤ F_tablo olduğu için H₀ reddedilemez.');
    }

    function sync() {
      kap.querySelector('#s7-rur').value = d.r2ur;
      kap.querySelector('#s7-rr').value = d.r2r;
      kap.querySelector('#s7-q').value = d.q;
      kap.querySelector('#s7-n').value = d.n;
      kap.querySelector('#s7-k').value = d.k;
      kap.querySelector('#s7-al').value = String(d.alpha);
    }

    kap.querySelectorAll('#s7-pre button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        d = Object.assign({}, PRESETS[btn.getAttribute('data-p')]);
        sync(); ciz();
      });
    });
    ['rur', 'rr', 'q', 'n', 'k', 'al'].forEach(function (id) {
      kap.querySelector('#s7-' + id).addEventListener('input', function (e) {
        var map = { rur: 'r2ur', rr: 'r2r', q: 'q', n: 'n', k: 'k', al: 'alpha' };
        d[map[id]] = +e.target.value;
        ciz();
      });
    });
    ciz();
  };

  /* 8. Kukla Değişken, Referans Grup ve Tuzak Simülatörü (Bölüm 08) */
  SIMS['sim-kukla'] = function (kap) {
    var d = { senaryo: 'sehir', ref: 0, bicim: 'sabitli', ort: [32, 39, 35] };
    var SEN = {
      sehir: { ad: 'Şehir Ücretleri (bin TL)', gruplar: ['Ankara', 'İstanbul', 'İzmir'], birim: 'bin TL', vars: [32, 39, 35], max: 55 },
      ai: { ad: 'Yapay Zekâ ve Sınav Başarısı (puan)', gruplar: ['Gemini', 'Claude', 'ChatGPT'], birim: 'puan', vars: [78, 86, 82], max: 100 }
    };

    kap.innerHTML =
      '<div class="sim-ust"><h3 class="sim-baslik">Kukla Değişken, Referans Grup ve Tuzak Simülatörü</h3><span class="sim-etiket">Simülasyon</span></div>' +
      '<p class="gorev"><strong>Deneyin:</strong> Referans grubu değiştirin ya da <em>Sabit Terimsiz</em> modele geçin. Katsayıların ($\\beta_1, \\beta_2, \\beta_3$) değiştiğini ama her grubun tahmin edilen ortalamasının <strong>birebir aynı kaldığını</strong> görün. <em>Yasak Model</em> seçeneği kukla değişken tuzağını gösterir.</p>' +
      '<div class="secim-dugmeler" id="s8-sen">' +
        '<button type="button" class="secim-btn" data-s="sehir" aria-pressed="true">Örnek 1: 3 Şehir (s. 45–47)</button>' +
        '<button type="button" class="secim-btn" data-s="ai" aria-pressed="false">Örnek 2: Claude / ChatGPT / Gemini (s. 48)</button>' +
      '</div>' +
      '<div class="secim-dugmeler" id="s8-bicim">' +
        '<button type="button" class="secim-btn" data-b="sabitli" aria-pressed="true">Sabit terimli (2 kukla)</button>' +
        '<button type="button" class="secim-btn" data-b="sabitsiz" aria-pressed="false">Sabit terimsiz (3 kukla)</button>' +
        '<button type="button" class="secim-btn" data-b="yasak" aria-pressed="false">Yasak model (Tuzak!)</button>' +
      '</div>' +
      '<div class="secim-dugmeler" id="s8-ref-kap"></div>' +
      '<div class="kaydiricilar" id="s8-sl"></div>' +
      '<figure class="sekil"><svg id="s8-svg" viewBox="0 0 640 230" role="img" aria-label="Kukla değişken grup ortalamaları grafiği"></svg></figure>' +
      '<dl class="sonuclar" id="s8-out"></dl>' +
      '<p class="sim-yorum" id="s8-yorum"></p>';

    function renderControls() {
      var S = SEN[d.senaryo];
      var refKap = kap.querySelector('#s8-ref-kap');
      refKap.hidden = d.bicim !== 'sabitli';
      refKap.innerHTML = '<span style="font-size:13px;color:var(--silik-metin);align-self:center;margin-right:4px">Referans grup:</span>' +
        S.gruplar.map(function (g, i) {
          return '<button type="button" class="secim-btn" data-r="' + i + '" aria-pressed="' + (d.ref === i) + '">' + g + '</button>';
        }).join('');
      refKap.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () {
          d.ref = +b.getAttribute('data-r');
          renderControls(); ciz();
        });
      });

      var slKap = kap.querySelector('#s8-sl');
      slKap.innerHTML = S.gruplar.map(function (g, i) {
        return '<div class="kay-satir"><div class="kay-ust"><label for="s8-g' + i + '">' + g + ' ortalaması</label><span class="kay-deger" id="s8-gv' + i + '">' + d.ort[i] + ' ' + S.birim + '</span></div>' +
          '<input id="s8-g' + i + '" type="range" min="15" max="' + S.max + '" step="1" value="' + d.ort[i] + '"></div>';
      }).join('');
      S.gruplar.forEach(function (_, i) {
        kap.querySelector('#s8-g' + i).addEventListener('input', function (e) {
          d.ort[i] = +e.target.value;
          kap.querySelector('#s8-gv' + i).textContent = d.ort[i] + ' ' + S.birim;
          ciz();
        });
      });
    }

    function ciz() {
      var S = SEN[d.senaryo];
      var ax = svgEksen({ W: 640, H: 230, pad: { l: 50, r: 24, t: 22, b: 40 }, xMin: 0, xMax: 3, yMin: 0, yMax: S.max, xTicks: 0, yTicks: 4, yLabel: S.birim });
      var s = [ax.bg];
      var cols = ['var(--seri-1)', 'var(--seri-3)', 'var(--seri-5)'];
      var refVal = d.ort[d.ref];

      // Referans çizgisi (sabitli modelde)
      if (d.bicim === 'sabitli') {
        s.push('<line x1="' + ax.pad.l + '" y1="' + ax.sy(refVal).toFixed(1) + '" x2="' + (640 - ax.pad.r) + '" y2="' + ax.sy(refVal).toFixed(1) + '" stroke="var(--seri-4)" stroke-width="1.8" stroke-dasharray="6 4"/>');
      }

      for (var i = 0; i < 3; i++) {
        var cx = ax.sx(i + 0.5);
        var bw = 84;
        var topY = ax.sy(d.ort[i]);
        var h = ax.sy(0) - topY;
        var isRef = d.bicim === 'sabitli' && i === d.ref;
        s.push('<rect x="' + (cx - bw / 2).toFixed(1) + '" y="' + topY.toFixed(1) + '" width="' + bw + '" height="' + h.toFixed(1) + '" rx="5" fill="' + cols[i] + '" fill-opacity="' + (isRef ? '0.92' : '0.72') + '"/>');
        s.push('<text x="' + cx.toFixed(1) + '" y="' + (topY - 7).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="600" fill="var(--koyu)">' + d.ort[i] + '</text>');
        s.push('<text x="' + cx.toFixed(1) + '" y="' + (230 - 16) + '" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--metin)">' + S.gruplar[i] + (isRef ? ' (Ref)' : '') + '</text>');
        if (d.bicim === 'sabitli' && i !== d.ref) {
          var diff = d.ort[i] - refVal;
          var yMid = (ax.sy(d.ort[i]) + ax.sy(refVal)) / 2;
          s.push('<line x1="' + (cx + bw / 2 + 8).toFixed(1) + '" y1="' + ax.sy(refVal).toFixed(1) + '" x2="' + (cx + bw / 2 + 8).toFixed(1) + '" y2="' + ax.sy(d.ort[i]).toFixed(1) + '" stroke="var(--seri-2)" stroke-width="2"/>');
          s.push('<text x="' + (cx + bw / 2 + 13).toFixed(1) + '" y="' + (yMid + 4).toFixed(1) + '" font-size="11.5" font-weight="600" fill="var(--seri-2)">' + (diff >= 0 ? '+' : '') + diff + '</text>');
        }
      }
      kap.querySelector('#s8-svg').innerHTML = s.join('');

      if (d.bicim === 'yasak') {
        kap.querySelector('#s8-out').innerHTML =
          '<div><dt>Durum</dt><dd class="vurgu-kirmizi">TAHMİN EDİLEMEZ!</dd></div>' +
          '<div><dt>Neden</dt><dd>D₁ + D₂ + D₃ = 1</dd></div>' +
          '<div><dt>İhlal Edilen Varsayım</dt><dd>KDRM 3.2 (Tam çoklu bağlantı)</dd></div>';
        kap.querySelector('#s8-yorum').textContent =
          'YASAK MODEL: Y = β₀ + β₁D₁ + β₂D₂ + β₃D₃ + u. Sabit terim sütunu (1, 1, …, 1) üç kukla değişkenin toplamına tam eşittir (D₁ + D₂ + D₃ = 1). Bu nedenle kukla değişken tuzağı oluşur; ya bir grubu dışarıda bırakın ya da sabit terimi kaldırın!';
      } else if (d.bicim === 'sabitsiz') {
        kap.querySelector('#s8-out').innerHTML = S.gruplar.map(function (g, i) {
          return '<div><dt>α̂' + (i + 1) + ' (' + g + ')</dt><dd class="vurgu-yesil">' + d.ort[i] + '</dd></div>';
        }).join('');
        kap.querySelector('#s8-yorum').textContent =
          'Sabit terimsiz model: Ŷ = ' + d.ort[0] + '·D_' + S.gruplar[0] + ' + ' + d.ort[1] + '·D_' + S.gruplar[1] + ' + ' + d.ort[2] + '·D_' + S.gruplar[2] +
          '. Her α̂ katsayısı doğrudan ilgili grubun ortalamasına eşittir (fark değil, düzey verir).';
      } else {
        var diger = [0, 1, 2].filter(function (i) { return i !== d.ref; });
        var b1 = d.ort[d.ref], b2 = d.ort[diger[0]] - b1, b3 = d.ort[diger[1]] - b1;
        kap.querySelector('#s8-out').innerHTML =
          '<div><dt>β̂₁ (' + S.gruplar[d.ref] + ' — Ref)</dt><dd class="vurgu-mavi">' + b1 + '</dd></div>' +
          '<div><dt>β̂₂ (' + S.gruplar[diger[0]] + ' − Ref)</dt><dd class="' + (b2 >= 0 ? 'vurgu-yesil' : 'vurgu-kirmizi') + '">' + (b2 >= 0 ? '+' : '') + b2 + '</dd></div>' +
          '<div><dt>β̂₃ (' + S.gruplar[diger[1]] + ' − Ref)</dt><dd class="' + (b3 >= 0 ? 'vurgu-yesil' : 'vurgu-kirmizi') + '">' + (b3 >= 0 ? '+' : '') + b3 + '</dd></div>';
        kap.querySelector('#s8-yorum').textContent =
          'Sabit terimli model: Ŷ = ' + b1 + ' ' + (b2 >= 0 ? '+ ' : '− ') + Math.abs(b2) + '·D_' + S.gruplar[diger[0]] + ' ' + (b3 >= 0 ? '+ ' : '− ') + Math.abs(b3) + '·D_' + S.gruplar[diger[1]] +
          '. Dikkat: ' + S.gruplar[diger[0]] + ' tahmini = ' + b1 + ' + (' + b2 + ') = ' + d.ort[diger[0]] + '; referans grubu değiştirseniz bile grup ortalamaları asla değişmez!';
      }
    }

    kap.querySelectorAll('#s8-sen button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        d.senaryo = btn.getAttribute('data-s');
        d.ort = SEN[d.senaryo].vars.slice();
        d.ref = 0;
        kap.querySelectorAll('#s8-sen button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        renderControls(); ciz();
      });
    });
    kap.querySelectorAll('#s8-bicim button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        d.bicim = btn.getAttribute('data-b');
        kap.querySelectorAll('#s8-bicim button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        renderControls(); ciz();
      });
    });
    renderControls(); ciz();
  };

  /* 9. Dışlanmış Değişken Sapması (OVB) Simülatörü (Bölüm 09) */
  SIMS['sim-ovb'] = function (kap) {
    var d = { b2: 1.5, b3: 1.8, rho: 0.65 };

    kap.innerHTML =
      '<div class="sim-ust"><h3 class="sim-baslik">Dışlanmış Değişken Sapması (OVB) Simülatörü</h3><span class="sim-etiket">Simülasyon</span></div>' +
      '<p class="gorev"><strong>Deneyin:</strong> Gerçek model $\\text{Ücret} = 10 + \\beta_2 \\text{Eğitim} + \\beta_3 \\text{Yetenek} + u$ olsun. <em>Yetenek ($X_3$)</em> dışlandığında tahmin edilen kırmızı doğrunun gerçek mavi eğimden nasıl saptığını izleyin. $\\beta_3 = 0$ veya $\\text{Corr}(X_2, X_3) = 0$ yaparsanız sapmanın sıfırlandığını görün!</p>' +
      '<div class="kaydiricilar">' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s9-b2">Gerçek eğitim etkisi ($\\beta_2$)</label><span class="kay-deger" id="s9-b2v">1,50</span></div><input id="s9-b2" type="range" min="0.5" max="3" step="0.1" value="1.5"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s9-b3">Dışlanan yetenek etkisi ($\\beta_3$)</label><span class="kay-deger" id="s9-b3v">+1,80</span></div><input id="s9-b3" type="range" min="-2.5" max="2.5" step="0.1" value="1.8"></div>' +
        '<div class="kay-satir"><div class="kay-ust"><label for="s9-rho">$\\text{Corr}(\\text{Eğitim}, \\text{Yetenek})$ ($\\rho$)</label><span class="kay-deger" id="s9-rhov">+0,65</span></div><input id="s9-rho" type="range" min="-0.9" max="0.9" step="0.05" value="0.65"></div>' +
      '</div>' +
      '<figure class="sekil"><svg id="s9-svg" viewBox="0 0 640 290" role="img" aria-label="Dışlanmış değişken sapması serpilme grafiği"></svg>' +
      '<figcaption>Noktaların rengi gizli değişken Yetenek ($X_3$) düzeyini gösterir (koyu = yüksek yetenek). Mavi kesikli doğru gerçek $\\beta_2$ eğimini, kırmızı düz doğru ise $X_3$ dışlandığında SEKK\'in bulduğu sapmalı eğimi gösterir.</figcaption></figure>' +
      '<dl class="sonuclar" id="s9-out"></dl>' +
      '<p class="sim-yorum" id="s9-yorum"></p>';

    function ciz() {
      var rng = makeRng(77);
      var pts = [];
      for (var i = 0; i < 42; i++) {
        var z1 = rng.gauss(), z2 = rng.gauss();
        var x2 = 12 + 2.5 * z1; // Eğitim (yıl)
        var x3 = 0 + 1.5 * (d.rho * z1 + Math.sqrt(Math.max(0.01, 1 - d.rho * d.rho)) * z2); // Yetenek (merkezli)
        var y = 10 + d.b2 * x2 + d.b3 * x3 + rng.gauss() * 1.4;
        pts.push({ x: x2, y: y, x3: x3 });
      }
      var fit = olsFit(pts);
      // Teorik sapma: β3 * (ρ * sd3 / sd2) = β3 * ρ * (1.5 / 2.5)
      var teorikSapma = d.b3 * d.rho * (1.5 / 2.5);
      var beklenenB2 = d.b2 + teorikSapma;

      var ax = svgEksen({ W: 640, H: 290, xMin: 5, xMax: 19, yMin: 10, yMax: 55, xLabel: 'Eğitim Yılı (X₂)', yLabel: 'Ücret (Y)' });
      var s = [ax.bg];
      // Gerçek eğim (ortalama noktasından geçen)
      var trueY = function (x) { return fit.my + d.b2 * (x - fit.mx); };
      s.push('<line x1="' + ax.sx(5) + '" y1="' + ax.sy(trueY(5)) + '" x2="' + ax.sx(19) + '" y2="' + ax.sy(trueY(19)) + '" stroke="var(--seri-1)" stroke-width="2.4" stroke-dasharray="7 5"/>');
      // Sapmalı SEKK doğrusu
      s.push('<line x1="' + ax.sx(5) + '" y1="' + ax.sy(fit.b1 + fit.b2 * 5) + '" x2="' + ax.sx(19) + '" y2="' + ax.sy(fit.b1 + fit.b2 * 19) + '" stroke="var(--seri-2)" stroke-width="2.7"/>');
      for (var j = 0; j < pts.length; j++) {
        var col = pts[j].x3 > 0.6 ? 'var(--seri-5)' : (pts[j].x3 < -0.6 ? 'var(--seri-4)' : 'var(--seri-1)');
        var cx = ax.sx(Math.max(5.2, Math.min(18.8, pts[j].x)));
        var cy = ax.sy(Math.max(11, Math.min(54, pts[j].y)));
        s.push('<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="4.3" fill="' + col + '" fill-opacity="0.82" stroke="var(--yuzey)" stroke-width="1"/>');
      }
      s.push('<g transform="translate(66, 24)">' +
        '<rect x="-6" y="-10" width="248" height="44" rx="6" fill="var(--yuzey)" fill-opacity="0.93" stroke="var(--cizgi)"/>' +
        '<line x1="2" y1="3" x2="26" y2="3" stroke="var(--seri-1)" stroke-width="2.4" stroke-dasharray="6 4"/><text x="34" y="7" font-size="11.5" fill="var(--metin)">Gerçek eğim β₂ = ' + tr(d.b2, 2) + '</text>' +
        '<line x1="2" y1="22" x2="26" y2="22" stroke="var(--seri-2)" stroke-width="2.6"/><text x="34" y="26" font-size="11.5" fill="var(--metin)">Sapmalı SEKK E(β̂₂) = ' + tr(beklenenB2, 2) + '</text>' +
        '</g>');

      kap.querySelector('#s9-svg').innerHTML = s.join('');
      kap.querySelector('#s9-b2v').textContent = tr(d.b2, 2);
      kap.querySelector('#s9-b3v').textContent = (d.b3 >= 0 ? '+' : '') + tr(d.b3, 2);
      kap.querySelector('#s9-rhov').textContent = (d.rho >= 0 ? '+' : '') + tr(d.rho, 2);

      var yonAd = Math.abs(teorikSapma) < 0.01 ? 'Sapmasız (0)' : (teorikSapma > 0 ? 'Pozitif Sapma (+)' : 'Negatif Sapma (−)');
      var yonSinif = Math.abs(teorikSapma) < 0.01 ? 'vurgu-yesil' : (teorikSapma > 0 ? 'vurgu-kirmizi' : 'vurgu-kehribar');
      kap.querySelector('#s9-out').innerHTML =
        '<div><dt>Gerçek β₂</dt><dd class="vurgu-mavi">' + tr(d.b2, 2) + '</dd></div>' +
        '<div><dt>Teorik Sapma</dt><dd class="' + yonSinif + '">' + (teorikSapma >= 0 ? '+' : '') + tr(teorikSapma, 3) + '</dd></div>' +
        '<div><dt>E(β̂₂)</dt><dd>' + tr(beklenenB2, 3) + '</dd></div>' +
        '<div><dt>Sapma Yönü</dt><dd class="' + yonSinif + '">' + yonAd + '</dd></div>';

      kap.querySelector('#s9-yorum').textContent =
        Math.abs(teorikSapma) < 0.01
          ? 'β₃ = 0 veya Cov(X₂, X₃) = 0 olduğundan dışlanmış değişken sapması SIFIRDIR; SEKK sapmasız kalır!'
          : (teorikSapma > 0
            ? 'β₃ ile Cov(X₂, X₃) aynı işaretli olduğu için POZİTİF sapma oluşur: eğitimin etkisi olduğundan daha yüksek tahmin edilir.'
            : 'β₃ ile Cov(X₂, X₃) zıt işaretli olduğu için NEGATİF sapma oluşur: eğitimin etkisi olduğundan daha düşük tahmin edilir.');
    }

    ['b2', 'b3', 'rho'].forEach(function (id) {
      kap.querySelector('#s9-' + id).addEventListener('input', function (e) { d[id] = +e.target.value; ciz(); });
    });
    ciz();
  };

  /* 10. İnteraktif Sınav Sınama Karar Ağacı (Bölüm 10) */
  SIMS['sim-karar-agaci'] = function (kap) {
    var SECENEKLER = [
      {
        id: 'tekil', ad: 'Tek bir katsayının anlamlılığı veya sabit sayıya eşitliği',
        h0: '$H_0: \\beta_j = a$ (anlamlılık testi için $a = 0$)',
        h1: '$H_1: \\beta_j \\neq a$ (tek yönlü ise $> a$ veya $< a$)',
        test: 't testi (tek kısıt)',
        formul: '$$t_{\\text{hes}} = \\frac{\\hat{\\beta}_j - a}{\\text{se}(\\hat{\\beta}_j)}$$',
        sd: '$sd = n - k$ ($k$: sabit terim dâhil toplam parametre sayısı)',
        karar: 'Çift yönlüde $|t_{\\text{hes}}| > t_{\\alpha/2; n-k}$ ise $H_0$ reddedilir. Parmak kuralı ($n \\ge 30, \\alpha=0{,}05$): $\\pm 2$.'
      },
      {
        id: 'esitlik', ad: 'İki katsayının eşitliği (örn. Deneyim = Kıdem, Önlisans = Lisans, İstanbul = İzmir)',
        h0: '$H_0: \\beta_2 = \\beta_3 \\iff \\beta_2 - \\beta_3 = 0$',
        h1: '$H_1: \\beta_2 \\neq \\beta_3$',
        test: 't testi (tek kısıt)',
        formul: '$$t_{\\text{hes}} = \\frac{\\hat{\\beta}_2 - \\hat{\\beta}_3}{\\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) - 2\\,\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}}$$',
        sd: '$sd = n - k$',
        karar: 'Dikkat: Farkın standart hatasında kovaryans terimi <strong>eksi</strong> ($-2\\text{Cov}$) gelir!'
      },
      {
        id: 'bilesim', ad: 'İki katsayının toplamı / doğrusal bileşimi (örn. Cobb-Douglas ölçeğe göre sabit getiri)',
        h0: '$H_0: \\beta_2 + \\beta_3 = 1$',
        h1: '$H_1: \\beta_2 + \\beta_3 \\neq 1$',
        test: 't testi (tek kısıt)',
        formul: '$$t_{\\text{hes}} = \\frac{\\hat{\\beta}_2 + \\hat{\\beta}_3 - 1}{\\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) + 2\\,\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}}$$',
        sd: '$sd = n - k$ (Cobb-Douglas\'ta $k=3 \\Rightarrow sd = n - 3$)',
        karar: 'Dikkat: Toplamın standart hatasında kovaryans terimi <strong>artı</strong> ($+2\\text{Cov}$) gelir!'
      },
      {
        id: 'coklu', ad: 'Birden fazla değişkenin birlikte etkisizliği (örn. Deneyim & Kıdem, polinom Yaş+Yaş²+Yaş³, şehir kuklaları)',
        h0: '$H_0: \\beta_4 = \\beta_5 = 0$ ($q \\ge 2$ kısıt)',
        h1: '$H_1: H_0$ doğru değil (en az biri sıfırdan farklı)',
        test: 'F testi (çoklu kısıt)',
        formul: '$$F_{\\text{hes}} = \\frac{(R^2_{UR} - R^2_R)/q}{(1 - R^2_{UR})/(n - k)} = \\frac{(KKT_R - KKT_{UR})/q}{KKT_{UR}/(n - k)}$$',
        sd: '$sd_1 = q$ (kısıt sayısı), $sd_2 = n - k$ ($UR$ modelin serbestlik derecesi)',
        karar: '$F_{\\text{hes}} > F_{\\alpha; q, n-k}$ ise $H_0$ reddedilir. $H_1$\'i asla "$\\beta_4 \\neq \\beta_5 \\neq 0$" yazmayın!'
      },
      {
        id: 'butunsel', ad: 'Modelin bütünsel (genel) anlamlılığı',
        h0: '$H_0: \\beta_2 = \\beta_3 = \\dots = \\beta_k = 0$ ($q = k - 1$ kısıt)',
        h1: '$H_1: H_0$ doğru değil',
        test: 'F testi (bütünsel anlamlılık)',
        formul: '$$F_{\\text{hes}} = \\frac{R^2 / (k - 1)}{(1 - R^2) / (n - k)}$$',
        sd: '$sd_1 = k - 1$, $sd_2 = n - k$ (Kısıtlanmış model $Y_i = \\beta_1 + u_i$ olduğu için $R^2_R = 0$)',
        karar: '$F_{\\text{hes}} > F_{\\alpha; k-1, n-k}$ ise model bütünsel olarak anlamlıdır.'
      }
    ];

    var secili = 'tekil';
    kap.innerHTML =
      '<div class="sim-ust"><h3 class="sim-baslik">Sınav Sınama Karar Ağacı: $t$ mi, $F$ mi?</h3><span class="sim-etiket">Karar Aracı</span></div>' +
      '<p class="gorev">Sınav sorusunda neyi sınamanız isteniyor? Aşağıdan seçin; kurulacak hipotez, doğru test, formül ve kritik dikkat notu anında çıksın:</p>' +
      '<div class="secim-dugmeler" id="s10-btns">' +
        SECENEKLER.map(function (o, i) {
          return '<button type="button" class="secim-btn" data-id="' + o.id + '" aria-pressed="' + (i === 0) + '">' + o.ad + '</button>';
        }).join('') +
      '</div>' +
      '<div class="karar-sonuc" id="s10-out"></div>';

    function goster() {
      var o = SECENEKLER.filter(function (x) { return x.id === secili; })[0];
      var out = kap.querySelector('#s10-out');
      out.innerHTML =
        '<p><strong>Kullanılacak Test:</strong> ' + o.test + '</p>' +
        '<p><strong>0. Aşama (Hipotezler):</strong> ' + o.h0 + ' &nbsp;|&nbsp; ' + o.h1 + '</p>' +
        '<div>' + o.formul + '</div>' +
        '<p><strong>Serbestlik Derecesi:</strong> ' + o.sd + '</p>' +
        '<p style="margin-bottom:0"><strong>Karar ve Sınav Notu:</strong> ' + o.karar + '</p>';
      if (SITE.renderMath) SITE.renderMath(out);
    }

    kap.querySelectorAll('#s10-btns button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        secili = btn.getAttribute('data-id');
        kap.querySelectorAll('#s10-btns button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
        goster();
      });
    });
    goster();
  };

  SITE.SIMS = SIMS;
  SITE.MATH = { tPDF: tPDF, tCDF: tCDF, tCrit: tCrit, fPDF: fPDF, fCDF: fCDF, fCrit: fCrit, tr: tr };
})(window);
