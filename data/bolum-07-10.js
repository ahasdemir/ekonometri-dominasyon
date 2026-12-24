(function (kok) {
  var SITE = kok.SITE = kok.SITE || {};
  SITE.bolumler = SITE.bolumler || {};

  /* ================================================================
     BÖLÜM 07 — ÇOKLU KISITLARIN SINANMASI (F TESTİ) VE BÜTÜNSEL ANLAMLILIK
     ================================================================ */
  SITE.bolumler['07'] = {
    kod: '07',
    no: 7,
    baslik: 'Çoklu Kısıtların Sınanması ($F$ Testi) ve Bütünsel Anlamlılık',
    kisaAd: 'F Testi ve Bütünsel Anlamlılık',
    soru: 'Birden fazla değişkenin “birlikte” etkisiz olup olmadığını neden tek tek $t$ testleriyle değil de $F$ testiyle sınarız?',
    etiketler: ['Kısıtlı vs. Kısıtlanmamış', 'KKT → R² İspatı', 'Bütünsel Anlamlılık', 'Polinomda t vs. F', 'Simülasyon'],
    beceriler: [
      'birden fazla değişken için neden ayrı ayrı $t$ testi yerine ortak $F$ testi gerektiğini iktisadi ve istatistiksel sezgiyle açıklamak',
      'kısıtlanmamış ($UR$) ve kısıtlanmış ($R$) modelleri kurup $q$ (kısıt sayısı) ve $n - k$ serbestlik derecelerini doğru belirlemek',
      '$F$ istatistiğinin $KKT$ biçiminden $R^2$ biçimine ve bütünsel anlamlılık formülüne geçişini ispatlamak',
      'polinom modellerde hangi dereceler arası geçişin $t$ testi, hangisinin $F$ testi gerektirdiğini ayırt etmek'
    ],
    sikHata: {
      baslik: 'Alternatif hipotezi $H_1: \\beta_4 \\neq \\beta_5 \\neq 0$ şeklinde yazmak',
      metin: '<p>$H_0: \\beta_4 = \\beta_5 = 0$ hipotezinin karşıtı <strong>asla “$\\beta_4 \\neq \\beta_5 \\neq 0$” değildir!</strong> Çünkü $\\beta_4 = 0$ ama $\\beta_5 \\neq 0$ olması da $H_0$’ı çürütür; ikisinin birden sıfırdan farklı olması gerekmez. Doğru yazım daima: <strong>$H_1: H_0$ doğru değil</strong> (en az bir katsayı sıfırdan farklıdır).</p>'
    },
    adimlar: [
      {
        baslik: 'Çoklu kısıt $F$ testi: Sözel sezgi, Kısıtlanmamış ($UR$) ve Kısıtlanmış ($R$) modeller',
        icerik:
          '<p>Diyelim ki ücret modelimizde hem <strong>Deneyim ($X_3$)</strong> hem de <strong>Kıdem ($X_4$)</strong> var ve şunu merak ediyoruz: <em>“Deneyim ve kıdemin ikisi birden ücreti etkilemiyor mu?”</em> ($H_0: \\beta_3 = \\beta_4 = 0$). İlk akla gelen fikir, önce $\\beta_3$’e sonra $\\beta_4$’e ayrı ayrı $t$ testi yapmaktır. Peki bu neden yanlış olur? Çünkü deneyim ve kıdem birbiriyle yüksek korelasyonlu (çoklu bağlantılı) iki değişkendir: ikisi birlikte ücreti çok güçlü biçimde açıklıyor olabilir, ama aralarındaki örtüşme yüzünden standart hataları şiştiği için <strong>tek tek $t$ testlerinde ikisi de anlamsız görünebilir!</strong></p>' +
          '<p><span class="k-ref" data-k="F testi">$F$ testi</span> bu tuzağı zekice aşar: <em>“Bu değişkenleri modelden çıkarırsam modelin açıklama gücü (uyumu) ne kadar kötüleşir?”</em> diye sorar. İki model karşılaştırılır:</p>' +
          '<ul><li><strong><span class="k-ref" data-k="kısıtlanmamış model">Kısıtlanmamış Model ($UR$)</span>:</strong> Tüm değişkenlerin içeride olduğu tam model $\\implies R^2_{UR},\\; KKT_{UR}$ ($k$ parametre).</li>' +
          '<li><strong>Kısıtlanmış Model ($R$):</strong> $H_0$’daki $q$ kısıt uygulandıktan sonra kalan alt model $\\implies R^2_R,\\; KKT_R$ ($k - q$ parametre).</li></ul>' +
          '<p>Modele değişken koymak her zaman kalıntı karelerini azaltacağı için daima $KKT_R \\ge KKT_{UR}$ ve $R^2_{UR} \\ge R^2_R$ geçerlidir. Asıl soru şudur: <em>Kısıtı koyduğumuzda oluşan hata artışı ($KKT_R - KKT_{UR}$), serbestlik derecesi başına düşen ortalama gürültüye kıyasla “tesadüf” sayılamayacak kadar büyük mü?</em></p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Çoklu Kısıt $F$ İstatistiği (KKT ve $R^2$ Biçimleri)</span>$$F_{\\text{hes}} = \\frac{(KKT_R - KKT_{UR}) / q}{KKT_{UR} / (n - k)} = \\frac{(R^2_{UR} - R^2_R) / q}{(1 - R^2_{UR}) / (n - k)} \\sim F_{q,\\; n-k}$$</div>' +
          '<p><strong>Karar kuralı:</strong> $F$ istatistiği karelerin oranı olduğundan asla negatif olmaz; test daima <strong>sağ kuyruklu (tek taraflı)</strong> yapılır. $F_{\\text{hes}} > F_{\\alpha;\\, q,\\, n-k}$ ise kısıt koymak modeli ciddi biçimde bozmuş demektir $\\implies$ <strong>$H_0$ reddedilir</strong> (değişkenler birlikte anlamlıdır).</p>',
        turetimler: [
          {
            baslik: 'Adım adım ispat (Notlar §18.6–18.7): $KKT$ Biçiminden $R^2$ Biçimine ve Bütünsel $F$ Formülüne Geçiş',
            adimlar: [
              { islem: '$$R^2 = 1 - \\frac{KKT}{TKT} \\implies KKT = TKT \\cdot (1 - R^2)$$', gerekce: 'Bölüm 04’teki $R^2$ tanımından $KKT$ çekilir. Kritik nokta: Her iki modelin ($UR$ ve $R$) bağımlı değişkeni $Y_i$ aynı olduğu için $TKT$ iki modelde de birebir aynıdır!' },
              { islem: '$$KKT_R - KKT_{UR} = TKT(1 - R^2_R) - TKT(1 - R^2_{UR}) = TKT(R^2_{UR} - R^2_R)$$', gerekce: 'Hem kısıtlanmış hem kısıtlanmamış modelin $KKT$ değerleri $TKT$ cinsinden yazılıp çıkarılır.' },
              { islem: '$$F_{\\text{hes}} = \\frac{TKT(R^2_{UR} - R^2_R) / q}{TKT(1 - R^2_{UR}) / (n - k)} = \\frac{(R^2_{UR} - R^2_R) / q}{(1 - R^2_{UR}) / (n - k)}$$', gerekce: 'Pay ve paydadaki ortak $TKT$ çarpanları sadeleşir; böylece $KKT$ verilmeden yalnızca $R^2_{UR}$ ve $R^2_R$ ile $F_{\\text{hes}}$ hesaplanabilir!' },
              { islem: '$$\\text{Bütünsel test: } H_0: \\beta_2 = \\dots = \\beta_k = 0 \\implies Y_i = \\beta_1 + u_i \\implies R^2_R = 0,\\; q = k - 1$$', gerekce: 'Tüm eğim katsayıları sıfırlandığında geriye yalnızca sabit terimli ortalama modeli kalır ($AKT_R = 0 \\implies R^2_R = 0$). Yerine koyunca $F_{\\text{hes}} = \\frac{R^2/(k-1)}{(1-R^2)/(n-k)}$ bulunur!' }
            ],
            sonuc: 'Üç $F$ formülü de aslında tek ve aynı ilkenin ($KKT$ artışı / gürültü) farklı cebirsel yazılışlarıdır. (Not: Bu geçiş yalnızca $UR$ ve $R$ modellerinin bağımlı değişkeni $Y$ birebir aynıysa geçerlidir!)'
          }
        ],
        kutular: [
          {
            tip: 'duzeltme',
            baslik: 'Notlardaki 3 Önemli Düzeltme (10. Hafta s. 5 ve s. 38)',
            metin: '<ol><li>Kısıtlanmış modelin kısaltması $R^2_{OR}$ değil, <strong>$R^2_R$</strong> ve <strong>$KKT_R$</strong>’dir (<em>Restricted</em>).</li><li>$KKT$’nin açılımı “Kalıntı Kareler Katsayısı” değil, <strong>Kalıntı Kareler Toplamı</strong>dır.</li><li>s. 38’deki Model 1 vs. Model 2 ($R^2_{UR}=0{,}38, R^2_R=0{,}35, q=2, n=1200, k=5$) örneğinde notta $28{,}3$ yazılmış; doğru bölme sonucu $\\frac{(0{,}38-0{,}35)/2}{(1-0{,}38)/1195} = \\frac{0{,}015}{0{,}0005188} \\approx \\mathbf{28{,}91}$’dir ($> 3{,}00$, $H_0$ reddedilir).</li></ol>'
          }
        ],
        simulasyon: 'sim-f-test'
      },
      {
        baslik: 'Bütünsel anlamlılık testi ve polinom modellerde $t$ mi, $F$ mi?',
        icerik:
          '<p><strong><span class="k-ref" data-k="bütünsel anlamlılık">Bütünsel Anlamlılık Testi</span></strong>, bir regresyon çıktısına baktığımızda sorduğumuz ilk büyük sorudur: <em>“Kurduğum model tamamen çöp mü, yoksa en azından bir açıklayıcı değişken $Y$’yi gerçekten açıklıyor mu?”</em> Bu testte sabit terim dışındaki <em>tüm eğim katsayılarının</em> aynı anda sıfır olduğu sınanır ($H_0: \\beta_2 = \\beta_3 = \\dots = \\beta_k = 0$, $q = k - 1$).</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Bütünsel Anlamlılık $F$ İstatistiği</span>$$F_{\\text{hes}} = \\frac{R^2 / (k - 1)}{(1 - R^2) / (n - k)}, \\qquad \\text{Tablo değeri: } F_{\\alpha;\\; k-1,\\; n-k}$$</div>' +
          '<p><strong>Polinom Modellerde (Notlar §22.1–22.4, s. 39–42) Hangi Test Seçilir?</strong> Sınavda bu kısım çok sevilir; tek bakacağınız şey <strong>kısıt sayısı $q$</strong>’dur:</p>' +
          '<ul><li>Ücret–yaş ilişkisi <strong>1. derece (doğrusal) mi, 2. derece (karesel) mi?</strong> ($\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Yaş} + \\beta_3 \\text{Yaş}^2 + u_i$) $\\implies$ Yalnızca $\\text{Yaş}^2$ terimi sınanır: <strong>tek kısıt</strong> ($H_0: \\beta_3 = 0$) $\\implies$ <strong>$t$ testi yeterlidir!</strong></li>' +
          '<li>Ücret–yaş ilişkisi <strong>1. derece mi, 4. derece mi?</strong> $\\implies$ $\\text{Yaş}^2, \\text{Yaş}^3, \\text{Yaş}^4$ birlikte sınanır: <strong>3 kısıt</strong> ($H_0: \\beta_3 = \\beta_4 = \\beta_5 = 0, q=3$) $\\implies$ <strong>$F$ testi gerekir!</strong></li>' +
          '<li>$\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Eğitim} + \\beta_3 \\text{Deneyim} + \\beta_4 \\text{Yaş} + \\beta_5 \\text{Yaş}^2 + \\beta_6 \\text{Yaş}^3 + u_i$ modelinde <strong>“yaşın ücret üzerinde herhangi bir etkisi var mı?”</strong> $\\implies$ Yaşın geçtiği tüm terimler aynı anda sıfırlanır: $H_0: \\beta_4 = \\beta_5 = \\beta_6 = 0$ ($q=3, k=6$) $\\implies$ <strong>$F$ testi gerekir!</strong> (Kısıtlanmış model: $\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Eğitim} + \\beta_3 \\text{Deneyim} + u_i$.)</li></ul>'
      }
    ],
    alistirmalar: [
      {
        id: 'b07-a1',
        baslik: 'Sayısal Alıştırma 1 — Çoklu Kısıt $F$ Testi (2020–21 Final Q1a Tipi)',
        uret: function (rng, ilk) {
          var n = ilk ? 1000 : rng.sec([500, 800, 1000, 1200]);
          var k = 5, q = 2;
          var rur = ilk ? 0.90 : rng.sec([0.80, 0.85, 0.90, 0.75]);
          var rr = ilk ? 0.75 : Number((rur - rng.sec([0.05, 0.10, 0.15])).toFixed(2));
          var fVal = ((rur - rr) / q) / ((1 - rur) / (n - k));
          return {
            problem: 'Gözlem sayısı $n = ' + n + '$ iken Model A ($k=5$, kısıtlanmamış) için $R^2_{UR} = ' + String(rur.toFixed(2)).replace('.', ',') + '$, iki değişkenin dışlandığı Model B (kısıtlanmış, $q=2$) için $R^2_R = ' + String(rr.toFixed(2)).replace('.', ',') + '$ bulunmuştur. <strong>Hesaplanan $F$ istatistiği ($F_{\\text{hes}}$)</strong> kaçtır? (2 ondalık basamakla)',
            etiket: 'Cevabınız ($F_{\\text{hes}}$):',
            birim: '',
            cevap: fVal,
            basamak: 2,
            adimlar: [
              'Pay: $\\dfrac{R^2_{UR} - R^2_R}{q} = \\dfrac{' + String(rur.toFixed(2)).replace('.', ',') + ' - ' + String(rr.toFixed(2)).replace('.', ',') + '}{' + q + '} = ' + String(((rur - rr) / q).toFixed(4)).replace('.', ',') + '$.',
              'Payda: $\\dfrac{1 - R^2_{UR}}{n - k} = \\dfrac{' + String((1 - rur).toFixed(2)).replace('.', ',') + '}{' + (n - k) + '} = ' + String(((1 - rur) / (n - k)).toFixed(6)).replace('.', ',') + '$.',
              '$F_{\\text{hes}} = ' + String(fVal.toFixed(2)).replace('.', ',') + '$ ($> F_{0{,}05;\\,2,\\,' + (n - k) + '} \\approx 3{,}00$ olduğu için $H_0$ reddedilir!).'
            ]
          };
        }
      },
      {
        id: 'b07-a2',
        baslik: 'Sayısal Alıştırma 2 — Bütünsel Anlamlılık $F$ İstatistiği',
        uret: function (rng, ilk) {
          var n = ilk ? 1200 : rng.sec([205, 405, 1005, 1200]);
          var k = 5, q = k - 1;
          var r2 = ilk ? 0.38 : rng.sec([0.25, 0.38, 0.50, 0.60]);
          var fVal = (r2 / q) / ((1 - r2) / (n - k));
          return {
            problem: '4 açıklayıcı değişkenli (sabit dâhil $k = 5$) bir modelde $n = ' + n + '$ ve $R^2 = ' + String(r2.toFixed(2)).replace('.', ',') + '$ elde edilmiştir. Modelin <strong>bütünsel anlamlılık $F$ istatistiği</strong> kaçtır? (2 ondalık)',
            etiket: 'Cevabınız ($F_{\\text{hes}}$):',
            birim: '',
            cevap: fVal,
            basamak: 2,
            adimlar: [
              'Bütünsel anlamlılıkta $q = k - 1 = 4$, $sd_2 = n - k = ' + (n - k) + '$ ve $R^2_R = 0$’dır.',
              '$F_{\\text{hes}} = \\dfrac{' + String(r2.toFixed(2)).replace('.', ',') + ' / 4}{(1 - ' + String(r2.toFixed(2)).replace('.', ',') + ') / ' + (n - k) + '} = ' + String(fVal.toFixed(2)).replace('.', ',') + '$.'
            ]
          };
        }
      }
    ],
    sorular: [
      {
        id: 'b07-s1',
        kok: 'Bütünsel anlamlılık testinde ($H_0: \\beta_2 = \\dots = \\beta_k = 0$) kısıtlanmış modelin $R^2_R$ değeri neden her zaman $0$’dır?',
        siklar: [
          { metin: 'Çünkü tüm eğim katsayıları sıfırlandığında model $Y_i = \\beta_1 + u_i$ olur, açıklayan değişken kalmadığı için $AKT = 0 \\implies R^2_R = 0$ olur.', dogru: true, geri: 'Doğru! Yalnızca sabit terimli (ortalama) model $Y$’deki varyansın hiçbir kısmını açıklayamaz.' },
          { metin: 'Çünkü gözlem sayısı $n$ çok küçüktür.', dogru: false, geri: '$n$ ne kadar büyük olursa olsun eğim katsayısı yoksa $R^2_R = 0$’dır.' },
          { metin: 'Çünkü $F$ testinde $R^2_R$ her zaman $0$ varsayılır.', dogru: false, geri: 'Hayır, yalnızca bütünsel anlamlılık testinde $R^2_R = 0$ olur; kısmi çoklu kısıt testlerinde $R^2_R > 0$ olabilir.' }
        ]
      }
    ],
    ozetDonus: 'Tekil $t$ testleri bir değişkenin <em>diğerleri sabitken</em> katkısına bakar; korelasyonlu iki değişken tek tek anlamsız çıkarken birlikte çok anlamlı olabilir. $F$ testi kısıtlanmamış ve kısıtlanmış modellerin $KKT$ (veya $R^2$) farkını serbestlik derecesine bölerek ortak anlamlılığı doğrudan ölçer.'
  };

  /* ================================================================
     BÖLÜM 08 — KUKLA (NİTEL / GÖLGE) DEĞİŞKENLER VE TUZAK
     ================================================================ */
  SITE.bolumler['08'] = {
    kod: '08',
    no: 8,
    baslik: 'Kukla (Gölge) Değişkenli Modeller ve Kukla Değişken Tuzağı',
    kisaAd: 'Kukla Değişkenler ve Tuzak',
    soru: 'Cinsiyet, şehir veya yapay zekâ aracı tercihi gibi sayısal olmayan kategorik özellikleri regresyona nasıl katarız ve neden tüm kategorileri sabit terimle birlikte ekleyemeyiz?',
    etiketler: ['Referans Grup', 'Kukla Tuzağı İspatı', '3 Şehir & AI Örneği', 'Simülasyon'],
    beceriler: [
      'iki değerli ($D_i \\in \\{0,1\\}$) ve $m$ kategorili kukla değişken modellerini kurmak ve referans grubu seçmek',
      'kukla değişken tuzağının neden tam çoklu doğrusal bağlantı ($D_1 + \\dots + D_m = 1$) yarattığını cebirsel olarak göstermek',
      'sabit terimli ($m-1$ kukla) ve sabit terimsiz ($m$ kukla) modeller arasındaki parametre ilişkilerini ($\\beta_1 = \\alpha_1,\\; \\beta_2 = \\alpha_2 - \\alpha_1$) ispatlamak',
      'kukla değişkenli modellerde ikili fark ($t$ testi) ve toplam kategori etkisi ($F$ testi) hipotezlerini kurmak'
    ],
    sikHata: {
      baslik: '$m$ kategorili bir nitel değişken için sabit terimli modele $m$ tane kukla koymak',
      metin: '<p>4 mevsim veya 3 şehir için sabit terimli bir modele tüm kategorilerin kuklalarını eklerseniz ($Y_i = \\beta_0 + \\beta_1 D_{1i} + \\beta_2 D_{2i} + \\beta_3 D_{3i} + u_i$), her gözlem için $D_{1i} + D_{2i} + D_{3i} = 1$ olduğundan <strong><span class="k-ref" data-k="kukla değişken tuzağı">kukla değişken tuzağı</span></strong> oluşur ve model tahmin edilemez! Altın Kural: Sabit terim varsa <strong>$m - 1$ kukla</strong> (1 grup referans), sabit terim yoksa <strong>$m$ kukla</strong>.</p>'
    },
    adimlar: [
      {
        baslik: 'İki değerli ve çok kategorili kukla değişkenler: sözel sezgi ve paralel doğrular',
        icerik:
          '<p>Eğitim yılı, yaş ve deneyim sayısal olarak ölçülebilen <em>nicel</em> değişkenlerdir. Oysa iktisatta cinsiyet, engellilik, medeni durum, yaşanılan şehir, yaş grubu (genç 18–34, orta yaş 35–59, yaşlı 60+) veya öğrencinin kullandığı yapay zekâ aracı gibi <em>nitel (kategorik)</em> özellikler de sonucu belirler. Bunlara keyfi olarak “Ankara=1, İstanbul=2, İzmir=3” sayısı veremeyiz (çünkü İzmir, Ankara’nın 3 katı değildir!). Bunun yerine her kategori için yalnızca <strong>$1$ (özelliğe sahip)</strong> ve <strong>$0$ (sahip değil)</strong> değerlerini alan bir <span class="k-ref" data-k="kukla değişken">kukla (gölge / dummy) değişken</span> tanımlarız.</p>' +
          '<p><strong>Geometrik olarak ne yapar?</strong> Modele eklenen bir kukla değişken, iki grup için regresyon doğrusunun <strong>eğimini değiştirmez, yalnızca dikey kesişimini (sabit terimini) paralel biçimde aşağı veya yukarı kaydırır</strong>. Sabit terim $\\beta_1$ her zaman tüm kuklaların sıfır olduğu <strong><span class="k-ref" data-k="referans grup">referans (baz) grubun</span></strong> ortalamasını verir; her kukla katsayısı ise o grubun referans gruba kıyasla <em>farkını</em> ölçer.</p>' +
          '<p><strong>İki gruplu örnek (s. 43):</strong> $\\text{Ücret}_i = 31.500 - 6.200\\,D_{\\text{Engelli},i}$ ($D=1$ engelli ise, $0$ değilse):</p>' +
          '<ul><li>Engelli olmayanlar (referans grup, $D=0$): $E(Y \\mid D=0) = \\beta_1 = 31.500\\text{ TL}$.</li>' +
          '<li>Engelli bireyler ($D=1$): $E(Y \\mid D=1) = \\beta_1 + \\beta_2 = 31.500 - 6.200 = 25.300\\text{ TL}$.</li>' +
          '<li>İki grup arasındaki fark: $\\beta_2 = -6.200\\text{ TL}$ (engelli bireyler ortalama $6.200$ TL daha az kazanmaktadır).</li></ul>' +
          '<p><strong>Üç kategorili örnek (Ankara, İstanbul, İzmir — s. 45–47):</strong> Ankara ($D_1$) referans seçilip dışarıda bırakılır; $D_2$ (İstanbul) ve $D_3$ (İzmir) modele eklenir:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Sabit Terimli Model ($m-1$ kukla) vs. Sabit Terimsiz Model ($m$ kukla)</span>$$\\text{Model 1: } \\text{Ücret}_i = \\beta_1 + \\beta_2 D_{2i} + \\beta_3 D_{3i} + u_i \\qquad \\Longleftrightarrow \\qquad \\text{Model 2: } \\text{Ücret}_i = \\alpha_1 D_{1i} + \\alpha_2 D_{2i} + \\alpha_3 D_{3i} + u_i$$</div>' +
          '<p><strong>Referans grup seçimi neyi değiştirir?</strong> Örneğin 38 OECD ülkesini karşılaştırıyorsanız kıyaslama kolaylığı için ABD’yi referans seçmek yorumu netleştirir. Referans grubu değiştirmek, grupların tahmin edilen ortalamalarını ($\\hat{Y}$) ve $R^2$’yi <strong>hiç değiştirmez</strong>; yalnızca katsayıların “kime göre fark” ifade ettiğini değiştirir.</p>',
        turetimler: [
          {
            baslik: 'Sınav İspatı (Notlar §23.5 & §24.1, s. 47–48): Sabit Terimli ve Sabit Terimsiz Modellerin Parametre İlişkisi ve Kukla Tuzağı',
            adimlar: [
              { islem: '$$\\text{Model 1: } E(Y\\mid\\text{Ank})=\\beta_1, \\quad E(Y\\mid\\text{İst})=\\beta_1+\\beta_2, \\quad E(Y\\mid\\text{İzm})=\\beta_1+\\beta_3$$', gerekce: 'Sabit terimli modelde Ankara ($D_2=0, D_3=0$), İstanbul ($D_2=1, D_3=0$) ve İzmir ($D_2=0, D_3=1$) için koşullu beklenen değerler yazılır.' },
              { islem: '$$\\text{Model 2: } E(Y\\mid\\text{Ank})=\\alpha_1, \\quad E(Y\\mid\\text{İst})=\\alpha_2, \\quad E(Y\\mid\\text{İzm})=\\alpha_3$$', gerekce: 'Sabit terimsiz modelde her grubun kendi kuklası ($D_1, D_2, D_3$) olduğundan her katsayı doğrudan o grubun kendi ortalamasını verir.' },
              { islem: '$$\\beta_1 = \\alpha_1, \\qquad \\beta_2 = \\alpha_2 - \\alpha_1, \\qquad \\beta_3 = \\alpha_3 - \\alpha_1$$', gerekce: 'İki model aynı veri için aynı grup ortalamalarını tahmin etmek zorunda olduğundan eşitlemeyle parametre dönüşümü kesin olarak ispatlanır!' },
              { islem: '$$\\text{Tuzak: } Y_i = \\beta_0(1) + \\beta_1 D_{1i} + \\beta_2 D_{2i} + \\beta_3 D_{3i} + u_i, \\quad D_{1i} + D_{2i} + D_{3i} = 1 \\implies D_{1i} = 1 - D_{2i} - D_{3i}$$', gerekce: 'Her gözlem tam olarak bir şehre ait olduğu için üç kuklanın toplamı sabit terimin sütunu olan $1$’e tam eşittir! Bu, KDRM Varsayım 3.2’yi (tam çoklu doğrusal bağlantı) ihlal eder ve SEKK çözümsüz kalır.' }
            ],
            sonuc: 'Sabit terimli modelde $\\beta_1 = \\alpha_{\\text{ref}}$ ve her $\\beta_j = \\alpha_j - \\alpha_{\\text{ref}}$; sabit terim varken tüm $m$ kuklayı eklemek tam çoklu bağlantı (kukla tuzağı) yaratır.'
          }
        ],
        kutular: [
          {
            tip: 'cozum',
            baslik: 'Dersteki Sınav Tipi Soru (s. 48): Claude, ChatGPT ve Gemini Kullanımı',
            metin: '<p>Her öğrencinin yalnızca Claude ($D_1$), ChatGPT ($D_2$) veya Gemini ($D_3$) kullandığı 3 grupta <strong>Gemini referans</strong> seçilsin:</p>' +
              '<ul><li><strong>Model 1 (Sabit terimli):</strong> $\\text{Başarı}_i = \\beta_1 + \\beta_2 D_{1i} + \\beta_3 D_{2i} + u_i$</li>' +
              '<li><strong>Model 2 (Sabit terimsiz):</strong> $\\text{Başarı}_i = \\alpha_1 D_{1i} + \\alpha_2 D_{2i} + \\alpha_3 D_{3i} + u_i$</li>' +
              '<li><strong>Yasak Model (Tuzak!):</strong> $\\text{Başarı}_i = \\beta_0 + \\beta_1 D_{1i} + \\beta_2 D_{2i} + \\beta_3 D_{3i} + u_i$ ($D_1 + D_2 + D_3 = 1$).</li>' +
              '<li><strong>Parametre ilişkisi ispatı:</strong> $\\beta_1 = \\alpha_3$ (Gemini ortalaması), $\\beta_1 + \\beta_2 = \\alpha_1 \\implies \\beta_2 = \\alpha_1 - \\alpha_3$ (Claude − Gemini), $\\beta_1 + \\beta_3 = \\alpha_2 \\implies \\beta_3 = \\alpha_2 - \\alpha_3$ (ChatGPT − Gemini).</li></ul>'
          },
          {
            tip: 'duzeltme',
            baslik: 'Kukla Değişkenlerde 4 Hipotez Testi (s. 45–47)',
            metin: '<ul><li>Ankara ile İstanbul arasında ücret farkı var mı? $\\implies H_0: \\beta_2 = 0$ (<strong>$t$ testi</strong>)</li>' +
              '<li>Ankara ile İzmir arasında ücret farkı var mı? $\\implies H_0: \\beta_3 = 0$ (<strong>$t$ testi</strong>)</li>' +
              '<li>İstanbul ile İzmir arasında ücret farkı var mı? $\\implies H_0: \\beta_2 = \\beta_3$ (<strong>$t$ testi</strong>, paydada $-2\\text{Cov}$)</li>' +
              '<li>Yaşanılan şehrin ücret üzerinde herhangi bir etkisi var mı? $\\implies H_0: \\beta_2 = \\beta_3 = 0$ (<strong>$F$ testi</strong>, $q=2$, kısıtlanmış modelde $D_2, D_3$ atılır)</li></ul>'
          }
        ],
        simulasyon: 'sim-kukla'
      }
    ],
    alistirmalar: [
      {
        id: 'b08-a1',
        baslik: 'Sayısal Alıştırma — Sabit Terimli Kukla Modelden Grup Ortalaması ve Farkı',
        uret: function (rng, ilk) {
          var b1 = ilk ? 32 : rng.tam(25, 40);
          var b2 = ilk ? 7 : rng.tam(3, 12);
          var b3 = ilk ? 3 : rng.tam(-4, 6);
          var ist = b1 + b2;
          return {
            problem: 'Ankara referans grup olmak üzere tahmin edilen model $\\widehat{\\text{Ücret}}_i = ' + b1 + ' + ' + b2 + '\\,D_{\\text{İstanbul},i} ' + (b3 >= 0 ? '+ ' : '- ') + Math.abs(b3) + '\\,D_{\\text{İzmir},i}$ (bin TL) şeklindedir. <strong>İstanbul’da çalışanların ortalama tahmini ücreti</strong> kaç bin TL’dir?',
            etiket: 'Cevabınız (bin TL):',
            birim: 'bin TL',
            cevap: ist,
            basamak: 1,
            adimlar: [
              'İstanbul için $D_{\\text{İstanbul}} = 1$ ve $D_{\\text{İzmir}} = 0$ alınır.',
              '$E(\\text{Ücret} \\mid \\text{İstanbul}) = \\hat{\\beta}_1 + \\hat{\\beta}_2 = ' + b1 + ' + ' + b2 + ' = ' + ist + '$ bin TL.'
            ]
          };
        }
      }
    ],
    sorular: [
      {
        id: 'b08-s1',
        kok: '4 kategorili bir nitel değişken (İlkbahar, Yaz, Sonbahar, Kış) sabit terimli bir regresyon modeline en fazla kaç adet kukla değişkenle eklenmelidir?',
        siklar: [
          { metin: '4 adet (tüm mevsimler için birer kukla)', dogru: false, geri: 'Sabit terim varken 4 kukla birden eklenirse $D_1+D_2+D_3+D_4=1$ nedeniyle kukla değişken tuzağı oluşur!' },
          { metin: '3 adet (1 mevsim referans grup olarak dışarıda bırakılır)', dogru: true, geri: 'Doğru! $m$ kategorili bir nitel özellik sabit terimli modele $m - 1 = 3$ kukla değişkenle eklenir.' },
          { metin: '2 adet', dogru: false, geri: '2 kukla eklerseniz iki mevsimi birbirinden ayıramayıp aynı referans grupta birleştirmiş olursunuz.' }
        ]
      }
    ],
    ozetDonus: 'Kategorik özellikler 0/1 değer alan kukla değişkenlerle modele eklenir. Sabit terim tüm gözlemler için 1 olduğundan, $m$ kategorinin tamamı kukla olarak eklenirse toplamları 1’e eşit olur ve tam çoklu doğrusal bağlantı (kukla değişken tuzağı) doğar; bu yüzden sabit terimli modelde daima $m - 1$ kukla kullanılır.'
  };

  /* ================================================================
     BÖLÜM 09 — DIŞLANMIŞ DEĞİŞKEN SAPMASI (OVB)
     ================================================================ */
  SITE.bolumler['09'] = {
    kod: '09',
    no: 9,
    baslik: 'Dışlanmış Değişken Sapması (Omitted Variable Bias — OVB)',
    kisaAd: 'Dışlanmış Değişken Sapması',
    soru: 'Ücret denkleminde “yetenek” değişkenini ölçemediğimiz için modelden çıkarırsak, eğitimin ücrete etkisi neden olduğundan büyük görünür?',
    etiketler: ['OVB İspatı', 'Sapma İşaret Tablosu', 'Eğitim–Yetenek & Büyüme', 'Simülasyon'],
    beceriler: [
      'gözlemlenebilen, ölçülmesi zor ve gözlemlenemeyen değişken ayrımını yapmak',
      'dışlanmış değişkenin KDRM 4. varsayımını ($E(v_i \\mid X_{2i}) = 0$) nasıl bozduğunu göstermek',
      '$E(\\hat{\\beta}_2) = \\beta_2 + \\beta_3 \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}$ sapma formülünü adım adım türetmek',
      '$\\beta_3$ ile $\\text{Cov}(X_2, X_3)$ işaretlerinden sapmanın yönünü (pozitif / negatif / sapmasız) kesin olarak belirlemek',
      'sapmanın hangi iki özel durumda sıfır olacağını açıklamak'
    ],
    sikHata: {
      baslik: 'Herhangi bir değişkeni dışlamanın her zaman sapma yarattığını sanmak',
      metin: '<p>Dışlanan $X_3$ değişkeninin sapma yaratması için <strong>iki koşulun ikisi birden</strong> gerçekleşmelidir: (1) $X_3$, bağımlı değişken $Y$’yi gerçekten etkilemeli ($\\beta_3 \\neq 0$) <strong>VE</strong> (2) $X_3$, modeldeki $X_2$ ile ilişkili olmalı ($\\text{Cov}(X_2, X_3) \\neq 0$). Bunlardan herhangi biri sıfırsa $\\hat{\\beta}_2$ <strong>sapmasız kalır!</strong></p>'
    },
    adimlar: [
      {
        baslik: 'Dışlanmış değişken sorunu: Sözel sezgi ve sapma formülünün türetimi',
        icerik:
          '<p>Ekonometrik araştırmalarda karşımıza üç tür değişken çıkar (Notlar §24.1): (1) <strong>gözlemlenebilenler</strong> (yaş, cinsiyet, eğitim yılı, gelir), (2) <strong>gözlemlenebilen ama ölçülmesi zor olanlar</strong> (kültür, dil becerisi, sosyal ağ) ve (3) <strong>gözlemlenemeyenler</strong> (doğuştan gelen IQ/yetenek, hırs, kişilik özellikleri). Üçüncü gruptaki bir değişkeni veri setimiz olmadığı için modele koyamadığımızda ne olur?</p>' +
          '<p><strong>“Ödülü veya suçu üstlenme” sezgisi:</strong> Yetenekli insanlar hem daha çok eğitim alır hem de aynı eğitim düzeyinde daha yüksek maaş kazanır. Biz modele yalnızca <em>Eğitim</em>’i koyup <em>Yetenek</em>’i dışarıda bırakırsak, SEKK algoritması yetenekten kaynaklanan ekstra maaşı göremez; onun tamamını yetenekle birlikte hareket eden <strong>Eğitim’in başarısıymış gibi</strong> $\\hat{\\beta}_2$’nin üzerine yazar! İşte buna <span class="k-ref" data-k="dışlanmış değişken sapması">dışlanmış değişken sapması (OVB)</span> denir.</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Doğru Model vs. Tahmin Edilen Eksik (Yanlış) Model</span>$$\\text{Doğru Model: } Y_i = \\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + u_i$$ $$\\text{Tahmin Edilen (Yanlış) Model: } Y_i = \\beta_1 + \\beta_2 X_{2i} + v_i \\qquad (v_i = \\beta_3 X_{3i} + u_i)$$</div>' +
          '<p>Eğer $X_3$ ile $X_2$ ilişkiliyse $E(v_i \\mid X_{2i}) = \\beta_3 E(X_{3i} \\mid X_{2i}) \\neq 0$ olur; yani KDRM 4. varsayımı (dışsallık) bozulur ve $\\hat{\\beta}_2$ gerçek $\\beta_2$’den şu tam miktar kadar sapar:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Dışlanmış Değişken Sapması (OVB) Formülü</span>$$E(\\hat{\\beta}_2) = \\beta_2 + \\underbrace{\\beta_3 \\cdot \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}}_{\\text{Sapma (Bias)}} = \\beta_2 + \\beta_3 \\cdot \\hat{a}_2$$</div>',
        turetim: {
          baslik: 'Sınav İspatı (Notlar §24.1, s. 48–49 &amp; 2020–21 Final Q3): OVB Formülünün Tam Türetilmesi',
          adimlar: [
            { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum (X_{2i} - \\bar{X}_2) Y_i}{\\sum (X_{2i} - \\bar{X}_2)^2}$$', gerekce: 'Yanlış (eksik) model $Y_i = \\beta_1 + \\beta_2 X_{2i} + v_i$ için SEKK eğim tahmincisi yazılır.' },
            { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum (X_{2i} - \\bar{X}_2)(\\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + u_i)}{\\sum (X_{2i} - \\bar{X}_2)^2}$$', gerekce: '$Y_i$ yerine gerçek (doğru) anakütle modeli yerleştirilir.' },
            { islem: '$$\\hat{\\beta}_2 = \\frac{\\beta_1 \\overbrace{\\sum (X_{2i}-\\bar{X}_2)}^{0}}{\\sum (X_{2i}-\\bar{X}_2)^2} + \\beta_2 \\frac{\\sum (X_{2i}-\\bar{X}_2)X_{2i}}{\\sum (X_{2i}-\\bar{X}_2)^2} + \\beta_3 \\frac{\\sum (X_{2i}-\\bar{X}_2)X_{3i}}{\\sum (X_{2i}-\\bar{X}_2)^2} + \\frac{\\sum (X_{2i}-\\bar{X}_2)u_i}{\\sum (X_{2i}-\\bar{X}_2)^2}$$', gerekce: 'Parantez dört kesre ayrılır: ilk terim sıfır, ikinci terimde pay ve payda birbirine eşit olduğundan katsayı $1$ olur.' },
            { islem: '$$\\hat{\\beta}_2 = \\beta_2 + \\beta_3 \\underbrace{\\frac{\\sum (X_{2i}-\\bar{X}_2)X_{3i}}{\\sum (X_{2i}-\\bar{X}_2)^2}}_{\\hat{a}_2} + \\frac{\\sum (X_{2i}-\\bar{X}_2)u_i}{\\sum (X_{2i}-\\bar{X}_2)^2}$$', gerekce: 'Ortadaki kesir, dışlanan $X_3$’ün modele giren $X_2$ üzerine yardımcı regresyonunun ($X_{3i} = a_1 + a_2 X_{2i} + e_i$) eğimi $\\hat{a}_2 = \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}$’dir!' },
            { islem: '$$E(\\hat{\\beta}_2 \\mid X) = \\beta_2 + \\beta_3 \\cdot \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}$$', gerekce: 'Koşullu beklenen değer alındığında doğru modeldeki hata $E(u_i \\mid X) = 0$ olduğu için son terim sıfırlanır; ancak ortadaki sapma terimi kalır!' }
          ],
          sonuc: '$\\text{Sapma} = E(\\hat{\\beta}_2) - \\beta_2 = \\beta_3 \\cdot \\hat{a}_2 = \\beta_3 \\cdot \\dfrac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}$.'
        },
        kutular: [
          {
            tip: 'duzeltme',
            baslik: 'Notlardaki İki Önemli Düzeltme (s. 48–49 PDF)',
            metin: '<ol><li>48. ve 49. sayfalarda sapma terimi $E(\\hat{\\beta}_2) = \\beta_2 + \\beta_3 \\cdot \\text{Cov}(X_2, X_3)$ şeklinde yazılmış; paydadaki <strong>$\\text{Var}(X_2)$</strong> unutulmuştur. $\\text{Var}(X_2) > 0$ olduğu için sapmanın <em>işareti</em> değişmez, ama tam formülde paydada $\\text{Var}(X_2)$ mutlaka bulunmalıdır!</li><li>48. sayfada açılımın sağ tarafındaki gerçek parametre $\\beta_2$ üzerine yanlışlıkla şapka konulmuştur; doğrusu şapkasız $\\beta_2$’dir.</li></ol>'
          }
        ],
        simulasyon: 'sim-ovb'
      },
      {
        baslik: 'Sapmanın yönü (2×2 İşaret Tablosu) ve ders notlarındaki iktisadi uygulamalar',
        icerik:
          '<p>Paydadaki $\\text{Var}(X_2) > 0$ daima pozitif olduğundan sapmanın <strong>yönünü (işaretini)</strong> belirlemek için yalnızca iki işareti çarpmanız yeterlidir: (1) dışlanan $X_3$’ün $Y$’ye etkisi ($\\beta_3$) ve (2) dışlanan $X_3$ ile modeldeki $X_2$’nin ilişkisi ($\\text{Cov}(X_2, X_3)$):</p>' +
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Dışlanan $X_3$’ün $Y$’ye Etkisi ($\\beta_3$)</th><th>$X_2$ ile $X_3$ İlişkisi: $\\text{Cov}(X_2, X_3)$</th><th>Sapmanın Yönü</th><th>Yorum</th></tr></thead><tbody>' +
          '<tr><td>$\\beta_3 > 0$</td><td>$\\text{Cov}(X_2, X_3) > 0$</td><td><strong>Pozitif sapma ($+$)</strong></td><td>$\\hat{\\beta}_2$ olduğundan <em>yüksek</em> tahmin edilir</td></tr>' +
          '<tr><td>$\\beta_3 < 0$</td><td>$\\text{Cov}(X_2, X_3) < 0$</td><td><strong>Pozitif sapma ($+$)</strong></td><td>Eksi $\\times$ eksi $=$ artı ($\\hat{\\beta}_2$ yüksek çıkar)</td></tr>' +
          '<tr><td>$\\beta_3 > 0$</td><td>$\\text{Cov}(X_2, X_3) < 0$</td><td><strong>Negatif sapma ($-$)</strong></td><td>$\\hat{\\beta}_2$ olduğundan <em>düşük</em> tahmin edilir</td></tr>' +
          '<tr><td>$\\beta_3 < 0$</td><td>$\\text{Cov}(X_2, X_3) > 0$</td><td><strong>Negatif sapma ($-$)</strong></td><td>$\\hat{\\beta}_2$ olduğundan <em>düşük</em> tahmin edilir</td></tr>' +
          '<tr><td>$\\beta_3 = 0$ veya $\\text{Cov} = 0$</td><td>—</td><td><strong>Sapmasız ($0$)</strong></td><td>$E(\\hat{\\beta}_2) = \\beta_2$</td></tr>' +
          '</tbody></table></div>',
        kutular: [
          {
            tip: 'cozum',
            baslik: 'Dersteki İki Klasik İktisadi Uygulama (Notlar §24.2, s. 49 &amp; 2020–21 Final Q3)',
            metin: '<ul>' +
              '<li><strong>Örnek 1 — Beceri/Ücret ve Eğitim:</strong> Doğru model $\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Eğitim} + \\beta_3 \\text{Yetenek} + u_i$ iken <em>Yetenek</em> dışlanır. Yetenek ücreti artırır ($\\beta_3 > 0$) ve yetenekli bireyler daha uzun eğitim alır ($\\text{Cov}(\\text{Eğitim}, \\text{Yetenek}) > 0$). Çarpım $(+)(+) = +$ olduğundan <strong>pozitif (yukarı yönlü) sapma</strong> oluşur: eğitimin getirisi gerçekte olduğundan daha yüksek tahmin edilir!</li>' +
              '<li><strong>Örnek 2 — Ekonomik Büyüme ve Yabancı Yatırım:</strong> $\\text{Ekonomik Büyüme} = \\beta_1 + \\beta_2 \\text{Yabancı Yatırım} + \\beta_3 \\text{Kamu Yatırımları} + u_i$ modelinde <em>Kamu Yatırımları</em> (veya beşeri sermaye / bütçe açığı) dışlanırsa $\\hat{\\beta}_2$’deki sapma, kamu yatırımlarının büyümeye etkisi ($\\beta_3$) ile yabancı yatırım–kamu yatırımı korelasyonunun çarpımı yönündedir. Kamu yatırımları büyümeyi artırıyor ($+$) ve altyapı sağladığı için yabancı yatırımı çekiyorsa ($+$), yabancı yatırımın büyümeye etkisi olduğundan yüksek tahmin edilir!</li>' +
              '</ul>'
          }
        ]
      }
    ],
    alistirmalar: [
      {
        id: 'b09-a1',
        baslik: 'Sayısal Alıştırma — Dışlanmış Değişken Sapması Miktarı',
        uret: function (rng, ilk) {
          var b2 = ilk ? 2.0 : rng.sec([1.5, 2.0, 2.5, 3.0]);
          var b3 = ilk ? 1.5 : rng.sec([1.5, 2.0, -1.5, -2.0]);
          var cov = ilk ? 4 : rng.sec([4, 6, -4, -6]);
          var varx = ilk ? 10 : rng.sec([10, 12, 15, 20]);
          var eb2 = b2 + b3 * (cov / varx);
          return {
            problem: 'Doğru modelde $\\beta_2 = ' + String(b2).replace('.', ',') + '$ ve dışlanan değişkenin katsayısı $\\beta_3 = ' + String(b3).replace('.', ',') + '$’tır. Ayrıca $\\text{Cov}(X_2, X_3) = ' + cov + '$ ve $\\text{Var}(X_2) = ' + varx + '$ biliniyorsa, $X_3$ dışlandığında <strong>$E(\\hat{\\beta}_2)$</strong> kaç olur?',
            etiket: 'Cevabınız ($E(\\hat{\\beta}_2)$):',
            birim: '',
            cevap: eb2,
            basamak: 2,
            adimlar: [
              '$\\text{Sapma} = \\beta_3 \\cdot \\dfrac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)} = (' + String(b3).replace('.', ',') + ') \\cdot \\dfrac{' + cov + '}{' + varx + '} = ' + String((b3 * cov / varx).toFixed(2)).replace('.', ',') + '$.',
              '$E(\\hat{\\beta}_2) = \\beta_2 + \\text{Sapma} = ' + String(b2).replace('.', ',') + ' + (' + String((b3 * cov / varx).toFixed(2)).replace('.', ',') + ') = ' + String(eb2.toFixed(2)).replace('.', ',') + '$.'
            ]
          };
        }
      }
    ],
    sorular: [
      {
        id: 'b09-s1',
        kok: 'Bir büyüme modelinde dışlanan <em>beşeri sermaye</em> büyümeyi pozitif ($\\beta_3 > 0$) etkiliyorsa ve modeldeki <em>kamu yatırımları</em> ile pozitif ilişkiliyse ($\\text{Cov} > 0$), kamu yatırımlarının katsayısı ne yönde sapmalı olur?',
        siklar: [
          { metin: 'Pozitif sapmalı (olduğundan yüksek tahmin edilir)', dogru: true, geri: 'Doğru! $\\beta_3 > 0$ ve $\\text{Cov} > 0$ olduğundan $(+)(+) = +$, yani pozitif sapma oluşur.' },
          { metin: 'Negatif sapmalı (olduğundan düşük tahmin edilir)', dogru: false, geri: 'Negatif sapma için $\\beta_3$ ve $\\text{Cov}$’un zıt işaretli olması gerekir.' },
          { metin: 'Sapmasız kalır', dogru: false, geri: 'İkisi de sıfırdan farklı olduğu için sapma kesinlikle sıfırdan farklıdır.' }
        ]
      },
      {
        id: 'b09-s2',
        kok: 'Öğrencilerin final notunu <em>ders çalışma saati</em> ile açıklayan modelde <em>yarı zamanlı çalışma saati</em> dışlanmıştır. Yarı zamanlı çalışmak notu düşürüyorsa ($\\beta_3 < 0$) ve ders çalışma saatiyle negatif ilişkiliyse ($\\text{Cov} < 0$), ders çalışma saatinin katsayısındaki sapma ne yöndedir?',
        siklar: [
          { metin: 'Pozitif sapmalı (ders çalışmanın etkisi olduğundan büyük görünür)', dogru: true, geri: 'Doğru! $\\beta_3 < 0$ ve $\\text{Cov} < 0$ çarpımı $(-)(-) = +$ verir; pozitif sapma oluşur.' },
          { metin: 'Negatif sapmalı', dogru: false, geri: 'İki negatif büyüklüğün çarpımı pozitiftir!' }
        ]
      }
    ],
    ozetDonus: 'Yetenek ücreti artırdığı ($\\beta_3 > 0$) ve yetenekli bireyler daha fazla eğitim aldığı ($\\text{Cov}(\\text{Eğitim}, \\text{Yetenek}) > 0$) için, yeteneği dışlayan SEKK regresyonu yeteneğin ücrete yaptığı pozitif katkının bir kısmını eğitimin üzerine yazar; sonuçta $\\hat{\\beta}_2$ pozitif sapmalı çıkar.'
  };

  /* ================================================================
     BÖLÜM 10 — KAPSAMLI SINAV ATÖLYESİ: VİZE & FİNAL ÇIKMIŞ SORULAR
     ================================================================ */
  SITE.bolumler['10'] = {
    kod: '10',
    no: 10,
    baslik: 'Vize & Final Sınav Atölyesi: Karar Ağacı ve Çıkmış Sorular',
    kisaAd: 'Vize & Final Sınav Atölyesi',
    soru: 'EKO 303 sınavlarında karşımıza çıkan ispat, sayısal hesap, hipotez testi ve Doğru/Yanlış sorularına sistematik olarak nasıl yaklaşmalıyız?',
    etiketler: ['Karar Ağacı', '2020–21 Vize', '2020–21 Final', 'Sınav Stratejisi', 'Doğru/Yanlış'],
    beceriler: [
      'herhangi bir hipotez sorusunda saniyeler içinde $t$ mi $F$ mi, hangi formül ve hangi serbestlik derecesi kullanılacağını belirlemek',
      'Hacettepe EKO 303 2020–2021 Güz Arasınav ve Final sorularının tamamını tam aşamalı olarak çözmek',
      'sınavlarda en çok puan kaybettiren Doğru/Yanlış önermelerini gerekçeleriyle ayırt etmek'
    ],
    sikHata: {
      baslik: 'Sınavda yalnızca “Doğru” veya “Yanlış” yazıp aşamaları/gerekçeyi atlamak',
      metin: '<p>EKO 303 sınavlarında hipotez testlerinin <strong>0–3. aşamalarının tamamı</strong> (hipotezler, test istatistiği, serbestlik dereceli tablo değeri, karar kuralı ve iktisadi yorum), varsayım sorularında hem <strong>sözel iktisadi mantık hem matematiksel formül</strong>, Doğru/Yanlış sorularında ise <strong>gerekçe</strong> ayrı ayrı puanlanır.</p>'
    },
    adimlar: [
      {
        baslik: 'Sınavda hangi testi seçeceğim? Etkileşimli Karar Ağacı',
        icerik: '<p>Sınav kâğıdındaki bir hipotez cümlesini gördüğünüzde ilk soracağınız soru şudur: <strong>“Kaç tane doğrusal kısıt ($q$) sınanıyor?”</strong> $q = 1$ ise daima <strong>$t$ testi</strong>, $q \\ge 2$ ise daima <strong>$F$ testi</strong>! Aşağıdaki karar ağacından sınavda çıkabilecek 5 senaryoyu tek tıkla deneyin:</p>',
        simulasyon: 'sim-karar-agaci'
      },
      {
        baslik: 'Çıkmış Sınav Çözümleri: 2020–2021 Güz Arasınav & Final Arşivi',
        icerik: '<p>Google Drive arşivindeki gerçek <strong>EKON 303 2020–2021 Güz Arasınav</strong> ve <strong>Final Sınavı</strong> sorularının tam aşamalı çözümleri aşağıdadır (önce kendi çözümünüzü yapıp sonra açarak karşılaştırın):</p>',
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Sınav Kâğıdında Tam Puan Kontrol Listesi (Notlar §13)',
            metin: '<ol><li><strong>İspat sorusuysa:</strong> Hangi KDRM varsayımını hangi satırda kullandığınızı açıkça yazın (özellikle sapmasızlıkta <em>Varsayım 4: $E(u_i \\mid X)=0$</em>; varyansta <em>Varsayım 5 ve 6</em>).</li><li><strong>Hipotez testiyse:</strong> 0. Aşama ($H_0, H_1$), 1. Aşama ($t_{\\text{hes}}$ veya $F_{\\text{hes}}$), 2. Aşama (serbestlik dereceli tablo değeri), 3. Aşama (karar + 1 cümle iktisadi yorum) eksiksiz olsun.</li><li><strong>Çoklu kısıt $F$ testiyse:</strong> Alternatif hipotezi mutlaka $H_1: H_0\\text{ doğru değil}$ yazın.</li></ol>'
          }
        ],
        turetimler: [
          {
            baslik: '2020–2021 Güz Arasınavı (Vize) — Soru 1, 2, 3 ve 4 Tam Çözümleri',
            adimlar: [
              { islem: '<strong>Vize Soru 1 ($n=102$):</strong> $\\sum X_i=204,\\; \\sum Y_i=1020,\\; \\sum(X_i-\\bar{X})Y_i=100,\\; \\sum(X_i-\\bar{X})^2=25,\\; \\sum \\hat{u}_i^2=1000$', gerekce: '<strong>(a)</strong> $\\hat{\\beta}_2 = 100/25 = 4$; $\\bar{X}=204/102=2$, $\\bar{Y}=1020/102=10 \\implies \\hat{\\beta}_1 = 10 - 4(2) = 2$. <strong>(b)</strong> $\\hat{\\sigma}^2 = \\frac{1000}{102-2} = 10 \\implies \\widehat{\\text{Var}}(\\hat{\\beta}_2) = \\frac{10}{25} = 0{,}40$ (ve $\\text{se}(\\hat{\\beta}_2) = \\sqrt{0{,}40} \\approx 0{,}632$).' },
              { islem: '<strong>Vize Soru 2 (Sabit terimsiz model):</strong> $Y_i = \\beta_1 X_i + u_i$', gerekce: 'SEKK amaç fonksiyonu $\\min \\sum(Y_i - \\hat{\\beta}_1 X_i)^2$. FOC: $-2\\sum X_i(Y_i - \\hat{\\beta}_1 X_i) = 0 \\implies \\hat{\\beta}_1 = \\frac{\\sum X_i Y_i}{\\sum X_i^2}$. (İkinci türev $2\\sum X_i^2 > 0$, minimumdur.)' },
              { islem: '<strong>Vize Soru 3 (Karesel Yaş–Ücret):</strong> $\\text{Ücret}_i = \\beta_1 + \\beta_2 \\text{Yaş}_i + \\beta_3 \\text{Yaş}_i^2 + u_i$', gerekce: 'Parametrelerde doğrusaldır (SEKK uygulanabilir). Marjinal etki $\\frac{\\partial \\text{Ücret}}{\\partial \\text{Yaş}} = \\beta_2 + 2\\beta_3 \\text{Yaş}$; $\\beta_2>0, \\beta_3<0$ iken ücret önce artar, $\\text{Yaş}^* = -\\beta_2/(2\\beta_3)$’te maksimuma ulaşır, sonra düşer.' },
              { islem: '<strong>Vize Soru 4 (Doğru/Yanlış):</strong> (a) Korelasyon = nedensellik? (b) $n$ ve $X$ yayılımı artınca $\\text{Var}(\\hat{\\beta}_2)$ artar mı? (c) $E(Y\\mid X)=\\beta_1+\\beta_2 X$ için $E(u\\mid X)=0$ yeterli mi?', gerekce: '<strong>(a) Yanlış</strong> (korelasyon nedensellik değildir). <strong>(b) Yanlış</strong> (ikisi de paydadadır, varyans <em>azalır</em>). <strong>(c) Doğru</strong> (koşullu beklenen değerde $E(u_i \\mid X_i)=0$ terimi sıfırlar).' }
            ],
            sonuc: 'Vize sorularının her biri Bölüm 01, 02, 04 ve 05’teki etkileşimli alıştırmalara da bağlanmıştır.'
          },
          {
            baslik: '2020–2021 Güz Final Sınavı — Soru 1, 2, 3, 4 ve 5 Tam Çözümleri',
            adimlar: [
              { islem: '<strong>Final Soru 1 ($n=1000$):</strong> Model A ($k=5, R^2_{UR}=0{,}90$), Model B ($X_2, X_5; R^2_R=0{,}75$)', gerekce: '<strong>(a)</strong> $H_0: \\beta_3 = \\beta_4 = 0$ ($q=2$), $H_1: H_0$ doğru değil. $F_{\\text{hes}} = \\frac{(0{,}90 - 0{,}75)/2}{(1 - 0{,}90)/(1000 - 5)} = \\frac{0{,}075}{0{,}0001005} \\approx 746{,}27 > 3 \\implies H_0$ reddedilir. <strong>(b)</strong> $H_0: \\beta_2 = \\beta_3 = \\beta_4 = 0$ için kısıtlanmış Model D: $Y_i = \\beta_1 + \\beta_5 X_{5i} + u_i$.' },
              { islem: '<strong>Final Soru 2 (Fonksiyon kalıbı):</strong> $\\ln(\\text{Tüketim}) = 0{,}3 + 0{,}2\\ln(\\text{Gelir}) + 0{,}6\\,\\text{Servet}$', gerekce: 'Gelir %1 artınca tüketim ortalama %0,2 artar (Log–Log esneklik); servet 1 birim artınca tüketim ortalama %60 artar (Log–Lin, $100\\times 0{,}6$).' },
              { islem: '<strong>Final Soru 3 (Ücret–Eğitim):</strong> $\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Eğitim} + u$', gerekce: '<strong>Dışlanmış değişken (model kurma) hatası</strong> yapılmıştır. Doğru model: $\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Eğitim} + \\beta_3 \\text{Yetenek} + u$. Sapma $= \\beta_3 \\frac{\\text{Cov}(\\text{Eğitim}, \\text{Yetenek})}{\\text{Var}(\\text{Eğitim})}$. $\\beta_3 > 0$ ve $\\text{Cov} > 0$ olduğundan <strong>pozitif sapma</strong> oluşur (eğitimin getirisi şişirilir).' },
              { islem: '<strong>Final Soru 4 (Cobb–Douglas):</strong> $Y = A K^{\\beta_1} L^{\\beta_2} \\implies \\ln Y = \\beta_0 + \\beta_1 \\ln K + \\beta_2 \\ln L + u$', gerekce: 'Ölçeğe göre sabit getiri sınaması: <strong>0. Aşama:</strong> $H_0: \\beta_1 + \\beta_2 = 1$, $H_1: \\beta_1 + \\beta_2 \\neq 1$. <strong>1. Aşama:</strong> $t_{\\text{hes}} = \\frac{\\hat{\\beta}_1 + \\hat{\\beta}_2 - 1}{\\sqrt{\\text{Var}(\\hat{\\beta}_1) + \\text{Var}(\\hat{\\beta}_2) + 2\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2)}}$. <strong>2–3. Aşama:</strong> $sd = n - 3$ ile $\\pm t_{\\alpha/2; n-3}$ karşılaştırılır; $|t_{\\text{hes}}| > t_{\\text{tablo}}$ ise $H_0$ reddedilir.' },
              { islem: '<strong>Final Soru 5 (Doğru/Yanlış):</strong> (a) Değişken eklenince KKT artar, $R^2$ azalır mı? (b) Standart hata ile güven aralığı genişliği negatif ilişkili mi?', gerekce: '<strong>(a) Yanlış</strong> ($KKT$ azalır, $R^2$ artar). <strong>(b) Yanlış</strong> (güven aralığı genişliği $2\\,t_{\\alpha/2}\\,\\text{se}(\\hat{\\beta}_j)$ olup standart hatayla <em>pozitif</em> ilişkilidir).' }
            ],
            sonuc: 'Tüm Vize ve Final soruları ilgili bölümlerin etkileşimli simülasyon, alıştırma ve Doğru/Yanlış kartlarına da yerleştirilmiştir.'
          }
        ]
      }
    ],
    dogruYanlis: [
      {
        id: 'b10-dy1',
        onerme: '“Gauss–Markov teoremine göre SEKK tahmincilerinin BLUE olması için hata terimlerinin normal dağılması (Varsayım 7) zorunludur.”',
        dogru: false,
        aciklama: '<strong>Yanlış.</strong> Gauss–Markov (BLUE) teoremi yalnızca Varsayım 1–6’yı gerektirir. Normallik (Varsayım 7) BLUE için değil, küçük örneklemlerde kesin $t$ ve $F$ hipotez testleri yapabilmek için eklenir.'
      },
      {
        id: 'b10-dy2',
        onerme: '“Sabit terimsiz $Y_i = \\beta_1 X_i + u_i$ modelinde SEKK kalıntılarının toplamı $\\sum \\hat{u}_i$ her zaman sıfıra eşittir.”',
        dogru: false,
        aciklama: '<strong>Yanlış.</strong> $\\sum \\hat{u}_i = 0$ özelliği sabit terime ($\\hat{\\beta}_1$) göre alınan birinci derece koşulundan gelir. Sabit terimsiz modelde $\\sum \\hat{u}_i X_i = 0$ sağlanır ama $\\sum \\hat{u}_i$ genellikle sıfırdan farklıdır.'
      },
      {
        id: 'b10-dy3',
        onerme: '“$\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Yaş} + \\beta_3 \\text{Yaş}^2 + u_i$ modelinde yaş–ücret ilişkisinin doğrusal mı yoksa ikinci dereceden mi olduğunu sınamak için $t$ testi yeterlidir.”',
        dogru: true,
        aciklama: '<strong>Doğru.</strong> Sınanan tek bir kısıt vardır: $H_0: \\beta_3 = 0$, $H_1: \\beta_3 \\neq 0$. Tek kısıtlı her sınama $t$ testi ($t_{\\text{hes}} = \\hat{\\beta}_3 / \\text{se}(\\hat{\\beta}_3)$) ile yapılır.'
      },
      {
        id: 'b10-dy4',
        onerme: '“Kukla değişkenli sabit terimli bir modelde referans grubu değiştirmek, grupların tahmin edilen ortalama değerlerini değiştirir.”',
        dogru: false,
        aciklama: '<strong>Yanlış.</strong> Referans grubu değiştirmek yalnızca $\\hat{\\beta}_1$ ve fark katsayılarının ($\\hat{\\beta}_2, \\hat{\\beta}_3$) sayısal değerini ve yorum temelini değiştirir; her grubun tahmin edilen ortalaması ($\\hat{Y}$) birebir aynı kalır (Bölüm 08 simülasyonunda doğrulayabilirsiniz!).'
      },
      {
        id: 'b10-dy5',
        onerme: '“Modelden dışlanan bir $X_3$ değişkeni $Y$’yi gerçekten etkiliyorsa ($\\beta_3 \\neq 0$), ancak modeldeki $X_2$ ile tamamen ilişkisizse ($\\text{Cov}(X_2, X_3) = 0$), $\\hat{\\beta}_2$ tahmincisi sapmasız kalır.”',
        dogru: true,
        aciklama: '<strong>Doğru.</strong> $\\text{Sapma} = \\beta_3 \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}$. Kovaryans sıfır olduğunda çarpım sıfırlanır ve $E(\\hat{\\beta}_2) = \\beta_2$ sağlanır.'
      }
    ],
    ozetDonus: 'Sınav başarısının formülü üç aşamalıdır: (1) Varsayım–ispat zincirini ezberlemeden türetebilmek, (2) Fonksiyon kalıplarını ve kukla/OVB işaretlerini refleks hâline getirmek, (3) Hipotez testlerinde kısıt sayısına ($q=1 \\to t$, $q\\ge 2 \\to F$) bakıp 4 aşamayı eksiksiz yazmak!'
  };
})(window);
