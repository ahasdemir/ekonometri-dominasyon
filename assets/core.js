(function (kok) {
  var SITE = kok.SITE = kok.SITE || {};
  var DEPO_ANAHTAR = 'eko303-ilerleme';

  /* ================================================================
     YARDIMCI FONKSİYONLAR & İLERLEME DEPOSU
     ================================================================ */
  function ilerlemeOku() {
    try {
      var raw = localStorage.getItem(DEPO_ANAHTAR);
      return raw ? JSON.parse(raw) : { cozuldu: {} };
    } catch (e) {
      return { cozuldu: {} };
    }
  }

  function ilerlemeYaz(veri) {
    try {
      localStorage.setItem(DEPO_ANAHTAR, JSON.stringify(veri));
    } catch (e) {}
  }

  var DURUM = ilerlemeOku();
  if (!DURUM.cozuldu) DURUM.cozuldu = {};

  function cozulduIsaretle(id) {
    if (!DURUM.cozuldu[id]) {
      DURUM.cozuldu[id] = true;
      ilerlemeYaz(DURUM);
      yanMenuGuncelle();
    }
  }

  function bolumOgeleri(b) {
    var ids = [];
    (b.adimlar || []).forEach(function (a) { if (a.tahmin) ids.push(a.tahmin.id); });
    (b.alistirmalar || []).forEach(function (a) { ids.push(a.id); });
    (b.sorular || []).forEach(function (s) { ids.push(s.id); });
    (b.dogruYanlis || []).forEach(function (d) { ids.push(d.id); });
    return ids;
  }

  function bolumIlerleme(kod) {
    var b = SITE.bolumler[kod];
    if (!b) return { yapilan: 0, toplam: 0 };
    var ids = bolumOgeleri(b);
    var yapilan = ids.filter(function (id) { return !!DURUM.cozuldu[id]; }).length;
    return { yapilan: yapilan, toplam: ids.length };
  }

  function toplamIlerleme() {
    var y = 0, t = 0;
    SITE.LISTE.forEach(function (k) {
      var p = bolumIlerleme(k);
      y += p.yapilan;
      t += p.toplam;
    });
    return { yapilan: y, toplam: t };
  }

  function renderMath(el) {
    if (!el || typeof kok.renderMathInElement !== 'function') return;
    try {
      kok.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false,
        strict: false
      });
    } catch (e) {}
  }
  SITE.renderMath = renderMath;

  function sayiOku(metin) {
    var s = String(metin || '').trim().replace(/\s+/g, '').replace(/%$/, '');
    if (!s) return [];
    var adaylar = [];
    function ekle(x) {
      var v = Number(x);
      if (x !== '' && isFinite(v)) adaylar.push(v);
    }
    // Türkçe ondalık virgülü ve binlik noktası toleransı
    if (s.indexOf(',') >= 0 && s.indexOf('.') >= 0) {
      ekle(s.replace(/\./g, '').replace(',', '.'));
      ekle(s.replace(/,/g, ''));
    } else if (s.indexOf(',') >= 0) {
      ekle(s.replace(',', '.'));
    } else {
      ekle(s);
    }
    return adaylar;
  }

  function cevapKontrol(metin, beklenen, basamak) {
    var pay = Math.max(0.015, 0.55 * Math.pow(10, -(basamak || 1)));
    var adaylar = sayiOku(metin);
    if (!adaylar.length) return 'bos';
    for (var i = 0; i < adaylar.length; i++) {
      if (Math.abs(adaylar[i] - beklenen) <= pay) return 'dogru';
    }
    for (var j = 0; j < adaylar.length; j++) {
      var v = adaylar[j];
      var e = Math.max(Math.abs(beklenen), 0.1);
      if (Math.abs(v - beklenen) <= 0.12 * e ||
          Math.abs(-v - beklenen) <= pay ||
          Math.abs(v * 100 - beklenen) <= pay * 100 ||
          Math.abs(v / 100 - beklenen) <= pay) {
        return 'yakin';
      }
    }
    return 'yanlis';
  }

  function makeRng(tohum) {
    var s = (tohum >>> 0) || 123456;
    function u() {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    return {
      sec: function (dizi) { return dizi[Math.floor(u() * dizi.length)]; },
      tam: function (a, b) { return a + Math.floor(u() * (b - a + 1)); }
    };
  }

  function katla(s) {
    return String(s || '')
      .toLocaleLowerCase('tr')
      .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i')
      .replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u');
  }

  function kisaMetin(html) {
    return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* ================================================================
     KAVRAM İPUÇLARI (INLINE POPOVER)
     ================================================================ */
  var acikKavram = null;
  function kavramKapat() {
    if (!acikKavram) return;
    acikKavram.btn.setAttribute('aria-expanded', 'false');
    acikKavram.kutu.hidden = true;
    acikKavram = null;
  }

  function kavramlariBagla(kokEl) {
    var liste = (SITE.GENEL && SITE.GENEL.kavramlar) || [];
    kokEl.querySelectorAll('span.k-ref[data-k]').forEach(function (sp) {
      var anahtar = sp.getAttribute('data-k');
      var bulunan = liste.filter(function (k) {
        return katla(k.terim) === katla(anahtar) || katla(k.baslik).indexOf(katla(anahtar)) === 0;
      })[0];
      if (!bulunan) return;

      var sar = document.createElement('span');
      sar.className = 'kavram-sar';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'kavram';
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = sp.textContent;

      var kutu = document.createElement('span');
      kutu.className = 'kavram-kutu';
      kutu.hidden = true;
      kutu.innerHTML =
        '<span class="kavram-terim">' + bulunan.baslik + '</span>' +
        '<span class="kavram-tanim">' + bulunan.tanim + '</span>' +
        '<a class="kavram-bag" href="#sozluk/' + encodeURIComponent(bulunan.terim) + '">Sözlükte gör →</a>';

      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var acikMi = btn.getAttribute('aria-expanded') === 'true';
        kavramKapat();
        if (!acikMi) {
          btn.setAttribute('aria-expanded', 'true');
          kutu.hidden = false;
          renderMath(kutu);
          acikKavram = { btn: btn, kutu: kutu };
        }
      });

      sar.appendChild(btn);
      sar.appendChild(kutu);
      sp.parentNode.replaceChild(sar, sp);
    });
  }

  document.addEventListener('click', function (ev) {
    if (acikKavram && !ev.target.closest('.kavram-sar')) kavramKapat();
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') kavramKapat();
  });

  /* ================================================================
     ETKİLEŞİMLİ BİLEŞENLER (SORU, TAHMİN, D/Y, ALIŞTIRMA, TÜRETİM)
     ================================================================ */
  function coktanSecmeliKur(soru, sinif, etiket) {
    var fs = document.createElement('fieldset');
    fs.className = sinif + (DURUM.cozuldu[soru.id] ? ' cozuldu' : '');
    var leg = document.createElement('legend');
    leg.innerHTML = (etiket ? '<span class="satir-etiket">' + etiket + '</span>' : '') + soru.kok;
    fs.appendChild(leg);

    var sikKap = document.createElement('div');
    sikKap.className = 'siklar';
    var geri = document.createElement('p');
    geri.className = 'geri';
    geri.setAttribute('aria-live', 'polite');

    soru.siklar.forEach(function (sk, idx) {
      var lab = document.createElement('label');
      lab.className = 'sik';
      var inp = document.createElement('input');
      inp.type = 'radio';
      inp.name = 'q-' + soru.id;
      inp.value = String(idx);
      var met = document.createElement('span');
      met.innerHTML = sk.metin;
      lab.appendChild(inp);
      lab.appendChild(met);

      inp.addEventListener('change', function () {
        sikKap.querySelectorAll('label.sik').forEach(function (l) {
          l.classList.remove('secili-dogru', 'secili-yanlis');
        });
        if (sk.dogru) {
          lab.classList.add('secili-dogru');
          geri.className = 'geri dogru';
          geri.innerHTML = '<strong>Doğru.</strong> ' + sk.geri;
          fs.classList.add('cozuldu');
          cozulduIsaretle(soru.id);
        } else {
          lab.classList.add('secili-yanlis');
          geri.className = 'geri yanlis';
          geri.innerHTML = '<strong>Tekrar düşünün.</strong> ' + sk.geri;
        }
        renderMath(geri);
      });
      sikKap.appendChild(lab);
    });

    fs.appendChild(sikKap);
    fs.appendChild(geri);
    return fs;
  }

  function dogruYanlisKur(dy) {
    var fs = document.createElement('fieldset');
    fs.className = 'soru' + (DURUM.cozuldu[dy.id] ? ' cozuldu' : '');
    var leg = document.createElement('legend');
    leg.innerHTML = '<span class="satir-etiket">Doğru / Yanlış (Gerekçeli Sınav Sorusu)</span>' + dy.onerme;
    fs.appendChild(leg);

    var dugmeler = document.createElement('div');
    dugmeler.className = 'dy-dugmeler';
    var btnD = document.createElement('button');
    btnD.type = 'button'; btnD.className = 'secim-btn'; btnD.textContent = 'Doğru';
    var btnY = document.createElement('button');
    btnY.type = 'button'; btnY.className = 'secim-btn'; btnY.textContent = 'Yanlış';
    dugmeler.appendChild(btnD);
    dugmeler.appendChild(btnY);

    var geri = document.createElement('p');
    geri.className = 'geri';
    geri.setAttribute('aria-live', 'polite');

    function sec(secilen) {
      btnD.setAttribute('aria-pressed', String(secilen === true));
      btnY.setAttribute('aria-pressed', String(secilen === false));
      var bildi = secilen === dy.dogru;
      geri.className = 'geri ' + (bildi ? 'dogru' : 'yanlis');
      geri.innerHTML = (bildi ? '<strong>Doğru bildiniz!</strong> ' : '<strong>Dikkat!</strong> ') + dy.aciklama;
      if (bildi) {
        fs.classList.add('cozuldu');
        cozulduIsaretle(dy.id);
      }
      renderMath(geri);
    }

    btnD.addEventListener('click', function () { sec(true); });
    btnY.addEventListener('click', function () { sec(false); });
    fs.appendChild(dugmeler);
    fs.appendChild(geri);
    return fs;
  }

  function alistirmaKur(al) {
    var kutu = document.createElement('div');
    kutu.className = 'alistirma' + (DURUM.cozuldu[al.id] ? ' cozuldu' : '');
    var sayac = 0;

    function ciz(ilkMi) {
      var rng = makeRng(Date.now() + sayac * 997 + al.id.charCodeAt(al.id.length - 1) * 31);
      var veri = al.uret(rng, ilkMi);

      kutu.innerHTML =
        '<div class="problem-baslik">' + al.baslik + '</div>' +
        '<p class="problem">' + veri.problem + '</p>' +
        '<div class="girdi-grup">' +
          '<label for="in-' + al.id + '" style="font-size:14px;font-weight:600">' + veri.etiket + '</label>' +
          '<input type="text" class="cevap-girdi" id="in-' + al.id + '" inputmode="decimal" autocomplete="off" placeholder="örn. 2,5">' +
          (veri.birim ? '<span class="birim">' + veri.birim + '</span>' : '') +
          '<button type="button" class="ana-dugme" id="chk-' + al.id + '">Kontrol et</button>' +
        '</div>' +
        '<p class="geri" id="gr-' + al.id + '" aria-live="polite"></p>' +
        '<div class="alt-dugmeler">' +
          '<button type="button" class="ikincil" id="czm-btn-' + al.id + '" aria-expanded="false">Adım adım çözümü göster</button>' +
          '<button type="button" class="ikincil" id="yeni-' + al.id + '">Yeni sayılarla dene</button>' +
        '</div>' +
        '<ol class="cozum" id="czm-' + al.id + '" hidden>' +
          veri.adimlar.map(function (a) { return '<li>' + a + '</li>'; }).join('') +
        '</ol>';

      var inp = kutu.querySelector('#in-' + al.id);
      var gr = kutu.querySelector('#gr-' + al.id);
      var czmBtn = kutu.querySelector('#czm-btn-' + al.id);
      var czm = kutu.querySelector('#czm-' + al.id);

      function kontrol() {
        var s = cevapKontrol(inp.value, veri.cevap, veri.basamak);
        if (s === 'bos') {
          gr.className = 'geri uyari';
          gr.textContent = 'Lütfen bir sayı girin (ondalık için virgül veya nokta kullanabilirsiniz).';
        } else if (s === 'dogru') {
          gr.className = 'geri dogru';
          gr.innerHTML = '<strong>Doğru!</strong> Sonuç: ' + String(Number(veri.cevap).toFixed(veri.basamak || 2)).replace('.', ',') + (veri.birim ? ' ' + veri.birim : '') + '.';
          kutu.classList.add('cozuldu');
          cozulduIsaretle(al.id);
        } else if (s === 'yakin') {
          gr.className = 'geri uyari';
          gr.textContent = 'Yaklaştınız! İşareti (artı/eksi), yüzde çarpımını veya yuvarlamayı tekrar kontrol edin.';
        } else {
          gr.className = 'geri yanlis';
          gr.innerHTML = '<strong>Doğru değil.</strong> Formülü kontrol edin ya da adım adım çözüme bakın.';
        }
      }

      kutu.querySelector('#chk-' + al.id).addEventListener('click', kontrol);
      inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') kontrol(); });
      czmBtn.addEventListener('click', function () {
        var acik = !czm.hidden;
        czm.hidden = acik;
        czmBtn.setAttribute('aria-expanded', String(!acik));
        czmBtn.textContent = acik ? 'Adım adım çözümü göster' : 'Çözümü gizle';
      });
      kutu.querySelector('#yeni-' + al.id).addEventListener('click', function () {
        sayac++;
        ciz(false);
      });
      renderMath(kutu);
    }

    ciz(true);
    return kutu;
  }

  function turetimKur(t) {
    var kap = document.createElement('div');
    kap.className = 'turetim';
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'turetim-dugme';
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span>' + t.baslik + '</span>';

    var govde = document.createElement('div');
    govde.className = 'turetim-govde';
    govde.hidden = true;
    govde.innerHTML =
      '<ol class="turetim-adimlar">' +
        t.adimlar.map(function (a) {
          return '<li><span class="turetim-islem">' + a.islem + '</span><span class="turetim-gerekce">' + a.gerekce + '</span></li>';
        }).join('') +
      '</ol>' +
      (t.sonuc ? '<p class="turetim-sonuc">' + t.sonuc + '</p>' : '');

    btn.addEventListener('click', function () {
      var acik = !govde.hidden;
      govde.hidden = acik;
      btn.setAttribute('aria-expanded', String(!acik));
    });

    kap.appendChild(btn);
    kap.appendChild(govde);
    return kap;
  }

  function kutuKur(k) {
    var div = document.createElement('div');
    div.className = 'kutu kutu-' + (k.tip || 'ek');
    div.innerHTML = '<span class="kutu-baslik">' + k.baslik + '</span>' + k.metin;
    return div;
  }

  /* ================================================================
     SAYFA GÖRÜNÜMLERİ: ANA SAYFA, BÖLÜM, SÖZLÜK, FORMÜL HARİTASI
     ================================================================ */
  function anaSayfaCiz(main) {
    var top = toplamIlerleme();
    var yuzde = top.toplam ? Math.round((top.yapilan / top.toplam) * 100) : 0;

    main.innerHTML =
      '<p class="ust-etiket">' + SITE.GENEL.kurs.altBaslik + '</p>' +
      '<h1>' + SITE.GENEL.kurs.ad + '</h1>' +
      '<p class="giris">Her bölümde kısa ve net bir konu özeti, açılır-kapanır matematiksel ispatlar, kaydırıcılarla deneyebileceğiniz etkileşimli simülasyonlar, yeni sayılar üreten sayısal alıştırmalar ve gerçek EKO 303 sınav soruları yer alır. Bölümler kendi içinde bütündür; istediğinizden başlayabilirsiniz.</p>' +
      '<div class="ozet-serit">' +
        '<div class="ozet-kart"><span class="ozet-kart-etiket">Toplam Bölüm</span><span class="ozet-kart-deger">10</span></div>' +
        '<div class="ozet-kart"><span class="ozet-kart-etiket">Canlı Simülasyon</span><span class="ozet-kart-deger">10</span></div>' +
        '<div class="ozet-kart"><span class="ozet-kart-etiket">Çözülen Soru</span><span class="ozet-kart-deger">' + top.yapilan + ' / ' + top.toplam + '</span></div>' +
        '<div class="ozet-kart"><span class="ozet-kart-etiket">İlerleme</span><span class="ozet-kart-deger">%' + yuzde + '</span></div>' +
      '</div>' +
      '<section class="bolum" style="padding-top:16px"><h2>Bölümler</h2><ol class="hafta-listesi" id="ana-liste"></ol></section>' +
      '<section class="bolum">' +
        '<h2>Hızlı Başvuru ve Sınav Araçları</h2>' +
        '<ul class="hafta-listesi">' +
          '<li><a href="#formul"><span class="hafta-sira">∑</span><span class="hafta-govde"><span class="hafta-baslik">Formül ve Sınama Haritası</span><span class="hafta-soru">4 temel fonksiyon kalıbı matrisi, KDRM 7 varsayımı, t ve F testleri özet tablosu ve OVB işaret matrisi — tek sayfada yazdırılabilir.</span></span></a></li>' +
          '<li><a href="#sozluk"><span class="hafta-sira">A–Z</span><span class="hafta-govde"><span class="hafta-baslik">Sözlük ve Matematiksel Notasyon</span><span class="hafta-soru">' + SITE.GENEL.kavramlar.length + ' temel ekonometri kavramı ve ' + SITE.GENEL.notasyon.length + ' simge/notasyon açıklaması — anlık filtrelemeyle.</span></span></a></li>' +
        '</ul>' +
      '</section>';

    var ol = main.querySelector('#ana-liste');
    SITE.LISTE.forEach(function (kod) {
      var b = SITE.bolumler[kod];
      if (!b) return;
      var p = bolumIlerleme(kod);
      var durumSinif = p.toplam > 0 && p.yapilan === p.toplam ? 'tamam' : (p.yapilan > 0 ? 'basladi' : '');
      var oran = p.toplam ? (p.yapilan / p.toplam) : 0;
      var li = document.createElement('li');
      li.innerHTML =
        '<a href="#bolum/' + kod + '">' +
          '<span class="hafta-sira">' + kod + '</span>' +
          '<span class="hafta-govde">' +
            '<span class="hafta-baslik">' + b.baslik + '</span>' +
            '<span class="hafta-soru">' + b.soru + '</span>' +
            '<span class="hafta-etiketler">' + (b.etiketler || []).map(function (e) { return '<span class="etiket-hap">' + e + '</span>'; }).join('') + '</span>' +
          '</span>' +
        '</a>' +
        '<span class="durum ' + durumSinif + '" style="--oran:' + oran.toFixed(2) + '">' + p.yapilan + '/' + p.toplam + '</span>';
      ol.appendChild(li);
    });

    konumCubuguGuncelle(null);
    document.title = SITE.GENEL.kurs.kod + ' — ' + SITE.GENEL.kurs.ad;
    renderMath(main);
  }

  function bolumCiz(main, kod) {
    var b = SITE.bolumler[kod];
    if (!b) { anaSayfaCiz(main); return; }
    main.innerHTML = '';

    var baslikAlani = document.createElement('div');
    baslikAlani.innerHTML =
      '<p class="ust-etiket">Bölüm ' + b.kod + ' / 10 · EKO 303</p>' +
      '<h1>' + b.baslik + '</h1>' +
      '<p class="haftanin-sorusu">' + b.soru + '</p>';
    main.appendChild(baslikAlani);

    // Sayfa içi hızlı gezinme
    var nav = document.createElement('nav');
    nav.className = 'sayfa-ici';
    nav.setAttribute('aria-label', 'Bölüm içi gezinme');
    var linkler = [];
    (b.adimlar || []).forEach(function (a, i) {
      linkler.push('<a href="javascript:void(0)" data-hedef="adim-' + i + '">' + (i + 1) + '. ' + a.baslik + '</a>');
    });
    if (b.alistirmalar && b.alistirmalar.length) linkler.push('<a href="javascript:void(0)" data-hedef="bolum-alistirma">Sayısal Alıştırmalar</a>');
    if ((b.sorular && b.sorular.length) || (b.dogruYanlis && b.dogruYanlis.length)) linkler.push('<a href="javascript:void(0)" data-hedef="bolum-test">Kendini Sına</a>');
    nav.innerHTML = linkler.join('');
    nav.querySelectorAll('a[data-hedef]').forEach(function (a) {
      a.addEventListener('click', function () {
        var hedef = main.querySelector('#' + a.getAttribute('data-hedef'));
        if (hedef) hedef.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    main.appendChild(nav);

    // Beceriler & Sık Yapılan Hata
    if (b.beceriler && b.beceriler.length) {
      var bk = document.createElement('div');
      bk.className = 'beceri-kutu';
      bk.innerHTML = '<h3>Bu bölümü bitirdiğinizde şunları yapabileceksiniz</h3><ul>' +
        b.beceriler.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      main.appendChild(bk);
    }
    if (b.sikHata) {
      main.appendChild(kutuKur({ tip: 'hata', baslik: 'Sık Yapılan Hata — ' + b.sikHata.baslik, metin: b.sikHata.metin }));
    }

    // Adımlar
    (b.adimlar || []).forEach(function (adim, idx) {
      var sec = document.createElement('section');
      sec.className = 'bolum';
      sec.id = 'adim-' + idx;
      sec.innerHTML = '<div class="adim-no">Adım ' + (idx + 1) + '</div><h2>' + adim.baslik + '</h2>';

      if (adim.tahmin) {
        sec.appendChild(coktanSecmeliKur(adim.tahmin, 'tahmin', 'Önce tahmin edin'));
      }
      if (adim.icerik) {
        var gov = document.createElement('div');
        gov.innerHTML = adim.icerik;
        sec.appendChild(gov);
      }
      if (adim.turetim) {
        sec.appendChild(turetimKur(adim.turetim));
      }
      if (adim.turetimler && adim.turetimler.length) {
        adim.turetimler.forEach(function (t) { sec.appendChild(turetimKur(t)); });
      }
      if (adim.kutular) {
        adim.kutular.forEach(function (k) { sec.appendChild(kutuKur(k)); });
      }
      if (adim.simulasyon && SITE.SIMS && SITE.SIMS[adim.simulasyon]) {
        var simDiv = document.createElement('div');
        simDiv.className = 'simulasyon';
        sec.appendChild(simDiv);
        SITE.SIMS[adim.simulasyon](simDiv);
      }
      main.appendChild(sec);
    });

    // Sayısal Alıştırmalar
    if (b.alistirmalar && b.alistirmalar.length) {
      var secAl = document.createElement('section');
      secAl.className = 'bolum';
      secAl.id = 'bolum-alistirma';
      secAl.innerHTML = '<h2>Sayısal Alıştırmalar</h2><p class="giris" style="font-size:15px">Ondalık ayırıcı olarak virgül (<code>2,5</code>) veya nokta (<code>2.5</code>) kullanabilirsiniz. <em>Yeni sayılarla dene</em> düğmesi her tıklamada taze bir sınav sorusu üretir.</p>';
      b.alistirmalar.forEach(function (al) { secAl.appendChild(alistirmaKur(al)); });
      main.appendChild(secAl);
    }

    // Kavram Soruları ve Doğru/Yanlış
    if ((b.sorular && b.sorular.length) || (b.dogruYanlis && b.dogruYanlis.length)) {
      var secS = document.createElement('section');
      secS.className = 'bolum';
      secS.id = 'bolum-test';
      secS.innerHTML = '<h2>Kendini Sına</h2>';
      (b.sorular || []).forEach(function (s, i) {
        secS.appendChild(coktanSecmeliKur(s, 'soru', 'Kavram Sorusu ' + (i + 1)));
      });
      (b.dogruYanlis || []).forEach(function (dy) {
        secS.appendChild(dogruYanlisKur(dy));
      });
      main.appendChild(secS);
    }

    // Bölüm Özeti / Soruya Dönüş
    if (b.ozetDonus) {
      var secOz = document.createElement('section');
      secOz.className = 'bolum';
      secOz.innerHTML = '<h2>Bölümün Sorusuna Dönüş</h2>';
      secOz.appendChild(kutuKur({
        tip: 'cozum',
        baslik: '“' + b.soru + '”',
        metin: '<p>' + b.ozetDonus + '</p>'
      }));
      main.appendChild(secOz);
    }

    // Alt Önceki / Sonraki Gezinme
    var sira = SITE.LISTE.indexOf(kod);
    var prevKod = sira > 0 ? SITE.LISTE[sira - 1] : null;
    var nextKod = sira >= 0 && sira < SITE.LISTE.length - 1 ? SITE.LISTE[sira + 1] : null;
    var altNav = document.createElement('nav');
    altNav.className = 'alt-gezinme';
    altNav.setAttribute('aria-label', 'Bölümler arası geçiş');
    altNav.innerHTML =
      (prevKod ? '<a class="komsu komsu-prev" href="#bolum/' + prevKod + '"><span class="komsu-etiket">← Önceki bölüm</span><span class="komsu-ad">' + prevKod + ' · ' + SITE.bolumler[prevKod].kisaAd + '</span></a>' : '<span></span>') +
      '<a class="tum-bolumler" href="#ana">Tüm bölümler</a>' +
      (nextKod ? '<a class="komsu komsu-next" href="#bolum/' + nextKod + '"><span class="komsu-etiket">Sonraki bölüm →</span><span class="komsu-ad">' + nextKod + ' · ' + SITE.bolumler[nextKod].kisaAd + '</span></a>' : '<span></span>');
    main.appendChild(altNav);

    kavramlariBagla(main);
    renderMath(main);
    konumCubuguGuncelle('Bölüm ' + b.kod + ' › ' + b.kisaAd);
    document.title = 'Bölüm ' + b.kod + ': ' + b.kisaAd + ' — EKO 303';
  }

  function sozlukCiz(main, hedefTerim) {
    var kavramlar = (SITE.GENEL.kavramlar || []).slice().sort(function (a, b) {
      return a.baslik.localeCompare(b.baslik, 'tr');
    });
    main.innerHTML =
      '<p class="ust-etiket">Başvuru · EKO 303</p>' +
      '<h1>Sözlük ve Matematiksel Notasyon</h1>' +
      '<p class="giris">Ders boyunca geçen tüm ekonometri terimleri ve semboller. Aşağıdaki kutuya yazarak anında filtreleyebilirsiniz.</p>' +
      '<div class="sozluk-ara"><input type="text" id="sozluk-filtre" placeholder="Terim veya simge ara… (örn. BLUE, sapma, kukla, R²)" autocomplete="off"></div>' +
      '<section class="bolum" style="padding-top:16px"><h2>Kavramlar Sözlüğü (' + kavramlar.length + ')</h2><dl class="sozluk" id="sozluk-dl"></dl></section>' +
      '<section class="bolum"><h2>Matematiksel Notasyon Tablosu</h2>' +
        '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Simge</th><th>Anlamı</th></tr></thead><tbody id="notasyon-tb"></tbody></table></div>' +
      '</section>';

    var dl = main.querySelector('#sozluk-dl');
    var tb = main.querySelector('#notasyon-tb');

    function doldur(sorgu) {
      var q = katla(sorgu);
      dl.innerHTML = '';
      kavramlar.forEach(function (k) {
        if (q && katla(k.baslik + ' ' + k.terim + ' ' + k.tanim).indexOf(q) < 0) return;
        var dt = document.createElement('dt');
        dt.id = 'terim-' + encodeURIComponent(k.terim);
        dt.innerHTML = k.baslik + ' <a class="sozluk-bolum" href="#bolum/' + k.bolum + '">Bölüm ' + k.bolum + ' →</a>';
        var dd = document.createElement('dd');
        dd.innerHTML = k.tanim;
        dl.appendChild(dt);
        dl.appendChild(dd);
      });
      tb.innerHTML = '';
      (SITE.GENEL.notasyon || []).forEach(function (sat) {
        if (q && katla(sat[0] + ' ' + sat[1]).indexOf(q) < 0) return;
        var tr = document.createElement('tr');
        tr.innerHTML = '<td style="white-space:nowrap">' + sat[0] + '</td><td>' + sat[1] + '</td>';
        tb.appendChild(tr);
      });
      renderMath(main);
    }

    main.querySelector('#sozluk-filtre').addEventListener('input', function (e) { doldur(e.target.value); });
    doldur('');
    if (hedefTerim) {
      var el = main.querySelector('#terim-' + encodeURIComponent(decodeURIComponent(hedefTerim)));
      if (el) {
        setTimeout(function () {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.style.background = 'var(--vurgu-acik)';
        }, 60);
      }
    }
    konumCubuguGuncelle('Başvuru › Sözlük ve Notasyon');
    document.title = 'Sözlük ve Notasyon — EKO 303';
  }

  function formulCiz(main) {
    main.innerHTML =
      '<p class="ust-etiket">Tek Sayfa Sınav Özeti · Yazdırılabilir (Ctrl+P)</p>' +
      '<h1>Formül ve Sınama Haritası</h1>' +
      '<p class="giris">EKO 303 vize ve final sınavları için en kritik formüller, hipotez testi karşılaştırması, 4 fonksiyon kalıbı matrisi ve dışlanmış değişken sapması işaret tablosu.</p>' +

      '<section class="bolum" style="padding-top:16px"><h2>1. SEKK, Varyans ve Uyum İyiliği ($R^2$)</h2>' +
        '<div class="formul-kutu">$$\\hat{\\beta}_2 = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{n\\sum X_i Y_i - (\\sum X_i)(\\sum Y_i)}{n\\sum X_i^2 - (\\sum X_i)^2}, \\quad \\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}, \\quad \\text{Sabitsiz: } \\hat{\\beta}_1 = \\frac{\\sum X_i Y_i}{\\sum X_i^2}$$' +
        '$$\\hat{\\sigma}^2 = \\frac{KKT}{n - k}, \\quad \\widehat{\\text{Var}}(\\hat{\\beta}_2) = \\frac{\\hat{\\sigma}^2}{\\sum x_i^2}, \\quad \\widehat{\\text{Var}}(\\hat{\\beta}_1) = \\frac{\\sum X_i^2}{n\\sum x_i^2}\\hat{\\sigma}^2, \\quad \\text{Cov}(\\hat{\\beta}_1,\\hat{\\beta}_2) = -\\bar{X}\\,\\text{Var}(\\hat{\\beta}_2)$$' +
        '$$TKT = AKT + KKT, \\qquad R^2 = 1 - \\frac{KKT}{TKT}, \\qquad \\bar{R}^2 = 1 - (1 - R^2)\\frac{n - 1}{n - k}, \\qquad r = \\pm\\sqrt{r^2}$$' +
        '$$\\text{Ölçek } (Y^*=w_1 Y,\\; X^*=w_2 X): \\quad \\hat{\\alpha}_1 = w_1\\hat{\\beta}_1, \\quad \\hat{\\alpha}_2 = \\frac{w_1}{w_2}\\hat{\\beta}_2, \\quad t^* = t, \\quad R^{2*} = R^2$$</div>' +
      '</section>' +

      '<section class="bolum"><h2>2. Dört Temel Fonksiyon Kalıbı</h2>' +
        '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Kalıp</th><th>Denklem</th><th>Eğim ($dY/dX$)</th><th>$\\beta_2$ Yorumu</th><th>Esneklik</th></tr></thead><tbody>' +
        '<tr><td><strong>Lin–Lin</strong></td><td>$Y = \\beta_1 + \\beta_2 X$</td><td>$\\beta_2$</td><td>$X\\,+1$ birim $\\to Y\\;+\\beta_2$ birim</td><td>$\\beta_2 (X/Y)$</td></tr>' +
        '<tr><td><strong>Log–Lin</strong></td><td>$\\ln Y = \\beta_1 + \\beta_2 X$</td><td>$\\beta_2 Y$</td><td>$X\\,+1$ birim $\\to Y\\;+\\%(100\\beta_2)$</td><td>$\\beta_2 X$</td></tr>' +
        '<tr><td><strong>Lin–Log</strong></td><td>$Y = \\beta_1 + \\beta_2 \\ln X$</td><td>$\\beta_2 / X$</td><td>$X\\,+\\%1 \\to Y\\;+(\\beta_2/100)$ birim</td><td>$\\beta_2 / Y$</td></tr>' +
        '<tr><td><strong>Log–Log</strong></td><td>$\\ln Y = \\beta_1 + \\beta_2 \\ln X$</td><td>$\\beta_2 (Y/X)$</td><td>$X\\,+\\%1 \\to Y\\;+\\%\\beta_2$</td><td>$\\beta_2$ (sabit)</td></tr>' +
        '<tr><td><strong>Ters (1/X)</strong></td><td>$Y = \\beta_1 + \\beta_2 (1/X)$</td><td>$-\\beta_2 / X^2$</td><td>$X \\to \\infty \\implies Y \\to \\beta_1$</td><td>$-\\beta_2 / (XY)$</td></tr>' +
        '</tbody></table></div>' +
      '</section>' +

      '<section class="bolum"><h2>3. Hipotez Testleri Karşılaştırma Haritası</h2>' +
        '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Test Türü</th><th>Sıfır Hipotezi ($H_0$)</th><th>Test İstatistiği</th><th>Kritik Değer</th></tr></thead><tbody>' +
        '<tr><td>Tekil katsayı</td><td>$\\beta_j = a$</td><td>$\\dfrac{\\hat{\\beta}_j - a}{\\text{se}(\\hat{\\beta}_j)}$</td><td>$\\pm t_{\\alpha/2;\\, n-k}$ (parmak: $\\pm 2$)</td></tr>' +
        '<tr><td>Katsayı bileşimi</td><td>$\\beta_2 + \\beta_3 = 1$</td><td>$\\dfrac{\\hat{\\beta}_2 + \\hat{\\beta}_3 - 1}{\\sqrt{\\text{Var}(\\hat{\\beta}_2)+\\text{Var}(\\hat{\\beta}_3)+2\\text{Cov}}}$</td><td>$\\pm t_{\\alpha/2;\\, n-k}$</td></tr>' +
        '<tr><td>Katsayı eşitliği</td><td>$\\beta_2 = \\beta_3$</td><td>$\\dfrac{\\hat{\\beta}_2 - \\hat{\\beta}_3}{\\sqrt{\\text{Var}(\\hat{\\beta}_2)+\\text{Var}(\\hat{\\beta}_3)-2\\text{Cov}}}$</td><td>$\\pm t_{\\alpha/2;\\, n-k}$</td></tr>' +
        '<tr><td>Çoklu kısıt ($q\\ge 2$)</td><td>$\\beta_4 = \\beta_5 = 0$</td><td>$\\dfrac{(R^2_{UR}-R^2_R)/q}{(1-R^2_{UR})/(n-k)}$</td><td>$F_{\\alpha;\\, q,\\, n-k}$</td></tr>' +
        '<tr><td>Bütünsel anlamlılık</td><td>$\\beta_2 = \\dots = \\beta_k = 0$</td><td>$\\dfrac{R^2/(k-1)}{(1-R^2)/(n-k)}$</td><td>$F_{\\alpha;\\, k-1,\\, n-k}$</td></tr>' +
        '</tbody></table></div>' +
      '</section>' +

      '<section class="bolum"><h2>4. Kukla Değişken ve Dışlanmış Değişken Sapması (OVB)</h2>' +
        '<div class="formul-kutu">$$\\text{Kukla Kuralı: Sabit terimli } \\implies (m - 1) \\text{ kukla}, \\quad \\text{Sabit terimsiz } \\implies m \\text{ kukla}, \\quad \\text{Eğim Kuklası: } Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 D_i + \\beta_4(D_i X_i) + u_i$$' +
        '$$E(\\hat{\\beta}_2) = \\beta_2 + \\beta_3 \\cdot \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)} \\quad \\Longrightarrow \\quad \\begin{cases} \\text{Aynı işaret} \\implies \\text{Pozitif Sapma (+)} \\\\ \\text{Zıt işaret} \\implies \\text{Negatif Sapma (−)} \\\\ \\beta_3=0 \\text{ veya Cov}=0 \\implies \\text{Sapmasız (0)} \\end{cases}$$</div>' +
      '</section>';

    konumCubuguGuncelle('Başvuru › Formül ve Sınama Haritası');
    document.title = 'Formül ve Sınama Haritası — EKO 303';
    renderMath(main);
  }

  /* ================================================================
     YAN MENÜ, ARAMA MODALI VE YÖNLENDİRİCİ
     ================================================================ */
  function konumCubuguGuncelle(metin) {
    var cubuk = document.getElementById('konum-cubugu');
    var ic = document.getElementById('konum-ic');
    if (!cubuk || !ic) return;
    if (!metin) {
      cubuk.hidden = true;
    } else {
      cubuk.hidden = false;
      ic.textContent = metin;
    }
  }

  function yanMenuGuncelle() {
    var ol = document.getElementById('yan-bolumler');
    if (!ol) return;
    var hash = (location.hash || '#ana').replace(/^#/, '');
    ol.innerHTML = '';
    SITE.LISTE.forEach(function (kod) {
      var b = SITE.bolumler[kod];
      if (!b) return;
      var p = bolumIlerleme(kod);
      var sinif = p.toplam > 0 && p.yapilan === p.toplam ? 'tamam' : (p.yapilan > 0 ? 'basladi' : '');
      var oran = p.toplam ? (p.yapilan / p.toplam) : 0;
      var li = document.createElement('li');
      var etkin = hash === 'bolum/' + kod ? ' etkin' : '';
      li.innerHTML =
        '<a href="#bolum/' + kod + '" class="' + etkin + '">' +
          '<span class="yan-sira">' + kod + '</span>' +
          '<span class="yan-metin">' + b.kisaAd + '</span>' +
          '<span class="yan-nokta ' + sinif + '" style="--oran:' + oran.toFixed(2) + '" title="' + p.yapilan + '/' + p.toplam + ' çözüldü"></span>' +
        '</a>';
      ol.appendChild(li);
    });

    document.querySelectorAll('.yan-ek-liste a').forEach(function (a) {
      var r = a.getAttribute('data-rota');
      a.classList.toggle('etkin', hash === r || hash.indexOf(r + '/') === 0);
    });

    var top = toplamIlerleme();
    var yuzde = top.toplam ? Math.round((top.yapilan / top.toplam) * 100) : 0;
    var il = document.getElementById('yan-ilerleme');
    if (il) {
      il.innerHTML =
        '<span>İlerleme: <strong>' + top.yapilan + ' / ' + top.toplam + '</strong> (%' + yuzde + ')</span>' +
        '<div class="yan-ilerleme-bar"><div class="yan-ilerleme-dolgu" style="width:' + yuzde + '%"></div></div>';
    }
  }

  /* Arama Dizini */
  var ARAMA_DIZINI = null;
  function aramaDiziniKur() {
    if (ARAMA_DIZINI) return ARAMA_DIZINI;
    var d = [];
    SITE.LISTE.forEach(function (kod) {
      var b = SITE.bolumler[kod];
      if (!b) return;
      d.push({
        ad: 'Bölüm ' + kod + ': ' + b.baslik,
        yer: 'Bölüm ' + kod,
        ozet: b.soru,
        url: '#bolum/' + kod,
        metin: katla(b.baslik + ' ' + b.kisaAd + ' ' + b.soru + ' ' + (b.etiketler || []).join(' '))
      });
      (b.adimlar || []).forEach(function (a, i) {
        var turBas = (a.turetim ? a.turetim.baslik : '') + ' ' + (a.turetimler ? a.turetimler.map(function (t) { return t.baslik; }).join(' ') : '');
        var kutMet = a.kutular ? a.kutular.map(function (k) { return k.baslik + ' ' + kisaMetin(k.metin); }).join(' ') : '';
        var duz = kisaMetin(a.icerik) + ' ' + turBas + ' ' + kutMet;
        d.push({
          ad: a.baslik,
          yer: 'Bölüm ' + kod + ' · Adım ' + (i + 1),
          ozet: duz.slice(0, 140) + (duz.length > 140 ? '…' : ''),
          url: '#bolum/' + kod,
          metin: katla(a.baslik + ' ' + duz)
        });
      });
    });
    (SITE.GENEL.kavramlar || []).forEach(function (k) {
      d.push({
        ad: k.baslik,
        yer: 'Sözlük · Bölüm ' + k.bolum,
        ozet: kisaMetin(k.tanim),
        url: '#sozluk/' + encodeURIComponent(k.terim),
        metin: katla(k.baslik + ' ' + k.terim + ' ' + k.tanim)
      });
    });
    ARAMA_DIZINI = d;
    return d;
  }

  function aramaKur() {
    var dialog = document.getElementById('ara-panel');
    var kutu = document.getElementById('ara-kutu');
    var durum = document.getElementById('ara-durum');
    var liste = document.getElementById('ara-liste');

    function ac() {
      if (!dialog.open) dialog.showModal();
      kutu.value = '';
      ara('');
      setTimeout(function () { kutu.focus(); }, 20);
    }
    function kapat() { if (dialog.open) dialog.close(); }

    function ara(sorgu) {
      var d = aramaDiziniKur();
      var q = katla(sorgu.trim());
      var eslesen = q ? d.filter(function (x) { return x.metin.indexOf(q) >= 0; }).slice(0, 24) : d.slice(0, 10);
      durum.textContent = q ? (eslesen.length + ' sonuç bulundu') : 'Önerilen bölümler ve kavramlar';
      liste.innerHTML = eslesen.map(function (x) {
        return '<a class="ara-sonuc" href="' + x.url + '">' +
          '<span class="ara-ad">' + x.ad + '</span>' +
          '<span class="ara-yer">' + x.yer + '</span>' +
          '<span class="ara-ozet">' + x.ozet + '</span>' +
        '</a>';
      }).join('');
      liste.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', kapat);
      });
    }

    document.getElementById('ara-ac').addEventListener('click', ac);
    var ustAra = document.getElementById('ust-ara-ac');
    if (ustAra) ustAra.addEventListener('click', ac);
    document.getElementById('ara-kapat').addEventListener('click', kapat);
    kutu.addEventListener('input', function (e) { ara(e.target.value); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) kapat(); });

    document.addEventListener('keydown', function (e) {
      if ((e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) ||
          ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        ac();
      }
    });
  }

  /* Tema & Mobil Menü & İlerleme Yedekleme */
  function arayuzKur() {
    // Tema anahtarı
    var temaBtn = document.getElementById('tema-anahtar');
    function temaYansit() {
      var kar = document.documentElement.getAttribute('data-tema') === 'karanlik';
      temaBtn.setAttribute('aria-checked', String(kar));
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', kar ? '#151C18' : '#E8EFE6');
    }
    temaBtn.addEventListener('click', function () {
      var kar = document.documentElement.getAttribute('data-tema') === 'karanlik';
      var yeni = kar ? 'aydinlik' : 'karanlik';
      document.documentElement.setAttribute('data-tema', yeni);
      try { localStorage.setItem('eko303-tema', yeni); } catch (e) {}
      temaYansit();
    });
    temaYansit();

    // Mobil yan menü
    var yan = document.getElementById('yan-menu');
    var perde = document.getElementById('yan-perde');
    var menuAc = document.getElementById('menu-ac');
    var yanKapat = document.getElementById('yan-kapat');
    function menuDegistir(acik) {
      yan.classList.toggle('acik', acik);
      perde.hidden = !acik;
      if (menuAc) menuAc.setAttribute('aria-expanded', String(acik));
    }
    if (menuAc) menuAc.addEventListener('click', function () { menuDegistir(true); });
    if (yanKapat) yanKapat.addEventListener('click', function () { menuDegistir(false); });
    perde.addEventListener('click', function () { menuDegistir(false); });
    yan.addEventListener('click', function (e) {
      if (e.target.closest('a') && window.innerWidth < 1100) menuDegistir(false);
    });

    // İlerleme yedekle / yükle / sıfırla
    document.getElementById('ilerleme-indir').addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(DURUM, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'eko303-ilerleme.json';
      a.click();
    });
    var dosyaGirdi = document.getElementById('ilerleme-dosya');
    document.getElementById('ilerleme-yukle').addEventListener('click', function () { dosyaGirdi.click(); });
    dosyaGirdi.addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var fr = new FileReader();
      fr.onload = function () {
        try {
          var parsed = JSON.parse(fr.result);
          if (parsed && typeof parsed.cozuldu === 'object') {
            DURUM = parsed;
            ilerlemeYaz(DURUM);
            rotaCiz();
          }
        } catch (err) { alert('Geçersiz yedek dosyası.'); }
      };
      fr.readAsText(f);
    });
    document.getElementById('ilerleme-sifirla').addEventListener('click', function () {
      if (!confirm('Tüm soru ve alıştırma ilerlemeniz sıfırlansın mı?')) return;
      DURUM = { cozuldu: {} };
      ilerlemeYaz(DURUM);
      rotaCiz();
    });
  }

  function rotaCiz() {
    kavramKapat();
    var main = document.getElementById('icerik');
    var hash = (location.hash || '#ana').replace(/^#/, '');
    if (hash.indexOf('bolum/') === 0) {
      bolumCiz(main, hash.slice(6));
    } else if (hash === 'sozluk' || hash.indexOf('sozluk/') === 0) {
      sozlukCiz(main, hash.indexOf('sozluk/') === 0 ? hash.slice(7) : null);
    } else if (hash === 'formul') {
      formulCiz(main);
    } else {
      anaSayfaCiz(main);
    }
    yanMenuGuncelle();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  window.addEventListener('hashchange', rotaCiz);
  document.addEventListener('DOMContentLoaded', function () {
    arayuzKur();
    aramaKur();
    rotaCiz();
  });
})(window);
