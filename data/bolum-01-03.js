(function (kok) {
  var SITE = kok.SITE = kok.SITE || {};
  SITE.bolumler = SITE.bolumler || {};

  /* ================================================================
     BÖLÜM 01 — EKONOMETRİ NEDİR? MODELLEME, VERİ TÜRLERİ VE ARF–ÖRF
     ================================================================ */
  SITE.bolumler['01'] = {
    kod: '01',
    no: 1,
    baslik: 'Ekonometri Nedir? Modelleme, Veri Türleri ve Regresyonun Niteliği',
    kisaAd: 'Giriş, Veri Türleri ve ARF–ÖRF',
    soru: 'İktisat teorisi “gelir artınca tüketim artar” derken, ekonometri bu nitel önermeyi nasıl ölçülebilir ve sınanabilir bir modele dönüştürür?',
    etiketler: ['Keynesyen Tüketim', 'Veri Türleri', 'ARF vs. ÖRF', 'Simülasyon'],
    beceriler: [
      'ekonometriyi kuramsal iktisat, matematiksel iktisat ve iktisadi istatistikten ayırmak ve ekonometrik araştırmanın 8 aşamasını sıralamak',
      'yatay kesit, zaman serisi ve panel veri yapılarını ayırt etmek',
      'sistematik kısım ($E(Y_i\\mid X_i)$) ile hata terimi ($u_i$) ayrımını yapmak ve korelasyon ile nedenselliği birbirinden ayırmak',
      'Anakütle Regresyon Fonksiyonu (ARF) ile Örneklem Regresyon Fonksiyonu (ÖRF) arasındaki ilişkiyi açıklamak'
    ],
    sikHata: {
      baslik: 'Korelasyon bulunca nedensellik kanıtlandığını sanmak',
      metin: '<p>İki değişkenin birlikte hareket etmesi (yüksek korelasyon) birinin diğerine neden olduğunu göstermez. Örneğin dondurma satışları ile boğulma vakaları yaz aylarında birlikte artar; ortak neden <em>sıcaklık</em>tır. Regresyon çözümlemesinde nedensellik yönü veriden değil, <strong>iktisat teorisinden</strong> gelir.</p>'
    },
    adimlar: [
      {
        baslik: 'Ekonometrinin konusu ve 8 aşamalı araştırma süreci',
        tahmin: {
          id: 'b01-t1',
          kok: 'Başlamadan tahmin edin: Keynes, “gelir arttıkça tüketim artar ama gelirdeki artış kadar artmaz” ($0 < MPC < 1$) der. Bu ifadeyi gerçek verilerle ölçüp $MPC = 0{,}75$ gibi bir sayıya dönüştüren disiplin hangisidir?',
          siklar: [
            { metin: 'Kuramsal iktisat', dogru: false, geri: 'Kuramsal iktisat ilişkinin yönünü ve sınırlarını ($0<MPC<1$) söyler, sayısal ölçüm yapmaz.' },
            { metin: 'Matematiksel iktisat', dogru: false, geri: 'Matematiksel iktisat kuramı kesin (deterministik) bir denkleme döker ($C = \\beta_1 + \\beta_2 Y$), veriyle tahmin etmez.' },
            { metin: 'Ekonometri', dogru: true, geri: 'Doğru! Ekonometri iktisat kuramına görgül (ampirik) içerik katar, hata terimi ekler ve verilerle tahmin/sınama yapar.' }
          ]
        },
        icerik:
          '<p>Sözcük anlamıyla <span class="k-ref" data-k="ekonometri">ekonometri</span>, “ekonomik ölçüm” demektir. Temel olarak üç görev üstlenir: (1) <strong>ekonomik ilişkilerin sayısal ölçümü</strong>, (2) <strong>ekonomik önsavların (hipotezlerin) sınanması</strong> ve (3) <strong>yordama (forecast)</strong>.</p>' +
          '<p>Bir ekonometrik araştırma ders notlarında ele alındığı üzere 8 sistematik aşamada yürütülür:</p>' +
          '<ol>' +
            '<li><strong>Kuram ya da önsavın oluşturulması:</strong> Örn. Keynesyen tüketim kuramı ($0 < \\beta_2 < 1$).</li>' +
            '<li><strong>Matematiksel modelin belirlenmesi:</strong> $Y = \\beta_1 + \\beta_2 X$ (deterministik, kesin ilişki).</li>' +
            '<li><strong>Ekonometrik modelin belirlenmesi:</strong> $Y_i = \\beta_1 + \\beta_2 X_i + u_i$ (stokastik <span class="k-ref" data-k="hata terimi">hata terimi</span> $u_i$ eklenir).</li>' +
            '<li><strong>Verilerin elde edilmesi:</strong> Yatay kesit, zaman serisi veya panel veri derlenir.</li>' +
            '<li><strong>Parametrelerin tahmin edilmesi:</strong> SEKK (OLS) vb. yöntemlerle $\\hat{\\beta}_1, \\hat{\\beta}_2$ hesaplanır.</li>' +
            '<li><strong>Önsav sınaması:</strong> $t$ ve $F$ testleriyle tahminlerin kuramla tutarlılığı sınanır.</li>' +
            '<li><strong>Öngörü (yordama):</strong> Model gelecek dönem veya yeni gözlemler için tahmin üretir.</li>' +
            '<li><strong>Politika ve karar amaçlı kullanım:</strong> Vergi, faiz veya eğitim politikası simüle edilir.</li>' +
          '</ol>',
        kutular: [
          {
            tip: 'ek',
            baslik: 'İktisadi Veri Türleri (Gujarati Bölüm 1)',
            metin: '<ul><li><strong><span class="k-ref" data-k="yatay kesit">Yatay kesit verisi</span>:</strong> Tek dönemde çok birim (örn. 2025 yılında 1200 çalışanın ücreti, eğitimi, deneyimi).</li><li><strong><span class="k-ref" data-k="zaman serisi">Zaman serisi verisi</span>:</strong> Tek birimin ardışık dönemlerdeki verisi (örn. 1990–2025 Türkiye GSYH ve enflasyonu).</li><li><strong><span class="k-ref" data-k="panel veri">Panel veri</span>:</strong> Aynı birimlerin birden fazla dönem boyunca izlenmesi (örn. 81 ilin 2010–2025 işsizlik oranları).</li></ul>'
          }
        ]
      },
      {
        baslik: 'Sistematik kısım, hata terimi ve regresyonun niteliği',
        icerik:
          '<p>“Regresyon” (Türkçe karşılığı: <em>bağlanım</em>) terimini istatistiğe kazandıran Sir Francis Galton, uzun veya kısa boylu anne-babaların çocuklarının ortalama boyunun toplum ortalamasına doğru çekildiğini (“sıradanlığa çekilme”) gözlemlemiştir. Modern ekonometride regresyon, bir bağımlı değişken $Y$\'nin <strong>koşullu ortalama değerini</strong> açıklayıcı değişkenler $X$ cinsinden tahmin etmektir.</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Sistematik ve Sistematik Olmayan Ayrıştırma</span>$$Y_i = \\underbrace{\\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki}}_{\\text{Sistematik Kısım } E(Y_i \\mid X_i)} + \\underbrace{u_i}_{\\text{Sistematik Olmayan (Hata) Terimi}}$$</div>' +
          '<p>Aynı gelire sahip iki hane neden birebir aynı tüketimi yapmaz? Çünkü <span class="k-ref" data-k="hata terimi">hata terimi</span> $u_i$ modelin dışında kalan pek çok etkiyi taşır: (1) veri bulunmadığı için dışlanan değişkenler (servet, aile büyüklüğü, yetenek), (2) insan davranışlarındaki içsel rassallık, (3) ölçüm hataları, (4) yalınlık ilkesi (<em>parsimony</em>) gereği modelin sade tutulması ve (5) yanlış fonksiyon kalıbı yaklaşımları.</p>'
      },
      {
        baslik: 'Anakütle Regresyon Fonksiyonu (ARF) ve Örneklem Regresyon Fonksiyonu (ÖRF)',
        icerik:
          '<p>Tüm hanelerin veya çalışanların oluşturduğu <strong>anakütleye</strong> erişmek neredeyse hiçbir zaman mümkün değildir. Anakütledeki gerçek ortalama ilişkiye <span class="k-ref" data-k="ARF">Anakütle Regresyon Fonksiyonu (ARF)</span> denir:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">ARF (Anakütle — Bilinmeyen Gerçek) vs. ÖRF (Örneklem — Tahmin)</span>$$\\text{ARF: } Y_i = \\beta_1 + \\beta_2 X_i + u_i \\qquad \\Longleftrightarrow \\qquad \\text{ÖRF: } Y_i = \\hat{\\beta}_1 + \\hat{\\beta}_2 X_i + \\hat{u}_i = \\hat{Y}_i + \\hat{u}_i$$</div>' +
          '<p>Elimizdeki tek bir örneklemden elde ettiğimiz <span class="k-ref" data-k="ÖRF">Örneklem Regresyon Fonksiyonu (ÖRF)</span>, ARF\'nin bir tahminidir. Şapkalı simgeler ($\\hat{\\beta}_1, \\hat{\\beta}_2, \\hat{Y}_i, \\hat{u}_i$) her zaman <strong>örneklem tahminlerini</strong>, şapkasız simgeler ($\\beta_1, \\beta_2, u_i$) ise <strong>anakütle büyüklüklerini</strong> gösterir.</p>',
        simulasyon: 'sim-arf-orf'
      }
    ],
    sorular: [
      {
        id: 'b01-s1',
        kok: 'Aşağıdakilerden hangisi bir yatay kesit (cross-section) veri setine örnektir?',
        siklar: [
          { metin: 'Türkiye\'nin 1980–2025 arası yıllık enflasyon oranları', dogru: false, geri: 'Tek bir ülkenin farklı yıllardaki gözlemi zaman serisidir.' },
          { metin: '2025 yılında Hacettepe Üniversitesindeki 400 öğrencinin not ortalaması ve haftalık çalışma saati', dogru: true, geri: 'Doğru! Tek bir zaman diliminde birden fazla analiz birimi (öğrenci) gözlemlenmektedir.' },
          { metin: '50 firmanın 2015–2025 yılları arasındaki yıllık kâr ve Ar-Ge harcamaları', dogru: false, geri: 'Hem çok birim hem çok dönem bulunduğu için bu bir panel veri setidir.' }
        ]
      },
      {
        id: 'b01-s2',
        kok: 'Örneklem Regresyon Fonksiyonunda $\\hat{u}_i = Y_i - \\hat{Y}_i$ büyüklüğü ile $u_i = Y_i - E(Y_i \\mid X_i)$ büyüklüğü arasındaki temel fark nedir?',
        siklar: [
          { metin: 'Hiçbir fark yoktur; ikisi de her zaman aynı sayıya eşittir.', dogru: false, geri: '$\\hat{\\beta}_1, \\hat{\\beta}_2$ gerçek $\\beta_1, \\beta_2$\'den örnekleme hatası kadar saptığı için $\\hat{u}_i$ ve $u_i$ farklıdır.' },
          { metin: '$u_i$ anakütle hata terimidir ve gözlemlenemez; $\\hat{u}_i$ ise örneklem kalıntısıdır ve hesaplanabilir.', dogru: true, geri: 'Doğru! Gerçek ARF bilinmediğinden $u_i$ gözlemlenemez; elimizdeki örneklem tahmininden $\\hat{u}_i$ kalıntılarını hesaplarız.' },
          { metin: '$u_i$ yalnızca doğrusal olmayan modellerde ortaya çıkar.', dogru: false, geri: 'Hata terimi tüm stokastik ekonometrik modellerde bulunur.' }
        ]
      }
    ],
    dogruYanlis: [
      {
        id: 'b01-dy1',
        onerme: '“X ile Y arasında korelasyon ilişkisi olması, bu iki değişken arasında nedensellik ilişkisi olduğunu işaret eder.” (2020–2021 Güz Arasınavı, Soru 4a)',
        dogru: false,
        aciklama: '<strong>Yanlış.</strong> Korelasyon yalnızca iki değişkenin birlikte (doğrusal) hareket etme derecesini ölçer; nedensellik yönünü göstermez. Üçüncü bir gizli değişken (ortak neden) ya da tesadüfi trend güçlü korelasyon yaratabilir. Nedensellik ekonometride iktisat teorisi ve dışsallık varsayımıyla kurulur.'
      },
      {
        id: 'b01-dy2',
        onerme: '“$E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i$ eşitliğinin sağlanması için bağımsız değişken ile hata terimi arasında ilişki olmaması ($E(u_i \\mid X_i) = 0$) varsayımı yeterlidir.” (2020–2021 Güz Arasınavı, Soru 4c)',
        dogru: true,
        aciklama: '<strong>Doğru (koşullu ortalama anlamında).</strong> $Y_i = \\beta_1 + \\beta_2 X_i + u_i$ modelinin $X_i$\'ye koşullu beklenen değeri alındığında $E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i + E(u_i \\mid X_i)$ elde edilir. $E(u_i \\mid X_i) = 0$ (sıfır koşullu ortalama) sağlandığında son terim sıfırlanır ve $E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i$ olur. (Not: Yalnızca $\\text{Cov}(X_i, u_i) = 0$ değil, $E(u_i \\mid X_i) = 0$ koşulunun $E(u_i)=0$ ile birlikte sağlanması gerekir; derste bu varsayım dışsallık olarak vurgulanır.)'
      }
    ],
    ozetDonus: 'Ekonometri, iktisat teorisinin nitel önermesini ($C = f(Y)$) önce stokastik hata terimi ekleyerek ekonometrik modele ($C_i = \\beta_1 + \\beta_2 Y_i + u_i$) dönüştürür, ardından örneklem verisinden ÖRF\'yi tahmin ederek hem sayısal büyüklüğü ($\\hat{\\beta}_2$) ölçer hem de bu ölçümün istatistiksel olarak anlamlı olup olmadığını sınar.'
  };

  /* ================================================================
     BÖLÜM 02 — SIRADAN EN KÜÇÜK KARELER (SEKK / OLS)
     ================================================================ */
  SITE.bolumler['02'] = {
    kod: '02',
    no: 2,
    baslik: 'Sıradan En Küçük Kareler (SEKK / OLS) ve Temel Modeller',
    kisaAd: 'SEKK (OLS) ve Türetimler',
    soru: 'Veri noktalarının arasından geçen sonsuz sayıda doğru içinden SEKK en iyi doğruyu nasıl seçer ve kalıntıların toplamı neden daima sıfır olur?',
    etiketler: ['Normal Denklemler', 'Sabit Terimsiz Model', 'İspatlar', 'Simülasyon'],
    beceriler: [
      'kalıntı kareler toplamını ($KKT = \\sum \\hat{u}_i^2$) minimize ederek $\\hat{\\beta}_1$ ve $\\hat{\\beta}_2$ tahmincilerini türetmek',
      'Model 1 (sabit terimli), Model 2 (orijinden geçen / sabit terimsiz) ve Model 3 (yalnız sabit terimli) için SEKK tahmincilerini çıkarmak',
      '$\\sum \\hat{u}_i = 0$ ve $\\sum \\hat{u}_i X_i = 0$ cebirsel özelliklerini ispatlamak',
      'özet istatistiklerden ($\\sum(X_i-\\bar{X})Y_i$, $\\sum(X_i-\\bar{X})^2$, $\\bar{X}$, $\\bar{Y}$) $\\hat{\\beta}_1$ ve $\\hat{\\beta}_2$ hesaplamak'
    ],
    sikHata: {
      baslik: 'Kalıntıların toplamını ($\sum \hat{u}_i$) minimize etmeye çalışmak',
      metin: '<p>Neden kalıntıların kendisini değil de <strong>karelerinin</strong> toplamını ($\sum \hat{u}_i^2$) minimize ederiz? Çünkü artı ve eksi kalıntılar birbirini götürür; çok kötü bir doğru bile $\sum \hat{u}_i = 0$ verebilir. Karesini almak hem tüm hataları pozitif kılar, hem büyük sapmalara daha ağır ceza verir, hem de türev alınabilir düzgün bir amaç fonksiyonu sağlar.</p>'
    },
    adimlar: [
      {
        baslik: 'SEKK amaç fonksiyonu ve birinci derece koşulları (FOC)',
        icerik:
          '<p>Basit doğrusal regresyon modelimiz $Y_i = \\beta_1 + \\beta_2 X_i + u_i$ olsun. <span class="k-ref" data-k="SEKK">Sıradan En Küçük Kareler (SEKK)</span> yöntemi, gözlenen değerler ile tahmin edilen doğru arasındaki dikey uzaklıkların (<span class="k-ref" data-k="kalıntı">kalıntıların</span>) karelerinin toplamını en küçük yapan $(\\hat{\\beta}_1, \\hat{\\beta}_2)$ çiftini seçer:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">SEKK Minimizasyon Problemi ve Çözümü</span>$$\\min_{\\hat{\\beta}_1, \\hat{\\beta}_2} \\sum_{i=1}^n \\hat{u}_i^2 = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i)^2$$ $$\\hat{\\beta}_2 = \\frac{\\sum (X_i - \\bar{X})(Y_i - \\bar{Y})}{\\sum (X_i - \\bar{X})^2} = \\frac{\\sum (X_i - \\bar{X})Y_i}{\\sum (X_i - \\bar{X})^2} = \\frac{\\sum x_i y_i}{\\sum x_i^2}, \\qquad \\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$$</div>',
        turetim: {
          baslik: 'Adım adım türetim: $\\hat{\\beta}_1$ ve $\\hat{\\beta}_2$ formüllerinin çıkarılması',
          adimlar: [
            { islem: '$$\\frac{\\partial \\sum \\hat{u}_i^2}{\\partial \\hat{\\beta}_1} = -2 \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i) = 0$$', gerekce: '1. Normal Denklem (FOC 1): Her iki tarafı $-2$ ve $n$\'e bölersek $\\bar{Y} - \\hat{\\beta}_1 - \\hat{\\beta}_2 \\bar{X} = 0 \\implies \\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$ elde edilir. Bu, SEKK doğrusunun daima $(\\bar{X}, \\bar{Y})$ ortalama noktasından geçtiğini gösterir.' },
            { islem: '$$\\frac{\\partial \\sum \\hat{u}_i^2}{\\partial \\hat{\\beta}_2} = -2 \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i) X_i = 0$$', gerekce: '2. Normal Denklem (FOC 2): Kalıntıların $X_i$ ile çarpım toplamı sıfırdır ($\\sum \\hat{u}_i X_i = 0$).' },
            { islem: '$$\\sum \\left[(Y_i - \\bar{Y}) - \\hat{\\beta}_2 (X_i - \\bar{X})\\right] X_i = 0$$', gerekce: '$\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$ ifadesini 2. normal denklemde yerine koyduk.' },
            { islem: '$$\\sum (X_i - \\bar{X})(Y_i - \\bar{Y}) - \\hat{\\beta}_2 \\sum (X_i - \\bar{X})^2 = 0$$', gerekce: '$\\sum (Y_i - \\bar{Y}) = 0$ ve $\\sum (X_i - \\bar{X}) = 0$ olduğu için $X_i$ yerine $(X_i - \\bar{X})$ yazabiliriz (ortalamayı çıkarmak toplamı değiştirmez).' }
          ],
          sonuc: 'Çözümden $\\hat{\\beta}_2 = \\dfrac{\\sum (X_i - \\bar{X})(Y_i - \\bar{Y})}{\\sum (X_i - \\bar{X})^2} = \\dfrac{\\sum (X_i - \\bar{X})Y_i}{\\sum (X_i - \\bar{X})^2}$ bulunur.'
        },
        simulasyon: 'sim-ols'
      },
      {
        baslik: 'Üç basit regresyon modeli ve sabit terimsiz model ispatı',
        icerik:
          '<p>Sınavlarda (örneğin <strong>2020–2021 Güz Arasınavı 2. Soru</strong>) sıkça sorulan üç temel basit regresyon kalıbını karşılaştıralım:</p>' +
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Model</th><th>Denklem</th><th>SEKK Tahmincisi</th><th>Kalıntı Özelliği</th></tr></thead><tbody>' +
          '<tr><td><strong>Model 1</strong> (Sabit terimli)</td><td>$Y_i = \\beta_1 + \\beta_2 X_i + u_i$</td><td>$\\hat{\\beta}_2 = \\frac{\\sum x_i y_i}{\\sum x_i^2},\\; \\hat{\\beta}_1 = \\bar{Y}-\\hat{\\beta}_2\\bar{X}$</td><td>$\\sum \\hat{u}_i = 0$ ve $\\sum \\hat{u}_i X_i = 0$</td></tr>' +
          '<tr><td><strong>Model 2</strong> (Orijinden geçen / Sabitsiz)</td><td>$Y_i = \\beta_1 X_i + u_i$</td><td>$\\hat{\\beta}_1 = \\dfrac{\\sum X_i Y_i}{\\sum X_i^2}$</td><td>$\\sum \\hat{u}_i X_i = 0$, fakat genelde $\\sum \\hat{u}_i \\neq 0$!</td></tr>' +
          '<tr><td><strong>Model 3</strong> (Yalnız sabit / Ortalama)</td><td>$Y_i = \\beta_1 + u_i$</td><td>$\\hat{\\beta}_1 = \\bar{Y}$</td><td>$\\sum \\hat{u}_i = 0$</td></tr>' +
          '</tbody></table></div>',
        turetim: {
          baslik: 'Sınav İspatı (2020–2021 Vize Q2): Sabit terimsiz modelde $\\hat{\\beta}_1 = \\frac{\\sum X_i Y_i}{\\sum X_i^2}$',
          adimlar: [
            { islem: '$$\\min_{\\hat{\\beta}_1} KKT = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 X_i)^2$$', gerekce: 'Model $Y_i = \\beta_1 X_i + u_i$ için kalıntı $\\hat{u}_i = Y_i - \\hat{\\beta}_1 X_i$ yazılır.' },
            { islem: '$$\\frac{d(KKT)}{d\\hat{\\beta}_1} = -2 \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 X_i) X_i = 0$$', gerekce: 'Birinci derece koşulu (FOC): $-2$ ile bölünür ve parantez açılır.' },
            { islem: '$$\\sum_{i=1}^n X_i Y_i - \\hat{\\beta}_1 \\sum_{i=1}^n X_i^2 = 0$$', gerekce: '$\\hat{\\beta}_1$ sabit olduğundan toplamın dışına alınır.' }
          ],
          sonuc: '$\\hat{\\beta}_1 = \\dfrac{\\sum X_i Y_i}{\\sum X_i^2}$. (İkinci türev $2\\sum X_i^2 > 0$ olduğundan bu nokta kesin minimumdur!)'
        }
      },
      {
        baslik: 'Kalıntıların toplamının sıfır olması ($\\sum \\hat{u}_i = 0$) ve çoklu regresyon',
        icerik:
          '<p>Sabit terimli her SEKK regresyonunda şu üç cebirsel özellik otomatik olarak (örneklem ne olursa olsun) sağlanır:</p>' +
          '<ol><li>$\\sum_{i=1}^n \\hat{u}_i = 0 \\implies \\bar{\\hat{u}} = 0$</li><li>$\\sum_{i=1}^n \\hat{u}_i X_{ji} = 0$ (kalıntılar tüm açıklayıcı değişkenlerle ilişkisizdir)</li><li>$\\bar{\\hat{Y}} = \\bar{Y}$ (tahminlerin ortalaması gözlemlerin ortalamasına eşittir)</li></ol>' +
          '<p>Çoklu regresyon modelinde ($Y_i = \\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki} + u_i$) aynı minimizasyon prensibi $k$ bilinmeyenli $k$ tane <span class="k-ref" data-k="normal denklemler">normal denklem</span> üretir.</p>',
        turetim: {
          baslik: 'İndirgemeli İspat: Sabit terimli modelde $\\sum \\hat{u}_i = 0$',
          adimlar: [
            { islem: '$$\\sum \\hat{u}_i = \\sum (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i)$$', gerekce: 'Kalıntının tanımı yerine yazılır.' },
            { islem: '$$= \\sum Y_i - n \\hat{\\beta}_1 - \\hat{\\beta}_2 \\sum X_i$$', gerekce: 'Toplam işlemcisi terimlere dağıtılır ($\\sum \\hat{\\beta}_1 = n \\hat{\\beta}_1$).' },
            { islem: '$$= n\\bar{Y} - n(\\bar{Y} - \\hat{\\beta}_2 \\bar{X}) - \\hat{\\beta}_2 (n\\bar{X}) = 0$$', gerekce: '$\\sum Y_i = n\\bar{Y}$, $\\sum X_i = n\\bar{X}$ ve $\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2\\bar{X}$ yerine konduğunda tüm terimler birbirini götürür.' }
          ],
          sonuc: '$\\sum_{i=1}^n \\hat{u}_i = 0$ (Yalnızca modelde sabit terim $\\beta_1$ varken garanti edilir!).'
        }
      }
    ],
    alistirmalar: [
      {
        id: 'b02-a1',
        baslik: 'Sayısal Alıştırma 1 — Özet İstatistiklerden $\\hat{\\beta}_2$ ve $\\hat{\\beta}_1$ Hesabı (Vize Tipi)',
        uret: function (rng, ilk) {
          var sxx = ilk ? 25 : rng.sec([20, 25, 40, 50]);
          var b2 = ilk ? 4 : rng.sec([2, 3, 4, 5, 2.5]);
          var sxy = sxx * b2;
          var n = ilk ? 102 : rng.sec([50, 80, 100, 102]);
          var xbar = ilk ? 2 : rng.tam(2, 6);
          var b1 = ilk ? 2 : rng.tam(1, 5);
          var ybar = b1 + b2 * xbar;
          var sumX = n * xbar, sumY = n * ybar;
          return {
            problem: 'Basit doğrusal regresyon $Y_i = \\beta_1 + \\beta_2 X_i + u_i$ için $n = ' + n + '$, $\\sum X_i = ' + sumX + '$, $\\sum Y_i = ' + sumY + '$, $\\sum(X_i - \\bar{X})Y_i = ' + sxy + '$ ve $\\sum(X_i - \\bar{X})^2 = ' + sxx + '$ verilmiştir. <strong>Sabit terim tahmincisi $\\hat{\\beta}_1$</strong> kaçtır?',
            etiket: 'Cevabınız ($\\hat{\\beta}_1$):',
            birim: '',
            cevap: b1,
            basamak: 2,
            adimlar: [
              'Eğim katsayısı: $\\hat{\\beta}_2 = \\dfrac{\\sum(X_i - \\bar{X})Y_i}{\\sum(X_i - \\bar{X})^2} = \\dfrac{' + sxy + '}{' + sxx + '} = ' + b2 + '$',
              'Örneklem ortalamaları: $\\bar{X} = \\dfrac{' + sumX + '}{' + n + '} = ' + xbar + '$ ve $\\bar{Y} = \\dfrac{' + sumY + '}{' + n + '} = ' + ybar + '$',
              'Sabit terim: $\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X} = ' + ybar + ' - (' + b2 + ')(' + xbar + ') = ' + b1 + '$'
            ]
          };
        }
      },
      {
        id: 'b02-a2',
        baslik: 'Sayısal Alıştırma 2 — Sabit Terimsiz Modelde Eğim Tahmini',
        uret: function (rng, ilk) {
          var sxx = ilk ? 50 : rng.sec([20, 40, 50, 80]);
          var b1 = ilk ? 2.4 : rng.sec([1.5, 2.0, 2.5, 3.0, 2.4]);
          var sxy = Math.round(sxx * b1);
          b1 = sxy / sxx;
          return {
            problem: 'Orijinden geçen $Y_i = \\beta_1 X_i + u_i$ modeli için $\\sum X_i Y_i = ' + sxy + '$ ve $\\sum X_i^2 = ' + sxx + '$ olarak hesaplanmıştır. SEKK tahmincisi $\\hat{\\beta}_1$ kaçtır?',
            etiket: 'Cevabınız ($\\hat{\\beta}_1$):',
            birim: '',
            cevap: b1,
            basamak: 2,
            adimlar: [
              'Sabit terimsiz modelde ortalamadan sapma yerine ham kareler ve çarpımlar kullanılır: $\\hat{\\beta}_1 = \\dfrac{\\sum X_i Y_i}{\\sum X_i^2}$.',
              'Yerine koyarsak: $\\hat{\\beta}_1 = \\dfrac{' + sxy + '}{' + sxx + '} = ' + String(b1).replace('.', ',') + '$.'
            ]
          };
        }
      }
    ],
    sorular: [
      {
        id: 'b02-s1',
        kok: 'Sabit terimli basit doğrusal regresyon doğrusu ($\\hat{Y}_i = \\hat{\\beta}_1 + \\hat{\\beta}_2 X_i$) aşağıdaki noktalardan hangisinden her zaman geçmek zorundadır?',
        siklar: [
          { metin: 'Orijin noktası $(0, 0)$', dogru: false, geri: 'Orijinden yalnızca sabit terimsiz (Model 2) regresyon geçmek zorundadır.' },
          { metin: 'Örneklem ortalamaları noktası $(\\bar{X}, \\bar{Y})$', dogru: true, geri: 'Doğru! $\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$ olduğu için $X = \\bar{X}$ iken $\\hat{Y} = \\bar{Y}$ çıkar.' },
          { metin: 'İlk gözlem noktası $(X_1, Y_1)$', dogru: false, geri: 'Regresyon doğrusu tekil veri noktalarının hiçbirinden geçmek zorunda değildir.' }
        ]
      }
    ],
    ozetDonus: 'SEKK, tüm gözlemlerin kalıntılarının karelerinin toplamını ($KKT = \\sum \\hat{u}_i^2$) minimize ederek tekil $(\\hat{\\beta}_1, \\hat{\\beta}_2)$ değerlerini bulur. Sabit terime göre alınan birinci derece koşul $-2\\sum \\hat{u}_i = 0$ doğrudan $\\sum \\hat{u}_i = 0$ sonucunu doğurur.'
  };

  /* ================================================================
     BÖLÜM 03 — KDRM VARSAYIMLARI VE GAUSS–MARKOV TEOREMİ (BLUE)
     ================================================================ */
  SITE.bolumler['03'] = {
    kod: '03',
    no: 3,
    baslik: 'KDRM Temel Varsayımları ve Gauss–Markov Teoremi (BLUE)',
    kisaAd: 'KDRM Varsayımları ve BLUE',
    soru: 'SEKK tahmincilerinin “sapmasız” ve “en etkin (BLUE)” olmasını garanti eden 7 varsayım nelerdir; hangisi ihlal edilirse sonuçlar nasıl bozulur?',
    etiketler: ['7 Varsayım', 'BLUE', 'Sapmasızlık İspatı', 'Simülasyon'],
    beceriler: [
      'toplam ($\\sum$), beklenen değer ($E[\\cdot]$), varyans ve kovaryans işlemcilerini ispatlarda hatasız kullanmak',
      'bir modelin parametreler cinsinden doğrusal olup olmadığını ayırt etmek',
      'KDRM\'nin 7 varsayımını (1–4: sapmasızlık, 1–6: BLUE, 1–7: çıkarsama) ve dışsallığı bozan 4 nedeni açıklamak',
      '$E(\\hat{\\beta}_2) = \\beta_2$ sapmasızlık ispatını adım adım yapmak'
    ],
    sikHata: {
      baslik: '$Y_i = \\beta_1 + \\beta_2 X_i^2 + u_i$ modelini doğrusal değil sanmak',
      metin: '<p>KDRM 1. varsayımı <strong>değişkenlerde değil, parametrelerde doğrusallık</strong> arar. $X_i^2$, $\\ln X_i$ veya $1/X_i$ içeren modeller parametreler ($\\beta_1, \\beta_2$) birinci dereceden olduğu sürece tamamen doğrusaldır ve SEKK ile tahmin edilebilir. Buna karşılık $Y_i = \\beta_1 + \\beta_2^2 X_i + u_i$ veya $Y_i = \\beta_1 + X_i^{\\beta_2} + u_i$ parametrede doğrusal değildir!</p>'
    },
    adimlar: [
      {
        baslik: 'Klasik Doğrusal Regresyon Modeli (KDRM) 7 Varsayımı',
        icerik:
          '<p>SEKK formüllerini hesaplamak için varsayıma gerek yoktur; ancak elde ettiğimiz $\\hat{\\beta}_j$ tahminlerinin anakütle gerçeğini yansıtması için <span class="k-ref" data-k="KDRM">KDRM</span> varsayımları gerekir:</p>' +
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>#</th><th>Varsayım</th><th>Matematiksel İfade</th><th>Bozulursa Ne Olur?</th></tr></thead><tbody>' +
          '<tr><td><strong>1</strong></td><td><span class="k-ref" data-k="parametrede doğrusallık">Parametrede doğrusallık</span></td><td>$Y_i = \\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki} + u_i$</td><td>SEKK uygulanamaz / yanlış model</td></tr>' +
          '<tr><td><strong>2</strong></td><td>Rassal örneklem</td><td>$(X_i, Y_i)$ bağımsız ve özdeş (i.i.d.)</td><td>Örneklem seçim sapması</td></tr>' +
          '<tr><td><strong>3</strong></td><td>$X$ varyansı $>0$ ve tam <span class="k-ref" data-k="çoklu doğrusal bağlantı">çoklu bağlantı</span> yok</td><td>$\\sum(X_i-\\bar{X})^2 > 0$, tam doğrusal ilişki yok</td><td>SEKK hesaplanamaz (payda 0 / tekil matris)</td></tr>' +
          '<tr><td><strong>4</strong></td><td><span class="k-ref" data-k="dışsallık">Sıfır koşullu ortalama (Dışsallık)</span></td><td>$E(u_i \\mid X_i) = 0$</td><td><strong>Sapmalılık!</strong> $E(\\hat{\\beta}_j) \\neq \\beta_j$</td></tr>' +
          '<tr><td><strong>5</strong></td><td><span class="k-ref" data-k="sabit varyans">Sabit varyans (Homoskedastisite)</span></td><td>$\\text{Var}(u_i \\mid X_i) = \\sigma^2$</td><td>Sapmasız kalır ama BLUE değil; $t/F$ bozulur</td></tr>' +
          '<tr><td><strong>6</strong></td><td><span class="k-ref" data-k="otokorelasyon">Otokorelasyon</span> olmaması</td><td>$\\text{Cov}(u_i, u_j \\mid X) = 0\\;(i\\neq j)$</td><td>Sapmasız kalır ama BLUE değil; $t/F$ bozulur</td></tr>' +
          '<tr><td><strong>7</strong></td><td>Normal dağılım (KNDRM)</td><td>$u_i \\mid X \\sim N(0, \\sigma^2)$</td><td>Küçük örneklemde kesin $t$ ve $F$ dağılımı bozulur</td></tr>' +
          '</tbody></table></div>',
        kutular: [
          {
            tip: 'duzeltme',
            baslik: 'Sınav Altın Kuralı: Dışsallığı ($E(u_i \\mid X_i) = 0$) Bozan 4 Temel Neden',
            metin: '<ol><li><strong>İhmal edilen (dışlanan) değişken:</strong> Örn. ücret modelinde yeteneği dışlamak (Bölüm 09).</li><li><strong>Yanlış fonksiyon kalıbı:</strong> Aslında karesel olan bir ilişkiyi doğrusal kurmak.</li><li><strong>Ölçüm hatası:</strong> Açıklayıcı değişkende hatalı ölçüm.</li><li><strong>Ters nedensellik / Eşanlılık:</strong> $X$\'in $Y$\'yi etkilemesi kadar $Y$\'nin de $X$\'i etkilemesi (arz–talep gibi).</li></ol>'
          }
        ]
      },
      {
        baslik: 'Gauss–Markov Teoremi (BLUE) ve Sapmasızlık İspatı',
        icerik:
          '<p><strong>Gauss–Markov Teoremi:</strong> Varsayım 1–4 sağlandığında SEKK tahmincileri <strong>sapmasızdır</strong> ($E(\\hat{\\beta}_j) = \\beta_j$). Varsayım 5 (sabit varyans) ve Varsayım 6 (otokorelasyonsuzluk) da eklendiğinde SEKK tahmincileri <strong><span class="k-ref" data-k="BLUE">BLUE</span></strong> (<em>Best Linear Unbiased Estimator</em> — En İyi Doğrusal Sapmasız Tahminci) olur. Dikkat: Gauss–Markov teoremi için <strong>Varsayım 7 (Normallik) gerekmez</strong>; normallik yalnızca hipotez testleri ($t, F$) için eklenir!</p>',
        turetim: {
          baslik: 'Klasik Sınav İspatı: SEKK Eğim Katsayısının Sapmasızlığı $E(\\hat{\\beta}_2) = \\beta_2$',
          adimlar: [
            { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum (X_i - \\bar{X}) Y_i}{\\sum (X_i - \\bar{X})^2} = \\sum_{i=1}^n w_i Y_i, \\quad w_i = \\frac{X_i - \\bar{X}}{\\sum (X_i - \\bar{X})^2}$$', gerekce: 'Ağırlık tanımı $w_i$ ile $\\hat{\\beta}_2$ doğrudan $Y_i$\'nin doğrusal bir fonksiyonu olarak yazılır. Dikkat: $\\sum w_i = 0$ ve $\\sum w_i X_i = 1$.' },
            { islem: '$$\\hat{\\beta}_2 = \\sum w_i (\\beta_1 + \\beta_2 X_i + u_i) = \\beta_1 \\underbrace{\\sum w_i}_{0} + \\beta_2 \\underbrace{\\sum w_i X_i}_{1} + \\sum w_i u_i$$', gerekce: 'Gerçek anakütle modeli $Y_i = \\beta_1 + \\beta_2 X_i + u_i$ yerine konur ve toplam dağıtılır (Varsayım 1).' },
            { islem: '$$\\hat{\\beta}_2 = \\beta_2 + \\sum_{i=1}^n w_i u_i$$', gerekce: 'Bu eşitlik $\\hat{\\beta}_2$\'nin gerçek $\\beta_2$ ile hata terimlerinin ağırlıklı toplamına eşit olduğunu gösterir.' },
            { islem: '$$E(\\hat{\\beta}_2 \\mid X) = E(\\beta_2 \\mid X) + \\sum_{i=1}^n w_i \\underbrace{E(u_i \\mid X)}_{0} = \\beta_2$$', gerekce: '$X$\'e koşullu beklenen değer alınır; $w_i$ sabit gibi dışarı çıkar ve Varsayım 4 ($E(u_i \\mid X) = 0$) ile ikinci terim sıfırlanır.' }
          ],
          sonuc: '$E(\\hat{\\beta}_2) = \\beta_2$: SEKK eğim tahmincisi sapmasızdır! (Aynı yöntemle $E(\\hat{\\beta}_1) = \\beta_1$ de ispatlanır.)'
        },
        simulasyon: 'sim-kdrm'
      }
    ],
    sorular: [
      {
        id: 'b03-s1',
        kok: 'Aşağıdaki modellerden hangisi KDRM 1. Varsayımı (parametrede doğrusallık) açısından <strong>geçersizdir</strong>?',
        siklar: [
          { metin: '$Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 X_i^2 + u_i$', dogru: false, geri: 'Geçerlidir: $X_i^2$ değişkende kareseldir ama parametreler ($\\beta_1, \\beta_2, \\beta_3$) doğrusaldır.' },
          { metin: '$\\ln Y_i = \\beta_1 + \\beta_2 \\ln X_i + u_i$', dogru: false, geri: 'Geçerlidir: Çift-log model parametrelerde doğrusaldır.' },
          { metin: '$Y_i = \\beta_1 + \\beta_2^2 X_i + u_i$', dogru: true, geri: 'Doğru! $\\beta_2^2$ ifadesi parametrelerde doğrusal olmadığı için KDRM 1. varsayımını ihlal eder.' },
          { metin: '$Y_i = \\beta_1 + \\beta_2 \\left(\\frac{1}{X_i}\\right) + u_i$', dogru: false, geri: 'Geçerlidir: Ters (reciprocal) model parametrelerde doğrusaldır.' }
        ]
      },
      {
        id: 'b03-s2',
        kok: 'Bir regresyon modelinde sabit varyans (Varsayım 5) bozulmuş (değişen varyans var), ancak Varsayım 1–4 sağlanıyorsa SEKK tahmincisi hakkında ne söylenebilir?',
        siklar: [
          { metin: 'Hem sapmalı hem etkinsizdir.', dogru: false, geri: 'Sapmasızlık için yalnızca Varsayım 1–4 yeterlidir.' },
          { metin: 'Hâlâ sapmasızdır, ancak artık en etkin (BLUE) değildir ve klasik standart hatalar yanlıştır.', dogru: true, geri: 'Doğru! Değişen varyans sapmasızlığı bozmaz, ama minimum varyans (etkinlik) özelliğini ve klasik $t/F$ testlerini bozar.' },
          { metin: 'Hâlâ BLUE\'dur, hiçbir sorun olmaz.', dogru: false, geri: 'BLUE için Varsayım 5 (sabit varyans) ve Varsayım 6 (otokorelasyonsuzluk) şarttır.' }
        ]
      }
    ],
    ozetDonus: 'SEKK tahmincisinin sapmasız olması için Varsayım 1–4 (özellikle dışsallık $E(u_i \\mid X_i)=0$) yeterlidir; tüm doğrusal sapmasız tahminciler arasında en küçük varyansa sahip (BLUE) olması için Varsayım 5–6 (sabit varyans ve otokorelasyonsuzluk) gerekir; küçük örneklem $t$ ve $F$ testleri için ise Varsayım 7 (normallik) eklenir.'
  };
})(window);
