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
    soru: 'Birden fazla değişkenin birlikte etkisiz olup olmadığını neden tek tek $t$ testleriyle değil de $F$ testiyle sınarız?',
    beceriler: [
      'Aralarında yüksek korelasyon bulunan iki değişken tekil $t$ testlerinde anlamsız görünürken birlikte anlamlı olabilir; ortak kısıtlar $q \\ge 2$ için $F$ testiyle sınanır',
      'Kısıtlanmamış ($UR$, $k$ parametre) ve kısıtlanmış ($R$, $k - q$ parametre) modellerin aynı bağımlı değişkenle karşılaştırılmasından $F_{\\text{hes}} = \\frac{(KKT_R - KKT_{UR})/q}{KKT_{UR}/(n-k)} = \\frac{(R^2_{UR} - R^2_R)/q}{(1 - R^2_{UR})/(n-k)}$ elde edilir',
      'Bütünsel anlamlılık testinde sabit dışındaki tüm eğim katsayıları sıfırlanır ($q = k - 1$, $R^2_R = 0$) ve $F_{\\text{hes}} = \\frac{R^2/(k-1)}{(1-R^2)/(n-k)}$ biçimine indirgenir',
      'Polinom modellerde hangi testin seçileceği yalnızca kısıt sayısına bağlıdır: 1. dereceden 2. dereceye geçiş tek kısıt ($t$ testi), birden fazla terimin birlikte sınanması çoklu kısıt ($F$ testi) gerektirir'
    ],
    sikHata: {
      baslik: 'Alternatif hipotezi $H_1: \\beta_4 \\neq \\beta_5 \\neq 0$ biçiminde yazmak',
      metin: '<p>$H_0: \\beta_4 = \\beta_5 = 0$ hipotezinin karşıtı $H_1: \\beta_4 \\neq \\beta_5 \\neq 0$ değildir. Çünkü $\\beta_4 = 0$ iken $\\beta_5 \\neq 0$ olması da $H_0$’ı çürütür; tüm katsayıların aynı anda sıfırdan farklı olması gerekmez. Doğru yazım her zaman <strong>$H_1: H_0$ doğru değil</strong> (en az bir katsayı sıfırdan farklıdır) biçimindedir.</p>'
    },
    adimlar: [
      {
        baslik: 'Çoklu kısıt $F$ testi: kısıtlanmamış ($UR$) ve kısıtlanmış ($R$) modeller',
        baglam: '<p>Bir ücret denkleminde hem toplam iş deneyimi ($X_3$) hem de mevcut işyerindeki kıdem ($X_4$) yer alsın. İkisinin birden ücreti etkilemediğini ($H_0: \\beta_3 = \\beta_4 = 0$) sınamak istediğimizde önce $\\beta_3$’e, sonra $\\beta_4$’e ayrı ayrı $t$ testi yapmak ilk akla gelen yoldur. Ancak deneyim ile kıdem birlikte hareket eden, yüksek korelasyonlu iki değişkendir. Aralarındaki örtüşme standart hataları büyüttüğünden tekil $t$ testlerinde ikisi de anlamsız görünebilir; oysa birlikte ücreti güçlü biçimde açıklıyor olabilirler.</p>',
        icerik:
          '<p><span class="k-ref" data-k="F testi">$F$ testi</span> bu sorunu doğrudan model uyumundaki kayba bakarak çözer: <em>“Sınanan değişkenleri modelden çıkardığımızda açıklama gücü ne kadar bozuluyor?”</em> Bunun için aynı bağımlı değişken $Y_i$ üzerinde iki model karşılaştırılır:</p>' +
          '<ul><li><strong><span class="k-ref" data-k="kısıtlanmamış model">Kısıtlanmamış model ($UR$)</span>:</strong> Tüm değişkenlerin içeride olduğu tam modeldir; $k$ parametre içerir ve $KKT_{UR}$, $R^2_{UR}$ değerlerini üretir.</li>' +
          '<li><strong>Kısıtlanmış model ($R$):</strong> $H_0$’daki $q$ kısıt uygulandıktan sonra kalan alt modeldir; $k - q$ parametre içerir ve $KKT_R$, $R^2_R$ değerlerini üretir.</li></ul>' +
          '<p>Modele değişken eklemek kalıntı kareleri toplamını artıramayacağı için her zaman $KKT_R \\ge KKT_{UR}$ ve $R^2_{UR} \\ge R^2_R$ geçerlidir. Testin sorduğu soru şudur: Kısıt uygulandığında oluşan hata artışı ($KKT_R - KKT_{UR}$), serbestlik derecesi başına düşen ortalama gürültüye kıyasla tesadüf sayılamayacak kadar büyük müdür?</p>' +
          '$$F_{\\text{hes}} = \\frac{(KKT_R - KKT_{UR}) / q}{KKT_{UR} / (n - k)} = \\frac{(R^2_{UR} - R^2_R) / q}{(1 - R^2_{UR}) / (n - k)} \\sim F_{q,\\; n-k}$$' +
          '<p>$F$ istatistiği karelerin oranı olduğundan negatif değer almaz; bu yüzden test her zaman <strong>sağ kuyruklu (tek taraflı)</strong> yapılır. $F_{\\text{hes}} > F_{\\alpha;\\, q,\\, n-k}$ olduğunda kısıtın modeli ciddi biçimde bozduğu anlaşılır ve <strong>$H_0$ reddedilir</strong> (değişkenler birlikte anlamlıdır).</p>',
        turetimler: [
          {
            baslik: 'Türetimi göster: $KKT$ biçiminden $R^2$ biçimine ve bütünsel $F$ formülüne geçiş',
            adimlar: [
              { islem: '$$R^2 = 1 - \\frac{KKT}{TKT} \\implies KKT = TKT \\cdot (1 - R^2)$$', gerekce: 'Bölüm 4’teki $R^2$ tanımından $KKT$ çekilir. Her iki modelin ($UR$ ve $R$) bağımlı değişkeni $Y_i$ aynı olduğu için $TKT$ iki modelde de birebir aynıdır.' },
              { islem: '$$KKT_R - KKT_{UR} = TKT(1 - R^2_R) - TKT(1 - R^2_{UR}) = TKT(R^2_{UR} - R^2_R)$$', gerekce: 'Hem kısıtlanmış hem kısıtlanmamış modelin $KKT$ değerleri $TKT$ cinsinden yazılıp çıkarılır.' },
              { islem: '$$F_{\\text{hes}} = \\frac{TKT(R^2_{UR} - R^2_R) / q}{TKT(1 - R^2_{UR}) / (n - k)} = \\frac{(R^2_{UR} - R^2_R) / q}{(1 - R^2_{UR}) / (n - k)}$$', gerekce: 'Pay ve paydadaki ortak $TKT$ çarpanları sadeleşir; böylece $KKT$ verilmeden yalnızca $R^2_{UR}$ ve $R^2_R$ ile $F_{\\text{hes}}$ hesaplanabilir.' },
              { islem: '$$\\text{Bütünsel test: } H_0: \\beta_2 = \\dots = \\beta_k = 0 \\implies Y_i = \\beta_1 + u_i \\implies R^2_R = 0,\\; q = k - 1$$', gerekce: 'Tüm eğim katsayıları sıfırlandığında geriye yalnızca sabit terimli ortalama modeli kalır ($AKT_R = 0 \\implies R^2_R = 0$). Yerine konulduğunda $F_{\\text{hes}} = \\frac{R^2/(k-1)}{(1-R^2)/(n-k)}$ elde edilir.' }
            ],
            sonuc: 'Üç $F$ formülü de aynı ilkenin ($KKT$ artışı bölü serbestlik derecesi başına gürültü) farklı cebirsel yazılışlarıdır; $R^2$ biçimine geçiş yalnızca $UR$ ve $R$ modellerinin bağımlı değişkeni $Y$ birebir aynıysa geçerlidir.'
          }
        ],
        kutular: [
          {
            tip: 'cozum',
            baslik: 'Çözümlü örnek: iki değişkenin ortak anlamlılığı ($UR$ ve $R$ karşılaştırması)',
            metin: '<p>Ücret denkleminde $n = 1200$, $k = 5$ için kısıtlanmamış modelde $R^2_{UR} = 0{,}38$; deneyim ve kıdem birlikte çıkarıldığında ($H_0: \\beta_3 = \\beta_4 = 0$, $q = 2$) kısıtlanmış modelde $R^2_R = 0{,}35$ elde edilmiştir:</p><ol><li><strong>0. Aşama:</strong> $H_0: \\beta_3 = \\beta_4 = 0$, $H_1: H_0$ doğru değil.</li><li><strong>1. Aşama:</strong> $F_{\\text{hes}} = \\dfrac{(0{,}38 - 0{,}35) / 2}{(1 - 0{,}38) / (1200 - 5)} = \\dfrac{0{,}015}{0{,}0005188} \\approx \\mathbf{28{,}91}$.</li><li><strong>2–3. Aşama:</strong> Tablo değeri $F_{0{,}05;\\,2,\\,1195} \\approx 3{,}00$. $28{,}91 > 3{,}00$ olduğundan <strong>$H_0$ reddedilir</strong>: deneyim ve kıdem birlikte ücreti istatistiksel olarak anlamlı biçimde etkilemektedir.</li></ol>'
          }
        ],
        simulasyon: 'sim-f-test',
        sikHata: true,
        gecis: 'Kısıtı modeldeki iki değişken yerine sabit dışındaki tüm açıklayıcı değişkenlere uygularsak ne olur? Peki polinom modellerde hangi soru $t$ testiyle, hangi soru $F$ testiyle yanıtlanır?'
      },
      {
        baslik: 'Bütünsel anlamlılık testi ve polinom modellerde test seçimi',
        icerik:
          '<p><strong><span class="k-ref" data-k="bütünsel anlamlılık">Bütünsel anlamlılık testi</span></strong>, bir regresyon çıktısına bakıldığında sorulan ilk soruyu yanıtlar: <em>“Modeldeki açıklayıcı değişkenlerin tamamı birlikte etkisiz mi, yoksa en az biri $Y$’yi gerçekten açıklıyor mu?”</em> Sabit terim dışındaki tüm eğim katsayıları aynı anda sıfıra eşitlenir ($H_0: \\beta_2 = \\beta_3 = \\dots = \\beta_k = 0$, $q = k - 1$).</p>' +
          '$$F_{\\text{hes}} = \\frac{R^2 / (k - 1)}{(1 - R^2) / (n - k)}, \\qquad \\text{Tablo değeri: } F_{\\alpha;\\; k-1,\\; n-k}$$' +
          '<p><strong>Polinom modellerde $t$ mi, $F$ mi?</strong> Seçim yalnızca sınanan <strong>kısıt sayısı $q$</strong> ile belirlenir:</p>' +
          '<ul><li>Ücret–yaş ilişkisi <strong>1. derece (doğrusal) mi, 2. derece (karesel) mi?</strong> ($\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Yaş} + \\beta_3 \\text{Yaş}^2 + u_i$): yalnızca $\\text{Yaş}^2$ terimi sınanır ($H_0: \\beta_3 = 0$, $q = 1$), bu nedenle <strong>$t$ testi</strong> yeterlidir.</li>' +
          '<li>Ücret–yaş ilişkisi <strong>1. derece mi, 4. derece mi?</strong> $\\text{Yaş}^2, \\text{Yaş}^3, \\text{Yaş}^4$ birlikte sınanır ($H_0: \\beta_3 = \\beta_4 = \\beta_5 = 0$, $q = 3$), bu nedenle <strong>$F$ testi</strong> gerekir.</li>' +
          '<li>$\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Eğitim} + \\beta_3 \\text{Deneyim} + \\beta_4 \\text{Yaş} + \\beta_5 \\text{Yaş}^2 + \\beta_6 \\text{Yaş}^3 + u_i$ modelinde <strong>“yaşın ücret üzerinde herhangi bir etkisi var mı?”</strong> sorusu sorulduğunda yaşın geçtiği tüm terimler aynı anda sıfırlanır ($H_0: \\beta_4 = \\beta_5 = \\beta_6 = 0$, $q = 3$, $k = 6$) ve <strong>$F$ testi</strong> uygulanır. Kısıtlanmış model $\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Eğitim} + \\beta_3 \\text{Deneyim} + u_i$ olur.</li></ul>'
      }
    ],
    alistirmalar: [
      {
        id: 'b07-a1',
        baslik: 'Alıştırma 1 — Çoklu kısıt $F$ testi (2020–21 Final Q1a tipi)',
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
              '$F_{\\text{hes}} = ' + String(fVal.toFixed(2)).replace('.', ',') + '$ ($> F_{0{,}05;\\,2,\\,' + (n - k) + '} \\approx 3{,}00$ olduğu için $H_0$ reddedilir).'
            ]
          };
        }
      },
      {
        id: 'b07-a2',
        baslik: 'Alıştırma 2 — Bütünsel anlamlılık $F$ istatistiği',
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
          { metin: 'Çünkü tüm eğim katsayıları sıfırlandığında model $Y_i = \\beta_1 + u_i$ olur, açıklayan değişken kalmadığı için $AKT = 0 \\implies R^2_R = 0$ olur.', dogru: true, geri: 'Yalnızca sabit terimli (ortalama) model $Y$’deki varyansın hiçbir kısmını açıklayamaz.' },
          { metin: 'Çünkü gözlem sayısı $n$ çok küçüktür.', dogru: false, geri: '$n$ ne kadar büyük olursa olsun eğim katsayısı yoksa $R^2_R = 0$’dır.' },
          { metin: 'Çünkü $F$ testinde $R^2_R$ her zaman $0$ varsayılır.', dogru: false, geri: 'Yalnızca bütünsel anlamlılık testinde $R^2_R = 0$ olur; kısmi çoklu kısıt testlerinde $R^2_R > 0$ olabilir.' }
        ]
      }
    ],
    ozetDonus: 'Tekil $t$ testleri bir değişkenin <em>diğerleri sabitken</em> katkısına bakar; korelasyonlu iki değişken tek tek anlamsız çıkarken birlikte oldukça anlamlı olabilir. $F$ testi kısıtlanmamış ve kısıtlanmış modellerin $KKT$ (veya $R^2$) farkını serbestlik derecesine bölerek ortak anlamlılığı doğrudan ölçer.'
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
    beceriler: [
      'Kategorik özellikler $0$ ve $1$ değerini alan kukla değişkenlerle modele eklenir; $m$ kategorili bir nitel değişken sabit terimli modele $m - 1$ kukla ile girer ve dışarıda kalan kategori referans grubu oluşturur',
      'Sabit terim varken tüm $m$ kategoriyi eklemek $D_1 + \\dots + D_m = 1$ özdeşliği üzerinden tam çoklu doğrusal bağlantı (kukla değişken tuzağı) yaratır ve SEKK tahminini olanaksız kılar',
      'Sabit terimli ($m - 1$ kukla) ve sabit terimsiz ($m$ kukla) modeller aynı grup ortalamalarını tahmin eder; parametreler arasında $\\beta_1 = \\alpha_{\\text{ref}}$ ve $\\beta_j = \\alpha_j - \\alpha_{\\text{ref}}$ ilişkisi vardır',
      'İki grup arasındaki fark tek kısıtlı $t$ testiyle, nitel özelliğin bütünsel etkisi ise tüm kuklaların birlikte sıfırlandığı $F$ testiyle sınanır',
      'Kesişim kuklası ($D_i$) regresyon doğrusunu paralel kaydırırken etkileşim/eğim kuklası ($D_i X_i$) gruplar arasında eğim farkına izin verir'
    ],
    sikHata: {
      baslik: '$m$ kategorili bir nitel değişken için sabit terimli modele $m$ tane kukla koymak',
      metin: '<p>Dört mevsim veya üç şehir için sabit terimli bir modele tüm kategorilerin kuklalarını eklerseniz ($Y_i = \\beta_0 + \\beta_1 D_{1i} + \\beta_2 D_{2i} + \\beta_3 D_{3i} + u_i$), her gözlem için $D_{1i} + D_{2i} + D_{3i} = 1$ olduğundan <strong><span class="k-ref" data-k="kukla değişken tuzağı">kukla değişken tuzağı</span></strong> oluşur ve model tahmin edilemez. Kural nettir: sabit terim varsa <strong>$m - 1$ kukla</strong> (bir grup referans), sabit terim yoksa <strong>$m$ kukla</strong> kullanılır.</p>'
    },
    adimlar: [
      {
        baslik: 'İki değerli ve çok kategorili kukla değişkenler',
        baglam: '<p>Eğitim yılı, yaş ve deneyim sayısal olarak ölçülebilen nicel değişkenlerdir. Oysa iktisatta cinsiyet, engellilik, medeni durum, yaşanılan şehir, yaş grubu (18–34, 35–59, 60+) veya öğrencinin kullandığı yapay zekâ aracı gibi nitel (kategorik) özellikler de sonucu belirler. Bunlara keyfi olarak “Ankara = 1, İstanbul = 2, İzmir = 3” kodu veremeyiz; çünkü İzmir, Ankara’nın üç katı değildir. Bunun yerine her kategori için yalnızca <strong>$1$</strong> (özelliğe sahip) ve <strong>$0$</strong> (sahip değil) değerlerini alan bir <span class="k-ref" data-k="kukla değişken">kukla (gölge / dummy) değişken</span> tanımlarız.</p>',
        icerik:
          '<p>Modele eklenen bir kukla değişken, iki grup için regresyon doğrusunun <strong>eğimini değiştirmez; yalnızca dikey kesişimini (sabit terimini) paralel biçimde yukarı veya aşağı kaydırır</strong>. Sabit terim $\\beta_1$ her zaman tüm kuklaların sıfır olduğu <strong><span class="k-ref" data-k="referans grup">referans (baz) grubun</span></strong> ortalamasını verir; her kukla katsayısı ise ilgili grubun referans gruba kıyasla farkını ölçer.</p>' +
          '<p>İki gruplu bir örnek olarak $\\text{Ücret}_i = 31.500 - 6.200\\,D_{\\text{Engelli},i}$ ($D = 1$ engelli, $D = 0$ engelli değil) modelini inceleyelim:</p>' +
          '<ul><li>Engelli olmayanlar (referans grup, $D = 0$): $E(Y \\mid D = 0) = \\beta_1 = 31.500\\text{ TL}$.</li>' +
          '<li>Engelli bireyler ($D = 1$): $E(Y \\mid D = 1) = \\beta_1 + \\beta_2 = 31.500 - 6.200 = 25.300\\text{ TL}$.</li>' +
          '<li>İki grup arasındaki fark: $\\beta_2 = -6.200\\text{ TL}$ (engelli bireyler ortalama $6.200$ TL daha az kazanmaktadır).</li></ul>' +
          '<p>Üç kategorili bir örnekte (Ankara, İstanbul, İzmir) Ankara ($D_1$) referans seçilip dışarıda bırakılır; $D_2$ (İstanbul) ve $D_3$ (İzmir) modele eklenir. Aynı veri sabit terimsiz olarak üç kuklayla da yazılabilir:</p>' +
          '$$\\text{Model 1: } \\text{Ücret}_i = \\beta_1 + \\beta_2 D_{2i} + \\beta_3 D_{3i} + u_i \\qquad \\Longleftrightarrow \\qquad \\text{Model 2: } \\text{Ücret}_i = \\alpha_1 D_{1i} + \\alpha_2 D_{2i} + \\alpha_3 D_{3i} + u_i$$' +
          '<p>Referans grubu değiştirmek (örneğin 38 OECD ülkesini kıyaslarken ABD’yi baz almak), grupların tahmin edilen ortalamalarını ($\\hat{Y}$) ve $R^2$’yi değiştirmez; yalnızca katsayıların hangi gruba göre fark ifade ettiğini değiştirir.</p>',
        turetimler: [
          {
            baslik: 'Türetimi göster: sabit terimli ve sabit terimsiz modellerin parametre ilişkisi ve kukla tuzağı',
            adimlar: [
              { islem: '$$\\text{Model 1: } E(Y\\mid\\text{Ank})=\\beta_1, \\quad E(Y\\mid\\text{İst})=\\beta_1+\\beta_2, \\quad E(Y\\mid\\text{İzm})=\\beta_1+\\beta_3$$', gerekce: 'Sabit terimli modelde Ankara ($D_2=0, D_3=0$), İstanbul ($D_2=1, D_3=0$) ve İzmir ($D_2=0, D_3=1$) için koşullu beklenen değerler yazılır.' },
              { islem: '$$\\text{Model 2: } E(Y\\mid\\text{Ank})=\\alpha_1, \\quad E(Y\\mid\\text{İst})=\\alpha_2, \\quad E(Y\\mid\\text{İzm})=\\alpha_3$$', gerekce: 'Sabit terimsiz modelde her grubun kendi kuklası ($D_1, D_2, D_3$) olduğundan her katsayı doğrudan o grubun kendi ortalamasını verir.' },
              { islem: '$$\\beta_1 = \\alpha_1, \\qquad \\beta_2 = \\alpha_2 - \\alpha_1, \\qquad \\beta_3 = \\alpha_3 - \\alpha_1$$', gerekce: 'İki model aynı veri için aynı grup ortalamalarını tahmin etmek zorunda olduğundan eşitlemeyle parametre dönüşümü elde edilir.' },
              { islem: '$$\\text{Tuzak: } Y_i = \\beta_0(1) + \\beta_1 D_{1i} + \\beta_2 D_{2i} + \\beta_3 D_{3i} + u_i, \\quad D_{1i} + D_{2i} + D_{3i} = 1 \\implies D_{1i} = 1 - D_{2i} - D_{3i}$$', gerekce: 'Her gözlem tam olarak bir şehre ait olduğu için üç kuklanın toplamı sabit terimin sütunu olan $1$’e tam eşittir. Bu, KDRM Varsayım 3.2’yi (tam çoklu doğrusal bağlantı) ihlal eder ve SEKK çözümsüz kalır.' }
            ],
            sonuc: 'Sabit terimli modelde $\\beta_1 = \\alpha_{\\text{ref}}$ ve her $\\beta_j = \\alpha_j - \\alpha_{\\text{ref}}$; sabit terim varken tüm $m$ kuklayı eklemek tam çoklu bağlantı (kukla tuzağı) yaratır.'
          }
        ],
        kutular: [
          {
            tip: 'cozum',
            baslik: 'Uygulama: Claude, ChatGPT ve Gemini kullanımı',
            metin: '<p>Her öğrencinin yalnızca Claude ($D_1$), ChatGPT ($D_2$) veya Gemini ($D_3$) kullandığı üç grupta <strong>Gemini referans</strong> seçilsin:</p>' +
              '<ul><li><strong>Model 1 (sabit terimli):</strong> $\\text{Başarı}_i = \\beta_1 + \\beta_2 D_{1i} + \\beta_3 D_{2i} + u_i$</li>' +
              '<li><strong>Model 2 (sabit terimsiz):</strong> $\\text{Başarı}_i = \\alpha_1 D_{1i} + \\alpha_2 D_{2i} + \\alpha_3 D_{3i} + u_i$</li>' +
              '<li><strong>Kukla tuzağına düşen model:</strong> $\\text{Başarı}_i = \\beta_0 + \\beta_1 D_{1i} + \\beta_2 D_{2i} + \\beta_3 D_{3i} + u_i$ ($D_1 + D_2 + D_3 = 1$).</li>' +
              '<li><strong>Parametre ilişkisi:</strong> $\\beta_1 = \\alpha_3$ (Gemini ortalaması), $\\beta_1 + \\beta_2 = \\alpha_1 \\implies \\beta_2 = \\alpha_1 - \\alpha_3$ (Claude − Gemini), $\\beta_1 + \\beta_3 = \\alpha_2 \\implies \\beta_3 = \\alpha_2 - \\alpha_3$ (ChatGPT − Gemini).</li></ul>'
          },
          {
            tip: 'ek',
            baslik: 'Kukla değişkenlerde dört temel hipotez testi',
            metin: '<ul><li>Ankara ile İstanbul arasında ücret farkı var mı? $\\implies H_0: \\beta_2 = 0$ (<strong>$t$ testi</strong>)</li>' +
              '<li>Ankara ile İzmir arasında ücret farkı var mı? $\\implies H_0: \\beta_3 = 0$ (<strong>$t$ testi</strong>)</li>' +
              '<li>İstanbul ile İzmir arasında ücret farkı var mı? $\\implies H_0: \\beta_2 = \\beta_3$ (<strong>$t$ testi</strong>, paydada $-2\\text{Cov}$)</li>' +
              '<li>Yaşanılan şehrin ücret üzerinde herhangi bir etkisi var mı? $\\implies H_0: \\beta_2 = \\beta_3 = 0$ (<strong>$F$ testi</strong>, $q=2$, kısıtlanmış modelde $D_2, D_3$ çıkarılır)</li></ul>'
          }
        ],
        simulasyon: 'sim-kukla',
        sikHata: true,
        gecis: 'Kesişim kuklası iki grubun doğrularını yalnızca paralel kaydırdı. Peki bir nicel değişkenin eğimi de gruplara göre değişiyorsa bunu modele nasıl katarız?'
      },
      {
        baslik: 'Etkileşim (eğim kuklası) değişkenleri ($D_i X_i$): gruplar arası eğim farkı',
        icerik:
          '<p>Örneğin <em>“bir yıl ek eğitimin ücrete katkısı kadınlarda ve erkeklerde farklı mı?”</em> sorusunu yanıtlamak için kukla değişken ile nicel değişkenin çarpımı olan bir <strong><span class="k-ref" data-k="eğim kuklası">etkileşim (eğim kuklası) terimi</span> ($D_i X_i$)</strong> modele eklenir:</p>' +
          '$$Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 D_i + \\beta_4 (D_i X_i) + u_i$$' +
          '$$\\text{Referans grup } (D_i = 0):\\; E(Y_i \\mid X_i, D_i=0) = \\beta_1 + \\beta_2 X_i$$' +
          '$$\\text{Diğer grup } (D_i = 1):\\; E(Y_i \\mid X_i, D_i=1) = (\\beta_1 + \\beta_3) + (\\beta_2 + \\beta_4) X_i$$' +
          '<ul>' +
            '<li><strong>$\\beta_3$ (kesişim farkı):</strong> $X = 0$ iken iki grup arasındaki dikey başlangıç farkıdır.</li>' +
            '<li><strong>$\\beta_4$ (eğim farkı / etkileşim katsayısı):</strong> $X$ bir birim arttığında $D = 1$ grubunun $Y$’sindeki artışın, referans grup ($D = 0$) artışından ne kadar farklı olduğunu ölçer.</li>' +
            '<li><strong>Hipotez testleri:</strong> İki grubun eğimleri eşit mi? $\\implies H_0: \\beta_4 = 0$ (<strong>$t$ testi</strong>). İki grubun regresyon doğruları hem sabit hem eğim açısından tamamen özdeş mi? $\\implies H_0: \\beta_3 = \\beta_4 = 0$ (<strong>$F$ testi</strong>, $q = 2$).</li>' +
          '</ul>',
        kutular: [
          {
            tip: 'cozum',
            baslik: 'Sayısal örnek: eğitim getirisi kadın ve erkeklerde farklı mı?',
            metin: '<p>$\\widehat{\\text{Ücret}}_i = 12 + 2{,}0\\,\\text{Eğitim}_i - 3{,}0\\,D_{\\text{Kadın},i} + 0{,}5\\,(D_{\\text{Kadın},i} \\cdot \\text{Eğitim}_i)$ (bin TL) modelinde:</p>' +
              '<ul><li><strong>Erkekler ($D = 0$):</strong> $\\widehat{\\text{Ücret}} = 12 + 2{,}0\\,\\text{Eğitim}$ (her ek eğitim yılı $+2{,}0$ bin TL).</li>' +
              '<li><strong>Kadınlar ($D = 1$):</strong> $\\widehat{\\text{Ücret}} = (12 - 3{,}0) + (2{,}0 + 0{,}5)\\,\\text{Eğitim} = 9 + 2{,}5\\,\\text{Eğitim}$ (başlangıç ücreti $3$ bin TL düşük, ancak her ek eğitim yılı $+2{,}5$ bin TL; yani eğitim getirisi erkeklerden $0{,}5$ bin TL daha yüksek).</li></ul>'
          }
        ]
      }
    ],
    alistirmalar: [
      {
        id: 'b08-a1',
        baslik: 'Alıştırma — Sabit terimli kukla modelden grup ortalaması',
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
          { metin: '4 adet (tüm mevsimler için birer kukla)', dogru: false, geri: 'Sabit terim varken 4 kukla birden eklenirse $D_1 + D_2 + D_3 + D_4 = 1$ nedeniyle kukla değişken tuzağı oluşur.' },
          { metin: '3 adet (1 mevsim referans grup olarak dışarıda bırakılır)', dogru: true, geri: '$m$ kategorili bir nitel özellik sabit terimli modele $m - 1 = 3$ kukla değişkenle eklenir.' },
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
    beceriler: [
      'Gözlemlenemeyen veya veri setinde bulunmayan bir $X_3$ değişkeni modelden dışlandığında hata terimi $v_i = \\beta_3 X_{3i} + u_i$ biçimini alır ve $X_3$ ile $X_2$ ilişkiliyse KDRM 4. varsayımı ($E(v_i \\mid X_{2i}) = 0$) bozulur',
      'Eksik modelde SEKK tahmincisinin beklenen değeri $E(\\hat{\\beta}_2 \\mid X) = \\beta_2 + \\beta_3 \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}$ olur',
      'Paydadaki $\\text{Var}(X_2)$ her zaman pozitif olduğundan sapmanın yönü yalnızca $\\beta_3$ ile $\\text{Cov}(X_2, X_3)$ işaretlerinin çarpımıyla belirlenir',
      'Dışlanan değişken $Y$’yi etkilemiyorsa ($\\beta_3 = 0$) veya modeldeki $X_2$ ile ilişkisizse ($\\text{Cov}(X_2, X_3) = 0$) sapma sıfırlanır ve $\\hat{\\beta}_2$ sapmasız kalır'
    ],
    sikHata: {
      baslik: 'Herhangi bir değişkeni dışlamanın her zaman sapma yarattığını sanmak',
      metin: '<p>Dışlanan $X_3$ değişkeninin sapma yaratması için <strong>iki koşulun ikisi birden</strong> sağlanmalıdır: $X_3$, bağımlı değişken $Y$’yi gerçekten etkilemeli ($\\beta_3 \\neq 0$) <strong>ve</strong> $X_3$, modeldeki $X_2$ ile ilişkili olmalıdır ($\\text{Cov}(X_2, X_3) \\neq 0$). Bu iki koşuldan herhangi biri sıfırsa $\\hat{\\beta}_2$ sapmasız kalır.</p>'
    },
    adimlar: [
      {
        baslik: 'Dışlanmış değişken sorunu ve sapma formülünün türetimi',
        baglam: '<p>Ekonometrik araştırmalarda karşımıza üç tür değişken çıkar: doğrudan gözlemlenebilenler (yaş, cinsiyet, eğitim yılı, gelir), gözlemlenebilen ama ölçülmesi zor olanlar (kültür, dil becerisi, sosyal ağ) ve doğrudan gözlemlenemeyenler (doğuştan gelen yetenek, hırs, kişilik özellikleri). Yetenekli bireyler hem daha uzun süre eğitim alır hem de aynı eğitim düzeyinde daha yüksek ücret kazanır. Veri setimizde yetenek ölçümü olmadığı için modele yalnızca <em>Eğitim</em>’i koyarsak, SEKK yetenekten kaynaklanan ek geliri göremez ve onun bir bölümünü yetenekle birlikte hareket eden <em>Eğitim</em>’in katsayısına yazar.</p>',
        icerik:
          '<p>Bu olguya <span class="k-ref" data-k="dışlanmış değişken sapması">dışlanmış değişken sapması (OVB)</span> denir. Gerçek anakütle modeli iki açıklayıcı değişken içerirken yalnızca $X_2$ ile tahmin yaptığımızda dışlanan terim hata teriminin içine girer:</p>' +
          '$$\\text{Doğru model: } Y_i = \\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + u_i$$' +
          '$$\\text{Tahmin edilen (eksik) model: } Y_i = \\beta_1 + \\beta_2 X_{2i} + v_i \\qquad (v_i = \\beta_3 X_{3i} + u_i)$$' +
          '<p>Eğer $X_3$ ile $X_2$ ilişkiliyse $E(v_i \\mid X_{2i}) = \\beta_3 E(X_{3i} \\mid X_{2i}) \\neq 0$ olur; yani KDRM 4. varsayımı (dışsallık) bozulur ve $\\hat{\\beta}_2$ gerçek $\\beta_2$’den şu kesin miktar kadar sapar:</p>' +
          '$$E(\\hat{\\beta}_2) = \\beta_2 + \\underbrace{\\beta_3 \\cdot \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}}_{\\text{Sapma (Bias)}} = \\beta_2 + \\beta_3 \\cdot \\hat{a}_2$$',
        turetim: {
          baslik: 'Türetimi göster (2020–21 Final Q3): OVB formülünün adım adım çıkarılması',
          adimlar: [
            { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum (X_{2i} - \\bar{X}_2) Y_i}{\\sum (X_{2i} - \\bar{X}_2)^2}$$', gerekce: 'Eksik model $Y_i = \\beta_1 + \\beta_2 X_{2i} + v_i$ için SEKK eğim tahmincisi yazılır.' },
            { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum (X_{2i} - \\bar{X}_2)(\\beta_1 + \\beta_2 X_{2i} + \\beta_3 X_{3i} + u_i)}{\\sum (X_{2i} - \\bar{X}_2)^2}$$', gerekce: '$Y_i$ yerine gerçek anakütle modeli yerleştirilir.' },
            { islem: '$$\\hat{\\beta}_2 = \\frac{\\beta_1 \\overbrace{\\sum (X_{2i}-\\bar{X}_2)}^{0}}{\\sum (X_{2i}-\\bar{X}_2)^2} + \\beta_2 \\frac{\\sum (X_{2i}-\\bar{X}_2)X_{2i}}{\\sum (X_{2i}-\\bar{X}_2)^2} + \\beta_3 \\frac{\\sum (X_{2i}-\\bar{X}_2)X_{3i}}{\\sum (X_{2i}-\\bar{X}_2)^2} + \\frac{\\sum (X_{2i}-\\bar{X}_2)u_i}{\\sum (X_{2i}-\\bar{X}_2)^2}$$', gerekce: 'Parantez dört kesre ayrılır: ilk terim sıfır, ikinci terimde pay ve payda birbirine eşit olduğundan katsayı $1$ olur.' },
            { islem: '$$\\hat{\\beta}_2 = \\beta_2 + \\beta_3 \\underbrace{\\frac{\\sum (X_{2i}-\\bar{X}_2)X_{3i}}{\\sum (X_{2i}-\\bar{X}_2)^2}}_{\\hat{a}_2} + \\frac{\\sum (X_{2i}-\\bar{X}_2)u_i}{\\sum (X_{2i}-\\bar{X}_2)^2}$$', gerekce: 'Ortadaki kesir, dışlanan $X_3$’ün modele giren $X_2$ üzerine yardımcı regresyonunun ($X_{3i} = a_1 + a_2 X_{2i} + e_i$) eğimi $\\hat{a}_2 = \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}$’dir.' },
            { islem: '$$E(\\hat{\\beta}_2 \\mid X) = \\beta_2 + \\beta_3 \\cdot \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}$$', gerekce: 'Koşullu beklenen değer alındığında doğru modeldeki hata $E(u_i \\mid X) = 0$ olduğu için son terim sıfırlanır; ancak ortadaki sapma terimi kalır.' }
          ],
          sonuc: '$\\text{Sapma} = E(\\hat{\\beta}_2) - \\beta_2 = \\beta_3 \\cdot \\hat{a}_2 = \\beta_3 \\cdot \\dfrac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}$.'
        },
        kutular: [
          {
            tip: 'ek',
            baslik: 'Paydadaki $\\text{Var}(X_2)$ neden yer alır?',
            metin: '<p>Sapmanın tam büyüklüğü $\\beta_3 \\cdot \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}$ olup paydada mutlaka $\\text{Var}(X_2)$ yer alır (bu oran $X_3$’ün $X_2$ üzerine regresyonunun eğimidir). Paydadaki $\\text{Var}(X_2)$ her zaman pozitif ($> 0$) olduğundan sapmanın yalnızca <em>yönünü (işaretini)</em> belirlerken $\\beta_3 \\cdot \\text{Cov}(X_2, X_3)$ çarpımının işaretine bakmak yeterlidir.</p>'
          }
        ],
        simulasyon: 'sim-ovb',
        gecis: 'Sapmanın tam formülünü çıkardığımıza göre, bir uygulamada sayısal kovaryans elimizde olmadan da sapmanın yukarı mı yoksa aşağı mı yönlü olduğunu öngörebilir miyiz?'
      },
      {
        baslik: 'Sapmanın yönü (işaret tablosu) ve iktisadi uygulamalar',
        icerik:
          '<p>Paydadaki $\\text{Var}(X_2) > 0$ daima pozitif olduğundan sapmanın <strong>yönünü</strong> belirlemek için yalnızca iki işareti çarpmak yeterlidir: dışlanan $X_3$’ün $Y$’ye etkisi ($\\beta_3$) ile $X_2$ ve $X_3$ arasındaki ilişki ($\\text{Cov}(X_2, X_3)$):</p>' +
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Dışlanan $X_3$’ün $Y$’ye etkisi ($\\beta_3$)</th><th>$X_2$ ile $X_3$ ilişkisi: $\\text{Cov}(X_2, X_3)$</th><th>Sapmanın yönü</th><th>Yorum</th></tr></thead><tbody>' +
          '<tr><td>$\\beta_3 > 0$</td><td>$\\text{Cov}(X_2, X_3) > 0$</td><td><strong>Pozitif sapma ($+$)</strong></td><td>$\\hat{\\beta}_2$ olduğundan <em>yüksek</em> tahmin edilir</td></tr>' +
          '<tr><td>$\\beta_3 < 0$</td><td>$\\text{Cov}(X_2, X_3) < 0$</td><td><strong>Pozitif sapma ($+$)</strong></td><td>Eksi $\\times$ eksi $=$ artı ($\\hat{\\beta}_2$ yüksek çıkar)</td></tr>' +
          '<tr><td>$\\beta_3 > 0$</td><td>$\\text{Cov}(X_2, X_3) < 0$</td><td><strong>Negatif sapma ($-$)</strong></td><td>$\\hat{\\beta}_2$ olduğundan <em>düşük</em> tahmin edilir</td></tr>' +
          '<tr><td>$\\beta_3 < 0$</td><td>$\\text{Cov}(X_2, X_3) > 0$</td><td><strong>Negatif sapma ($-$)</strong></td><td>$\\hat{\\beta}_2$ olduğundan <em>düşük</em> tahmin edilir</td></tr>' +
          '<tr><td>$\\beta_3 = 0$ veya $\\text{Cov} = 0$</td><td>—</td><td><strong>Sapmasız ($0$)</strong></td><td>$E(\\hat{\\beta}_2) = \\beta_2$</td></tr>' +
          '</tbody></table></div>',
        kutular: [
          {
            tip: 'cozum',
            baslik: 'İki klasik iktisadi uygulama: ücret–eğitim ve ekonomik büyüme',
            metin: '<ul>' +
              '<li><strong>Ücret ve eğitim:</strong> Doğru model $\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Eğitim} + \\beta_3 \\text{Yetenek} + u_i$ iken <em>Yetenek</em> dışlanır. Yetenek ücreti artırır ($\\beta_3 > 0$) ve yetenekli bireyler daha uzun eğitim alır ($\\text{Cov}(\\text{Eğitim}, \\text{Yetenek}) > 0$). Çarpım $(+)(+) = +$ olduğundan <strong>pozitif (yukarı yönlü) sapma</strong> oluşur: eğitimin getirisi gerçekte olduğundan yüksek tahmin edilir.</li>' +
              '<li><strong>Ekonomik büyüme ve yabancı yatırım:</strong> $\\text{Ekonomik Büyüme} = \\beta_1 + \\beta_2 \\text{Yabancı Yatırım} + \\beta_3 \\text{Kamu Yatırımları} + u_i$ modelinde <em>Kamu Yatırımları</em> (veya beşeri sermaye) dışlanırsa $\\hat{\\beta}_2$’deki sapma, kamu yatırımlarının büyümeye etkisi ($\\beta_3$) ile yabancı yatırım–kamu yatırımı kovaryansının çarpımı yönündedir. Kamu yatırımları büyümeyi artırıyor ($+$) ve altyapı sağladığı için yabancı yatırımı çekiyorsa ($+$), yabancı yatırımın büyümeye etkisi olduğundan yüksek tahmin edilir.</li>' +
              '</ul>'
          }
        ],
        sikHata: true
      }
    ],
    alistirmalar: [
      {
        id: 'b09-a1',
        baslik: 'Alıştırma — Dışlanmış değişken sapması miktarı',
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
          { metin: 'Pozitif sapmalı (olduğundan yüksek tahmin edilir)', dogru: true, geri: '$\\beta_3 > 0$ ve $\\text{Cov} > 0$ olduğundan $(+)(+) = +$, yani pozitif sapma oluşur.' },
          { metin: 'Negatif sapmalı (olduğundan düşük tahmin edilir)', dogru: false, geri: 'Negatif sapma için $\\beta_3$ ve $\\text{Cov}$’un zıt işaretli olması gerekir.' },
          { metin: 'Sapmasız kalır', dogru: false, geri: 'İkisi de sıfırdan farklı olduğu için sapma sıfırdan farklıdır.' }
        ]
      },
      {
        id: 'b09-s2',
        kok: 'Öğrencilerin final notunu <em>ders çalışma saati</em> ile açıklayan modelde <em>yarı zamanlı çalışma saati</em> dışlanmıştır. Yarı zamanlı çalışmak notu düşürüyorsa ($\\beta_3 < 0$) ve ders çalışma saatiyle negatif ilişkiliyse ($\\text{Cov} < 0$), ders çalışma saatinin katsayısındaki sapma ne yöndedir?',
        siklar: [
          { metin: 'Pozitif sapmalı (ders çalışmanın etkisi olduğundan büyük görünür)', dogru: true, geri: '$\\beta_3 < 0$ ve $\\text{Cov} < 0$ çarpımı $(-)(-) = +$ verir; pozitif sapma oluşur.' },
          { metin: 'Negatif sapmalı', dogru: false, geri: 'İki negatif büyüklüğün çarpımı pozitiftir.' }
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
    baslik: 'Vize ve Final Sınav Atölyesi: Karar Ağacı ve Çıkmış Sınavlar',
    kisaAd: 'Vize ve Final Sınav Atölyesi',
    soru: 'EKO 303 vize ve final sınavlarında karşımıza çıkan ispat, ölçek değişikliği, sayısal hesap, fonksiyon kalıbı, hipotez testi ve Doğru/Yanlış sorularına sistematik olarak nasıl yaklaşmalıyız?',
    beceriler: [
      'Her hipotez sorusunda ilk bakılacak ölçüt kısıt sayısıdır: $q = 1$ tekil veya doğrusal birleşim için $t$ testi, $q \\ge 2$ çoklu kısıt veya bütünsel anlamlılık için $F$ testi uygulanır',
      '2020–2021 Güz Arasınavı, 2021–2022 Güz Arasınavı ve 2020–2021 Güz Final Sınavı’nın tüm soruları dersin 1–9. bölümlerindeki temel araçların doğrudan uygulamalarıdır',
      'Ölçek değişikliği ($Y^* = 10Y$, $X^* = X/10$), sabit terimsiz SEKK ve üstel model doğrusallaştırma ispatları birinci derece koşulu ve sapma dönüşümüyle adım adım kurulur',
      'Doğru/Yanlış sorularında doğru kararı vermek tek başına yeterli değildir; ilgili formül veya varsayım açıkça yazılarak gerekçelendirilmelidir'
    ],
    sikHata: {
      baslik: 'Sınavda yalnızca “Doğru” veya “Yanlış” yazıp aşamaları ve gerekçeyi atlamak',
      metin: '<p>EKO 303 sınavlarında hipotez testlerinin <strong>0–3. aşamalarının tamamı</strong> (hipotezler, test istatistiği, serbestlik dereceli tablo değeri, karar kuralı ve iktisadi yorum), varsayım ve model kurma sorularında hem <strong>sözel iktisadi mantık hem matematiksel formül</strong>, Doğru/Yanlış sorularında ise <strong>gerekçe</strong> ayrı ayrı puanlanır.</p>'
    },
    adimlar: [
      {
        baslik: 'Hangi testi seçeceğiz? Etkileşimli karar ağacı',
        baglam: '<p>İlk dokuz bölümde SEKK tahminini, KDRM varsayımlarını, fonksiyon kalıplarını, $t$ ve $F$ testlerini, kukla değişkenleri ve dışlanmış değişken sapmasını ayrı ayrı inceledik. Sınav kâğıdında ise bu araçların tamamı bir arada ve çoğu kez gerçek bir iktisadi modelin alt şıkları içinde karşımıza çıkar. İlk adım, sorunun kaç doğrusal kısıt ($q$) sınadığını ayırt etmektir.</p>',
        icerik: '<p>Sınav kâğıdındaki bir hipotez cümlesini gördüğünüzde ilk soracağınız soru şudur: <strong>“Kaç tane doğrusal kısıt ($q$) sınanıyor?”</strong> $q = 1$ ise <strong>$t$ testi</strong>, $q \\ge 2$ ise <strong>$F$ testi</strong> uygulanır. Aşağıdaki karar ağacından sınavda çıkabilecek beş senaryoyu inceleyebilirsiniz:</p>',
        simulasyon: 'sim-karar-agaci',
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Sınav kâğıdında kontrol listesi',
            metin: '<ol><li><strong>İspat sorusuysa:</strong> Hangi KDRM varsayımını veya birinci derece koşulunu hangi satırda kullandığınızı açıkça yazın (örneğin sapmasızlıkta <em>$E(u_i \\mid X)=0$</em>; ölçek değişikliğinde $x_i^* = X_i^* - \\bar{X}^*$ dönüşümü).</li><li><strong>Hipotez testiyse:</strong> 0. Aşama ($H_0, H_1$), 1. Aşama ($t_{\\text{hes}}$ veya $F_{\\text{hes}}$), 2. Aşama (serbestlik dereceli tablo değeri) ve 3. Aşama (karar ve bir cümlelik iktisadi yorum) eksiksiz olsun.</li><li><strong>Çoklu kısıt $F$ testiyse:</strong> Alternatif hipotezi $H_1: H_0\\text{ doğru değil}$ (en az biri sıfırdan farklı) biçiminde yazın.</li><li><strong>Katsayı yorumuysa:</strong> Çoklu regresyonda <em>ceteris paribus</em> (diğer değişkenler sabitken) vurgusunu ve fonksiyon kalıbına göre <strong>birim / yüzde (%)</strong> ayrımını koruyun.</li></ol>'
          }
        ],
        sikHata: true,
        gecis: 'Şimdi bu yaklaşımı geçmiş yılların gerçek sınav kâğıtları üzerinde uygulayalım. Önce her soruyu kendiniz çözmeye çalışıp ardından adım adım çözümü açabilirsiniz.'
      },
      {
        baslik: '2020–2021 Güz Arasınavı (Vize) — Tüm sorular ve çözümler',
        icerik: '<p><strong>Sınav kapsamı (4 soru):</strong> (1) Basit regresyonda SEKK tahminleri, varyans ve $R^2$ hesabı, (2) Sabit terimsiz modelde SEKK tahmincisinin ispatı, (3) Doğrusal ve karesel yaş–ücret modellerinin karşılaştırılması ve $t$ testiyle model seçimi, (4) Gerekçeli 3 adet Doğru/Yanlış önermesi.</p>',
        turetimler: [
          {
            baslik: '2020–21 Vize · Soru 1 (a, b, c) — Basit regresyonda SEKK, varyans ve $R^2$ ($n = 102$)',
            adimlar: [
              { islem: '<strong>Verilenler:</strong> $Y_i = \\beta_1 + \\beta_2 X_i + u_i$; $n = 102$, $\\sum(X_i - \\bar{X})Y_i = 100$, $\\sum(X_i - \\bar{X})^2 = 25$, $\\sum Y_i = 1020$, $\\sum X_i = 204$, $\\sum \\hat{u}_i^2 = 1000$, $\\sum(Y_i - \\bar{Y})^2 = 4000$', gerekce: 'Sorunun tüm özet toplamları hazır verilmiştir; sapmalı biçim formülleri doğrudan uygulanır.' },
              { islem: '<strong>(a) $\\hat{\\beta}_2$ ve $\\hat{\\beta}_1$:</strong> $$\\hat{\\beta}_2 = \\frac{\\sum(X_i - \\bar{X})Y_i}{\\sum(X_i - \\bar{X})^2} = \\frac{100}{25} = 4$$ $$\\bar{X} = \\frac{204}{102} = 2, \\quad \\bar{Y} = \\frac{1020}{102} = 10 \\implies \\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2\\bar{X} = 10 - 4(2) = 2$$', gerekce: 'Önce eğim $\\hat{\\beta}_2$, sonra örneklem ortalamalarıyla sabit terim $\\hat{\\beta}_1$ bulunur. Tahmin edilen denklem: $\\hat{Y}_i = 2 + 4X_i$.' },
              { islem: '<strong>(b) $\\widehat{\\text{Var}}(\\hat{\\beta}_2)$:</strong> $$\\hat{\\sigma}^2 = \\frac{\\sum \\hat{u}_i^2}{n - 2} = \\frac{1000}{102 - 2} = \\frac{1000}{100} = 10$$ $$\\widehat{\\text{Var}}(\\hat{\\beta}_2) = \\frac{\\hat{\\sigma}^2}{\\sum(X_i - \\bar{X})^2} = \\frac{10}{25} = 0{,}40$$', gerekce: 'Basit regresyonda $k = 2$ olduğundan hata varyansının serbestlik derecesi $n - 2 = 100$’dür. (Ek bilgi: $\\text{se}(\\hat{\\beta}_2) = \\sqrt{0{,}40} \\approx 0{,}632$.)' },
              { islem: '<strong>(c) Belirlilik katsayısı ($R^2$) ve yorumu:</strong> $$R^2 = 1 - \\frac{KKT}{TKT} = 1 - \\frac{\\sum \\hat{u}_i^2}{\\sum(Y_i - \\bar{Y})^2} = 1 - \\frac{1000}{4000} = 1 - 0{,}25 = 0{,}75$$', gerekce: '<strong>Yorum:</strong> Bağımlı değişken $Y$’deki toplam değişkenliğin <strong>%75’i</strong> bağımsız değişken $X$ (kurulan doğrusal regresyon modeli) tarafından açıklanmaktadır; kalan %25 ise hata terimi ($u_i$) içindeki diğer faktörlerden kaynaklanmaktadır.' }
            ],
            sonuc: '<strong>Özet yanıt:</strong> (a) $\\hat{\\beta}_1 = 2$, $\\hat{\\beta}_2 = 4$; (b) $\\widehat{\\text{Var}}(\\hat{\\beta}_2) = 0{,}40$; (c) $R^2 = 0{,}75$ (%75).'
          },
          {
            baslik: '2020–21 Vize · Soru 2 — Sabit terimsiz modelde ($Y_i = \\beta_1 X_i + u_i$) SEKK ispatı',
            adimlar: [
              { islem: '<strong>Model ve amaç fonksiyonu:</strong> $$Y_i = \\beta_1 X_i + u_i \\implies \\min_{\\hat{\\beta}_1} S(\\hat{\\beta}_1) = \\sum_{i=1}^n \\hat{u}_i^2 = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 X_i)^2$$', gerekce: 'Orijinden geçen (sabit terimsiz) modelde tek bilinmeyen parametre $\\beta_1$’dir; SEKK kalıntı kareleri toplamını minimize eder.' },
              { islem: '<strong>Birinci derece koşulu (FOC):</strong> $$\\frac{dS}{d\\hat{\\beta}_1} = -2\\sum_{i=1}^n X_i(Y_i - \\hat{\\beta}_1 X_i) = 0$$', gerekce: 'Zincir kuralıyla $\\hat{\\beta}_1$’e göre türev alınıp sıfıra eşitlenir.' },
              { islem: '<strong>Normal denklem ve çözüm:</strong> $$\\sum_{i=1}^n X_i Y_i - \\hat{\\beta}_1 \\sum_{i=1}^n X_i^2 = 0 \\implies \\hat{\\beta}_1 = \\frac{\\sum_{i=1}^n X_i Y_i}{\\sum_{i=1}^n X_i^2}$$', gerekce: 'İkinci türev $\\frac{d^2 S}{d\\hat{\\beta}_1^2} = 2\\sum X_i^2 > 0$ olduğundan bulunan nokta kesin global minimumdur.' }
            ],
            sonuc: 'Sabit terimli modeldeki $\\sum(X_i-\\bar{X})(Y_i-\\bar{Y})/\\sum(X_i-\\bar{X})^2$ yerine, sabit terimsiz modelde ortalamadan sapmalar değil ham çarpımlar kullanılır: $\\hat{\\beta}_1 = \\frac{\\sum X_i Y_i}{\\sum X_i^2}$. Ayrıca bu modelde $\\sum \\hat{u}_i = 0$ olmak zorunda değildir (yalnızca $\\sum X_i \\hat{u}_i = 0$ sağlanır).'
          },
          {
            baslik: '2020–21 Vize · Soru 3 (a, b, c) — Yaş–ücret: Model I ve Model II seçimi ($n = 1000$, tablo $t = 2$)',
            adimlar: [
              { islem: '<strong>Verilen modeller ($Y$: Ücret, $X$: Yaş, $n = 1000$):</strong> $$\\text{Model I: } \\hat{Y}_i = 22{,}163 + 0{,}3631 X_i, \\quad \\text{se} = (7{,}089)\\;(0{,}0971), \\quad R^2 = 0{,}424$$ $$\\text{Model II: } \\hat{Y}_i = 7{,}059 + 1{,}0847 X_i - 0{,}0040 X_i^2, \\quad \\text{se} = (9{,}986)\\;(0{,}3699)\\;(0{,}0019), \\quad R^2 = 0{,}53$$', gerekce: 'Model I doğrusal ilişkiyi, Model II ise ikinci dereceden (karesel / azalan marjinal getirili) ilişkiyi temsil eder.' },
              { islem: '<strong>(a) Model I’de yaşın ücrete etkisi:</strong> $$\\frac{d\\hat{Y}_i}{dX_i} = 0{,}3631$$', gerekce: '<strong>Yorum:</strong> Yaş ile ücret arasında doğrusal ilişki varsayılır. Bireyin yaşı 1 yıl (1 birim) arttığında ücreti her yaş düzeyinde ortalama <strong>$0{,}3631$ birim</strong> artar (marjinal etki sabittir).' },
              { islem: '<strong>(b) Model II’de yaşın ücrete etkisi:</strong> $$\\frac{d\\hat{Y}_i}{dX_i} = 1{,}0847 - 2(0{,}0040)X_i = 1{,}0847 - 0{,}0080 X_i$$', gerekce: '<strong>Yorum:</strong> Yaşın ücrete etkisi sabit değildir, bireyin mevcut yaşına ($X_i$) bağlıdır. $\\hat{\\beta}_2 > 0$ ve $\\hat{\\beta}_3 < 0$ olduğundan yaş arttıkça ücret <strong>azalan hızla artar</strong> (ters-U / içbükey ilişki). Örneğin $X = 25$ iken ek 1 yaşın etkisi $1{,}0847 - 0{,}20 = 0{,}8847$ iken, $X = 50$ iken $1{,}0847 - 0{,}40 = 0{,}6847$’ye düşer.' },
              { islem: '<strong>(c) Hangi model tercih edilir? (4 aşamalı $t$ testi, $\\alpha = 0{,}05$):</strong><br><strong>0. Aşama:</strong> $H_0: \\beta_3 = 0$ (ilişki doğrusal, Model I yeterli) ve $H_1: \\beta_3 \\neq 0$ (karesel terim gerekli, Model II).<br><strong>1. Aşama:</strong> $$t_{\\text{hes}} = \\frac{\\hat{\\beta}_3 - 0}{\\text{se}(\\hat{\\beta}_3)} = \\frac{-0{,}0040}{0{,}0019} \\approx -2{,}105$$<br><strong>2. Aşama:</strong> $sd = n - k = 1000 - 3 = 997$, $\\alpha = 0{,}05$ çift yönlü kritik değerler $\\pm t_{0{,}025;\\,997} = \\pm 2$.<br><strong>3. Aşama:</strong> $|t_{\\text{hes}}| = 2{,}105 > 2$ (ret bölgesinde) $\\implies$ <strong>$H_0$ reddedilir.</strong>', gerekce: '$X_i^2$’nin katsayısı %5 anlamlılık düzeyinde istatistiksel olarak sıfırdan farklıdır (ayrıca $R^2$ değeri $0{,}424$’ten $0{,}53$’e belirgin biçimde yükselmiştir). Dolayısıyla <strong>Model II</strong> tercih edilmelidir.' }
            ],
            sonuc: '<strong>Karar:</strong> $t_{\\text{hes}} = -2{,}105$, $|t_{\\text{hes}}| > 2$ olduğundan $H_0: \\beta_3 = 0$ %5 düzeyinde reddedilir ve <strong>Model II</strong> tercih edilir.'
          },
          {
            baslik: '2020–21 Vize · Soru 4 (a, b, c) — Gerekçeli Doğru / Yanlış soruları',
            adimlar: [
              { islem: '<strong>(a)</strong> “$X$ ile $Y$ arasında korelasyon ilişkisi olması, bu iki değişken arasında nedensellik ilişkisi olduğunu işaret eder.”', gerekce: '<strong>Yanlış.</strong> Korelasyon yalnızca iki değişkenin birlikte doğrusal hareket etme derecesini ölçer; yönünü veya neden–sonuç bağını kanıtlamaz. Üçüncü bir ortak değişken (örneğin dondurma satışı ile boğulma vakalarının ikisini de artıran yaz sıcaklığı) veya ortak zaman trendi güçlü korelasyon üretebilir.' },
              { islem: '<strong>(b)</strong> “$Y_i = \\beta_1 + \\beta_2 X_i + u_i$ modelindeki $\\hat{\\beta}_2$’nin varyansı, $X$’teki değişkenlik ile gözlem sayısı arttıkça yükselmektedir.”', gerekce: '<strong>Yanlış.</strong> $\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum_{i=1}^n (X_i - \\bar{X})^2}$ formülünde hem $X$’in yayılımı hem de toplamın terim sayısı ($n$) <strong>paydada</strong> yer alır. Bunlar arttıkça payda büyür, dolayısıyla $\\text{Var}(\\hat{\\beta}_2)$ yükselmez, <strong>azalır</strong> (tahmin daha kesin/etkin olur).' },
              { islem: '<strong>(c)</strong> “$E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i$’ye eşit olabilmesi için bağımsız değişken ile hata terimi arasında bir ilişki olmaması ($E(u_i \\mid X_i) = 0$) varsayımı yeterlidir.”', gerekce: '<strong>Doğru.</strong> Modelin koşullu beklenen değeri alınırsa $E(Y_i \\mid X_i) = E(\\beta_1 + \\beta_2 X_i + u_i \\mid X_i) = \\beta_1 + \\beta_2 X_i + E(u_i \\mid X_i)$ elde edilir. $E(u_i \\mid X_i) = 0$ (sıfır koşullu ortalama / dışsallık) sağlandığında son terim sıfırlanır ve anakütle regresyon fonksiyonu $E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i$ elde edilir.' }
            ],
            sonuc: '<strong>Yanıt anahtarı:</strong> (a) Yanlış, (b) Yanlış, (c) Doğru.'
          }
        ],
        gecis: 'Bir sonraki yılın arasınavında ölçek değişikliği ispatı, karma logaritmik model ve üstel regresyonun doğrusallaştırılması öne çıkıyor.'
      },
      {
        baslik: '2021–2022 Güz Arasınavı (Vize) — Tüm sorular ve çözümler',
        icerik: '<p><strong>Sınav kapsamı (4 soru):</strong> (1) Ölçek değişikliği ($Y_i^* = 10Y_i$, $X_i^* = X_i/10$) altında $\\hat{\\alpha}_1, \\hat{\\alpha}_2$ ve $R^{2*}$ ispatı, (2) Karma Log–Lin ve Log–Log ücret modelinde katsayı yorumları, $t$ testi, bilinmeyen standart hata ($Z$) hesabı ve $R^2$ yorumu, (3) Üstel regresyon modelinin ($Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i}$) doğrusallaştırılması ve esneklik ispatı, (4) Gerekçeli 2 adet Doğru/Yanlış önermesi.</p>',
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Ölçek değişikliği ispatının mantığı (Soru 1)',
            metin: '<p>Veriyi TL’den kuruşa ($100\\times$) ya da metreden kilometreye ($/1000$) çevirdiğinizde veri noktalarının birbirine göre geometrik dizilişi değişmez; yalnızca eksenlerin birimleri ölçeklenir. Bu yüzden $Y^* = c_Y Y$ ve $X^* = c_X X$ dönüşümünde <strong>eğim</strong> $\\hat{\\alpha}_2 = (c_Y / c_X)\\hat{\\beta}_2$, <strong>sabit terim</strong> $\\hat{\\alpha}_1 = c_Y \\hat{\\beta}_1$ olur; ancak boyutsuz uyum ölçütü <strong>$R^2$ değişmez ($R^{2*} = R^2$)</strong>.</p>'
          }
        ],
        turetimler: [
          {
            baslik: '2021–22 Vize · Soru 1 (a, b, c) — Ölçek değişikliği ispatı ($Y_i^* = 10Y_i$, $X_i^* = X_i / 10$)',
            adimlar: [
              { islem: '<strong>Kurulum:</strong><br>Araştırma Grubu A: $Y_i = \\beta_1 + \\beta_2 X_i + u_i$<br>Araştırma Grubu B: $Y_i^* = 10Y_i$, $X_i^* = \\dfrac{X_i}{10}$ ile $Y_i^* = \\alpha_1 + \\alpha_2 X_i^* + u_i^*$', gerekce: 'Örneklem ortalamaları ve sapmalar doğrusal ölçeklenir: $\\bar{Y}^* = 10\\bar{Y}$, $\\bar{X}^* = \\frac{\\bar{X}}{10}$, dolayısıyla $y_i^* = Y_i^* - \\bar{Y}^* = 10(Y_i - \\bar{Y}) = 10y_i$ ve $x_i^* = X_i^* - \\bar{X}^* = \\frac{1}{10}(X_i - \\bar{X}) = \\frac{x_i}{10}$.' },
              { islem: '<strong>(b) $\\hat{\\beta}_2$ ile $\\hat{\\alpha}_2$ ilişkisi (önce eğimi bulmak işlemleri kolaylaştırır):</strong> $$\\hat{\\alpha}_2 = \\frac{\\sum x_i^* y_i^*}{\\sum (x_i^*)^2} = \\frac{\\sum \\left(\\frac{x_i}{10}\\right)(10y_i)}{\\sum \\left(\\frac{x_i}{10}\\right)^2} = \\frac{\\sum x_i y_i}{\\frac{1}{100}\\sum x_i^2} = 100\\cdot\\frac{\\sum x_i y_i}{\\sum x_i^2} = 100\\hat{\\beta}_2$$', gerekce: 'Payda $\\frac{1}{10} \\cdot 10 = 1$ sadeleşir; paydada $\\left(\\frac{1}{10}\\right)^2 = \\frac{1}{100}$ dışarı çıkar ve ters çevrilerek $100$ çarpanını verir: <strong>$\\hat{\\alpha}_2 = 100\\hat{\\beta}_2$</strong>.' },
              { islem: '<strong>(a) $\\hat{\\beta}_1$ ile $\\hat{\\alpha}_1$ ilişkisi:</strong> $$\\hat{\\alpha}_1 = \\bar{Y}^* - \\hat{\\alpha}_2 \\bar{X}^* = 10\\bar{Y} - (100\\hat{\\beta}_2)\\left(\\frac{\\bar{X}}{10}\\right) = 10\\bar{Y} - 10\\hat{\\beta}_2\\bar{X} = 10(\\bar{Y} - \\hat{\\beta}_2\\bar{X}) = 10\\hat{\\beta}_1$$', gerekce: '$100/10 = 10$ sadeleşir ve $10$ ortak parantezine alınınca $\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2\\bar{X}$ ortaya çıkar: <strong>$\\hat{\\alpha}_1 = 10\\hat{\\beta}_1$</strong>.' },
              { islem: '<strong>(c) $R^2$ ile $R^{2*}$ ilişkisi:</strong> $$\\hat{Y}_i^* = \\hat{\\alpha}_1 + \\hat{\\alpha}_2 X_i^* = 10\\hat{\\beta}_1 + 100\\hat{\\beta}_2\\left(\\frac{X_i}{10}\\right) = 10(\\hat{\\beta}_1 + \\hat{\\beta}_2 X_i) = 10\\hat{Y}_i$$ $$\\hat{u}_i^* = Y_i^* - \\hat{Y}_i^* = 10Y_i - 10\\hat{Y}_i = 10\\hat{u}_i$$ $$R^{2*} = 1 - \\frac{\\sum (\\hat{u}_i^*)^2}{\\sum (Y_i^* - \\bar{Y}^*)^2} = 1 - \\frac{\\sum (10\\hat{u}_i)^2}{\\sum (10y_i)^2} = 1 - \\frac{100\\sum \\hat{u}_i^2}{100\\sum y_i^2} = 1 - \\frac{KKT}{TKT} = R^2$$', gerekce: 'Hem $KKT^*$ hem $TKT^*$ tam olarak $100$ katına çıkar; $100$’ler pay ve paydada birbirini götürür. Sonuç: <strong>$R^{2*} = R^2$</strong> (belirlilik katsayısı ölçek değişiminden etkilenmez).' }
            ],
            sonuc: '<strong>İspat sonuçları:</strong> (a) $\\hat{\\alpha}_1 = 10\\hat{\\beta}_1$, (b) $\\hat{\\alpha}_2 = 100\\hat{\\beta}_2$, (c) $R^{2*} = R^2$.'
          },
          {
            baslik: '2021–22 Vize · Soru 2 (a, b, c, d, e) — Karma Log–Lin / Log–Log ücret modeli ($n = 1000$)',
            adimlar: [
              { islem: '<strong>Tahmin edilen denklem ($n = 1000$, $R^2 = 0{,}285$):</strong> $$\\ln(\\widehat{\\text{Ücret}}_i) = 0{,}656 + 0{,}013\\,\\text{ÇalışmaSaati}_i + 0{,}110\\,\\ln(\\text{Eğitim}_i)$$ $$\\text{se} = (0{,}338)\\quad(0{,}00025)\\quad(Z)$$', gerekce: 'Bağımlı değişken $\\ln(\\text{Ücret})$ logaritmik; ÇalışmaSaati doğrusal (<strong>Log–Lin</strong>), $\\ln(\\text{Eğitim})$ ise logaritmiktir (<strong>Log–Log</strong>).' },
              { islem: '<strong>(a) Çalışma saatinin ücrete etkisi (Log–Lin):</strong> $$\\frac{\\partial \\ln(\\text{Ücret})}{\\partial \\text{ÇalışmaSaati}} = 0{,}013 \\implies 100 \\times 0{,}013 = \\mathbf{\\%1{,}3}$$', gerekce: '<strong>Tam yorum:</strong> <em>Diğer değişkenler (eğitim) sabit tutulduğunda (ceteris paribus)</em>, çalışma saati 1 saat (1 birim) arttığında bireyin ücreti ortalama <strong>%1,3</strong> artmaktadır.' },
              { islem: '<strong>(b) Çalışma saati için %5 anlamlılık testi (tablo $t = \\pm 2$):</strong><br><strong>0. Aşama:</strong> $H_0: \\beta_2 = 0$ (çalışma saatinin ücrete etkisi yoktur), $H_1: \\beta_2 \\neq 0$ (etkisi vardır).<br><strong>1. Aşama:</strong> $$t_{\\text{hes}} = \\frac{\\hat{\\beta}_2 - 0}{\\text{se}(\\hat{\\beta}_2)} = \\frac{0{,}013}{0{,}00025} = 52$$<br><strong>2. Aşama:</strong> $sd = n - k = 1000 - 3 = 997$; %5 çift yönlü tablo kritik değerleri $\\pm t_{0{,}025;\\,997} = \\pm 2$.<br><strong>3. Aşama:</strong> $|t_{\\text{hes}}| = 52 > 2$ $\\implies$ <strong>$H_0$ reddedilir.</strong>', gerekce: 'Çalışma saatinin ücret üzerindeki etkisi %5 anlamlılık düzeyinde istatistiksel olarak sıfırdan farklı (anlamlı) bulunmuştur.' },
              { islem: '<strong>(c) Eğitimin ücrete etkisi (Log–Log esneklik):</strong> $$\\frac{\\partial \\ln(\\text{Ücret})}{\\partial \\ln(\\text{Eğitim})} = \\mathbf{0{,}110}$$', gerekce: '<strong>Tam yorum:</strong> <em>Çalışma saati sabit tutulduğunda (ceteris paribus)</em>, eğitim %1 arttığında bireyin ücreti ortalama <strong>%0,11</strong> artmaktadır (ücretin eğitime göre esnekliği $0{,}11$’dir).' },
              { islem: '<strong>(d) Bilinmeyen standart hata ($Z$) hesabı ($t_{\\text{hes}} = 11$):</strong> $$t_{\\text{hes}} = \\frac{\\hat{\\beta}_3}{\\text{se}(\\hat{\\beta}_3)} \\implies 11 = \\frac{0{,}110}{Z} \\implies Z = \\frac{0{,}110}{11} = \\mathbf{0{,}01}$$', gerekce: 'Tekil anlamlılık $t$ istatistiği formülünden $\\text{se}(\\hat{\\beta}_3) = Z$ doğrudan çekilir.' },
              { islem: '<strong>(e) $R^2 = 0{,}285$ yorumu:</strong>', gerekce: '<strong>Tam yorum:</strong> Bağımlı değişken $\\ln(\\text{Ücret})$’teki (logaritmik ücretteki) toplam değişkenliğin <strong>%28,5’i</strong> modeldeki açıklayıcı değişkenler olan çalışma saati ve $\\ln(\\text{Eğitim})$ tarafından birlikte açıklanmaktadır. Kalan %71,5’lik kısım ise modele dahil edilmeyen (hata terimindeki) diğer etkenlerden kaynaklanmaktadır.' }
            ],
            sonuc: '<strong>Özet yanıt:</strong> (a) %1,3 artış, (b) $t_{\\text{hes}} = 52 > 2 \\implies H_0$ ret, (c) %1 eğitim artışı $\\to$ %0,11 ücret artışı, (d) $Z = 0{,}01$, (e) değişkenliğin %28,5’i açıklanır.'
          },
          {
            baslik: '2021–22 Vize · Soru 3 (a, b) — Üstel regresyon modeli ($Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i}$)',
            adimlar: [
              { islem: '<strong>(a) Modelin doğrusallaştırılması ve tahmini:</strong> $$Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i}$$ İki tarafın doğal logaritması ($\\ln$) alınır: $$\\ln Y_i = \\ln \\beta_1 + \\beta_2 \\ln X_i + u_i$$ $\\alpha_1 = \\ln \\beta_1$ tanımlanırsa: $$\\ln Y_i = \\alpha_1 + \\beta_2 \\ln X_i + u_i$$', gerekce: 'Orijinal model parametrelerde doğrusal olmadığı için doğrudan SEKK uygulanamaz. Doğal logaritma dönüşümüyle çarpımsal yapı toplamsal hâle gelir; model artık parametrelerde ($\\alpha_1, \\beta_2$) doğrusaldır ve <strong>SEKK ile tahmin edilebilir</strong>.' },
              { islem: '<strong>(b) $\\beta_2$ katsayısının yorumu ve esneklik ispatı:</strong> $$\\frac{d(\\ln Y_i)}{d(\\ln X_i)} = \\beta_2 \\iff \\frac{dY_i / Y_i}{dX_i / X_i} = \\frac{dY_i}{dX_i}\\cdot\\frac{X_i}{Y_i} = \\varepsilon_{Y,X} = \\beta_2$$ Alternatif olarak doğrudan üstel denklemin türeviyle: $$\\frac{dY_i}{dX_i} = \\beta_1 \\beta_2 X_i^{\\beta_2 - 1} e^{u_i} = \\beta_2 \\frac{\\beta_1 X_i^{\\beta_2} e^{u_i}}{X_i} = \\beta_2 \\frac{Y_i}{X_i} \\implies \\frac{dY_i}{dX_i}\\cdot\\frac{X_i}{Y_i} = \\beta_2$$', gerekce: '<strong>Yorum:</strong> $\\beta_2$ katsayısı <strong>$Y$’nin $X$’e göre sabit esnekliğini</strong> ölçer: $X$ değişkeni %1 arttığında $Y$ değişkeni ortalama <strong>%$\\beta_2$</strong> değişir.' }
            ],
            sonuc: 'Çarpımsal/üstel $Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i}$ modeli logaritmik dönüşümle Log–Log modele döner ve $\\beta_2$ doğrudan esnekliği verir.'
          },
          {
            baslik: '2021–22 Vize · Soru 4 (a, b) — Gerekçeli Doğru / Yanlış soruları',
            adimlar: [
              { islem: '<strong>(a)</strong> “$Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 X_i^2 + u_i$ olarak verilen regresyon denklemi dikkate alındığında, $X_i$’nin $Y_i$’ye olan etkisini $\\beta_2$ vermektedir.”', gerekce: '<strong>Yanlış.</strong> Denklemin $X_i$’ye göre türevi alındığında $\\frac{dY_i}{dX_i} = \\beta_2 + 2\\beta_3 X_i$ elde edilir. $X_i$’nin $Y_i$ üzerindeki marjinal etkisi yalnızca $\\beta_2$ değildir; $\\beta_3$ ve $X_i$’nin başlangıç düzeyine de bağlıdır (ancak $\\beta_3 = 0$ veya $X_i = 0$ özel durumunda $\\beta_2$’ye eşit olur).' },
              { islem: '<strong>(b)</strong> “Bir regresyon modelinde bağımsız değişken sayısı arttıkça kalıntı kareler toplamı artarken, belirlilik katsayısı azalmaktadır.”', gerekce: '<strong>Yanlış — tam tersi geçerlidir.</strong> Modele yeni bir bağımsız değişken eklendikçe SEKK’in uyum esnekliği genişler; dolayısıyla $KKT = \\sum \\hat{u}_i^2$ <strong>azalır</strong> (en kötü ihtimalle sabit kalır). $TKT = \\sum(Y_i - \\bar{Y})^2$ aynı $Y$ verisi için değişmediğinden $R^2 = 1 - KKT/TKT$ azalmaz, aksine <strong>artar</strong> (veya sabit kalır). Yeni değişken eklendiğinde azalabilen ölçüt $R^2$ değil, <em>düzeltilmiş $\\bar{R}^2$</em>’dir.' }
            ],
            sonuc: '<strong>Yanıt anahtarı:</strong> (a) Yanlış, (b) Yanlış.'
          }
        ],
        gecis: 'Final sınavı çoklu kısıt $F$ testi, bütünsel anlamlılık, dışlanmış değişken sapması ve doğrusal birleşim $t$ testini tek kâğıtta birleştirir.'
      },
      {
        baslik: '2020–2021 Güz Final Sınavı — Tüm sorular ve çözümler',
        icerik: '<p><strong>Sınav kapsamı (5 soru):</strong> (1) Çoklu kısıt $F$ testi ve kısıtlı Model D kurma, (2) Karma Log–Log / Log–Lin tüketim modelinde yorumlar ve bütünsel anlamlılık $F$ testi aşamaları, (3) Ücret–eğitim modelinde dışlanmış değişken sapması (OVB), (4) Cobb–Douglas üretim fonksiyonunda ölçeğe göre sabit getiri sınaması, (5) Gerekçeli 2 adet Doğru/Yanlış önermesi.</p>',
        turetimler: [
          {
            baslik: '2020–21 Final · Soru 1 (a, b) — Çoklu kısıt $F$ testi ve kısıtlı Model D ($n = 1000$, tablo $F = 3$)',
            adimlar: [
              { islem: '<strong>Verilen 3 model ($n = 1000$):</strong><br>Model A: $\\hat{Y}_i = 0{,}5 + 2X_{2i} + 5X_{3i} + 6X_{4i} + 0{,}4X_{5i}, \\quad R^2 = 0{,}90$<br>Model B: $\\hat{Y}_i = 0{,}3 + 2{,}8X_{2i} + 0{,}7X_{5i}, \\quad R^2 = 0{,}75$<br>Model C: $\\hat{Y}_i = 0{,}2 + 5{,}9X_{3i} + 6{,}8X_{2i}, \\quad R^2 = 0{,}72$', gerekce: 'Kısıtlanmamış (tam) model <strong>Model A</strong>’dır ($k = 5$ parametre: sabit + 4 eğim). $X_3$ ve $X_4$’ün çıkarıldığı kısıtlanmış model ise <strong>Model B</strong>’dir (Model C bu hipoteze karşılık gelmez).' },
              { islem: '<strong>(a) “$X_{3i}$ ve $X_{4i}$’nin birlikte $Y_i$’ye etkisi yoktur” testi (%5, tablo $F = 3$):</strong><br><strong>0. Aşama:</strong> $H_0: \\beta_3 = \\beta_4 = 0$ ($q = 2$ kısıt), $H_1: H_0\\text{ doğru değil}$ (en az biri $\\neq 0$).<br><strong>1. Aşama:</strong> $$F_{\\text{hes}} = \\frac{(R^2_{UR} - R^2_R)/q}{(1 - R^2_{UR})/(n - k)} = \\frac{(0{,}90 - 0{,}75)/2}{(1 - 0{,}90)/(1000 - 5)} = \\frac{0{,}075}{0{,}10 / 995} = 0{,}75 \\times 995 = \\mathbf{746{,}25}$$<br><strong>2. Aşama:</strong> $sd_1 = q = 2$, $sd_2 = n - k = 995$ için %5 tablo değeri $F_{0{,}05;\\,2,\\,995} = 3$.<br><strong>3. Aşama:</strong> $F_{\\text{hes}} = 746{,}25 > 3$ olduğundan <strong>$H_0$ reddedilir.</strong>', gerekce: '$X_{3i}$ ve $X_{4i}$ değişkenleri %5 anlamlılık düzeyinde birlikte $Y_i$ üzerinde istatistiksel olarak anlamlı bir etkiye sahiptir (modelden birlikte çıkarılamazlar).' },
              { islem: '<strong>(b) $H_0: \\beta_2 = \\beta_3 = \\beta_4 = 0$ için kısıtlanmış Model D:</strong> $$\\text{Model D: } Y_i = \\beta_1 + \\beta_5 X_{5i} + u_i$$', gerekce: 'Model A’da $\\beta_2 = \\beta_3 = \\beta_4 = 0$ kısıtı yerleştirildiğinde geriye yalnızca sabit terim ve $X_{5i}$ kalır ($q = 3$ kısıt).' }
            ],
            sonuc: '<strong>Özet yanıt:</strong> (a) $F_{\\text{hes}} = 746{,}25 > 3 \\implies H_0$ ret; (b) $Y_i = \\beta_1 + \\beta_5 X_{5i} + u_i$.'
          },
          {
            baslik: '2020–21 Final · Soru 2 (a, b, c) — Karma Log tüketim modeli ve bütünsel $F$ testi',
            adimlar: [
              { islem: '<strong>Verilen model:</strong> $$\\text{Model I: } \\ln(\\text{Tüketim}_i) = 0{,}3 + 0{,}2\\ln(\\text{Gelir}_i) + 0{,}6\\,\\text{Servet}_i$$', gerekce: 'Hem $\\ln(\\text{Gelir})$ (Log–Log) hem de $\\text{Servet}$ (Log–Lin) aynı denklemde yer almaktadır ($k = 3$ parametre).' },
              { islem: '<strong>(a) $\\ln(\\text{Gelir})$ katsayısının yorumu (Log–Log):</strong>', gerekce: '<em>Servet sabit tutulduğunda (ceteris paribus)</em>, gelir <strong>%1</strong> arttığında tüketim ortalama <strong>%0,2</strong> artmaktadır (tüketimin gelir esnekliği $0{,}2$’dir).' },
              { islem: '<strong>(b) $\\text{Servet}$ katsayısının yorumu (Log–Lin):</strong>', gerekce: '<em>Gelir sabit tutulduğunda (ceteris paribus)</em>, servet <strong>1 birim</strong> arttığında tüketim ortalama $100 \\times 0{,}6 = \\mathbf{\\%60}$ artmaktadır.' },
              { islem: '<strong>(c) Model I’in bütünsel anlamlılık ($F$) testi aşamaları:</strong><br><strong>0. Aşama:</strong> $H_0: \\beta_2 = \\beta_3 = 0$ ($q = k - 1 = 2$, model bütünsel olarak anlamsız), $H_1: H_0\\text{ doğru değil}$ (en az bir eğim katsayısı $\\neq 0$).<br><strong>1. Aşama:</strong> $$F_{\\text{hes}} = \\frac{R^2 / (k - 1)}{(1 - R^2) / (n - k)} = \\frac{R^2 / 2}{(1 - R^2) / (n - 3)}$$<br><strong>2. Aşama:</strong> Seçilen $\\alpha$ anlamlılık düzeyinde pay serbestlik derecesi $sd_1 = k - 1 = 2$ ve payda serbestlik derecesi $sd_2 = n - k = n - 3$ için tablo değeri $F_{\\alpha;\\,2,\\,n-3}$ bulunur.<br><strong>3. Aşama:</strong> $F_{\\text{hes}} > F_{\\alpha;\\,2,\\,n-3}$ ise $H_0$ reddedilir (gelir ve servet birlikte tüketimi açıklamada istatistiksel olarak anlamlıdır); $F_{\\text{hes}} \\le F_{\\alpha;\\,2,\\,n-3}$ ise $H_0$ reddedilemez.', gerekce: 'Bütünsel $F$ testinde kısıtlanmış model yalnızca sabit terimden ($R^2_R = 0$) oluşur; tüm eğim katsayıları aynı anda sıfıra eşitlenir.' }
            ],
            sonuc: '<strong>Özet yanıt:</strong> (a) %1 gelir $\\to$ %0,2 tüketim; (b) 1 birim servet $\\to$ %60 tüketim; (c) $H_0: \\beta_2 = \\beta_3 = 0$, $F_{\\text{hes}} = \\frac{R^2/2}{(1-R^2)/(n-3)}$, $sd = (2, n-3)$.'
          },
          {
            baslik: '2020–21 Final · Soru 3 — Ücret–eğitim modelinde dışlanmış değişken sapması (OVB)',
            adimlar: [
              { islem: '<strong>Tahmin edilen (eksik) model:</strong> $\\text{Ücret}_i = \\beta_1 + \\beta_2\\,\\text{Eğitim}_i + v_i$<br><strong>Doğru anakütle modeli:</strong> $\\text{Ücret}_i = \\beta_1 + \\beta_2\\,\\text{Eğitim}_i + \\beta_3\\,\\text{Yetenek}_i + u_i$', gerekce: '<strong>Model kurma hatası:</strong> <em>Dışlanmış (ihmal edilen) değişken hatası</em> yapılmıştır. Ücreti etkileyen ve eğitimle ilişkili olan <em>Yetenek</em> (veya zekâ/deneyim/aile geçmişi) gibi önemli bir değişken model dışında bırakılarak hata terimi $v_i = \\beta_3 \\text{Yetenek}_i + u_i$ içine atılmıştır; bu da $E(v_i \\mid \\text{Eğitim}_i) \\neq 0$ içselliğini yaratır.' },
              { islem: '<strong>Sapma formülü:</strong> $$E(\\hat{\\beta}_2) = \\beta_2 + \\underbrace{\\beta_3 \\cdot \\frac{\\text{Cov}(\\text{Eğitim}, \\text{Yetenek})}{\\text{Var}(\\text{Eğitim})}}_{\\text{Sapma (OVB)}}$$', gerekce: 'Bölüm 9’da ispatlandığı gibi SEKK eğim tahmincisi gerçek $\\beta_2$’ye ek olarak dışlanan değişkenin doğrudan etkisi ($\\beta_3$) ile iki değişken arasındaki doğrusal ilişkinin ($\\text{Cov}/\\text{Var}$) çarpımı kadar sapar.' },
              { islem: '<strong>Sapmanın yönü ve büyüklüğü:</strong><br>• Yetenek ücreti artırır $\\implies \\beta_3 > 0$<br>• Yetenekli bireyler daha fazla eğitim alır $\\implies \\text{Cov}(\\text{Eğitim}, \\text{Yetenek}) > 0$<br>• $(+)(+) = + \\implies$ <strong>Pozitif (yukarı yönlü) sapma.</strong>', gerekce: '$\\hat{\\beta}_2$, eğitimin gerçek getirisinden <strong>daha yüksek</strong> tahmin edilir. Sapmanın büyüklüğü yeteneğin ücret üzerindeki etkisi ($|\\beta_3|$) büyüdükçe ve eğitim–yetenek kovaryansı arttıkça büyür; $\\text{Var}(\\text{Eğitim})$ büyüdükçe küçülür.' }
            ],
            sonuc: '<strong>Sonuç:</strong> Dışlanmış değişken sapması (OVB) nedeniyle $E(\\hat{\\beta}_2) > \\beta_2$ (yukarı yönlü / pozitif sapma) oluşur.'
          },
          {
            baslik: '2020–21 Final · Soru 4 — Cobb–Douglas üretim fonksiyonunda ölçeğe göre sabit getiri testi',
            adimlar: [
              { islem: '<strong>Doğrusallaştırma (ilk adım):</strong> $$Y_i = A K_i^{\\beta_1} L_i^{\\beta_2} e^{u_i} \\implies \\ln Y_i = \\beta_0 + \\beta_1 \\ln K_i + \\beta_2 \\ln L_i + u_i \\qquad (\\beta_0 = \\ln A)$$', gerekce: 'Logaritmik dönüşümle model $k = 3$ parametreli doğrusal bir SEKK regresyonuna dönüşür. $\\beta_1 + \\beta_2 = 1$ ölçeğe göre sabit getiriyi ifade eder.' },
              { islem: '<strong>0. Aşama (hipotezler — tek kısıt, $q = 1$):</strong> $$H_0: \\beta_1 + \\beta_2 = 1 \\quad (\\text{ölçeğe göre sabit getiri})$$ $$H_1: \\beta_1 + \\beta_2 \\neq 1 \\quad (\\text{ölçeğe göre sabit getiri yok})$$', gerekce: 'Katsayıların doğrusal birleşimi üzerinde <strong>tek bir kısıt ($q = 1$)</strong> sınandığı için <strong>$t$ testi</strong> kullanılır.' },
              { islem: '<strong>1. Aşama (test istatistiği):</strong> $$t_{\\text{hes}} = \\frac{\\hat{\\beta}_1 + \\hat{\\beta}_2 - 1}{\\text{se}(\\hat{\\beta}_1 + \\hat{\\beta}_2)} = \\frac{\\hat{\\beta}_1 + \\hat{\\beta}_2 - 1}{\\sqrt{\\widehat{\\text{Var}}(\\hat{\\beta}_1) + \\widehat{\\text{Var}}(\\hat{\\beta}_2) + 2\\,\\widehat{\\text{Cov}}(\\hat{\\beta}_1, \\hat{\\beta}_2)}}$$', gerekce: 'Paydada $\\text{Var}(A+B) = \\text{Var}(A) + \\text{Var}(B) + 2\\text{Cov}(A,B)$ özdeşliğindeki <strong>$+2\\text{Cov}$</strong> terimi kritik öneme sahiptir. (Alternatif olarak $\\theta = \\beta_1 + \\beta_2 - 1$ tanımlanıp $\\ln(Y/L) = \\beta_0 + \\beta_1 \\ln(K/L) + \\theta \\ln L + u$ kurularak $H_0: \\theta = 0$ tekil $t$ testiyle sınanabilir.)' },
              { islem: '<strong>2. ve 3. Aşama (tablo değeri ve karar):</strong><br>• $sd = n - k = n - 3$ ve $\\alpha$ anlamlılık düzeyinde çift yönlü tablo değeri $\\pm t_{\\alpha/2;\\,n-3}$ bulunur.<br>• $|t_{\\text{hes}}| > t_{\\alpha/2;\\,n-3}$ ise $H_0$ reddedilir (ölçeğe göre sabit getiri yoktur); aksi hâlde $H_0$ reddedilemez.', gerekce: 'Karar mutlaka “ölçeğe göre sabit getiri” iktisadi yorumuyla bitirilmelidir.' }
            ],
            sonuc: 'Tek doğrusal kısıt ($\\beta_1 + \\beta_2 = 1$) olduğundan $sd = n - 3$ ile çift yönlü $t$ testi uygulanır.'
          },
          {
            baslik: '2020–21 Final · Soru 5 (a, b) — Gerekçeli Doğru / Yanlış soruları',
            adimlar: [
              { islem: '<strong>(a)</strong> “Bir regresyon modelinde açıklayan değişken sayısı arttıkça, kalıntı kareleri toplamı artarken, belirlilik katsayısı azalmaktadır.”', gerekce: '<strong>Yanlış.</strong> Modele yeni açıklayan değişken eklendikçe SEKK’in minimize ettiği $KKT = \\sum \\hat{u}_i^2$ artmaz, <strong>azalır</strong> (en kötü ihtimalle sabit kalır). $TKT$ sabit olduğundan $R^2 = 1 - KKT/TKT$ azalmaz, <strong>artar</strong> (veya sabit kalır).' },
              { islem: '<strong>(b)</strong> “Tahmin edilen katsayının standart sapması (standart hatası) ile bu katsayının güven aralığının genişliği arasında negatif ilişki vardır.”', gerekce: '<strong>Yanlış.</strong> %$(1-\\alpha)$ güven aralığı $\\hat{\\beta}_j \\pm t_{\\alpha/2;\\,n-k}\\cdot \\text{se}(\\hat{\\beta}_j)$ olduğundan aralığın toplam genişliği $G = 2\\cdot t_{\\alpha/2;\\,n-k}\\cdot \\text{se}(\\hat{\\beta}_j)$’dir. Standart hata büyüdükçe güven aralığı daralmaz, <strong>genişler</strong>; yani aralarında <strong>pozitif</strong> ilişki vardır.' }
            ],
            sonuc: '<strong>Yanıt anahtarı:</strong> (a) Yanlış, (b) Yanlış.'
          }
        ]
      }
    ],
    alistirmalar: [
      {
        id: 'b10-a1',
        baslik: 'Sınav alıştırması 1 — Ölçek değişikliği (2021–22 Vize Q1)',
        uret: function (rng, ilk) {
          var b2 = ilk ? 2.5 : rng.sec([1.5, 2.0, 2.5, 3.0, 4.0]);
          var cY = ilk ? 10 : rng.sec([10, 100, 5, 20]);
          var dX = ilk ? 10 : rng.sec([10, 2, 5, 4]);
          var a2 = b2 * cY * dX;
          return {
            problem: 'Araştırma Grubu A’nın $Y_i = \\beta_1 + \\beta_2 X_i + u_i$ modelinde eğim tahmini $\\hat{\\beta}_2 = ' + String(b2).replace('.', ',') + '$ bulunmuştur. Grup B, $Y_i^* = ' + cY + ' Y_i$ ve $X_i^* = X_i / ' + dX + '$ dönüşümleriyle $Y_i^* = \\alpha_1 + \\alpha_2 X_i^* + u_i^*$ modelini tahmin ederse <strong>$\\hat{\\alpha}_2$</strong> kaç olur?',
            etiket: 'Cevabınız ($\\hat{\\alpha}_2$):',
            birim: '',
            cevap: a2,
            basamak: 2,
            adimlar: [
              '$y_i^* = ' + cY + ' y_i$ ve $x_i^* = \\dfrac{1}{' + dX + '} x_i$ olduğundan:',
              '$\\hat{\\alpha}_2 = \\dfrac{\\sum x_i^* y_i^*}{\\sum (x_i^*)^2} = \\dfrac{' + cY + ' / ' + dX + '}{(1 / ' + dX + ')^2}\\hat{\\beta}_2 = (' + cY + ' \\cdot ' + dX + ')\\hat{\\beta}_2 = ' + (cY * dX) + ' \\times ' + String(b2).replace('.', ',') + ' = ' + String(a2).replace('.', ',') + '$.'
            ]
          };
        }
      },
      {
        id: 'b10-a2',
        baslik: 'Sınav alıştırması 2 — Bilinmeyen standart hata $Z$ (2021–22 Vize Q2d)',
        uret: function (rng, ilk) {
          var b3 = ilk ? 0.110 : rng.sec([0.110, 0.120, 0.150, 0.240, 0.080]);
          var tVal = ilk ? 11 : rng.sec([10, 11, 12, 8, 15]);
          var z = +(b3 / tVal).toFixed(4);
          return {
            problem: '$\\ln(\\text{Ücret}_i) = \\hat{\\beta}_1 + \\hat{\\beta}_2\\,\\text{ÇalışmaSaati}_i + ' + b3.toFixed(3).replace('.', ',') + '\\,\\ln(\\text{Eğitim}_i)$ modelinde eğitim katsayısının standart hatası $Z$ olarak gizlenmiştir. Eğitim değişkeni için anlamlılık testinde <strong>$t_{\\text{hes}} = ' + tVal + '$</strong> olduğuna göre <strong>$Z$</strong> kaçtır?',
            etiket: 'Cevabınız ($Z$):',
            birim: '',
            cevap: z,
            basamak: 4,
            adimlar: [
              'Tekil anlamlılık testinde $H_0: \\beta_3 = 0$ için $t_{\\text{hes}} = \\dfrac{\\hat{\\beta}_3}{Z}$.',
              '$Z = \\dfrac{' + b3.toFixed(3).replace('.', ',') + '}{' + tVal + '} = ' + String(z).replace('.', ',') + '$.'
            ]
          };
        }
      },
      {
        id: 'b10-a3',
        baslik: 'Sınav alıştırması 3 — Karesel model seçimi $t$ istatistiği (2020–21 Vize Q3c)',
        uret: function (rng, ilk) {
          var b3 = ilk ? -0.0040 : rng.sec([-0.0040, -0.0060, -0.0050, -0.0036]);
          var se3 = ilk ? 0.0019 : rng.sec([0.0019, 0.0020, 0.0025, 0.0015]);
          var tHes = b3 / se3;
          return {
            problem: 'Yaş–ücret karesel modelinde ($n = 1000$) $X_i^2$ teriminin katsayısı $\\hat{\\beta}_3 = ' + b3.toFixed(4).replace('.', ',') + '$ ve standart hatası $\\text{se}(\\hat{\\beta}_3) = ' + se3.toFixed(4).replace('.', ',') + '$ olarak tahmin edilmiştir. Doğrusal mı karesel mi testinde ($H_0: \\beta_3 = 0$) <strong>$t_{\\text{hes}}$</strong> değerini hesaplayınız (işaretiyle birlikte).',
            etiket: 'Cevabınız ($t_{\\text{hes}}$):',
            birim: '',
            cevap: +tHes.toFixed(3),
            basamak: 2,
            adimlar: [
              '$t_{\\text{hes}} = \\dfrac{\\hat{\\beta}_3 - 0}{\\text{se}(\\hat{\\beta}_3)} = \\dfrac{' + b3.toFixed(4).replace('.', ',') + '}{' + se3.toFixed(4).replace('.', ',') + '} \\approx ' + tHes.toFixed(3).replace('.', ',') + '$.',
              '$|t_{\\text{hes}}| = ' + Math.abs(tHes).toFixed(3).replace('.', ',') + (Math.abs(tHes) > 2 ? ' > 2$ olduğundan $H_0$ reddedilir; karesel Model II tercih edilir.' : ' \\le 2$ olduğundan $H_0$ reddedilemez; doğrusal Model I yeterlidir.')
            ]
          };
        }
      }
    ],
    sorular: [
      {
        id: 'b10-s1',
        kok: '(2021–22 Vize Q1) $Y_i = \\beta_1 + \\beta_2 X_i + u_i$ modelinde $Y_i^* = 10Y_i$ ve $X_i^* = X_i / 10$ dönüşümü yapıldığında $(\\hat{\\alpha}_1, \\hat{\\alpha}_2, R^{2*})$ üçlüsü aşağıdakilerden hangisine eşit olur?',
        siklar: [
          { metin: '$(10\\hat{\\beta}_1,\\; 100\\hat{\\beta}_2,\\; R^2)$', dogru: true, geri: 'Sabit terim $c_Y = 10$ katına, eğim $c_Y/c_X = 10/(1/10) = 100$ katına çıkar; $R^2$ ölçekten bağımsız olduğundan değişmez.' },
          { metin: '$(10\\hat{\\beta}_1,\\; \\hat{\\beta}_2,\\; R^2)$', dogru: false, geri: '$X$’in $10$’a bölünmesi paydada $1/100$ yarattığından eğim $100\\hat{\\beta}_2$ olur.' },
          { metin: '$(10\\hat{\\beta}_1,\\; 100\\hat{\\beta}_2,\\; 100 R^2)$', dogru: false, geri: '$R^2$ daima $[0,1]$ aralığında ve boyutsuzdur; hem $KKT^*$ hem $TKT^*$ $100$ katına çıkınca $100$’ler sadeleşir.' }
        ]
      },
      {
        id: 'b10-s2',
        kok: '(2021–22 Vize Q3) $Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i}$ üstel modeli $\\ln Y_i = \\ln \\beta_1 + \\beta_2 \\ln X_i + u_i$ biçiminde doğrusallaştırıldığında $\\beta_2$ neyi ölçer?',
        siklar: [
          { metin: '$Y$’nin $X$’e göre esnekliğini ($X$ %1 artınca $Y$’deki ortalama yüzde değişimi)', dogru: true, geri: '$\\frac{d(\\ln Y)}{d(\\ln X)} = \\frac{dY}{dX}\\cdot\\frac{X}{Y} = \\beta_2$ doğrudan esnekliktir.' },
          { metin: '$X$’in 1 birim artmasının $Y$’de yarattığı birim değişimi', dogru: false, geri: 'Birim değişim yalnızca Lin–Lin modelde geçerlidir; burada her iki değişken de logaritmiktir.' },
          { metin: '$X$’in 1 birim artmasının $Y$’de yarattığı yüzde değişimi', dogru: false, geri: 'Bu Log–Lin modelin yorumudur; burada $X$ de $\\ln X$ olarak yer alır.' }
        ]
      },
      {
        id: 'b10-s3',
        kok: '(2020–21 Final Q1 ve Q2) Aşağıdaki hipotezlerden hangisi tekil $t$ testi yerine <strong>$F$ testi</strong> ile sınanmalıdır?',
        siklar: [
          { metin: '$H_0: \\beta_3 = \\beta_4 = 0$ (iki değişkenin birlikte anlamsızlığı)', dogru: true, geri: 'Sınanan kısıt sayısı $q = 2 \\ge 2$ olduğundan $F$ testi uygulanır.' },
          { metin: '$H_0: \\beta_1 + \\beta_2 = 1$ (Cobb–Douglas ölçeğe göre sabit getiri)', dogru: false, geri: 'Tek bir doğrusal kısıt ($q = 1$) olduğu için $t$ testi kullanılır.' },
          { metin: '$H_0: \\beta_3 = 0$ (karesel terim $X_i^2$’nin anlamlılığı)', dogru: false, geri: 'Tek bir parametre kısıtı ($q = 1$) olduğu için $t$ testi yeterlidir.' }
        ]
      }
    ],
    dogruYanlis: [
      {
        id: 'b10-dy-v20a',
        onerme: '(2020–21 Vize Q4a) “$X$ ile $Y$ arasında korelasyon ilişkisi olması, bu iki değişken arasında nedensellik ilişkisi olduğunu işaret eder.”',
        dogru: false,
        aciklama: '<strong>Yanlış.</strong> Korelasyon yalnızca doğrusal birlikte hareketi ölçer; nedensellik yönünü veya ortak bir üçüncü değişkenin (gizli nedenin) yokluğunu kanıtlamaz.'
      },
      {
        id: 'b10-dy-v20b',
        onerme: '(2020–21 Vize Q4b) “$Y_i = \\beta_1 + \\beta_2 X_i + u_i$ modelindeki $\\hat{\\beta}_2$’nin varyansı, $X$’teki değişkenlik ile gözlem sayısı arttıkça yükselmektedir.”',
        dogru: false,
        aciklama: '<strong>Yanlış.</strong> $\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum(X_i - \\bar{X})^2}$ formülünde $X$’in yayılımı ve $n$ paydadadır; bunlar arttıkça varyans <strong>azalır</strong>.'
      },
      {
        id: 'b10-dy-v20c',
        onerme: '(2020–21 Vize Q4c) “$E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i$’ye eşit olabilmesi için bağımsız değişken ile hata terimi arasında ilişki olmaması ($E(u_i \\mid X_i) = 0$) varsayımı yeterlidir.”',
        dogru: true,
        aciklama: '<strong>Doğru.</strong> $E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i + E(u_i \\mid X_i)$ eşitliğinde $E(u_i \\mid X_i) = 0$ varsayımı doğrudan $E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i$ sonucunu verir.'
      },
      {
        id: 'b10-dy-v21a',
        onerme: '(2021–22 Vize Q4a) “$Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 X_i^2 + u_i$ olarak verilen regresyon denklemi dikkate alındığında, $X_i$’nin $Y_i$’ye olan etkisini $\\beta_2$ vermektedir.”',
        dogru: false,
        aciklama: '<strong>Yanlış.</strong> Karesel modelde $\\frac{dY_i}{dX_i} = \\beta_2 + 2\\beta_3 X_i$ olup $X_i$’nin marjinal etkisi sabit $\\beta_2$ değil, $X_i$’nin düzeyine göre değişen bir fonksiyondur.'
      },
      {
        id: 'b10-dy-f20a',
        onerme: '(2020–21 Final Q5a ve 2021–22 Vize Q4b) “Bir regresyon modelinde bağımsız değişken sayısı arttıkça kalıntı kareler toplamı artarken, belirlilik katsayısı azalmaktadır.”',
        dogru: false,
        aciklama: '<strong>Yanlış.</strong> Yeni açıklayan eklendikçe $KKT = \\sum \\hat{u}_i^2$ <strong>azalır</strong> (veya sabit kalır), $TKT$ değişmediğinden $R^2 = 1 - KKT/TKT$ <strong>artar</strong> (veya sabit kalır). Azalabilen ölçüt düzeltilmiş $\\bar{R}^2$’dir.'
      },
      {
        id: 'b10-dy-f20b',
        onerme: '(2020–21 Final Q5b) “Tahmin edilen katsayının standart hatası ile bu katsayının güven aralığının genişliği arasında negatif ilişki vardır.”',
        dogru: false,
        aciklama: '<strong>Yanlış.</strong> Güven aralığının genişliği $2\\cdot t_{\\alpha/2;\\,n-k}\\cdot \\text{se}(\\hat{\\beta}_j)$ olduğundan standart hata arttıkça güven aralığı <strong>genişler</strong> (aralarında <strong>pozitif</strong> ilişki vardır).'
      },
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
        id: 'b10-dy4',
        onerme: '“Kukla değişkenli sabit terimli bir modelde referans grubu değiştirmek, grupların tahmin edilen ortalama değerlerini değiştirir.”',
        dogru: false,
        aciklama: '<strong>Yanlış.</strong> Referans grubu değiştirmek yalnızca $\\hat{\\beta}_1$ ve fark katsayılarının ($\\hat{\\beta}_2, \\hat{\\beta}_3$) sayısal değerini ve yorum temelini değiştirir; her grubun tahmin edilen ortalaması ($\\hat{Y}$) birebir aynı kalır.'
      },
      {
        id: 'b10-dy5',
        onerme: '“Modelden dışlanan bir $X_3$ değişkeni $Y$’yi gerçekten etkiliyorsa ($\\beta_3 \\neq 0$), ancak modeldeki $X_2$ ile tamamen ilişkisizse ($\\text{Cov}(X_2, X_3) = 0$), $\\hat{\\beta}_2$ tahmincisi sapmasız kalır.”',
        dogru: true,
        aciklama: '<strong>Doğru.</strong> $\\text{Sapma} = \\beta_3 \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}$. Kovaryans sıfır olduğunda çarpım sıfırlanır ve $E(\\hat{\\beta}_2) = \\beta_2$ sağlanır.'
      }
    ],
    ozetDonus: 'Sınav başarısının temeli üç aşamadan geçer: SEKK, ölçek değişikliği, üstel doğrusallaştırma ve varsayım–ispat zincirini ezberlemeden türetebilmek; fonksiyon kalıplarını, karesel türevi ve kukla/OVB işaretlerini doğru yorumlayabilmek; hipotez testlerinde kısıt sayısına ($q=1 \\to t$, $q\\ge 2 \\to F$) bakıp 0–3. aşamaları eksiksiz yazmak.'
  };
})(window);
