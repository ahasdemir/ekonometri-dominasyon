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
    etiketler: ['Keynesyen Tüketim', 'Veri Türleri', 'ARF vs. ÖRF', 'Sistematik Ayrıştırma', 'Simülasyon'],
    beceriler: [
      'ekonometriyi kuramsal iktisat, matematiksel iktisat ve iktisadi istatistikten ayırmak; ekonometrik araştırmanın 8 aşamasını sıralamak',
      'iktisadi aktörleri, amaç fonksiyonlarını, kısıtları ve analiz birimlerini (birey, hane, firma, il, ülke) ayırt etmek',
      'yatay kesit, zaman serisi ve panel veri yapılarını ayırt etmek',
      'sistematik kısım ($E(Y_i\\mid X_i)$) ile hata terimi ($u_i$) ayrımını yapmak; korelasyon ile nedenselliği birbirinden ayırmak',
      'Anakütle Regresyon Fonksiyonu (ARF) ile Örneklem Regresyon Fonksiyonu (ÖRF) arasındaki ilişkiyi açıklamak'
    ],
    sikHata: {
      baslik: 'Korelasyon bulunca nedensellik kanıtlandığını sanmak',
      metin: '<p>İki değişkenin birlikte hareket etmesi (yüksek korelasyon) birinin diğerine neden olduğunu göstermez. Örneğin yaz aylarında dondurma satışları ile boğulma vakaları aynı anda artar; ama dondurma boğulmaya neden olmaz, ortak neden <em>sıcaklık</em>tır. İstatistik bize yalnızca birlikte hareketi ölçer; <strong>nedensellik yönü veriden değil, iktisat teorisinden ve araştırma tasarımından gelir</strong>.</p>'
    },
    adimlar: [
      {
        baslik: 'Teorinin bilimi ile modelleme bilimi: 8 aşamalı araştırma süreci',
        tahmin: {
          id: 'b01-t1',
          kok: 'Başlamadan tahmin edin: Keynes, “gelir arttıkça tüketim artar ama gelirdeki artış kadar artmaz” ($0 < MPC < 1$) der. Bu ifadeyi gerçek verilerle ölçüp $MPC = 0{,}75$ gibi bir sayıya dönüştüren disiplin hangisidir?',
          siklar: [
            { metin: 'Kuramsal iktisat', dogru: false, geri: 'Kuramsal iktisat ilişkinin yönünü ve sınırlarını ($0<MPC<1$) söyler, sayısal ölçüm yapmaz.' },
            { metin: 'Matematiksel iktisat', dogru: false, geri: 'Matematiksel iktisat kuramı kesin (deterministik) bir denkleme döker ($C = \\beta_1 + \\beta_2 Y$), gerçek veriyle tahmin etmez.' },
            { metin: 'Ekonometri', dogru: true, geri: 'Doğru! Ekonometri iktisat kuramına görgül (ampirik) içerik katar, hata terimi ekler ve verilerle tahmin/sınama yapar.' }
          ]
        },
        icerik:
          '<p>Sözcük anlamıyla <span class="k-ref" data-k="ekonometri">ekonometri</span>, “ekonomik ölçüm” demektir. İktisat derslerinde genellikle <strong>teorinin bilimini</strong> görürüz: aktörlerin (tüketici, firma, devlet) belirli <em>kısıtlar</em> altında (bütçe, teknoloji, vergi geliri) belirli <em>amaç fonksiyonlarını</em> (fayda, kâr, toplumsal refah) nasıl maksimize ettiğini inceleriz. Ancak politika yapıcıya “gelir artarsa tüketim artar” demek yetmez; <strong>“gelir 100 TL artarsa tüketim kaç TL artar?”</strong> sorusuna sayısal yanıt gerekir. İşte ekonometri, <em>teorinin bilimi</em> ile gerçek dünyadaki verileri buluşturan <strong>modelleme bilimidir</strong>.</p>' +
          '<p>Ekonometrinin üç ana görevi vardır: (1) <strong>ekonomik ilişkilerin sayısal ölçümü</strong>, (2) <strong>ekonomik önsavların (hipotezlerin) sınanması</strong> ve (3) <strong>yordama (öngörü / politika simülasyonu)</strong>. Bir ekonometrik araştırma şu 8 aşamada ilerler:</p>' +
          '<ol>' +
            '<li><strong>Kuram ya da önsavın oluşturulması:</strong> İktisat teorisinden sınanabilir bir iddia çıkarılır (örn. Keynesyen tüketim kuramı: marjinal tüketim eğilimi $0 < \\beta_2 < 1$ aralığındadır).</li>' +
            '<li><strong>Matematiksel modelin belirlenmesi:</strong> $Y = \\beta_1 + \\beta_2 X$. Bu denklem <em>deterministiktir</em>; aynı gelire sahip herkesin kuruşu kuruşuna aynı tüketimi yapacağını varsayar.</li>' +
            '<li><strong>Ekonometrik modelin belirlenmesi:</strong> $Y_i = \\beta_1 + \\beta_2 X_i + u_i$. Gerçek hayattaki bireysel farklılıkları ve öngörülemeyen şokları yakalamak için stokastik <span class="k-ref" data-k="hata terimi">hata terimi</span> $u_i$ eklenir.</li>' +
            '<li><strong>Verilerin elde edilmesi:</strong> Araştırmanın analiz birimine (birey, hane, firma, il, ülke) uygun yatay kesit, zaman serisi veya panel veri derlenir.</li>' +
            '<li><strong>Parametrelerin tahmin edilmesi:</strong> SEKK (OLS) gibi yöntemlerle bilinmeyen anakütle parametrelerinin ($\\beta_1, \\beta_2$) örneklem tahminleri ($\\hat{\\beta}_1, \\hat{\\beta}_2$) hesaplanır.</li>' +
            '<li><strong>Önsav (hipotez) sınaması:</strong> $t$ ve $F$ testleriyle elde edilen sayıların tesadüf mü yoksa istatistiksel olarak anlamlı bir iktisadi etki mi olduğu sınanır.</li>' +
            '<li><strong>Öngörü (yordama):</strong> Geçerliliği sınanmış model, gelecek dönemler veya yeni birimler için tahmin üretir.</li>' +
            '<li><strong>Politika ve karar amaçlı kullanım:</strong> Vergi indirimi, asgari ücret artışı veya eğitim yatırımı gibi kararların olası etkileri ölçülür.</li>' +
          '</ol>',
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Sözel Sezgi — Matematiksel İktisat ile Ekonometri Arasındaki Fark',
            metin: '<p>Matematiksel iktisat bize <em>ideal bir harita</em> çizer: $C = 1000 + 0{,}75 Y$ der ve gelir $10.000$ TL ise tüketimin tam $8.500$ TL olacağını söyler. Gerçek hayatta ise aynı $10.000$ TL maaşı alan iki kişiden biri $7.200$ TL, diğeri $9.400$ TL harcar; çünkü birinin kirası, çocuğunun okul masrafı veya tasarruf alışkanlığı farklıdır. Ekonometri işte bu gerçek dünya sapmasını $+ u_i$ terimiyle modele dâhil ederek teoriyi veriyle konuşturur.</p>'
          },
          {
            tip: 'ek',
            baslik: 'İktisadi Veri Türleri ve Analiz Birimi (Gujarati Bölüm 1)',
            metin: '<ul><li><strong><span class="k-ref" data-k="yatay kesit">Yatay kesit verisi</span>:</strong> Tek bir zaman diliminde birden fazla birimin (birey, hane, firma, il) gözlemlenmesi. <em>Örn.</em> 2025 yılında 1.200 çalışanın ücreti, eğitimi ve deneyimi.</li><li><strong><span class="k-ref" data-k="zaman serisi">Zaman serisi verisi</span>:</strong> Tek bir birimin ardışık dönemlerde izlenmesi. <em>Örn.</em> Türkiye’nin 1990–2025 yıllık GSYH ve enflasyon serisi (gözlemler zamana bağlı sıralıdır; bu yüzden otokorelasyon riski taşır).</li><li><strong><span class="k-ref" data-k="panel veri">Panel veri</span>:</strong> Aynı birimlerin birden fazla dönem boyunca izlenmesi (yatay kesit + zaman serisi). <em>Örn.</em> 81 ilin 2010–2025 işsizlik oranları.</li></ul>'
          }
        ]
      },
      {
        baslik: 'Çoklu modelleme, sistematik kısım ve hata terimi ($u_i$) ne taşır?',
        icerik:
          '<p>“Regresyon” (Türkçe karşılığı: <em>bağlanım</em>) terimini istatistiğe kazandıran Sir Francis Galton, çok uzun ya da çok kısa boylu anne-babaların çocuklarının ortalama boyunun toplum ortalamasına doğru çekildiğini (“sıradanlığa çekilme”) gözlemlemiştir. Modern ekonometride regresyon, bir bağımlı değişken $Y$’nin <strong>koşullu ortalama değerini</strong> açıklayıcı değişkenler $X$ cinsinden tahmin etmektir.</p>' +
          '<p>Gerçek hayatta bir iktisadi sonuç (örneğin bir bireyin ücreti veya bir ülkenin büyümesi) nadiren tek bir etkene bağlıdır. Ders notlarımızdaki <em>sermaye türleri</em> örneğini düşünelim: bir toplumun ya da bireyin başarısı yalnızca <strong>fiziki sermayeye</strong> değil, aynı zamanda <strong>beşeri sermayeye</strong> (eğitim, sağlık, deneyim) ve <strong>sosyal sermayeye</strong> (güven, ilişkiler ağı, kurumlar) bağlıdır. Bu yüzden modelimizi birden fazla açıklayıcı değişkenle kurar ve iki parçaya ayırırız:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Sistematik ve Sistematik Olmayan Ayrıştırma</span>$$Y_i = \\underbrace{\\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki}}_{\\text{Sistematik Kısım } E(Y_i \\mid X_i)} + \\underbrace{u_i}_{\\text{Sistematik Olmayan (Hata) Terimi}}$$</div>' +
          '<p>Peki modeldeki <strong>hata terimi ($u_i$)</strong> tam olarak nedir? Hata terimi, “işlem hatası” demek değildir; bağımlı değişken $Y_i$’yi etkilediği hâlde modele açıkça yazmadığımız her şeyin toplandığı sepettir. Başlıca 5 kaynağı vardır:</p>' +
          '<ol>' +
            '<li><strong>Dışlanan (ihmal edilen) değişkenler:</strong> Verisi bulunmayan veya ölçülemeyen etkenler (örneğin ücret modelinde doğuştan gelen yetenek, motivasyon, aile desteği).</li>' +
            '<li><strong>İnsan davranışlarındaki içsel rassallık:</strong> Tüm şartlar özdeş olsa bile bireylerin anlık tercihleri değişebilir.</li>' +
            '<li><strong>Ölçüm hataları:</strong> Ankette gelirin yanlış beyan edilmesi veya veride yuvarlama hataları.</li>' +
            '<li><strong>Yalınlık ilkesi (<em>parsimony</em>):</strong> Yüzlerce küçük etkeni modele koymak yerine en temel açıklayıcıları tutup ufak etkileri $u_i$’de bırakmak.</li>' +
            '<li><strong>Fonksiyon kalıbı yaklaşımı:</strong> Gerçekte hafif eğrisel olan bir ilişkiyi doğrusal bir doğruyla yaklaşık temsil etmek.</li>' +
          '</ol>'
      },
      {
        baslik: 'Anakütle Regresyon Fonksiyonu (ARF) ve Örneklem Regresyon Fonksiyonu (ÖRF)',
        icerik:
          '<p>Türkiye’deki tüm çalışanların ücret ve eğitim bilgisine (yani <strong>anakütleye</strong>) ulaşmak hem çok maliyetli hem de çoğu zaman imkânsızdır. Anakütledeki gerçek, ama bizim gözlemleyemediğimiz ortalama ilişkiye <span class="k-ref" data-k="ARF">Anakütle Regresyon Fonksiyonu (ARF)</span> denir. Biz bunun yerine anakütleden rastgele çektiğimiz bir örneklemle (örneğin $n = 1200$ çalışanla) <span class="k-ref" data-k="ÖRF">Örneklem Regresyon Fonksiyonu (ÖRF)</span> tahmin ederiz:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">ARF (Anakütle — Bilinmeyen Gerçek) vs. ÖRF (Örneklem — Bizim Tahminimiz)</span>$$\\text{ARF: } Y_i = \\beta_1 + \\beta_2 X_i + u_i \\qquad \\Longleftrightarrow \\qquad \\text{ÖRF: } Y_i = \\hat{\\beta}_1 + \\hat{\\beta}_2 X_i + \\hat{u}_i = \\hat{Y}_i + \\hat{u}_i$$</div>' +
          '<p><strong>Şapka Kuralı:</strong> Ekonometride üzerinde <strong>şapka olmayan</strong> simgeler ($\\beta_1, \\beta_2, u_i, \\sigma^2$) anakütledeki <em>bilinmeyen gerçekleri</em>; üzerinde <strong>şapka olan</strong> simgeler ($\\hat{\\beta}_1, \\hat{\\beta}_2, \\hat{Y}_i, \\hat{u}_i, \\hat{\\sigma}^2$) ise elimizdeki örneklemden <em>hesapladığımız tahminleri</em> gösterir. Farklı bir örneklem çektiğimizde gerçek ARF hiç kıpırdamaz, ama ÖRF doğrusu hafifçe oynar. Aşağıdaki simülasyonda “Yeni örneklem çek” düğmesine birkaç kez basarak ÖRF’nin gerçek ARF etrafında nasıl salındığını gözlemleyin:</p>',
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Sözel Sezgi — Hata Terimi ($u_i$) ile Kalıntı ($\\hat{u}_i$) Aynı Şey Değildir!',
            metin: '<p>Bir gözlemin gerçek (bilinmeyen) ARF doğrusuna dikey uzaklığı <strong>hata terimi $u_i$</strong>’dir; ARF’yi bilmediğimiz için $u_i$’yi asla doğrudan göremeyiz. Aynı gözlemin bizim çizdiğimiz ÖRF doğrusuna dikey uzaklığı ise <strong>kalıntı $\\hat{u}_i = Y_i - \\hat{Y}_i$</strong>’dir ve veriden tek tek hesaplanabilir. Ekonometrinin tüm sanatı, gözlenebilen $\\hat{u}_i$’leri kullanarak gözlenemeyen $u_i$ ve $\\beta$ hakkında güvenilir çıkarım yapmaktır.</p>'
          }
        ],
        simulasyon: 'sim-arf-orf'
      }
    ],
    sorular: [
      {
        id: 'b01-s1',
        kok: 'Aşağıdakilerden hangisi bir yatay kesit (cross-section) veri setine örnektir?',
        siklar: [
          { metin: 'Türkiye’nin 1980–2025 arası yıllık enflasyon oranları', dogru: false, geri: 'Tek bir ülkenin farklı yıllardaki gözlemi zaman serisidir.' },
          { metin: '2025 yılında Hacettepe Üniversitesindeki 400 öğrencinin not ortalaması ve haftalık çalışma saati', dogru: true, geri: 'Doğru! Tek bir zaman diliminde birden fazla analiz birimi (öğrenci) gözlemlenmektedir.' },
          { metin: '50 firmanın 2015–2025 yılları arasındaki yıllık kâr ve Ar-Ge harcamaları', dogru: false, geri: 'Hem çok birim hem çok dönem bulunduğu için bu bir panel veri setidir.' }
        ]
      },
      {
        id: 'b01-s2',
        kok: 'Örneklem Regresyon Fonksiyonunda $\\hat{u}_i = Y_i - \\hat{Y}_i$ büyüklüğü ile $u_i = Y_i - E(Y_i \\mid X_i)$ büyüklüğü arasındaki temel fark nedir?',
        siklar: [
          { metin: 'Hiçbir fark yoktur; ikisi de her zaman aynı sayıya eşittir.', dogru: false, geri: '$\\hat{\\beta}_1, \\hat{\\beta}_2$ gerçek $\\beta_1, \\beta_2$’den örnekleme hatası kadar saptığı için $\\hat{u}_i$ ve $u_i$ farklıdır.' },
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
        aciklama: '<strong>Doğru (koşullu ortalama anlamında).</strong> $Y_i = \\beta_1 + \\beta_2 X_i + u_i$ modelinin $X_i$’ye koşullu beklenen değeri alındığında $E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i + E(u_i \\mid X_i)$ elde edilir. $E(u_i \\mid X_i) = 0$ (sıfır koşullu ortalama) sağlandığında son terim sıfırlanır ve $E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i$ olur.'
      }
    ],
    ozetDonus: 'Ekonometri, iktisat teorisinin nitel önermesini ($C = f(Y)$) önce stokastik hata terimi ekleyerek ekonometrik modele ($C_i = \\beta_1 + \\beta_2 Y_i + u_i$) dönüştürür, ardından örneklem verisinden ÖRF’yi tahmin ederek hem sayısal büyüklüğü ($\\hat{\\beta}_2$) ölçer hem de bu ölçümün istatistiksel olarak anlamlı olup olmadığını sınar.'
  };

  /* ================================================================
     BÖLÜM 02 — SIRADAN EN KÜÇÜK KARELER (SEKK / OLS) VE İŞLEMCİLER
     ================================================================ */
  SITE.bolumler['02'] = {
    kod: '02',
    no: 2,
    baslik: 'Sıradan En Küçük Kareler (SEKK / OLS), Temel Modeller ve İşlemciler',
    kisaAd: 'SEKK (OLS) ve Türetimler',
    soru: 'Veri noktalarının arasından geçen sonsuz sayıda doğru içinden SEKK en iyi doğruyu nasıl seçer ve kalıntıların toplamı neden daima sıfır olur?',
    etiketler: ['Normal Denklemler', 'Model 1-2-3 İspatları', '∑û=0 İki İspat', 'Var(X) İspatı', 'Simülasyon'],
    beceriler: [
      'kalıntı kareler toplamını ($KKT = \\sum \\hat{u}_i^2$) minimize ederek Model 1 ($\\hat{\\beta}_1, \\hat{\\beta}_2$), Model 2 (sabit terimsiz) ve Model 3 (eğim terimsiz) SEKK tahmincilerini türetmek',
      '$\\sum \\hat{u}_i = 0$ özelliğini hem birinci derece koşulundan (FOC) hem de indirgemeli yöntemle ispatlamak',
      'çoklu regresyonda $k$ bilinmeyenli normal denklemleri kurmak',
      'toplam ($\\sum$), beklenen değer ($E[\\cdot]$), varyans ve kovaryans kurallarını bilmek; $\\text{Var}(X) = E(X^2) - \\mu_X^2$ ve $\\text{Var}(aX) = a^2\\text{Var}(X)$ ispatlarını yapmak',
      'özet istatistiklerden ($\\sum(X_i-\\bar{X})Y_i$, $\\sum(X_i-\\bar{X})^2$, $\\bar{X}$, $\\bar{Y}$) $\\hat{\\beta}_1$ ve $\\hat{\\beta}_2$ hesaplamak'
    ],
    sikHata: {
      baslik: 'Kalıntıların toplamını ($\\sum \\hat{u}_i$) minimize etmeye çalışmak',
      metin: '<p>Neden kalıntıların kendisini değil de <strong>karelerinin</strong> toplamını ($\\sum \\hat{u}_i^2$) minimize ederiz? Çünkü artı ve eksi kalıntılar birbirini götürür; örneğin $+100$ ve $-100$ hata yapan çok kötü bir doğru bile $\\sum \\hat{u}_i = 0$ verir. Karesini almak üç sorunu birden çözer: (1) tüm hataları pozitif kılar, (2) büyük sapmalara daha ağır ceza verir, (3) her noktada türevlenebilir pürüzsüz bir amaç fonksiyonu üretir.</p>'
    },
    adimlar: [
      {
        baslik: 'SEKK amaç fonksiyonu ve birinci derece koşulları (FOC)',
        icerik:
          '<p>Elimizde $(X_1, Y_1), \\dots, (X_n, Y_n)$ şeklinde bir veri bulutu olsun. Bu noktaların arasından sonsuz tane doğru çizebiliriz. Peki “en iyi” doğru hangisidir? <span class="k-ref" data-k="SEKK">Sıradan En Küçük Kareler (SEKK / OLS)</span> yöntemi şu net kuralı koyar: her noktanın doğruya olan dikey mesafesini (<span class="k-ref" data-k="kalıntı">kalıntı</span> $\\hat{u}_i = Y_i - \\hat{Y}_i$) al, karesini hesapla, hepsini topla ve bu <strong>Kalıntı Kareler Toplamını ($KKT = \\sum \\hat{u}_i^2$) en küçük yapan</strong> $(\\hat{\\beta}_1, \\hat{\\beta}_2)$ ikilisini seç.</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Model 1 — SEKK Minimizasyon Problemi ve Çözümü</span>$$\\min_{\\hat{\\beta}_1, \\hat{\\beta}_2} \\sum_{i=1}^n \\hat{u}_i^2 = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i)^2$$ $$\\hat{\\beta}_2 = \\frac{\\sum (X_i - \\bar{X})(Y_i - \\bar{Y})}{\\sum (X_i - \\bar{X})^2} = \\frac{\\sum (X_i - \\bar{X})Y_i}{\\sum (X_i - \\bar{X})^2} = \\frac{\\sum x_i y_i}{\\sum x_i^2}, \\qquad \\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$$</div>' +
          '<p><strong>Formülü sözel okumak:</strong> $\\hat{\\beta}_2$’nin payı $X$ ile $Y$’nin birlikte ne kadar hareket ettiğini (örneklem kovaryansının payı), paydası ise $X$’in kendi başına ne kadar değiştiğini (örneklem varyansının payı) ölçer. Yani eğim katsayısı basitçe <strong>“$X$’teki 1 birimlik değişime karşılık $Y$ ortalama kaç birim hareket ediyor?”</strong> sorusunun oranıdır.</p>',
        turetim: {
          baslik: 'Adım adım türetim: Model 1 için $\\hat{\\beta}_1$ ve $\\hat{\\beta}_2$ formüllerinin çıkarılması (FOC)',
          adimlar: [
            { islem: '$$S(\\hat{\\beta}_1, \\hat{\\beta}_2) = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i)^2$$', gerekce: 'Amaç fonksiyonu yazılır. Minimum noktada her iki parametreye göre kısmi türevler sıfır olmalıdır (Birinci Derece Koşulları — FOC).' },
            { islem: '$$\\frac{\\partial S}{\\partial \\hat{\\beta}_1} = -2 \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i) = 0 \\implies \\sum Y_i - n\\hat{\\beta}_1 - \\hat{\\beta}_2 \\sum X_i = 0$$', gerekce: '1. Normal Denklem: Her iki tarafı $-2$ ve ardından $n$’e bölersek $\\bar{Y} - \\hat{\\beta}_1 - \\hat{\\beta}_2 \\bar{X} = 0 \\implies \\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$ elde edilir. Geometrik olarak SEKK doğrusu daima $(\\bar{X}, \\bar{Y})$ ağırlık merkezinden geçer.' },
            { islem: '$$\\frac{\\partial S}{\\partial \\hat{\\beta}_2} = -2 \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i) X_i = 0$$', gerekce: '2. Normal Denklem: $-2$’ye bölersek $\\sum \\hat{u}_i X_i = 0$ bulunur (kalıntılar $X$ ile tamamen ilişkisizdir).' },
            { islem: '$$\\sum \\left[(Y_i - \\bar{Y}) - \\hat{\\beta}_2 (X_i - \\bar{X})\\right] X_i = 0$$', gerekce: '1. aşamadan bulduğumuz $\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$ ifadesini 2. normal denklemde yerine koyup parantezleri düzenledik.' },
            { islem: '$$\\sum (X_i - \\bar{X})(Y_i - \\bar{Y}) - \\hat{\\beta}_2 \\sum (X_i - \\bar{X})^2 = 0$$', gerekce: '$\\sum (Y_i - \\bar{Y}) = 0$ ve $\\sum (X_i - \\bar{X}) = 0$ olduğu için, $X_i$ yerine $(X_i - \\bar{X})$ yazmak toplamı değiştirmez (çünkü çıkardığımız $\\bar{X}$ sabitinin çarpıldığı toplamlar sıfırdır).' }
          ],
          sonuc: 'Çözümden $\\hat{\\beta}_2 = \\dfrac{\\sum (X_i - \\bar{X})(Y_i - \\bar{Y})}{\\sum (X_i - \\bar{X})^2} = \\dfrac{\\sum (X_i - \\bar{X})Y_i}{\\sum (X_i - \\bar{X})^2}$ ve $\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$ elde edilir.'
        },
        simulasyon: 'sim-ols'
      },
      {
        baslik: 'Üç basit regresyon modeli (Model 1, Model 2, Model 3) ve tüm türetimleri',
        icerik:
          '<p>Vize sınavlarında (örneğin <strong>2020–2021 Güz Arasınavı 2. Soru</strong> ve ders notlarının 6. ile 13. bölümleri) basit regresyonun üç özel biçiminin SEKK türetimleri sıklıkla sorulur. Ne zaman hangisi kullanılır?</p>' +
          '<ul>' +
            '<li><strong>Model 1 (Sabit terimli — standart):</strong> $X=0$ iken $Y$’nin sıfırdan farklı bir başlangıç değeri (örneğin gelir sıfırken otonom tüketim) olabiliyorsa kullanılır.</li>' +
            '<li><strong>Model 2 (Sabit terimsiz / Orijinden geçen):</strong> Teori gereği $X=0$ iken $Y$’nin kesinlikle $0$ olması gerekiyorsa (örneğin üretim sıfırken değişken maliyetin sıfır olması) sabit terim çıkarılır.</li>' +
            '<li><strong>Model 3 (Eğim terimi olmayan / Ortalama modeli):</strong> $Y$’yi açıklayan hiçbir $X$ değişkeni yoksa en iyi tahmin doğrudan örneklem ortalaması $\\bar{Y}$’dir (Bölüm 07’deki bütünsel $F$-testinin kısıtlanmış modeli tam olarak budur!).</li>' +
          '</ul>' +
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Model</th><th>Denklem</th><th>SEKK Tahmincisi</th><th>Kalıntı Özelliği</th></tr></thead><tbody>' +
          '<tr><td><strong>Model 1</strong> (Sabit terimli)</td><td>$Y_i = \\beta_1 + \\beta_2 X_i + u_i$</td><td>$\\hat{\\beta}_2 = \\frac{\\sum x_i y_i}{\\sum x_i^2},\\; \\hat{\\beta}_1 = \\bar{Y}-\\hat{\\beta}_2\\bar{X}$</td><td>$\\sum \\hat{u}_i = 0$ ve $\\sum \\hat{u}_i X_i = 0$</td></tr>' +
          '<tr><td><strong>Model 2</strong> (Orijinden geçen / Sabitsiz)</td><td>$Y_i = \\beta_2 X_i + u_i$</td><td>$\\hat{\\beta}_2 = \\dfrac{\\sum X_i Y_i}{\\sum X_i^2}$</td><td>$\\sum \\hat{u}_i X_i = 0$, fakat genelde $\\sum \\hat{u}_i \\neq 0$!</td></tr>' +
          '<tr><td><strong>Model 3</strong> (Yalnız sabit / Ortalama)</td><td>$Y_i = \\beta_1 + u_i$</td><td>$\\hat{\\beta}_1 = \\bar{Y}$</td><td>$\\sum \\hat{u}_i = 0$</td></tr>' +
          '</tbody></table></div>',
        turetimler: [
          {
            baslik: 'Sınav İspatı (2020–2021 Vize Q2 & Notlar §6): Model 2 (Sabit terimsiz) için $\\hat{\\beta}_2 = \\frac{\\sum X_i Y_i}{\\sum X_i^2}$',
            adimlar: [
              { islem: '$$S(\\hat{\\beta}_2) = \\min \\sum_{i=1}^n \\hat{u}_i^2 = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_2 X_i)^2$$', gerekce: 'Model $Y_i = \\beta_2 X_i + u_i$ (bazı sorularda eğim $\\beta_1$ diye adlandırılabilir; harf fark etmez) için kalıntı $\\hat{u}_i = Y_i - \\hat{\\beta}_2 X_i$ yazılır.' },
              { islem: '$$\\frac{dS}{d\\hat{\\beta}_2} = -2 \\sum_{i=1}^n X_i (Y_i - \\hat{\\beta}_2 X_i) = 0$$', gerekce: 'Birinci derece koşulu (FOC): Her iki taraf $-2$’ye bölünür ve parantez açılır.' },
              { islem: '$$\\sum_{i=1}^n X_i Y_i - \\hat{\\beta}_2 \\sum_{i=1}^n X_i^2 = 0$$', gerekce: '$\\hat{\\beta}_2$ gözlemler boyunca sabit olduğundan toplam işaretinin dışına alınır.' }
            ],
            sonuc: '$\\hat{\\beta}_2 = \\dfrac{\\sum X_i Y_i}{\\sum X_i^2}$. (İkinci türev $\\frac{d^2 S}{d\\hat{\\beta}_2^2} = 2\\sum X_i^2 > 0$ olduğu için bu nokta kesin minimumdur! Dikkat: Model 1’deki gibi ortalamadan sapmalar değil, doğrudan ham $X_i Y_i$ ve $X_i^2$ kullanılır.)'
          },
          {
            baslik: 'Sınav İspatı (Notlar §6 & §13): Model 3 (Eğim terimi olmayan / Ortalama modeli) için $\\hat{\\beta}_1 = \\bar{Y}$',
            adimlar: [
              { islem: '$$S(\\hat{\\beta}_1) = \\min \\sum_{i=1}^n \\hat{u}_i^2 = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1)^2$$', gerekce: 'Model $Y_i = \\beta_1 + u_i$ olduğundan her gözlem için tahmin $\\hat{Y}_i = \\hat{\\beta}_1$ ve kalıntı $\\hat{u}_i = Y_i - \\hat{\\beta}_1$ olur.' },
              { islem: '$$\\frac{dS}{d\\hat{\\beta}_1} = -2 \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1) = 0 \\implies \\sum_{i=1}^n Y_i - \\sum_{i=1}^n \\hat{\\beta}_1 = 0$$', gerekce: 'FOC alınır, $-2$ ile sadeleştirilir ve toplam işaretleri dağıtılır.' },
              { islem: '$$\\sum_{i=1}^n Y_i - n\\hat{\\beta}_1 = 0 \\implies n\\bar{Y} - n\\hat{\\beta}_1 = 0$$', gerekce: 'Sabit bir sayının $n$ kez toplamı $n\\hat{\\beta}_1$’dir ve $\\sum Y_i = n\\bar{Y}$ özdeşliği yazılır.' }
            ],
            sonuc: '$\\hat{\\beta}_1 = \\bar{Y}$. Yani hiçbir açıklayıcı değişken olmadığında kareli hataları en küçük yapan tek sayı örneklem ortalamasıdır!'
          }
        ]
      },
      {
        baslik: 'Kalıntıların toplamının sıfır olması ($\\sum \\hat{u}_i = 0$) ve çoklu regresyon normal denklemleri',
        icerik:
          '<p>Sabit terimli her SEKK regresyonunda — veriler ne kadar dağınık olursa olsun — şu üç cebirsel özellik <strong>otomatik ve kesin</strong> olarak sağlanır:</p>' +
          '<ol>' +
            '<li><strong>$\\sum_{i=1}^n \\hat{u}_i = 0 \\implies \\bar{\\hat{u}} = 0$:</strong> Doğrunun üstünde kalan pozitif kalıntıların toplamı, altında kalan negatif kalıntıların toplamını tam olarak dengeler.</li>' +
            '<li><strong>$\\sum_{i=1}^n \\hat{u}_i X_{ji} = 0$:</strong> Kalıntılar, modeldeki hiçbir açıklayıcı değişkenle doğrusal ilişki taşımaz (eğer taşısaydı o bilgiyi henüz $\\hat{\\beta}_j$’ye aktarmamış olurduk!).</li>' +
            '<li><strong>$\\bar{\\hat{Y}} = \\bar{Y}$:</strong> Tahmin edilen değerlerin ortalaması, gerçek gözlemlerin ortalamasına tam olarak eşittir.</li>' +
          '</ol>' +
          '<p>Modeli birden fazla açıklayıcı değişkenli <strong>çoklu doğrusal regresyon</strong> biçimine ($Y_i = \\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki} + u_i$) genişlettiğimizde de mantık hiç değişmez: amaç fonksiyonunun $k$ parametrenin her birine göre kısmi türevini sıfıra eşitleyerek $k$ bilinmeyenli $k$ tane <span class="k-ref" data-k="normal denklemler">normal denklem</span> elde ederiz.</p>',
        turetimler: [
          {
            baslik: 'İspat 1 & İspat 2 (Notlar §7): Sabit terimli modelde $\\sum \\hat{u}_i = 0$ (FOC + İndirgemeli Yöntem)',
            adimlar: [
              { islem: '$$\\textbf{İspat 1 (FOC): } \\frac{\\partial}{\\partial \\hat{\\beta}_1} \\sum (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i)^2 = -2\\sum (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i) = 0$$', gerekce: 'Her iki tarafı $-2$’ye böldüğümüzde parantez içi doğrudan $\\hat{u}_i$ olduğundan $\\sum \\hat{u}_i = 0$ bir satırda ispatlanır!' },
              { islem: '$$\\textbf{İspat 2 (İndirgemeli): } \\hat{u}_i = Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i = Y_i - (\\bar{Y} - \\hat{\\beta}_2 \\bar{X}) - \\hat{\\beta}_2 X_i$$', gerekce: 'Alternatif (indirgemeli) yolda $\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$ eşitliğini kalıntı tanımında yerine koyarız.' },
              { islem: '$$\\hat{u}_i = (Y_i - \\bar{Y}) - \\hat{\\beta}_2 (X_i - \\bar{X}) \\implies \\sum \\hat{u}_i = \\sum (Y_i - \\bar{Y}) - \\hat{\\beta}_2 \\sum (X_i - \\bar{X})$$', gerekce: 'Terimleri gruplayıp tüm gözlemler üzerinden toplam alırız.' },
              { islem: '$$\\sum (Y_i - \\bar{Y}) = \\sum Y_i - n\\bar{Y} = 0, \\qquad \\sum (X_i - \\bar{X}) = \\sum X_i - n\\bar{X} = 0$$', gerekce: 'Ortalamadan sapmaların toplamı her zaman sıfırdır. Dolayısıyla $\\sum \\hat{u}_i = 0 - \\hat{\\beta}_2(0) = 0$.' }
            ],
            sonuc: 'Her iki yolla da $\\sum_{i=1}^n \\hat{u}_i = 0$ ispatlanmıştır. (Kritik uyarı: Bu özellik yalnızca modelde sabit terim $\\beta_1$ varsa garanti edilir; Model 2’de $\\hat{\\beta}_1$ olmadığı için 1. FOC yoktur ve genelde $\\sum \\hat{u}_i \\neq 0$ olur!)'
          },
          {
            baslik: 'Çoklu Regresyon Normal Denklemleri Türetimi (Notlar §8)',
            adimlar: [
              { islem: '$$\\mathcal{L} = \\min \\sum_{i=1}^n \\hat{u}_i^2 = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_{2i} - \\hat{\\beta}_3 X_{3i} - \\dots - \\hat{\\beta}_k X_{ki})^2$$', gerekce: '$k$ parametreli çoklu doğrusal regresyonda (ÖRF) kalıntı kareler toplamı yazılır.' },
              { islem: '$$\\frac{\\partial \\mathcal{L}}{\\partial \\hat{\\beta}_1} = -2\\sum \\hat{u}_i = 0 \\implies \\sum \\hat{u}_i = 0$$', gerekce: 'Sabit terime göre birinci derece koşulu kalıntı toplamını sıfırlar.' },
              { islem: '$$\\frac{\\partial \\mathcal{L}}{\\partial \\hat{\\beta}_j} = -2\\sum X_{ji}\\hat{u}_i = 0 \\implies \\sum X_{ji}\\hat{u}_i = 0 \\quad (j = 2, 3, \\dots, k)$$', gerekce: 'Her bir açıklayıcı değişken $X_j$ için alınan kısmi türev, kalıntıların o değişkenle dikliğini (sıfır kovaryansını) verir.' }
            ],
            sonuc: 'Toplam $k$ adet normal denklem elde edilir; tam çoklu doğrusal bağlantı yoksa (Varsayım 3.2) bu doğrusal denklem sisteminin tekil bir SEKK çözümü vardır.'
          }
        ]
      },
      {
        baslik: 'İspatların alet çantası: Toplam ($\\sum$), Beklenen Değer ($E[\\cdot]$), Varyans ve Kovaryans',
        icerik:
          '<p>Bundan sonraki tüm bölümlerde yapacağımız sapmasızlık, varyans ve OVB ispatları yalnızca birkaç temel işlemci kuralına dayanır. Ders notlarının 9. bölümünde vurgulandığı gibi büyük resmi şöyle tutun: <strong>anakütlede beklenen değer işlemcisi ($E[\\cdot]$)</strong>, <strong>örneklemde toplam işlemcisi ($\\sum$)</strong> kullanılır.</p>' +
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>İşlemci</th><th>Doğrusal Kurallar ($a, b$ sabit)</th><th>Dikkat Edilecek Yasak!</th></tr></thead><tbody>' +
          '<tr><td><strong>Toplam ($\\sum$)</strong></td><td>$\\sum_{i=1}^n a = na$; $\\sum a X_i = a\\sum X_i$; $\\sum(aX_i + bY_i) = a\\sum X_i + b\\sum Y_i$</td><td>$\\sum(X_i Y_i) \\neq \\sum X_i \\cdot \\sum Y_i$ ve $\\sum(X_i/Y_i) \\neq \\sum X_i / \\sum Y_i$</td></tr>' +
          '<tr><td><strong>Beklenen Değer ($E$)</strong></td><td>$E(a) = a$; $E(aX) = aE(X)$; $E(aX + bY) = aE(X) + bE(Y)$</td><td>$E(XY) \\neq E(X)E(Y)$ (yalnızca bağımsızken eşittir!)</td></tr>' +
          '<tr><td><strong>Varyans ($\\text{Var}$)</strong></td><td>$\\text{Var}(a) = 0$; $\\text{Var}(aX + b) = a^2\\text{Var}(X)$</td><td>Sabit eklemek ($+b$) varyansı değiştirmez; sabitle çarpmak ($aX$) <strong>karesiyle ($a^2$)</strong> dışarı çıkar!</td></tr>' +
          '<tr><td><strong>Kovaryans ($\\text{Cov}$)</strong></td><td>$\\text{Cov}(X,Y) = E[(X - \\mu_X)(Y - \\mu_Y)] = E(XY) - \\mu_X \\mu_Y$</td><td>$>0$: doğru yönlü; $<0$: ters yönlü; $=0$: doğrusal ilişki yok.</td></tr>' +
          '</tbody></table></div>',
        turetimler: [
          {
            baslik: 'İspat (Notlar §9): $\\text{Var}(X) = E(X^2) - \\mu_X^2$ ve Sabitle Çarpımın Varyansı $\\text{Var}(aX) = a^2\\text{Var}(X)$',
            adimlar: [
              { islem: '$$\\text{Var}(X) = E\\left[(X - \\mu_X)^2\\right] = E\\left[X^2 - 2\\mu_X X + \\mu_X^2\\right]$$', gerekce: 'Varyansın tanımı yazılır (ortalamadan sapmaların karesinin beklenen değeri) ve tam kare açılır.' },
              { islem: '$$= E(X^2) - 2\\mu_X E(X) + E(\\mu_X^2) = E(X^2) - 2\\mu_X^2 + \\mu_X^2$$', gerekce: 'Beklenen değerin doğrusallığı kullanılır; $\\mu_X = E(X)$ bir sabit olduğu için $E(\\mu_X^2) = \\mu_X^2$ ve $2\\mu_X$ dışarı çıkar.' },
              { islem: '$$\\implies \\text{Var}(X) = E(X^2) - \\mu_X^2 = E(X^2) - [E(X)]^2$$', gerekce: '$-2\\mu_X^2 + \\mu_X^2 = -\\mu_X^2$ sadeleştirmesiyle kısa hesaplama formülü elde edilir.' },
              { islem: '$$\\text{Var}(aX) = E\\left[(aX - E(aX))^2\\right] = E\\left[a^2(X - \\mu_X)^2\\right] = a^2\\text{Var}(X)$$', gerekce: 'Ölçeklenme kuralı: $E(aX) = a\\mu_X$ yerine konup $a$ ortak parantezine alınınca karesi ($a^2$) beklenen değer dışına çıkar. (Bölüm 04’teki $\\text{Var}(\\hat{\\beta}_2)$ ispatının kilit adımı budur!)' }
            ],
            sonuc: 'Hem $\\text{Var}(X) = E(X^2) - [E(X)]^2$ hem de $\\text{Var}(aX) = a^2\\text{Var}(X)$ ispatlanmıştır.'
          }
        ]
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
    ozetDonus: 'SEKK, tüm gözlemlerin kalıntılarının karelerinin toplamını ($KKT = \\sum \\hat{u}_i^2$) minimize ederek tekil $(\\hat{\\beta}_1, \\hat{\\beta}_2)$ değerlerini bulur. Sabit terime göre alınan birinci derece koşul $-2\\sum \\hat{u}_i = 0$ doğrudan $\\sum \\hat{u}_i = 0$ sonucunu doğurur; Model 2’de $\\hat{\\beta}_2 = \\sum X_i Y_i / \\sum X_i^2$, Model 3’te ise $\\hat{\\beta}_1 = \\bar{Y}$ bulunur.'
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
    etiketler: ['7 Varsayım', 'BLUE', 'Eşanlılık İspatı', '4 Sapmasızlık İspatı', 'Simülasyon'],
    beceriler: [
      'bir modelin parametreler cinsinden doğrusal olup olmadığını ayırt etmek',
      'KDRM’nin 7 varsayımını (1–4: sapmasızlık, 1–6: BLUE, 1–7: kesin $t/F$ testleri) hem sözel iktisadi mantıkla hem matematiksel olarak açıklamak',
      'dışsallığı ($E(u_i \\mid X_i) = 0$) bozan 4 nedeni açıklamak ve eşanlılık / yanlış fonksiyon kalıbı içselliğini cebirsel olarak göstermek',
      'Model 1 ($E(\\hat{\\beta}_2)=\\beta_2$ ve $E(\\hat{\\beta}_1)=\\beta_1$), Model 2 ($E(\\hat{\\beta}_2)=\\beta_2$) ve Model 3 ($E(\\hat{\\beta}_1)=\\beta_1$) sapmasızlık ispatlarının tamamını adım adım yapmak'
    ],
    sikHata: {
      baslik: '$Y_i = \\beta_1 + \\beta_2 X_i^2 + u_i$ modelini doğrusal değil sanmak',
      metin: '<p>KDRM 1. varsayımı <strong>değişkenlerde değil, parametrelerde doğrusallık</strong> arar. $X_i^2$, $\\ln X_i$ veya $1/X_i$ içeren modeller, parametreler ($\\beta_1, \\beta_2$) birinci dereceden ve toplamsal olduğu sürece tamamen doğrusaldır ve SEKK ile tahmin edilebilir. Buna karşılık $Y_i = \\beta_1 + \\beta_2^2 X_i + u_i$ veya $Y_i = \\beta_1 + X_i^{\\beta_2} + u_i$ parametrede doğrusal değildir!</p>'
    },
    adimlar: [
      {
        baslik: 'Klasik Doğrusal Regresyon Modeli (KDRM) 7 Varsayımı ve iktisadi anlamları',
        icerik:
          '<p>Önemli bir ayrımla başlayalım: SEKK formüllerini hesaplamak için hiçbir varsayıma gerek yoktur — bilgisayara hangi sayıları verirseniz verin bir $\\hat{\\beta}_1$ ve $\\hat{\\beta}_2$ çıkarır. Ancak <strong>“Bu bulduğumuz sayılar anakütledeki gerçek $\\beta_1, \\beta_2$ değerlerine güvenilir biçimde yaklaşıyor mu?”</strong> sorusuna evet diyebilmek için <span class="k-ref" data-k="KDRM">KDRM</span> varsayımlarının sağlanması gerekir:</p>' +
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>#</th><th>Varsayım</th><th>Matematiksel İfade</th><th>Sözel Anlamı ve Bozulursa Ne Olur?</th></tr></thead><tbody>' +
          '<tr><td><strong>1</strong></td><td><span class="k-ref" data-k="parametrede doğrusallık">Parametrede doğrusallık</span></td><td>$Y_i = \\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki} + u_i$</td><td>Parametreler ($\\beta$) 1. dereceden ve toplamsal olmalı. Bozulursa klasik SEKK uygulanamaz.</td></tr>' +
          '<tr><td><strong>2</strong></td><td>Rassal örneklem</td><td>$(X_i, Y_i)$ anakütleden rastgele çekilmiş</td><td>Her birimin seçilme şansı eşit olmalı. Bozulursa örneklem anakütleyi temsil etmez (seçim sapması).</td></tr>' +
          '<tr><td><strong>3</strong></td><td>$X$’te değişkenlik ve tam <span class="k-ref" data-k="çoklu doğrusal bağlantı">çoklu bağlantı</span> olmaması</td><td>$\\sum(X_i-\\bar{X})^2 > 0$; hiçbir $X_j$ diğerlerinin tam doğrusal bileşimi değil</td><td>Herkesin eğitimi tam 12 yıl olsa eğitimin ücrete etkisini ölçemeyiz (payda $0$ olur!). Tam çoklu bağlantıda da (örn. kukla tuzağı) tekil çözüm yoktur.</td></tr>' +
          '<tr><td><strong>4</strong></td><td><span class="k-ref" data-k="dışsallık">Sıfır koşullu ortalama (Dışsallık)</span></td><td>$E(u_i \\mid X_i) = 0$</td><td>Model dışındaki etkenlerin ortalaması $X$’in düzeyine göre değişmemeli. <strong>Bozulursa SEKK sapmalı olur!</strong> ($E(\\hat{\\beta}_j) \\neq \\beta_j$)</td></tr>' +
          '<tr><td><strong>5</strong></td><td><span class="k-ref" data-k="sabit varyans">Sabit varyans (Homoskedastisite)</span></td><td>$\\text{Var}(u_i \\mid X_i) = \\sigma^2$</td><td>Hatanın yayılımı $X$’in her düzeyinde aynı olmalı (örn. ortaokul, lise ve üniversite mezunlarında ücret dağılımının genişliği eşit). Bozulursa sapmasızlık kalır ama BLUE gider, klasik $t/F$ bozulur.</td></tr>' +
          '<tr><td><strong>6</strong></td><td><span class="k-ref" data-k="otokorelasyon">Otokorelasyon</span> olmaması</td><td>$\\text{Cov}(u_i, u_j \\mid X) = 0\\;(i\\neq j)$</td><td>Bir gözlemin hatası diğer gözlemin hatasını etkilememeli (özellikle zaman serisinde krizin ertesi yıla sarkması). Bozulursa sapmasızlık kalır ama BLUE ve $t/F$ bozulur.</td></tr>' +
          '<tr><td><strong>7</strong></td><td>Normal dağılım (KNDRM)</td><td>$u_i \\mid X \\sim N(0, \\sigma^2)$</td><td>Hata terimleri normal dağılır. Küçük örneklemlerde kesin $t$ ve $F$ hipotez testleri yapabilmek için eklenir (BLUE için şart değildir!).</td></tr>' +
          '</tbody></table></div>',
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Sözel Sezgi — Sabit Varyans Gerçekçi midir? (Dersteki Tartışma Sorusu)',
            metin: '<p>$\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Eğitim} + u_i$ örneğini düşünelim. Sabit varyans $\\text{Var}(u \\mid \\text{Eğitim}=8) = \\text{Var}(u \\mid \\text{Eğitim}=12) = \\text{Var}(u \\mid \\text{Eğitim}=16) = \\sigma^2$ der. Gerçek hayatta ise ortaokul mezunlarının ücretleri dar bir bantta ($20\\text{–}30$ bin TL) toplanırken, üniversite mezunları arasında asgari ücretle çalışan da CEO maaşı alan da vardır; yani eğitim arttıkça varyans açılır (<em>değişen varyans / heteroskedastisite</em>). Bu yüzden sabit varyans yatay kesitte çoğu zaman idealize edilmiş bir varsayımdır ve ihlalinde sapmasızlık bozulmasa bile standart hataların düzeltilmesi gerekir.</p>'
          },
          {
            tip: 'duzeltme',
            baslik: 'Sınav Altın Kuralı: Dışsallığı ($E(u_i \\mid X_i) = 0$) Bozan 4 Temel Neden',
            metin: '<p>Sınavda “Dışsallık varsayımı neden bozulur?” dendiğinde şu 4 nedeni hem sözel örnekle hem matematiksel ifadeyle yazın:</p><ol><li><strong>İhmal edilen (dışlanan) değişken:</strong> Ücret modelinde <em>yetenek</em> dışlanırsa $u_i$ yeteneği taşır; yetenek eğitimle ilişkili olduğundan $E(u_i \\mid \\text{Eğitim}) \\neq 0$ olur (Bölüm 09).</li><li><strong>Yanlış fonksiyon kalıbı:</strong> Gerçek ilişki $Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 X_i^2 + u_{2i}$ iken karesel terim atılırsa yeni hata $u_{1i} = \\beta_3 X_i^2 + u_{2i}$ olur ve $X_i$ ile korelasyon doğar.</li><li><strong>Ölçüm hatası:</strong> Açıklayıcı değişken $X$’in hatalı ölçülmesi (anket hatası vb.) ölçüm hatasını $u_i$’nin içine atar ve $X$ ile korelasyon yaratır.</li><li><strong>Ters nedensellik / Eşanlılık (Simultaneity):</strong> $X$’in $Y$’yi etkilemesi kadar $Y$’nin de $X$’i etkilemesi (örneğin <em>Gelir $\\leftrightarrow$ Yaşam Memnuniyeti</em> veya <em>Ar-Ge $\\leftrightarrow$ Firma Kârı</em>).</li></ol>'
          }
        ],
        turetimler: [
          {
            baslik: 'Cebirsel İspat (Notlar §10): Ters Nedensellik (Eşanlılık) ve Yanlış Fonksiyon Kalıbı İçselliği Nasıl Yaratır?',
            adimlar: [
              { islem: '$$\\textbf{1) Eşanlılık Sistemi: } \\begin{cases} Y_i = \\beta_1 + \\beta_2 X_i + u_i \\\\ X_i = \\alpha_1 + \\alpha_2 Y_i + v_i \\end{cases}$$', gerekce: 'İki yönlü nedensellik: $X$ (örn. gelir) $Y$’yi (örn. mutluluk) etkilerken, $Y$ de $X$’i etkilemektedir ($\\alpha_2 \\neq 0$).' },
              { islem: '$$X_i = \\alpha_1 + \\alpha_2(\\beta_1 + \\beta_2 X_i + u_i) + v_i \\implies (1 - \\alpha_2 \\beta_2)X_i = (\\alpha_1 + \\alpha_2\\beta_1) + \\alpha_2 u_i + v_i$$', gerekce: 'İlk denklemdeki $Y_i$ ifadesini ikinci denklemde yerine koyup $X_i$ terimlerini solda toplarız.' },
              { islem: '$$X_i = \\frac{\\alpha_1 + \\alpha_2 \\beta_1}{1 - \\alpha_2 \\beta_2} + \\frac{\\alpha_2}{1 - \\alpha_2 \\beta_2} u_i + \\frac{1}{1 - \\alpha_2 \\beta_2} v_i \\implies \\text{Cov}(X_i, u_i) \\neq 0$$', gerekce: '$X_i$ doğrudan $u_i$’nin bir fonksiyonu hâline geldiği için $E(u_i \\mid X_i) \\neq 0$ olur ve SEKK sapmalı çıkar!' },
              { islem: '$$\\textbf{2) Yanlış Kalıp: } Y_i = \\beta_1 + \\beta_2 X_i + \\underbrace{\\beta_3 X_i^2 + u_{2i}}_{u_{1i}} \\implies E(u_{1i} \\mid X_i) = \\beta_3 X_i^2 \\neq 0$$', gerekce: 'Gerçek model kareselken doğrusal model kurulursa $X_i^2$ terimi hata terimi $u_{1i}$’ye sızar ve sıfır koşullu ortalama bozulur.' }
            ],
            sonuc: 'Her iki durumda da $X_i$ ile hata terimi korelasyonlu ($E(u_i \\mid X_i) \\neq 0$) hâle geldiğinden SEKK tahmincisi sapmalı olur.'
          }
        ]
      },
      {
        baslik: 'Gauss–Markov Teoremi (BLUE) ve Tüm Sapmasızlık İspatları (Model 1, 2, 3)',
        icerik:
          '<p>Ekonometrinin en önemli teoremi olan <strong>Gauss–Markov Teoremi</strong>, 7 varsayımın hangi sonucu garanti ettiğini üç net katmana ayırır:</p>' +
          '<ul>' +
            '<li><strong>Varsayım 1–4 sağlanırsa $\\implies$ Sapmasızlık ($E(\\hat{\\beta}_j) = \\beta_j$):</strong> Aynı anakütleden tekrar tekrar örneklem çekip $\\hat{\\beta}_j$ hesaplasaydık, bu tahminlerin uzun dönem ortalaması tam olarak gerçek $\\beta_j$’yi vururdu (hedef tahtasının tam ortasına nişan almak).</li>' +
            '<li><strong>Varsayım 1–6 sağlanırsa $\\implies$ <span class="k-ref" data-k="BLUE">BLUE</span> (En İyi Doğrusal Sapmasız Tahminci):</strong> Sabit varyans (V5) ve otokorelasyonsuzluk (V6) da eklendiğinde SEKK, tüm doğrusal ve sapmasız tahmin ediciler arasında <strong>en küçük varyansa</strong> (en dar saçılıma) sahip rakipsiz tahminci olur.</li>' +
            '<li><strong>Varsayım 1–7 sağlanırsa $\\implies$ Kesin Hipotez Testleri:</strong> Hata terimleri normal dağıldığında (V7), $\\hat{\\beta}_j$ de normal dağılır ve küçük örneklemlerde dahi kesin $t$ ve $F$ testleri yapılabilir. <em>Unutmayın: BLUE için Varsayım 7 gerekmez!</em></li>' +
          '</ul>' +
          '<p>Ders notlarının 11. ve 13. bölümlerinde vize için özellikle vurgulanan <strong>dört sapmasızlık ispatının tamamı</strong> aşağıda açılır–kapanır hâlde yer almaktadır. Hepsinde ortak olan kritik hamleyi fark edin: önce $\\hat{\\beta}$’yı gerçek anakütle modeli ($Y_i = \\dots + u_i$) cinsinden yaz, sonra beklenen değer al ve <strong>Varsayım 4 ($E(u_i \\mid X) = 0$)</strong> ile hata terimini sıfırla!</p>',
        turetimler: [
          {
            baslik: 'İspat 1 (Model 1 Eğim): SEKK Eğim Katsayısının Sapmasızlığı — $E(\\hat{\\beta}_2) = \\beta_2$',
            adimlar: [
              { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum (X_i - \\bar{X}) Y_i}{\\sum (X_i - \\bar{X})^2} = \\frac{\\sum x_i y_i}{\\sum x_i^2}, \\qquad w_i = \\frac{X_i - \\bar{X}}{\\sum (X_i - \\bar{X})^2}$$', gerekce: 'Sapma gösteriminde $x_i = X_i - \\bar{X}$ ve $y_i = Y_i - \\bar{Y}$ yazılır. Yardımcı özellikler: $\\sum x_i = \\sum X_i - n\\bar{X} = 0$, dolayısıyla $\\sum w_i = 0$ ve $\\sum w_i X_i = \\frac{\\sum x_i X_i}{\\sum x_i^2} = \\frac{\\sum x_i^2}{\\sum x_i^2} = 1$.' },
              { islem: '$$\\hat{\\beta}_2 = \\sum_{i=1}^n w_i Y_i = \\sum_{i=1}^n w_i (\\beta_1 + \\beta_2 X_i + u_i) = \\beta_1 \\underbrace{\\sum w_i}_{0} + \\beta_2 \\underbrace{\\sum w_i X_i}_{1} + \\sum_{i=1}^n w_i u_i$$', gerekce: 'Gerçek anakütle modeli $Y_i = \\beta_1 + \\beta_2 X_i + u_i$ (Varsayım 1) yerine konur ve toplam dağıtılır. (Sapma formunda doğrudan $y_i = \\beta_2 x_i + (u_i - \\bar{u})$ yazarak da aynı sonuca ulaşılır.)' },
              { islem: '$$\\hat{\\beta}_2 = \\beta_2 + \\sum_{i=1}^n w_i u_i = \\beta_2 + \\frac{\\sum (X_i - \\bar{X}) u_i}{\\sum (X_i - \\bar{X})^2}$$', gerekce: 'Bu eşitlik tahmincinin “gerçek parametre + örnekleme hatası” biçimindeki temel ayrışımıdır.' },
              { islem: '$$E(\\hat{\\beta}_2 \\mid X) = E(\\beta_2 \\mid X) + \\frac{\\sum (X_i - \\bar{X})\\, E(u_i \\mid X)}{\\sum (X_i - \\bar{X})^2} = \\beta_2 + 0 = \\beta_2$$', gerekce: '$\\beta_2$ anakütle sabiti, $X_i$ koşullama altında sabit gibi dışarı çıkar. <strong>Kilit adım:</strong> Varsayım 4 ($E(u_i \\mid X) = 0$) ile ikinci terim sıfırlanır!' }
            ],
            sonuc: '$E(\\hat{\\beta}_2) = \\beta_2$: Model 1’de SEKK eğim tahmincisi sapmasızdır!'
          },
          {
            baslik: 'İspat 2 (Model 1 Sabit Terim — Notlar §11): SEKK Sabit Terim Tahmincisinin Sapmasızlığı — $E(\\hat{\\beta}_1) = \\beta_1$',
            adimlar: [
              { islem: '$$Y_i = \\beta_1 + \\beta_2 X_i + u_i \\implies \\bar{Y} = \\beta_1 + \\beta_2 \\bar{X} + \\bar{u}$$', gerekce: 'Anakütle modelinin tüm gözlemler üzerinden örneklem ortalaması alınır ($\\bar{u} = \\frac{1}{n}\\sum u_i$).' },
              { islem: '$$\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X} = (\\beta_1 + \\beta_2 \\bar{X} + \\bar{u}) - \\hat{\\beta}_2 \\bar{X}$$', gerekce: 'SEKK sabit terim formülünde $\\bar{Y}$ yerine yukarıdaki anakütle ortalaması yerleştirilir.' },
              { islem: '$$\\hat{\\beta}_1 = \\beta_1 - (\\hat{\\beta}_2 - \\beta_2)\\bar{X} + \\bar{u}$$', gerekce: '$\\bar{X}$ ortak parantezine alınarak sadeleştirilir.' },
              { islem: '$$E(\\hat{\\beta}_1 \\mid X) = \\beta_1 - E(\\hat{\\beta}_2 - \\beta_2 \\mid X)\\bar{X} + E(\\bar{u} \\mid X)$$', gerekce: 'Her iki tarafın $X$’e koşullu beklenen değeri alınır.' },
              { islem: '$$= \\beta_1 - (\\beta_2 - \\beta_2)\\bar{X} + 0 = \\beta_1$$', gerekce: 'İspat 1’den $E(\\hat{\\beta}_2 \\mid X) = \\beta_2$ ve Varsayım 4’ten $E(\\bar{u} \\mid X) = \\frac{1}{n}\\sum E(u_i \\mid X) = 0$ olduğu için son iki terim sıfırlanır.' }
            ],
            sonuc: '$E(\\hat{\\beta}_1) = \\beta_1$: Sabit terim tahmincisi $\\hat{\\beta}_1$ de sapmasızdır!'
          },
          {
            baslik: 'İspat 3 (Model 2 Sabit Terimsiz — Notlar §11 & §13): $Y_i = \\beta_2 X_i + u_i$ Modelinde $E(\\hat{\\beta}_2) = \\beta_2$',
            adimlar: [
              { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum X_i Y_i}{\\sum X_i^2}$$', gerekce: 'Bölüm 02’de türettiğimiz Model 2 SEKK eğim tahmincisi yazılır.' },
              { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum X_i (\\beta_2 X_i + u_i)}{\\sum X_i^2} = \\frac{\\beta_2 \\sum X_i^2 + \\sum X_i u_i}{\\sum X_i^2} = \\beta_2 + \\frac{\\sum X_i u_i}{\\sum X_i^2}$$', gerekce: 'Gerçek model $Y_i = \\beta_2 X_i + u_i$ yerine konur ve kesir iki parçaya ayrılır.' },
              { islem: '$$E(\\hat{\\beta}_2 \\mid X) = \\beta_2 + \\frac{\\sum X_i \\, E(u_i \\mid X)}{\\sum X_i^2} = \\beta_2 + 0 = \\beta_2$$', gerekce: 'Koşullu beklenen değer alınır ve dışsallık varsayımı ($E(u_i \\mid X) = 0$) ile hata terimi sıfırlanır.' }
            ],
            sonuc: '$E(\\hat{\\beta}_2) = \\beta_2$: Gerçek anakütle doğrusu gerçekten orijinden geçiyorsa, Model 2 tahmincisi de sapmasızdır.'
          },
          {
            baslik: 'İspat 4 (Model 3 Yalnız Sabit — Notlar §11): $Y_i = \\beta_1 + u_i$ Modelinde $E(\\hat{\\beta}_1) = \\beta_1$',
            adimlar: [
              { islem: '$$\\hat{\\beta}_1 = \\bar{Y} = \\frac{\\sum_{i=1}^n Y_i}{n}$$', gerekce: 'Model 3 için SEKK tahmincisi örneklem ortalaması $\\bar{Y}$’dir.' },
              { islem: '$$\\hat{\\beta}_1 = \\frac{\\sum_{i=1}^n (\\beta_1 + u_i)}{n} = \\frac{n\\beta_1 + \\sum u_i}{n} = \\beta_1 + \\bar{u}$$', gerekce: 'Gerçek model $Y_i = \\beta_1 + u_i$ yerine konur ve toplam bölünür.' },
              { islem: '$$E(\\hat{\\beta}_1) = \\beta_1 + E(\\bar{u}) = \\beta_1 + \\frac{1}{n}\\sum_{i=1}^n E(u_i) = \\beta_1$$', gerekce: '$E(u_i) = 0 \\implies E(\\bar{u}) = 0$ olduğundan sonuç doğrudan $\\beta_1$’e eşit olur.' }
            ],
            sonuc: '$E(\\hat{\\beta}_1) = \\beta_1$: Örneklem ortalaması anakütle ortalamasının sapmasız tahmincisidir!'
          }
        ],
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
          { metin: 'Hâlâ BLUE’dur, hiçbir sorun olmaz.', dogru: false, geri: 'BLUE için Varsayım 5 (sabit varyans) ve Varsayım 6 (otokorelasyonsuzluk) şarttır.' }
        ]
      }
    ],
    ozetDonus: 'SEKK tahmincisinin sapmasız olması için Varsayım 1–4 (özellikle dışsallık $E(u_i \\mid X_i)=0$) yeterlidir; tüm doğrusal sapmasız tahminciler arasında en küçük varyansa sahip (BLUE) olması için Varsayım 5–6 (sabit varyans ve otokorelasyonsuzluk) gerekir; küçük örneklem $t$ ve $F$ testleri için ise Varsayım 7 (normallik) eklenir.'
  };
})(window);
