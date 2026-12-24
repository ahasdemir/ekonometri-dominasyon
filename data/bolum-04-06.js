(function (kok) {
  var SITE = kok.SITE = kok.SITE || {};
  SITE.bolumler = SITE.bolumler || {};

  /* ================================================================
     BÖLÜM 04 — VARYANS, ETKİNLİK, SERBESTLİK DERECESİ VE R²
     ================================================================ */
  SITE.bolumler['04'] = {
    kod: '04',
    no: 4,
    baslik: 'Varyans, Etkinlik, Serbestlik Derecesi ve Belirlilik Katsayısı ($R^2$)',
    kisaAd: 'Varyans, Etkinlik ve R²',
    soru: 'İki tahmin edici de sapmasızsa hangisini seçmeliyiz ve modele alakasız bir değişken eklemek $R^2$’yi neden her zaman artırır?',
    beceriler: [
      'Sapmasız tahminciler arasında varyansı en küçük olan en etkindir; her yeni örneklemde gerçek parametreye daha dar bir aralıkta yaklaşır',
      '$\\text{Var}(\\hat{\\beta}_2) = \\sigma^2 / \\sum x_i^2$, $\\text{Var}(\\hat{\\beta}_1) = (\\sum X_i^2 / (n\\sum x_i^2))\\sigma^2$ ve $\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2) = -\\bar{X}\\,\\text{Var}(\\hat{\\beta}_2)$ ifadeleri hata varyansı küçüldükçe, $X$ yayılımı ve $n$ büyüdükçe küçülür',
      'Hata varyansı tahmininde ($\\hat{\\sigma}^2 = KKT / (n - k)$) paydada $n - k$ serbestlik derecesi yer alır; $n - k$ ve $n - k - 1$ gösterimleri aynı “gözlem sayısı eksi toplam parametre sayısı” kuralına karşılık gelir',
      'Sabit terimli modelde $TKT = AKT + KKT$ ayrışımı sağlanır; $R^2 = 1 - KKT/TKT$ modele ilgisiz değişken eklense bile artar, bu yüzden farklı değişken sayılı modeller düzeltilmiş $\\bar{R}^2$ ile karşılaştırılır',
      'Basit regresyonda örneklem ilinti katsayısı $r = \\pm\\sqrt{r^2}$ eğimle aynı işareti taşır, simetriktir ve yalnızca doğrusal ilişkinin gücünü ölçer'
    ],
    sikHata: {
      baslik: '“Yüksek $R^2$ her zaman iyi modeldir” veya “$n$ artınca $\\text{Var}(\\hat{\\beta}_2)$ artar” yanılgısı',
      metin: '<p>İki yaygın yanılgıyı birbirinden ayıralım: gözlem sayısı $n$ ve $X$’teki değişkenlik $\\sum(X_i - \\bar{X})^2$ arttıkça $\\text{Var}(\\hat{\\beta}_2)$ yükselmez, tersine azalır (2020–21 Vize, Soru 4b). Öte yandan ekonometride amaç $R^2$’yi ençoklamak değildir; modele ilgisiz bir değişken eklense bile $KKT$ düşeceğinden $R^2$ şişer. Yüksek $R^2$ nedensellik göstermez ve bağımlı değişkeni farklı olan modellerin (örneğin $Y$ ile $\\ln Y$) $R^2$ değerleri karşılaştırılmaz.</p>'
    },
    adimlar: [
      {
        baslik: 'Etkinlik, tahminci varyansları, kovaryans ve serbestlik derecesi',
        baglam: '<p>Kamu sektöründe ve özel sektörde benzer ortalama maaşla çalışan iki meslek grubunu düşünelim. Kamu ücretleri dar bir bantta toplanırken özel sektör ücretleri çok geniş bir aralığa yayılabilir. Benzer biçimde iki farklı tahmin edici de ortalamada gerçek $\\beta_2$ değerini veriyorsa, örneklemden örnekleme daha dar dalgalanan, yani varyansı daha küçük olan tahmin edici daha güvenilirdir.</p>',
        icerik:
          '<p>Üç sapmasız tahminci $E(\\hat{\\beta}_1^*) = E(\\hat{\\beta}_1^{**}) = E(\\hat{\\beta}_1^{***}) = \\beta_1$ için $\\text{Var}(\\hat{\\beta}_1^*) < \\text{Var}(\\hat{\\beta}_1^{**}) < \\text{Var}(\\hat{\\beta}_1^{***})$ ise $\\hat{\\beta}_1^*$ <strong><span class="k-ref" data-k="etkinlik">en etkin</span></strong> tahmincidir. Basit doğrusal regresyonda SEKK tahmincilerinin varyansları, kovaryansı ve standart hataları şöyledir:</p>' +
          '$$\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum x_i^2}, \\qquad \\text{Var}(\\hat{\\beta}_1) = \\frac{\\sum X_i^2}{n \\sum x_i^2}\\sigma^2 = \\left(\\frac{1}{n} + \\frac{\\bar{X}^2}{\\sum x_i^2}\\right)\\sigma^2, \\qquad \\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2) = -\\bar{X}\\,\\text{Var}(\\hat{\\beta}_2)$$' +
          '$$\\hat{\\sigma}^2 = \\frac{\\sum_{i=1}^n \\hat{u}_i^2}{n - k} = \\frac{KKT}{n - k} \\quad \\left(KKT = \\sum y_i^2 - \\hat{\\beta}_2^2 \\sum x_i^2\\right), \\qquad \\text{se}(\\hat{\\beta}_2) = \\frac{\\hat{\\sigma}}{\\sqrt{\\sum x_i^2}}, \\qquad \\text{se}(\\hat{\\beta}_1) = \\sqrt{\\frac{\\sum X_i^2}{n\\sum x_i^2}}\\,\\hat{\\sigma}$$' +
          '<p>Formüle bakıldığında tahmin belirsizliğini küçülten üç mekanizma görülür:</p>' +
          '<ol>' +
            '<li><strong>Hata varyansı ($\\sigma^2$) küçülürse:</strong> Gözlemler regresyon doğrusuna daha yakın dizilir; açıklanamayan gürültü azaldığı için eğim daha keskin ölçülür.</li>' +
            '<li><strong>$X$’in yayılımı $\\sum(X_i - \\bar{X})^2$ artarsa:</strong> Payda büyür. Yalnızca 11 ve 12 yıl eğitim almış kişilere bakarak eğitimin etkisini ayrıştırmak zordur; 5 yıldan 20 yıla uzanan geniş bir eğitim aralığında doğrunun eğimi çok daha net belirlenir.</li>' +
            '<li><strong>Gözlem sayısı ($n$) artarsa:</strong> Paydadaki toplama her yeni gözlemde pozitif bir $(X_i - \\bar{X})^2$ terimi eklendiğinden payda büyür, $\\text{Var}(\\hat{\\beta}_2)$ ve $\\text{Var}(\\hat{\\beta}_1)$ küçülür.</li>' +
          '</ol>',
        turetimler: [
          {
            baslik: 'Türetimi göster: Eğim varyansı $\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum(X_i - \\bar{X})^2}$',
            adimlar: [
              { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum (X_i - \\bar{X}) Y_i}{\\sum (X_i - \\bar{X})^2} = \\beta_2 + \\frac{\\sum (X_i - \\bar{X}) u_i}{\\sum (X_i - \\bar{X})^2} = \\beta_2 + \\sum_{i=1}^n k_i u_i$$', gerekce: 'Bölüm 3’teki sapmasızlık açılımından alınır; burada $k_i = (X_i - \\bar{X}) / \\sum(X_i - \\bar{X})^2$ olup $X$’e koşullandığında sabit bir ağırlıktır.' },
              { islem: '$$\\text{Var}(\\hat{\\beta}_2 \\mid X) = \\text{Var}(\\beta_2) + \\text{Var}\\!\\left(\\sum_{i=1}^n k_i u_i \\;\\Big|\\; X\\right) = 0 + \\sum_{i=1}^n k_i^2 \\text{Var}(u_i \\mid X)$$', gerekce: '$\\beta_2$ anakütle sabiti olduğundan $\\text{Var}(\\beta_2)=0$; $\\text{Var}(aX)=a^2\\text{Var}(X)$ kuralıyla $k_i$ dışarı $k_i^2$ olarak çıkar; Varsayım 6 (otokorelasyonsuzluk) çapraz kovaryansları sıfırlar.' },
              { islem: '$$= \\sigma^2 \\sum_{i=1}^n k_i^2 = \\sigma^2 \\frac{\\sum (X_i - \\bar{X})^2}{\\left[\\sum (X_i - \\bar{X})^2\\right]^2}$$', gerekce: 'Varsayım 5 (sabit varyans: $\\text{Var}(u_i \\mid X) = \\sigma^2$) ile $\\sigma^2$ toplamın dışına alınır ve $k_i^2$ açık hâliyle yazılır.' }
            ],
            sonuc: 'Sadeleştirme sonucunda $\\text{Var}(\\hat{\\beta}_2) = \\dfrac{\\sigma^2}{\\sum(X_i - \\bar{X})^2}$ elde edilir. Gerçek $\\sigma^2$ bilinmediğinden yerine sapmasız tahmini $\\hat{\\sigma}^2 = \\frac{\\sum \\hat{u}_i^2}{n-k}$ konur ve karekök alınarak standart hata $\\text{se}(\\hat{\\beta}_2) = \\sqrt{\\widehat{\\text{Var}}(\\hat{\\beta}_2)}$ hesaplanır.'
          },
          {
            baslik: 'Türetimi göster: Sabit terim varyansı $\\text{Var}(\\hat{\\beta}_1)$ ve $\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2)$',
            adimlar: [
              { islem: '$$\\hat{\\beta}_1 - \\beta_1 = \\bar{u} - (\\hat{\\beta}_2 - \\beta_2)\\bar{X} = \\sum_{i=1}^n \\left(\\frac{1}{n} - \\bar{X}k_i\\right)u_i$$', gerekce: 'Bölüm 3’teki $\\hat{\\beta}_1 = \\beta_1 - (\\hat{\\beta}_2 - \\beta_2)\\bar{X} + \\bar{u}$ eşitliği $u_i$ cinsinden yazılır.' },
              { islem: '$$\\text{Var}(\\hat{\\beta}_1 \\mid X) = \\sigma^2 \\sum_{i=1}^n \\left(\\frac{1}{n} - \\bar{X}k_i\\right)^2 = \\sigma^2 \\left(\\frac{1}{n} - \\frac{2\\bar{X}}{n}\\underbrace{\\sum k_i}_{0} + \\bar{X}^2 \\underbrace{\\sum k_i^2}_{1/\\sum x_i^2}\\right)$$', gerekce: 'Sabit varyans (V5) ve otokorelasyonsuzluk (V6) uygulanır; $\\sum k_i = 0$ olduğu için çapraz terim sıfırlanır.' },
              { islem: '$$\\text{Var}(\\hat{\\beta}_1) = \\left(\\frac{1}{n} + \\frac{\\bar{X}^2}{\\sum x_i^2}\\right)\\sigma^2 = \\frac{\\sum x_i^2 + n\\bar{X}^2}{n\\sum x_i^2}\\sigma^2 = \\frac{\\sum X_i^2}{n\\sum x_i^2}\\sigma^2$$', gerekce: 'Payda eşitlenip $\\sum(X_i - \\bar{X})^2 + n\\bar{X}^2 = \\sum X_i^2$ özdeşliği kullanıldığında kısa biçim elde edilir.' },
              { islem: '$$\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2) = E\\big[(\\bar{u} - \\bar{X}(\\hat{\\beta}_2 - \\beta_2))(\\hat{\\beta}_2 - \\beta_2)\\big] = 0 - \\bar{X}\\,\\text{Var}(\\hat{\\beta}_2)$$', gerekce: '$\\text{Cov}(\\bar{u}, \\hat{\\beta}_2) = \\frac{\\sigma^2}{n}\\sum k_i = 0$ olduğu için ilk terim sıfırlanır ve geriye $-\\bar{X}\\,\\text{Var}(\\hat{\\beta}_2)$ kalır.' }
            ],
            sonuc: '$\\text{Var}(\\hat{\\beta}_1) = \\dfrac{\\sum X_i^2}{n\\sum x_i^2}\\sigma^2$ ve $\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2) = -\\bar{X}\\,\\text{Var}(\\hat{\\beta}_2)$. $\\bar{X} > 0$ iken kovaryansın negatif olmasının basit bir geometrik nedeni vardır: SEKK doğrusu $(\\bar{X}, \\bar{Y})$ noktasından geçmek zorundadır; eğim $\\hat{\\beta}_2$ olduğundan büyük tahmin edilirse doğru $(\\bar{X},\\bar{Y})$ etrafında döner ve dikey ekseni kestiği $\\hat{\\beta}_1$ aşağı iner.'
          }
        ],
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Neden $\\hat{\\sigma}^2$ paydasında $n$ değil $n - k$ yer alır?',
            metin: '<p>Elimizde $n$ adet bağımsız gözlem vardır; ancak kalıntıları ($\\hat{u}_i$) hesaplayabilmek için önce bu veriden $k$ adet parametre ($\\hat{\\beta}_1, \\dots, \\hat{\\beta}_k$) tahmin etmek zorundayız. Her tahmin edilen parametre veriden bir serbestlik harcar (örneğin basit regresyonda $\\sum \\hat{u}_i = 0$ ve $\\sum \\hat{u}_i X_i = 0$ iki kısıt koyar; son iki kalıntı diğerlerinden otomatik belirlenir). Geriye kalan bağımsız bilgi sayısı <strong>$sd = n - k$</strong>’dir. Paydaya $n$ yazsaydık $\\hat{\\sigma}^2$, gerçek $\\sigma^2$’yi sistematik olarak olduğundan küçük tahmin ederdi.</p>'
          },
          {
            tip: 'duzeltme',
            baslik: 'Gösterim farkı: serbestlik derecesi $n - k$ mı, $n - k - 1$ mi?',
            metin: '<p>İki ders kitabı geleneği aynı sayıyı farklı harflerle yazar: Gujarati gösteriminde model $Y_i = \\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki} + u_i$ şeklinde sabit terim dâhil toplam $k$ parametre içerir ve <span class="k-ref" data-k="serbestlik derecesi">serbestlik derecesi</span> $n - k$ olur. Wooldridge gösteriminde sabit $\\beta_0$ ile başlayıp $k$ eğim değişkeni varsa toplam $k+1$ parametre vardır ve $sd = n - k - 1$ yazılır. Harfe takılmadan her zaman “gözlem sayısı eksi modeldeki toplam $\\beta$ sayısı” kuralını uygulamak yeterlidir (basit regresyonda daima $n - 2$).</p>'
          }
        ],
        gecis: 'Katsayıların hassasiyetini ölçtük; peki kurduğumuz model bağımlı değişkendeki değişimin ne kadarını açıklayabiliyor?'
      },
      {
        baslik: 'Belirlilik katsayısı ($R^2$), düzeltilmiş $\\bar{R}^2$ ve ilinti katsayısı ($r$)',
        baglam: '<p>Bir ücret regresyonunu tahmin ettikten sonra sorduğumuz en doğal soru, kurduğumuz modelin çalışanlar arasındaki ücret farklarının yüzde kaçını açıklayabildiğidir. Örneğin $\\text{Ücret}_i = \\beta_1 + \\beta_2 \\text{Eğitim}_i + \\beta_3 \\text{Yaş}_i + u_i$ modelinde $R^2 = 0{,}90$ ise ücret değişiminin %90’ı eğitim ve yaşla açıklanıyor, kalan %10’u hata teriminde kalıyor demektir.</p>',
        icerik:
          '<p>Bu ölçütün (<span class="k-ref" data-k="belirlilik katsayısı">belirlilik katsayısı $R^2$</span>, $0 \\le R^2 \\le 1$) temeli, herhangi bir gözlemin ortalamadan toplam sapmasının $(Y_i - \\bar{Y})$ iki parçaya ayrılmasıdır: modelin açıkladığı kısım $(\\hat{Y}_i - \\bar{Y})$ ve modelin açıklayamadığı kalıntı $\\hat{u}_i$. Karelerini alıp topladığımızda çapraz çarpım terimi normal denklemler sayesinde tam sıfırlanır:</p>' +
          '$$\\underbrace{\\sum (Y_i - \\bar{Y})^2}_{TKT} = \\underbrace{\\sum (\\hat{Y}_i - \\bar{Y})^2}_{AKT} + \\underbrace{\\sum \\hat{u}_i^2}_{KKT}$$' +
          '$$R^2 = \\frac{AKT}{TKT} = 1 - \\frac{KKT}{TKT}, \\qquad \\bar{R}^2 = 1 - \\frac{KKT / (n - k)}{TKT / (n - 1)} = 1 - (1 - R^2)\\frac{n - 1}{n - k}$$' +
          '<p>Modele yeni bir bağımsız değişken (örneğin kişinin ayakkabı numarası) eklendiğinde SEKK’in hareket alanı genişlediği için $KKT$ hiçbir zaman artmaz; $TKT$ ise veriye bağlı sabit bir sayıdır. Dolayısıyla $R^2$ mekanik olarak her zaman yükselir ya da sabit kalır. Bu yapay şişmeyi dengelemek için her yeni değişkenin harcadığı serbestlik derecesini cezalandıran <span class="k-ref" data-k="düzeltilmiş R2">düzeltilmiş $\\bar{R}^2$</span> kullanılır: eklenen değişken gerçekten yararlı değilse ($|t| < 1$), $\\bar{R}^2$ düşer.</p>',
        simulasyon: 'sim-varyans-r2',
        turetimler: [
          {
            baslik: 'İspatı göster: $TKT = AKT + KKT$ ayrışımı ve $R^2$',
            adimlar: [
              { islem: '$$Y_i = \\hat{Y}_i + \\hat{u}_i \\implies \\frac{1}{n}\\sum Y_i = \\frac{1}{n}\\sum \\hat{Y}_i + \\frac{1}{n}\\underbrace{\\sum \\hat{u}_i}_{0} \\implies \\bar{Y} = \\bar{\\hat{Y}}$$', gerekce: 'Sabit terimli modelde $\\sum \\hat{u}_i = 0$ olduğu için tahminlerin ortalaması gerçek gözlemlerin ortalamasına eşittir.' },
              { islem: '$$Y_i - \\bar{Y} = (\\hat{Y}_i - \\bar{Y}) + \\hat{u}_i$$', gerekce: 'Her iki taraftan $\\bar{Y}$ çıkarılır: toplam sapma = açıklanan sapma + açıklanamayan sapma.' },
              { islem: '$$\\sum (Y_i - \\bar{Y})^2 = \\sum (\\hat{Y}_i - \\bar{Y})^2 + \\sum \\hat{u}_i^2 + 2\\sum (\\hat{Y}_i - \\bar{Y}) \\hat{u}_i$$', gerekce: 'Her iki tarafın karesi alınıp tüm gözlemler üzerinden toplanır.' },
              { islem: '$$\\sum (\\hat{Y}_i - \\bar{Y}) \\hat{u}_i = \\hat{\\beta}_1 \\underbrace{\\sum \\hat{u}_i}_{0} + \\hat{\\beta}_2 \\underbrace{\\sum X_i \\hat{u}_i}_{0} - \\bar{Y} \\underbrace{\\sum \\hat{u}_i}_{0} = 0$$', gerekce: '$\\hat{Y}_i = \\hat{\\beta}_1 + \\hat{\\beta}_2 X_i$ yerine konduğunda, normal denklemler ($\\sum \\hat{u}_i = 0$ ve $\\sum X_i \\hat{u}_i = 0$) gereği çapraz çarpım terimi tam olarak sıfırlanır.' }
            ],
            sonuc: '$TKT = AKT + KKT$ ispatlanmıştır. İki tarafı $TKT$’ye bölersek $1 = \\frac{AKT}{TKT} + \\frac{KKT}{TKT} \\implies R^2 = \\frac{AKT}{TKT} = 1 - \\frac{KKT}{TKT}$ elde edilir.'
          },
          {
            baslik: 'Sayısal örneği göster: $(3,7), (2,5), (6,11), (4,5), (8,13)$ verisiyle $R^2$ ve $\\bar{R}^2$',
            adimlar: [
              { islem: '$$\\bar{X} = \\frac{3+2+6+4+8}{5} = 4{,}6, \\qquad \\bar{Y} = \\frac{7+5+11+5+13}{5} = 8{,}2$$', gerekce: 'Beş gözlemin örneklem ortalamaları hesaplanır.' },
              { islem: '$$\\sum(X_i - \\bar{X})^2 = 23{,}2, \\qquad \\sum(X_i - \\bar{X})(Y_i - \\bar{Y}) = 34{,}4, \\qquad TKT = \\sum(Y_i - \\bar{Y})^2 = 52{,}8$$', gerekce: 'Ortalamadan sapmaların kareleri ve çarpımları toplanır.' },
              { islem: '$$\\hat{\\beta}_2 = \\frac{34{,}4}{23{,}2} \\approx 1{,}483, \\qquad \\hat{\\beta}_1 = 8{,}2 - 1{,}483(4{,}6) \\approx 1{,}379$$', gerekce: 'SEKK eğim ve sabit terim tahminleri bulunur (Bölüm 2 simülasyonundaki optimum değerler).' },
              { islem: '$$KKT = \\sum \\hat{u}_i^2 \\approx 1{,}793, \\qquad AKT = TKT - KKT \\approx 51{,}007$$', gerekce: 'Her gözlem için $\\hat{Y}_i$ ve $\\hat{u}_i = Y_i - \\hat{Y}_i$ hesaplanıp kareleri toplanır.' }
            ],
            sonuc: '$R^2 = 1 - \\frac{1{,}793}{52{,}8} \\approx 0{,}966$ (%96,6). Düzeltilmiş $\\bar{R}^2 = 1 - (1 - 0{,}966)\\frac{5-1}{5-2} \\approx 0{,}955$.'
          }
        ],
        kutular: [
          {
            tip: 'ek',
            baslik: '<span class="k-ref" data-k="ilinti katsayısı">İlinti (korelasyon) katsayısı ($r$)</span> ve $r^2$ ilişkisi',
            metin: '<p>İki değişkenli basit regresyonda $R^2$ (sıklıkla küçük harfle $r^2$ yazılır) ile yakından ilişkili fakat kavramsal olarak farklı büyüklük örneklem ilinti katsayısı $r$’dir:</p>' +
              '$$r = \\pm\\sqrt{r^2} = \\frac{\\sum x_i y_i}{\\sqrt{\\sum x_i^2 \\sum y_i^2}}, \\qquad -1 \\le r \\le +1$$' +
              '<ul><li><strong>İşaret:</strong> $r$’nin işareti daima eğim katsayısı $\\hat{\\beta}_2$ ile aynıdır ($\\hat{\\beta}_2 > 0 \\implies r > 0$).</li>' +
              '<li><strong>Simetri:</strong> $r_{XY} = r_{YX}$; bağımlı ve bağımsız değişken ayrımı yoktur.</li>' +
              '<li><strong>Ölçekten ve orijinden bağımsızlık:</strong> $X$ veya $Y$ bir sabit sayı ile çarpılır ya da toplanırsa $r$ değişmez.</li>' +
              '<li><strong>Doğrusallık sınırı:</strong> $r$ yalnızca doğrusal ilişkinin gücünü ölçer ve nedensellik göstermez. $r = 0$ olması değişkenlerin bağımsız olduğu anlamına gelmez; simetrik $Y = X^2$ parabolünde kesin bir ilişki olmasına rağmen $r = 0$ çıkabilir.</li></ul>'
          }
        ],
        sikHata: true
      }
    ],
    alistirmalar: [
      {
        id: 'b04-a1',
        baslik: '$\\widehat{\\text{Var}}(\\hat{\\beta}_2)$ hesabı',
        uret: function (rng, ilk) {
          var n = ilk ? 102 : rng.sec([52, 82, 102, 202]);
          var df = n - 2;
          var sig2 = ilk ? 10 : rng.sec([4, 8, 10, 16]);
          var kkt = df * sig2;
          var sxx = ilk ? 25 : rng.sec([20, 25, 40, 50]);
          var varB = sig2 / sxx;
          return {
            problem: 'Basit doğrusal regresyon ($k=2$) için $n = ' + n + '$, $\\sum \\hat{u}_i^2 = ' + kkt + '$ ve $\\sum(X_i - \\bar{X})^2 = ' + sxx + '$ verilmiştir. Tahmin edilen varyans $\\widehat{\\text{Var}}(\\hat{\\beta}_2)$ kaçtır?',
            etiket: 'Cevabınız ($\\widehat{\\text{Var}}(\\hat{\\beta}_2)$):',
            birim: '',
            cevap: varB,
            basamak: 3,
            adimlar: [
              'Serbestlik derecesi: $sd = n - 2 = ' + n + ' - 2 = ' + df + '$.',
              'Hata varyansı tahmini: $\\hat{\\sigma}^2 = \\dfrac{\\sum \\hat{u}_i^2}{n - 2} = \\dfrac{' + kkt + '}{' + df + '} = ' + sig2 + '$.',
              'Eğim varyansı: $\\widehat{\\text{Var}}(\\hat{\\beta}_2) = \\dfrac{\\hat{\\sigma}^2}{\\sum(X_i - \\bar{X})^2} = \\dfrac{' + sig2 + '}{' + sxx + '} = ' + String(varB.toFixed(3)).replace('.', ',') + '$.'
            ]
          };
        }
      },
      {
        id: 'b04-a2',
        baslik: '$R^2$ hesabı',
        uret: function (rng, ilk) {
          var tkt = ilk ? 4000 : rng.sec([1000, 2000, 4000, 5000]);
          var kkt = ilk ? 1000 : Math.round(tkt * rng.sec([0.2, 0.25, 0.3, 0.4]));
          var r2 = 1 - kkt / tkt;
          return {
            problem: 'Bir regresyon modelinde $TKT = \\sum(Y_i - \\bar{Y})^2 = ' + tkt + '$ ve $KKT = \\sum \\hat{u}_i^2 = ' + kkt + '$ olarak bulunmuştur. Belirlilik katsayısı $R^2$ (ondalık olarak, örn. 0,75) kaçtır?',
            etiket: 'Cevabınız ($R^2$):',
            birim: '',
            cevap: r2,
            basamak: 2,
            adimlar: [
              '$AKT = TKT - KKT = ' + tkt + ' - ' + kkt + ' = ' + (tkt - kkt) + '$.',
              '$R^2 = 1 - \\dfrac{KKT}{TKT} = 1 - \\dfrac{' + kkt + '}{' + tkt + '} = ' + String(r2.toFixed(2)).replace('.', ',') + '$ ($Y$’deki değişimin %' + Math.round(r2 * 100) + '’i modelle açıklanmaktadır).'
            ]
          };
        }
      }
    ],
    dogruYanlis: [
      {
        id: 'b04-dy1',
        onerme: '“$Y_i = \\beta_1 + \\beta_2 X_i + u_i$ modelindeki $\\hat{\\beta}_2$’nin varyansı $X$’teki değişkenlik ile gözlem sayısı arttıkça yükselmektedir.” (2020–2021 Güz Arasınavı, Soru 4b)',
        dogru: false,
        aciklama: '$\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum(X_i - \\bar{X})^2}$ formülünde $X$’teki değişkenlik ve gözlem sayısı ($n$) paydada yer alır. Dolayısıyla $X$ değişkenliği ve $n$ arttıkça payda büyür ve $\\text{Var}(\\hat{\\beta}_2)$ azalır.'
      },
      {
        id: 'b04-dy2',
        onerme: '“Bir regresyon modelinde açıklayan değişken sayısı arttıkça, kalıntı kareleri toplamı artarken, belirlilik katsayısı azalmaktadır.” (2020–2021 Güz Final Sınavı, Soru 5a)',
        dogru: false,
        aciklama: 'Tam tersi geçerlidir: modele yeni açıklayan değişken eklendikçe SEKK daha esnek bir uyum sağladığından $KKT = \\sum \\hat{u}_i^2$ azalır (veya sabit kalır); $TKT$ değişmediği için $R^2 = 1 - KKT/TKT$ artar (veya sabit kalır). Azalabilen büyüklük $R^2$ değil, düzeltilmiş $\\bar{R}^2$’dir.'
      }
    ],
    ozetDonus: 'İki tahminci de sapmasızsa varyansı en küçük olan en etkindir. $\\text{Var}(\\hat{\\beta}_1)$ ve $\\text{Var}(\\hat{\\beta}_2)$ hata varyansıyla doğru, $X$ yayılımı ve $n$ ile ters orantılıdır. Modele ilgisiz bir değişken eklendiğinde bile $KKT$ düşeceğinden $R^2$ yapay olarak artar; bu yüzden farklı değişken sayılı modeller $R^2$ ile değil düzeltilmiş $\\bar{R}^2$ ile karşılaştırılır.'
  };

  /* ================================================================
     BÖLÜM 05 — FONKSİYON KALIPLARI, ESNEKLİK VE COBB–DOUGLAS
     ================================================================ */
  SITE.bolumler['05'] = {
    kod: '05',
    no: 5,
    baslik: 'Fonksiyon Kalıpları: Eğim, Yorum, Esneklik, Üstel, Ters ve Polinom Modeller',
    kisaAd: 'Fonksiyon Kalıpları ve Esneklik',
    soru: 'Regresyon çıktısında $\\hat{\\beta}_2 = 0{,}085$ gördüğümüzde “0,085 TL artış” mı, “%8,5 artış” mı yoksa “%0,085 artış” mı demeliyiz?',
    beceriler: [
      'Doğal logaritma ($\\ln$) hangi taraftaysa o taraf yüzde, logaritmasız taraf ise birim cinsinden okunur; tüm eğim ve esneklik formülleri $d(\\ln Z) = dZ/Z$ kuralından çıkar',
      'Lin–Lin modelde eğim sabit ($\\beta_2$), Log–Log modelde ise esneklik sabittir ($\\varepsilon_{YX} = \\beta_2$); ters modelde ($1/X$) $X \\to \\infty$ iken $Y$ yatay $\\beta_1$ asimptotuna yaklaşır',
      'Log–Lin modelde küçük katsayılarda $100\\beta_2$ yaklaşık yüzde değişimi verir; büyük katsayılarda kesin yüzde değişim $100(e^{\\beta_2} - 1)$ ile hesaplanır',
      'Üstel model ($Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i}$) ve Cobb–Douglas üretim fonksiyonu logaritma alınarak doğrusallaştırılır; Cobb–Douglas’ta $\\beta_2 + \\beta_3$ ölçeğe göre getiriyi ölçer',
      'Polinom modellerde ($\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Yaş} + \\beta_3 \\text{Yaş}^2$) marjinal etki $X$’e bağlı değişir ve dönüm noktası $-\\beta_2 / (2\\beta_3)$’tür'
    ],
    sikHata: {
      baslik: 'Log–Lin modelde $\\beta_2$’yi 100 ile çarpmayı unutmak veya Log–Log ile karıştırmak',
      metin: '<p>$\\ln Y = \\beta_1 + \\beta_2 X$ (Log–Lin) modelinde $X$ 1 birim arttığında $Y$ yaklaşık $\\%(100 \\cdot \\beta_2)$ değişir (örneğin $\\beta_2 = 0{,}085$ ise %8,5). Oysa $\\ln Y = \\beta_1 + \\beta_2 \\ln X$ (Log–Log) modelinde 100 ile çarpılmaz: $X$ %1 artınca $Y$ doğrudan $\\%\\beta_2$ değişir. Kural basittir: logaritma hangi taraftaysa o taraf yüzde, logaritmasız taraf birim olarak okunur.</p>'
    },
    adimlar: [
      {
        baslik: 'Dört temel fonksiyon kalıbı ve ters model',
        baglam: '<p>İktisadi değişkenleri her zaman düz hâliyle modele koymayız. Bir yıl ek eğitimin çalışanın maaşını “sabit 2.000 TL” artırdığını söylemek yerine “maaşını yaklaşık %8 artırdığını” söylemek hem enflasyondan hem de para biriminden (TL, dolar, avro) bağımsız bir yorum verir. Doğal logaritma ($\\ln$) tam olarak bu yüzden regresyon modellerinin vazgeçilmez aracıdır.</p>',
        icerik:
          '<p>Kalıpları ezberlemek yerine üç değişim türünü ayırmak yeterlidir: <strong>mutlak değişim</strong> ($dY$), <strong>oransal değişim</strong> ($dY/Y = d(\\ln Y)$) ve <strong>yüzdesel değişim</strong> ($100 \\cdot dY/Y$). <span class="k-ref" data-k="esneklik">Esneklik</span> ise her modelde aynı formülle hesaplanır: $\\varepsilon_{YX} = \\frac{dY/Y}{dX/X} = \\frac{dY}{dX} \\cdot \\frac{X}{Y}$.</p>' +
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Model kalıbı</th><th>Denklem</th><th>Eğim ($\\frac{dY}{dX}$)</th><th>$\\beta_2$ yorumu</th><th>Esneklik ($\\varepsilon_{YX}$)</th></tr></thead><tbody>' +
          '<tr><td><strong>Lin–Lin</strong> (Doğrusal)</td><td>$Y = \\beta_1 + \\beta_2 X$</td><td>$\\beta_2$ (sabit)</td><td>$X$ 1 birim $\\uparrow \\implies Y$ $\\beta_2$ birim değişir</td><td>$\\beta_2 \\cdot \\frac{X}{Y}$ (değişken)</td></tr>' +
          '<tr><td><strong>Log–Lin</strong> (<span class="k-ref" data-k="yarı-logaritmik model">Büyüme</span>)</td><td>$\\ln Y = \\beta_1 + \\beta_2 X$</td><td>$\\beta_2 \\cdot Y$</td><td>$X$ 1 birim $\\uparrow \\implies Y$ %$(100\\beta_2)$ değişir</td><td>$\\beta_2 \\cdot X$</td></tr>' +
          '<tr><td><strong>Lin–Log</strong> (Yarı-Log)</td><td>$Y = \\beta_1 + \\beta_2 \\ln X$</td><td>$\\frac{\\beta_2}{X}$</td><td>$X$ %1 $\\uparrow \\implies Y$ $\\frac{\\beta_2}{100}$ birim değişir</td><td>$\\frac{\\beta_2}{Y}$</td></tr>' +
          '<tr><td><strong>Log–Log</strong> (Çift-Log)</td><td>$\\ln Y = \\beta_1 + \\beta_2 \\ln X$</td><td>$\\beta_2 \\cdot \\frac{Y}{X}$</td><td>$X$ %1 $\\uparrow \\implies Y$ %$\\beta_2$ değişir</td><td>$\\beta_2$ (sabit)</td></tr>' +
          '<tr><td><strong><span class="k-ref" data-k="ters model">Ters (Reciprocal)</span></strong></td><td>$Y = \\beta_1 + \\beta_2 \\frac{1}{X}$</td><td>$-\\frac{\\beta_2}{X^2}$</td><td>$X \\to \\infty$ iken $Y \\to \\beta_1$ asimptotuna yaklaşır</td><td>$-\\frac{\\beta_2}{X Y}$</td></tr>' +
          '</tbody></table></div>',
        simulasyon: 'sim-fonksiyon',
        turetimler: [
          {
            baslik: 'Türetimi göster: Beş kalıpta eğim ve esneklik formülleri',
            adimlar: [
              { islem: '$$\\textbf{1) Lin–Lin: } Y = \\beta_1 + \\beta_2 X \\implies \\frac{dY}{dX} = \\beta_2, \\quad \\varepsilon_{YX} = \\frac{dY}{dX}\\frac{X}{Y} = \\beta_2 \\frac{X}{Y}$$', gerekce: 'Eğim sabittir; ancak esneklik her $(X,Y)$ noktasında değişir (uygulamada ortalama noktasında $\\beta_2 \\frac{\\bar{X}}{\\bar{Y}}$ hesaplanır).' },
              { islem: '$$\\textbf{2) Log–Lin: } \\ln Y = \\beta_1 + \\beta_2 X \\implies \\frac{1}{Y}\\frac{dY}{dX} = \\beta_2 \\implies \\frac{dY}{dX} = \\beta_2 Y$$', gerekce: 'Logaritma türevi $\\frac{d(\\ln Y)}{dX} = \\frac{1}{Y}\\frac{dY}{dX}$ kullanılır. İki taraf $100$ ile çarpılırsa $100\\frac{dY}{Y} = (100\\beta_2)dX$ olur. Esneklik: $\\varepsilon_{YX} = (\\beta_2 Y)\\frac{X}{Y} = \\beta_2 X$.' },
              { islem: '$$\\textbf{3) Lin–Log: } Y = \\beta_1 + \\beta_2 \\ln X \\implies \\frac{dY}{dX} = \\frac{\\beta_2}{X}$$', gerekce: '$dY = \\beta_2 \\frac{dX}{X} = \\frac{\\beta_2}{100}\\left(100\\frac{dX}{X}\\right)$ yazıldığı için $X$ %1 artınca $Y$ mutlak $\\frac{\\beta_2}{100}$ birim değişir. Esneklik: $\\varepsilon_{YX} = \\frac{\\beta_2}{X}\\cdot\\frac{X}{Y} = \\frac{\\beta_2}{Y}$.' },
              { islem: '$$\\textbf{4) Log–Log: } \\ln Y = \\beta_1 + \\beta_2 \\ln X \\implies \\frac{dY}{Y} = \\beta_2 \\frac{dX}{X} \\implies \\frac{dY}{dX} = \\beta_2 \\frac{Y}{X}$$', gerekce: 'Esneklik doğrudan $\\varepsilon_{YX} = \\left(\\beta_2 \\frac{Y}{X}\\right)\\frac{X}{Y} = \\beta_2$ çıkar; eğim her noktada değişirken esneklik tüm eğri boyunca sabittir.' },
              { islem: '$$\\textbf{5) Ters model: } Y = \\beta_1 + \\beta_2 X^{-1} \\implies \\frac{dY}{dX} = -\\frac{\\beta_2}{X^2}, \\quad \\varepsilon_{YX} = -\\frac{\\beta_2}{X^2}\\cdot\\frac{X}{Y} = -\\frac{\\beta_2}{XY}$$', gerekce: 'Ters model parametrelerde doğrusal olduğundan SEKK ile tahmin edilir. $X \\to \\infty$ iken $\\frac{\\beta_2}{X} \\to 0$ ve $Y \\to \\beta_1$ olur (Phillips eğrisinde işsizlik $X$ arttıkça ücret enflasyonunun $\\beta_1$ tabanına yaklaşması gibi).' }
            ],
            sonuc: 'Yalnızca $d(\\ln Z) = dZ/Z$ ve $d(X^{-1})/dX = -X^{-2}$ kurallarını bilerek beş kalıbın tamamı doğrudan türetilebilir.'
          }
        ],
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Dört iktisat örneği (ücret, Engel eğrisi ve talep)',
            metin: '<ul>' +
              '<li><strong>Lin–Lin (Ücret):</strong> $\\text{Ücret} = 10.000 + 1.500\\,\\text{Eğitim}$ ($\\bar{X}=10,\\;\\bar{Y}=25.000$). Eğitim 1 yıl artınca ücret 1.500 TL artar; ortalama esneklik $\\varepsilon = 1.500 \\times \\frac{10}{25.000} = 0{,}6$.</li>' +
              '<li><strong>Log–Lin (Mincer ücret):</strong> $\\ln(\\text{Ücret}) = 9{,}33 + 0{,}08\\,\\text{Eğitim}$. Eğitim 1 yıl artınca ücret ortalama %8 artar ($100 \\times 0{,}08$).</li>' +
              '<li><strong>Lin–Log (Engel eğrisi):</strong> $\\text{Gıda} = -13.160 + 2.000\\,\\ln(\\text{Harcama})$ ($\\bar{Y}=8.000$). Toplam harcama %1 artınca gıda harcaması $2.000/100 = 20$ TL artar; esneklik $\\varepsilon = 2.000/8.000 = 0{,}25 < 1$ (zorunlu mal).</li>' +
              '<li><strong>Log–Log (Talep):</strong> $\\ln(\\text{Miktar}) = 11{,}60 - 1{,}2\\,\\ln(\\text{Fiyat})$. Fiyat %1 artınca talep %1,2 azalır; fiyat esnekliği sabit $-1{,}2$’dir.</li>' +
              '</ul>'
          },
          {
            tip: 'ek',
            baslik: 'Log–Lin modelde yaklaşık ($100\\beta_2$) ve kesin ($100(e^{\\beta_2}-1)$) yüzde değişim',
            metin: '<p>$\\ln Y = \\beta_1 + \\beta_2 X$ modelinde $X$ bir birim arttığında ($\\Delta X = 1$), $\\ln(Y_{\\text{yeni}}/Y_{\\text{eski}}) = \\beta_2 \\implies Y_{\\text{yeni}}/Y_{\\text{eski}} = e^{\\beta_2}$ olur. Dolayısıyla <strong>kesin yüzde değişim</strong> $\\%100(e^{\\beta_2} - 1)$’dir. Küçük katsayılarda ($|\\beta_2| \\le 0{,}10$) $100\\beta_2$ yaklaşımı neredeyse birebir doğrudur ($e^{0{,}08}-1 = 0{,}0833 \\approx 0{,}08$); ancak büyük katsayılarda (örneğin kukla değişkenlerde veya $\\hat{\\beta}_2 = 0{,}60$ gibi değerlerde) kesin yüzde değişim $100(e^{0{,}60}-1) \\approx \\%82{,}2$ ile yaklaşık %60 arasında belirgin fark oluşur.</p>'
          },
          {
            tip: 'cozum',
            baslik: 'Çıkmış sınav örneği: karma Log–Log ve Log–Lin modeli (2020–2021 Final, Soru 2)',
            metin: '<p>Model: $\\ln(\\text{Tüketim}_i) = 0{,}3 + 0{,}2\\,\\ln(\\text{Gelir}_i) + 0{,}6\\,\\text{Servet}_i$</p><ul><li><strong>$\\ln(\\text{Gelir})$ katsayısı ($0{,}2$):</strong> Log–Log ilişkidir. Servet sabitken (<em>ceteris paribus</em>) gelir %1 arttığında tüketim ortalama %0,2 artar (tüketimin gelir esnekliği $0{,}2$’dir).</li><li><strong>Servet katsayısı ($0{,}6$):</strong> Log–Lin ilişkidir. Gelir sabitken servet 1 birim arttığında tüketim yaklaşık $100 \\times 0{,}6 = \\%60$ (kesin formülle $100(e^{0{,}6}-1) \\approx \\%82{,}2$) artar.</li></ul>'
          }
        ],
        sikHata: true,
        gecis: 'Başlangıçta çarpımsal ya da karesel görünen üretim ve ücret ilişkileri doğrusal regresyonla nasıl tahmin edilir?'
      },
      {
        baslik: 'Üstel model, Cobb–Douglas üretim fonksiyonu ve polinom modeller',
        baglam: '<p>İktisat kuramındaki birçok ilişki başlangıçta çarpımsal ya da eğrisel biçimdedir. Bir fabrikanın çıktısı sermaye ve emeğin çarpımıyla artar; bir çalışanın ücreti ise genç yaşlarda hızla yükseldikten sonra orta yaşlarda yavaşlar ve emekliliğe doğru düzleşebilir. Parametrelerde doğrusallığı bozmadan bu yapıları iki yöntemle modelleriz: logaritmik doğrusallaştırma ve polinom terimler.</p>',
        icerik:
          '<p><strong>Üstel regresyon modeli</strong> ($Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i}$) ve onun iki girdili genellemesi olan <strong><span class="k-ref" data-k="Cobb-Douglas">Cobb–Douglas üretim fonksiyonu</span></strong> ($Q_i = A K_i^{\\beta_2} L_i^{\\beta_3} e^{u_i}$), her iki tarafın doğal logaritması ($\\ln$) alındığında parametrelerde doğrusal bir çift-log modele dönüşür:</p>' +
          '$$Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i} \\;\\xrightarrow{\\;\\ln\\;}\\; \\ln Y_i = \\alpha + \\beta_2 \\ln X_i + u_i \\quad (\\alpha = \\ln \\beta_1, \\; \\varepsilon_{YX} = \\beta_2)$$' +
          '$$Q_i = A K_i^{\\beta_2} L_i^{\\beta_3} e^{u_i} \\;\\xrightarrow{\\;\\ln\\;}\\; \\ln Q_i = \\beta_1 + \\beta_2 \\ln K_i + \\beta_3 \\ln L_i + u_i \\quad (\\beta_1 = \\ln A)$$' +
          '<p>Cobb–Douglas modelinde $\\beta_2$ üretimin sermayeye ($K$) göre esnekliği, $\\beta_3$ üretimin emeğe ($L$) göre esnekliğidir. <strong>Ölçeğe göre getiri</strong> $\\beta_2 + \\beta_3$ toplamıyla ölçülür: hem $K$ hem $L$ %1 artırıldığında çıktı %$(\\beta_2 + \\beta_3)$ artar. Dolayısıyla $\\beta_2 + \\beta_3 = 1$ ise sabit, $>1$ ise artan, $<1$ ise azalan getiri vardır.</p>' +
          '<p><strong><span class="k-ref" data-k="polinom model">Polinom modeller</span></strong> ise sabit olmayan eğimleri (örneğin ters-U biçimli yaş–ücret eğrisini ya da U biçimli maliyet eğrisini) yakalar:</p>' +
          '$$\\text{Ücret}_i = \\beta_1 + \\beta_2 \\text{Yaş}_i + \\beta_3 \\text{Yaş}_i^2 + u_i \\implies \\frac{\\partial \\text{Ücret}}{\\partial \\text{Yaş}} = \\beta_2 + 2\\beta_3 \\text{Yaş}, \\qquad \\text{Yaş}^* = -\\frac{\\beta_2}{2\\beta_3}$$' +
          '<p>$\\beta_2 > 0$ ve $\\beta_3 < 0$ olduğunda yaşın ücrete marjinal etkisi genç yaşlarda pozitiftir, yaş büyüdükçe $2\\beta_3\\text{Yaş}$ negatif terimi ağırlaşır; $\\text{Yaş}^* = -\\beta_2/(2\\beta_3)$ noktasında ücret en yüksek düzeyine ulaşır, sonrasında düşüşe geçer. Üçüncü derece modelde ($\\beta_4\\text{Yaş}^3$) marjinal etki $\\beta_2 + 2\\beta_3\\text{Yaş} + 3\\beta_4\\text{Yaş}^2$ olur.</p>',
        turetimler: [
          {
            baslik: 'İspatı göster: Üstel modelde doğrusallaştırma ve sabit esneklik ($\\varepsilon_{YX} = \\beta_2$)',
            adimlar: [
              { islem: '$$Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i} \\implies \\ln Y_i = \\ln(\\beta_1 X_i^{\\beta_2} e^{u_i}) = \\underbrace{\\ln \\beta_1}_{\\alpha} + \\beta_2 \\ln X_i + u_i$$', gerekce: 'Logaritmanın çarpım ($\\ln(ab)=\\ln a + \\ln b$), üs ($\\ln(a^b)=b\\ln a$) ve $\\ln(e^u)=u$ kurallarıyla model parametrelerde doğrusal hâle gelir ve SEKK uygulanabilir. Hata terimi çarpımsal $e^{u_i}$ yerine toplamsal $+u_i$ olsaydı logaritma alınarak doğrusallaştırılamazdı.' },
              { islem: '$$\\frac{dY}{dX} = \\beta_1 \\cdot \\beta_2 X^{\\beta_2 - 1} e^u = \\beta_2 \\frac{\\beta_1 X^{\\beta_2} e^u}{X} = \\beta_2 \\frac{Y}{X}$$', gerekce: 'Üstel fonksiyonun doğrudan $X$’e göre türevi alınarak eğim hesaplanır.' },
              { islem: '$$\\varepsilon_{YX} = \\frac{dY}{dX} \\cdot \\frac{X}{Y} = \\left(\\beta_2 \\frac{Y}{X}\\right) \\cdot \\frac{X}{Y} = \\beta_2$$', gerekce: '$Y$ ve $X$ sadeleşir; üstel (çift-log) modelde esneklik tüm noktalar için sabit ve $\\beta_2$’ye eşittir.' }
            ],
            sonuc: 'Üstel model ($Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i}$) logaritmayla doğrusallaştırıldığında doğrudan Log–Log modele dönüşür ve $\\beta_2$ sabit esnekliği verir.'
          },
          {
            baslik: 'Türetimi göster: Cobb–Douglas doğrusallaştırma ve karesel dönüm noktası',
            adimlar: [
              { islem: '$$Q_i = A \\cdot K_i^{\\beta_2} \\cdot L_i^{\\beta_3} \\cdot e^{u_i} \\implies \\ln Q_i = \\underbrace{\\ln A}_{\\beta_1} + \\beta_2 \\ln K_i + \\beta_3 \\ln L_i + u_i$$', gerekce: 'Çarpımsal Cobb–Douglas modelinin iki tarafının doğal logaritması alınır; parametreler doğrusallaşır.' },
              { islem: '$$\\frac{\\partial \\text{Ücret}}{\\partial \\text{Yaş}} = \\beta_2 + 2\\beta_3 \\text{Yaş} = 0 \\implies \\text{Yaş}^* = -\\frac{\\beta_2}{2\\beta_3}$$', gerekce: 'Karesel modelde marjinal etki sıfıra eşitlenerek maksimum/minimum dönüm noktası bulunur ($\\beta_3 < 0$ ise ikinci türev $2\\beta_3 < 0$ olduğundan maksimumdur).' }
            ],
            sonuc: 'Cobb–Douglas modeli logaritma ile doğrusallaştırılır; karesel polinom modelde dönüm noktası daima $-\\beta_2/(2\\beta_3)$’tür.'
          }
        ]
      }
    ],
    alistirmalar: [
      {
        id: 'b05-a1',
        baslik: 'Karesel modelde dönüm noktası',
        uret: function (rng, ilk) {
          var b2 = ilk ? 1200 : rng.sec([800, 1000, 1200, 1600]);
          var b3 = ilk ? -12 : rng.sec([-10, -12, -16, -20]);
          var yasStar = -b2 / (2 * b3);
          return {
            problem: 'Tahmin edilen ücret modeli $\\widehat{\\text{Ücret}} = 5000 + ' + b2 + '\\,\\text{Yaş} - ' + Math.abs(b3) + '\\,\\text{Yaş}^2$ şeklindedir. Ücretin en yüksek düzeye ulaştığı dönüm noktası yaşı ($\\text{Yaş}^*$) kaçtır?',
            etiket: 'Cevabınız ($\\text{Yaş}^*$):',
            birim: 'yaş',
            cevap: yasStar,
            basamak: 1,
            adimlar: [
              'Marjinal etki türevi: $\\dfrac{\\partial \\widehat{\\text{Ücret}}}{\\partial \\text{Yaş}} = ' + b2 + ' + 2(' + b3 + ')\\text{Yaş} = ' + b2 + ' - ' + (2 * Math.abs(b3)) + '\\text{Yaş}$.',
              'Maksimum için sıfıra eşitlenir: $' + b2 + ' - ' + (2 * Math.abs(b3)) + '\\text{Yaş}^* = 0 \\implies \\text{Yaş}^* = \\dfrac{' + b2 + '}{' + (2 * Math.abs(b3)) + '} = ' + String(yasStar).replace('.', ',') + '$.'
            ]
          };
        }
      },
      {
        id: 'b05-a2',
        baslik: 'Log–Lin modelde yüzdesel yorum',
        uret: function (rng, ilk) {
          var b2 = ilk ? 0.085 : rng.sec([0.045, 0.065, 0.085, 0.115, 0.072]);
          var yuzde = Number((b2 * 100).toFixed(2));
          return {
            problem: '$\\ln(\\widehat{\\text{Ücret}}_i) = 1{,}25 + ' + String(b2).replace('.', ',') + '\\,\\text{Eğitim}_i$ modelinde eğitim 1 yıl arttığında ücret yaklaşık yüzde kaç artar?',
            etiket: 'Cevabınız (%):',
            birim: '%',
            cevap: yuzde,
            basamak: 2,
            adimlar: [
              'Model Log–Lin (yarı-logaritmik) kalıptadır: $\\ln Y = \\beta_1 + \\beta_2 X$.',
              '$X$ 1 birim arttığında $Y$ yaklaşık $\\%(100 \\cdot \\beta_2) = 100 \\times ' + String(b2).replace('.', ',') + ' = \\%' + String(yuzde).replace('.', ',') + '$ artar.'
            ]
          };
        }
      }
    ],
    sorular: [
      {
        id: 'b05-s1',
        kok: 'Tahmin edilen $Y_i = 20 + 40\\,\\ln(X_i)$ (Lin–Log) modelinde $X$ %1 arttığında $Y$ ne kadar değişir?',
        siklar: [
          { metin: '$Y$ %40 artar.', dogru: false, geri: 'Bu yorum Log–Log model için geçerli olurdu; burada $Y$ logaritmasızdır.' },
          { metin: '$Y$ mutlak olarak $0{,}40$ birim artar.', dogru: true, geri: 'Lin–Log modelde $X$ %1 arttığında $Y$ mutlak olarak $\\beta_2 / 100 = 40 / 100 = 0{,}40$ birim değişir.' },
          { metin: '$Y$ mutlak olarak $40$ birim artar.', dogru: false, geri: '$40$ birim artması için $\\ln X$’in 1 birim (yaklaşık %100) artması gerekir.' }
        ]
      }
    ],
    ozetDonus: 'Katsayının birimi tamamen fonksiyon kalıbına bağlıdır: Lin–Lin’de doğrudan $0{,}085$ TL, Log–Lin’de $100 \\times 0{,}085 = \\%8{,}5$ artış, Log–Log’da (ve doğrusallaştırılmış üstel modelde) ise %1 artışa karşılık %$0{,}085$ artış (sabit esneklik) anlamına gelir.'
  };

  /* ================================================================
     BÖLÜM 06 — TEKİL HİPOTEZ TESTLERİ (t TESTİ) VE BİLEŞİMLER
     ================================================================ */
  SITE.bolumler['06'] = {
    kod: '06',
    no: 6,
    baslik: 'Tekil Hipotez Testleri ($t$ Testi), Güven Aralıkları ve Katsayı Bileşimleri',
    kisaAd: 't Testi ve Katsayı Bileşimleri',
    soru: 'Tahmin ettiğimiz bir katsayının tesadüften değil gerçekten sıfırdan (veya belirli bir sayıdan) farklı olduğuna nasıl karar veririz?',
    beceriler: [
      'Hipotez testi masumiyet karinesi gibi işler: yeterli kanıt yoksa $H_0$ kabul edilmez, “reddedilemez” denir; $p < \\alpha$ olduğunda $H_0$ reddedilir',
      'Tekil katsayı sınamasında $t_{\\text{hes}} = (\\hat{\\beta}_j - a) / \\text{se}(\\hat{\\beta}_j)$ hesaplanır ve $sd = n - k$ ile tablo değeriyle ($n \\ge 30, \\alpha = 0{,}05$ için çift yönlü $\\pm 2$, tek yönlü $\\pm 1{,}645$) karşılaştırılır',
      'Regresyon tablosunda $\\hat{\\beta}_j$ ve $t_{\\text{hes}}$ verilmişse standart hata $\\text{se}(\\hat{\\beta}_j) = \\hat{\\beta}_j / t_{\\text{hes}}$ ile bulunur',
      'Güven aralığı $\\hat{\\beta}_j \\pm t_{\\alpha/2; n-k}\\,\\text{se}(\\hat{\\beta}_j)$ ile kurulur; standart hata büyüdükçe güven aralığı daralmaz, genişler',
      'Katsayı toplamında ($H_0: \\beta_2 + \\beta_3 = 1$) kovaryans $+2\\text{Cov}$, iki katsayının eşitliğinde ($H_0: \\beta_2 = \\beta_3$) ise $-2\\text{Cov}$ olarak standart hataya girer'
    ],
    sikHata: {
      baslik: '$\\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3)$ ile $\\text{se}(\\hat{\\beta}_2 - \\hat{\\beta}_3)$ formüllerinde kovaryans işaretini karıştırmak',
      metin: '<p>İki katsayının toplamında (örneğin Cobb–Douglas ölçeğe göre sabit getiri $\\beta_2 + \\beta_3 = 1$) kovaryans <strong>artı</strong> gelir: $\\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) + 2\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}$. İki katsayının farkında ve eşitliğinde ($\\beta_2 - \\beta_3 = 0$) ise <strong>eksi</strong> gelir: $\\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) - 2\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}$. Her iki durumda da varyansların kendisi daima toplanır.</p>'
    },
    adimlar: [
      {
        baslik: 'Hipotez testinin mantığı, $t$ testi ve güven aralığı',
        baglam: '<p>Örneklemimizden $\\hat{\\beta}_2 = 0{,}085$ bulduk. Ancak gerçek anakütlede $\\beta_2$ aslında $0$ olsaydı bile, rastgele çektiğimiz örneklemden tesadüfen sıfırdan farklı bir sayı çıkabilirdi. Hipotez testi, bulduğumuz $0{,}085$ değerinin böyle bir örnekleme tesadüfüne bağlanamayacak kadar güçlü olup olmadığını sınar.</p>',
        icerik:
          '<p>Hipotez testi bir mahkeme duruşması gibi işler: <strong>sıfır hipotezi ($H_0$)</strong> sanığın masumiyet karinesidir ve aksi güçlü delille gösterilene kadar geçerli sayılır. Elimizdeki test istatistiği ($t_{\\text{hes}}$) bu varsayımla bağdaşmayacak kadar uçta kalıyorsa $H_0$’ı <strong>reddederiz</strong>. Yeterli delil yoksa $H_0$’ın kesin doğru olduğunu kanıtlamış olmayız; bu yüzden “$H_0$ kabul edildi” değil, <strong>“$H_0$ reddedilemez”</strong> deriz.</p>' +
          '<p>$t_{\\text{hes}} = \\frac{\\hat{\\beta}_j - a}{\\text{se}(\\hat{\\beta}_j)}$ oranında pay, tahminle iddia edilen $a$ değeri arasındaki mesafeyi; payda ise tahminin standart hatasını ölçer. Yani $t_{\\text{hes}}$, tahminin $H_0$ iddiasından kaç standart hata uzakta olduğunu söyler. İki standart hatadan daha uzaktaysa ($|t_{\\text{hes}}| > 2$), bu farkın tesadüf olma olasılığı %5’ten küçüktür.</p>' +
          '<ol>' +
            '<li><strong>0. Aşama (Hipotezler):</strong> Çift yönlüde $H_0: \\beta_j = a$, $H_1: \\beta_j \\neq a$ (anlamlılık testi için $a = 0$). Tek yönlüde $H_0: \\beta_j \\le a$, $H_1: \\beta_j > a$ (veya tersi).</li>' +
            '<li><strong>1. Aşama (Hesaplanan $t$):</strong> $t_{\\text{hes}} = \\dfrac{\\hat{\\beta}_j - a}{\\text{se}(\\hat{\\beta}_j)}$.</li>' +
            '<li><strong>2. Aşama (Tablo $t$):</strong> $sd = n - k$ ile çift yönlüde $\\pm t_{\\alpha/2; n-k}$, tek yönlüde $+t_{\\alpha; n-k}$ (veya $-t_{\\alpha; n-k}$). <span class="k-ref" data-k="parmak kuralı">Parmak kuralı</span> ($n \\ge 30, \\alpha = 0{,}05$): çift yönlü $\\pm 2$ ($\\pm 1{,}96$), tek yönlü $\\pm 1{,}645$.</li>' +
            '<li><strong>3. Aşama (Karar ve iktisadi yorum):</strong> $|t_{\\text{hes}}| > t_{\\alpha/2; n-k}$ ise $H_0$ reddedilir (katsayı istatistiksel olarak anlamlıdır); arada kalırsa $H_0$ reddedilemez.</li>' +
          '</ol>' +
          '<p>Aynı bilgiyi bir aralık olarak yazmak istersek $(1-\\alpha)$ <span class="k-ref" data-k="güven aralığı">güven aralığını</span> kurarız:</p>' +
          '$$\\hat{\\beta}_j - t_{\\alpha/2; n-k}\\cdot \\text{se}(\\hat{\\beta}_j) \\;\\le\\; \\beta_j \\;\\le\\; \\hat{\\beta}_j + t_{\\alpha/2; n-k}\\cdot \\text{se}(\\hat{\\beta}_j)$$' +
          '<p>%95 güven aralığı $a$ değerini (örneğin $0$’ı) içermiyorsa $H_0: \\beta_j = a$ hipotezi %5 düzeyinde reddedilir. Ayrıca <span class="k-ref" data-k="standart hata">standart hata</span> $\\text{se}(\\hat{\\beta}_j)$ büyüdükçe belirsizlik artar ve güven aralığı genişler (aralarında pozitif ilişki vardır).</p>',
        simulasyon: 'sim-t-test',
        kutular: [
          {
            tip: 'sezgi',
            baslik: '<span class="k-ref" data-k="Tip I ve Tip II hata">Tip I ($\\alpha$) ve Tip II ($\\beta$) hataları</span> ile <span class="k-ref" data-k="p-değeri">$p$-değeri</span>',
            metin: '<p>Karar verirken düşülebilecek iki hata türü vardır:</p>' +
              '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Kararımız \\ Gerçek durum</th><th>$H_0$ doğru (sanık masum)</th><th>$H_0$ yanlış (sanık suçlu)</th></tr></thead><tbody>' +
              '<tr><td><strong>$H_0$ reddedilemez</strong></td><td>Doğru karar ($1 - \\alpha$)</td><td><strong>Tip II hata ($\\beta$)</strong> — gerçek etkiyi kaçırmak</td></tr>' +
              '<tr><td><strong>$H_0$ reddedilir</strong></td><td><strong>Tip I hata ($\\alpha$)</strong> — masumu mahkûm etmek</td><td>Doğru karar ($1 - \\beta$: testin gücü)</td></tr>' +
              '</tbody></table></div>' +
              '<p>Ekonometri yazılımlarının (Gretl, Stata, R) raporladığı $p$-değeri, “$H_0$ doğru olsaydı en az bu kadar uç bir $t_{\\text{hes}}$ değerini yalnızca şans eseri görme olasılığımız nedir?” sorusunu yanıtlar. $p < \\alpha$ (örneğin $p < 0{,}05$) olduğunda $H_0$ reddedilir; $p$ küçüldükçe $H_0$ aleyhindeki kanıt güçlenir.</p>'
          },
          {
            tip: 'ek',
            baslik: 'Tersinden standart hata bulma ve tek yönlü test',
            metin: '<ul><li><strong>$t$-istatistiğinden standart hata bulma (2021–22 Vize, Soru 2e):</strong> Regresyon tablosunda bazen standart hata yerine yalnızca $\\hat{\\beta}_j$ ve $t$-istatistiği ($H_0: \\beta_j = 0$ için) verilir. Bu durumda $t_{\\text{hes}} = \\frac{\\hat{\\beta}_j}{\\text{se}(\\hat{\\beta}_j)}$ eşitliğinden $\\text{se}(\\hat{\\beta}_j) = \\dfrac{\\hat{\\beta}_j}{t_{\\text{hes}}}$ çekilir (örneğin $\\hat{\\beta}_2 = 0{,}60$ ve $t = 3{,}00$ ise $\\text{se}(\\hat{\\beta}_2) = 0{,}60/3{,}00 = 0{,}20$).</li>' +
              '<li><strong>Tek yönlü (sağ kuyruk) test:</strong> Eğitim getirisi için “%5’ten büyük mü?” sorusunda $H_0: \\beta_2 \\le 0{,}05$, $H_1: \\beta_2 > 0{,}05$ yazılır. $\\hat{\\beta}_2 = 0{,}085$, $\\text{se} = 0{,}007$ için $t_{\\text{hes}} = \\frac{0{,}085 - 0{,}05}{0{,}007} = 5{,}00$. Tek yönlü kritik değer ($\\alpha=0{,}05, n\\ge 30$) $+1{,}645$’tir; $5{,}00 > 1{,}645$ olduğundan $H_0$ reddedilir.</li></ul>'
          },
          {
            tip: 'sezgi',
            baslik: 'Standart hata ($\\text{se}$) ve standart sapma ($\\text{sd}$) ayrımı',
            metin: '<p>Farklı kaynaklarda paydada $\\text{se}(\\hat{\\beta}_j)$ veya $\\text{sd}(\\hat{\\beta}_j)$ gösterimi görülebilir. Hesaplama açısından ikisi aynı büyüklüktür: $\\sqrt{\\widehat{\\text{Var}}(\\hat{\\beta}_j)}$. Ham verinin yayılımına <em>standart sapma</em> ($\\text{sd}$), bir tahmincinin ($\\hat{\\beta}_j$) örneklemden örnekleme yayılımına ise <em>standart hata</em> ($\\text{se}$) denir.</p>'
          },
          {
            tip: 'cozum',
            baslik: 'Örnek uygulama: ücret denklemi (Model 1, $n = 1200, k = 5, sd = 1195$)',
            metin: '<p>$\\ln(\\text{Ücret}_i) = \\beta_1 + \\beta_2 \\text{Eğitim}_i + \\beta_3 \\text{Deneyim}_i + \\beta_4 \\text{Kıdem}_i + \\beta_5 \\text{Kadın}_i + u_i$ ($R^2 = 0{,}38$):</p>' +
              '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Değişken</th><th>$\\hat{\\beta}_j$</th><th>$\\text{se}(\\hat{\\beta}_j)$</th><th>$t_{\\text{hes}}$ ($H_0: \\beta_j=0$)</th><th>Yorum</th></tr></thead><tbody>' +
              '<tr><td>Sabit ($\\beta_1$)</td><td class="sayi">1,250</td><td class="sayi">(0,100)</td><td class="sayi">[12,50]</td><td>Tüm $X=0$ iken beklenen $\\ln(\\text{Ücret})$</td></tr>' +
              '<tr><td>Eğitim ($\\beta_2$)</td><td class="sayi">0,085</td><td class="sayi">(0,007)</td><td class="sayi">[12,14]</td><td>Eğitim +1 yıl $\\implies$ ücret ortalama +%8,5</td></tr>' +
              '<tr><td>Deneyim ($\\beta_3$)</td><td class="sayi">0,012</td><td class="sayi">(0,004)</td><td class="sayi">[3,00]</td><td>Deneyim +1 yıl $\\implies$ ücret ortalama +%1,2</td></tr>' +
              '<tr><td>Kıdem ($\\beta_4$)</td><td class="sayi">0,006</td><td class="sayi">(0,005)</td><td class="sayi">[1,20]</td><td>Anlamsız ($1{,}20 < 2$)</td></tr>' +
              '<tr><td>Kadın ($\\beta_5$)</td><td class="sayi">−0,180</td><td class="sayi">(0,030)</td><td class="sayi">[−6,00]</td><td>Kadınlar erkeklerden ortalama %18 daha az kazanır</td></tr>' +
              '</tbody></table></div>' +
              '<p>Modelde sabit terim dâhil $k = 5$ parametre olduğundan serbestlik derecesi $sd = n - k = 1200 - 5 = 1195$’tir. %5 düzeyinde $\\pm 2$ eşiğiyle karşılaştırıldığında eğitim, deneyim ve kadın katsayıları anlamlı ($|t_{\\text{hes}}| > 2$), kıdem katsayısı ise ($1{,}20 < 2$) anlamsızdır.</p>'
          }
        ],
        gecis: 'Tek bir katsayı yerine iki katsayının toplamını ya da birbirine eşit olup olmadığını sınamak istediğimizde paydadaki standart hata nasıl hesaplanır?'
      },
      {
        baslik: 'Katsayıların doğrusal bileşimi ($\\beta_2 + \\beta_3 = 1$) ve eşitliği ($\\beta_2 = \\beta_3$)',
        baglam: '<p>İktisadi sorular her zaman tek bir parametreyle sınırlı kalmaz. Cobb–Douglas üretim fonksiyonunda “Ölçeğe göre sabit getiri var mı?” ($H_0: \\beta_2 + \\beta_3 = 1$) ya da ücret modelinde “Toplam iş deneyimi ile mevcut işyerindeki kıdemin ücrete etkisi eşit mi?” ($H_0: \\beta_3 = \\beta_4 \\iff \\beta_3 - \\beta_4 = 0$) gibi sorularda iki katsayı aynı anda tek bir eşitlik içinde yer alır.</p>',
        icerik:
          '<p>Burada hâlâ tek bir doğrusal kısıt ($q = 1$) bulunduğundan yine <strong>$t$ testi</strong> kullanılır. Ancak iki tahminci aynı veri setinden birlikte tahmin edildiği için aralarında bir <strong>kovaryans</strong> ($\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)$) vardır; dolayısıyla varyansları doğrudan toplayamayız:</p>' +
          '<p>Katsayı toplamı ($H_0: \\beta_2 + \\beta_3 = 1$) için:</p>' +
          '$$t_{\\text{hes}} = \\frac{\\hat{\\beta}_2 + \\hat{\\beta}_3 - 1}{\\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3)}, \\qquad \\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3) = \\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) + 2\\,\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}$$' +
          '<p>İki katsayının eşitliği ($H_0: \\beta_3 = \\beta_4 \\iff \\beta_3 - \\beta_4 = 0$) için:</p>' +
          '$$t_{\\text{hes}} = \\frac{\\hat{\\beta}_3 - \\hat{\\beta}_4}{\\text{se}(\\hat{\\beta}_3 - \\hat{\\beta}_4)}, \\qquad \\text{se}(\\hat{\\beta}_3 - \\hat{\\beta}_4) = \\sqrt{\\text{Var}(\\hat{\\beta}_3) + \\text{Var}(\\hat{\\beta}_4) - 2\\,\\text{Cov}(\\hat{\\beta}_3, \\hat{\\beta}_4)}$$',
        turetimler: [
          {
            baslik: 'İspatı göster: $\\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3)$ ve $\\text{se}(\\hat{\\beta}_2 - \\hat{\\beta}_3)$ formülleri',
            adimlar: [
              { islem: '$$\\text{Var}(A \\pm B) = E\\Big[\\big((A \\pm B) - E(A \\pm B)\\big)^2\\Big] = E\\Big[\\big((A - \\mu_A) \\pm (B - \\mu_B)\\big)^2\\Big]$$', gerekce: 'Herhangi iki rassal değişken $A = \\hat{\\beta}_2$ ve $B = \\hat{\\beta}_3$ için varyansın tanımı yazılır.' },
              { islem: '$$= E[(A - \\mu_A)^2] + E[(B - \\mu_B)^2] \\pm 2\\,E[(A - \\mu_A)(B - \\mu_B)]$$', gerekce: 'Tam kare açılır ve beklenen değerin doğrusallığıyla üç terime ayrılır.' },
              { islem: '$$\\text{Var}(\\hat{\\beta}_2 + \\hat{\\beta}_3) = \\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) + 2\\,\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)$$', gerekce: 'İlk iki terim varyansların, üçüncü terim ise kovaryansın tanımıdır ($\\text{Var}(\\hat{\\beta}_j) = [\\text{se}(\\hat{\\beta}_j)]^2$).' },
              { islem: '$$\\text{Var}(\\hat{\\beta}_2 - \\hat{\\beta}_3) = \\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) - 2\\,\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)$$', gerekce: 'Farkta yalnızca kovaryans teriminin işareti eksi olur; $\\text{Var}(-\\hat{\\beta}_3) = (-1)^2\\text{Var}(\\hat{\\beta}_3) = +\\text{Var}(\\hat{\\beta}_3)$ olduğu için varyanslar daima toplanır.' }
            ],
            sonuc: 'Karekök alınarak $\\text{se}(\\hat{\\beta}_2 \\pm \\hat{\\beta}_3) = \\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) \\pm 2\\,\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}$ elde edilir.'
          }
        ],
        kutular: [
          {
            tip: 'cozum',
            baslik: 'Uygulama 1: deneyim ve kıdemin etkileri eşit mi?',
            metin: '<p>Model 1’de $\\hat{\\beta}_3 = 0{,}012$, $\\hat{\\beta}_4 = 0{,}006$, $\\text{Var}(\\hat{\\beta}_3) = 0{,}000016$, $\\text{Var}(\\hat{\\beta}_4) = 0{,}000025$ ve $\\text{Cov}(\\hat{\\beta}_3, \\hat{\\beta}_4) = 0{,}000008$ verilmiştir.</p>' +
              '<ol><li><strong>0. Aşama:</strong> $H_0: \\beta_3 = \\beta_4$ ($\\beta_3 - \\beta_4 = 0$), $H_1: \\beta_3 \\neq \\beta_4$.</li>' +
              '<li><strong>1. Aşama:</strong> $\\text{se}(\\hat{\\beta}_3 - \\hat{\\beta}_4) = \\sqrt{0{,}000016 + 0{,}000025 - 2(0{,}000008)} = \\sqrt{0{,}000025} = 0{,}005$. Buradan $t_{\\text{hes}} = \\frac{0{,}012 - 0{,}006}{0{,}005} = 1{,}20$.</li>' +
              '<li><strong>2–3. Aşama:</strong> $t_{\\text{tablo}} = \\pm 2$. $-2 < 1{,}20 < 2$ olduğu için $H_0$ reddedilemez: deneyim ve kıdemin ücrete etkileri arasında istatistiksel olarak anlamlı bir fark yoktur.</li></ol>'
          },
          {
            tip: 'cozum',
            baslik: 'Uygulama 2: Cobb–Douglas ölçeğe göre sabit getiri',
            metin: '<p>Model: $\\ln Q = 0{,}5 + 0{,}7\\,\\ln K + 0{,}4\\,\\ln L$, $\\text{se}(\\hat{\\beta}_2) = 0{,}10$, $\\text{se}(\\hat{\\beta}_3) = 0{,}15$, $\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3) = -0{,}005$ ($n$ büyük, $\\alpha=0{,}05$).</p>' +
              '<ol><li><strong>0. Aşama:</strong> $H_0: \\beta_2 + \\beta_3 = 1$, $H_1: \\beta_2 + \\beta_3 \\neq 1$.</li>' +
              '<li><strong>1. Aşama:</strong> $\\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3) = \\sqrt{(0{,}10)^2 + (0{,}15)^2 + 2(-0{,}005)} = \\sqrt{0{,}01 + 0{,}0225 - 0{,}01} = \\sqrt{0{,}0225} = 0{,}15$. Buradan $t_{\\text{hes}} = \\frac{0{,}7 + 0{,}4 - 1}{0{,}15} = \\frac{0{,}10}{0{,}15} = 0{,}67$.</li>' +
              '<li><strong>2–3. Aşama:</strong> $|0{,}67| < 2$ olduğundan $H_0$ reddedilemez: veri ölçeğe göre sabit getiriyle tutarlıdır.</li></ol>'
          }
        ],
        sikHata: true
      }
    ],
    alistirmalar: [
      {
        id: 'b06-a1',
        baslik: 'Tekil $t$ istatistiği ($H_0: \\beta_j = a$)',
        uret: function (rng, ilk) {
          var bhat = ilk ? 0.085 : rng.sec([0.072, 0.085, 0.115, 0.064]);
          var a = ilk ? 0.10 : rng.sec([0.10, 0.05, 0.08]);
          var se = ilk ? 0.007 : rng.sec([0.005, 0.007, 0.008, 0.010]);
          var tVal = (bhat - a) / se;
          return {
            problem: 'Bir ücret regresyonunda eğitimin getirisi $\\hat{\\beta}_2 = ' + String(bhat).replace('.', ',') + '$ ve $\\text{se}(\\hat{\\beta}_2) = ' + String(se).replace('.', ',') + '$ bulunmuştur. $H_0: \\beta_2 = ' + String(a).replace('.', ',') + '$ hipotezi için hesaplanan $t$ istatistiği ($t_{\\text{hes}}$) kaçtır? (2 ondalık basamakla)',
            etiket: 'Cevabınız ($t_{\\text{hes}}$):',
            birim: '',
            cevap: tVal,
            basamak: 2,
            adimlar: [
              '$t_{\\text{hes}} = \\dfrac{\\hat{\\beta}_2 - a}{\\text{se}(\\hat{\\beta}_2)} = \\dfrac{' + String(bhat).replace('.', ',') + ' - ' + String(a).replace('.', ',') + '}{' + String(se).replace('.', ',') + '} = ' + String(tVal.toFixed(2)).replace('.', ',') + '$.',
              '$|t_{\\text{hes}}| = ' + String(Math.abs(tVal).toFixed(2)).replace('.', ',') + '$ değeri parmak kuralı eşiği $2$ ile karşılaştırılır: ' + (Math.abs(tVal) > 2 ? '$> 2$ olduğundan $H_0$ reddedilir.' : '$\\le 2$ olduğundan $H_0$ reddedilemez.')
            ]
          };
        }
      },
      {
        id: 'b06-a2',
        baslik: 'Katsayı eşitliği testinde standart hata ve $t_{\\text{hes}}$',
        uret: function (rng, ilk) {
          var b3 = ilk ? 0.012 : rng.sec([0.012, 0.020, 0.018]);
          var b4 = ilk ? 0.006 : rng.sec([0.006, 0.008, 0.010]);
          var v3 = 0.000016, v4 = 0.000025, cov = 0.000008;
          var seDiff = Math.sqrt(v3 + v4 - 2 * cov);
          var tVal = (b3 - b4) / seDiff;
          return {
            problem: '$\\hat{\\beta}_3 = ' + String(b3).replace('.', ',') + '$, $\\hat{\\beta}_4 = ' + String(b4).replace('.', ',') + '$, $\\text{Var}(\\hat{\\beta}_3) = 0{,}000016$, $\\text{Var}(\\hat{\\beta}_4) = 0{,}000025$ ve $\\text{Cov}(\\hat{\\beta}_3, \\hat{\\beta}_4) = 0{,}000008$ verilmiştir. $H_0: \\beta_3 = \\beta_4$ testi için $t_{\\text{hes}}$ kaçtır?',
            etiket: 'Cevabınız ($t_{\\text{hes}}$):',
            birim: '',
            cevap: tVal,
            basamak: 2,
            adimlar: [
              '$\\text{se}(\\hat{\\beta}_3 - \\hat{\\beta}_4) = \\sqrt{0{,}000016 + 0{,}000025 - 2(0{,}000008)} = \\sqrt{0{,}000025} = 0{,}005$.',
              '$t_{\\text{hes}} = \\dfrac{' + String(b3).replace('.', ',') + ' - ' + String(b4).replace('.', ',') + '}{0{,}005} = ' + String(tVal.toFixed(2)).replace('.', ',') + '$.'
            ]
          };
        }
      }
    ],
    dogruYanlis: [
      {
        id: 'b06-dy1',
        onerme: '“Tahmin edilen katsayının standart sapması (standart hatası) ile bu katsayının güven aralığının genişliği arasında negatif ilişki vardır.” (2020–2021 Güz Final Sınavı, Soru 5b)',
        dogru: false,
        aciklama: 'Güven aralığı $\\hat{\\beta}_j \\pm t_{\\alpha/2; n-k} \\cdot \\text{se}(\\hat{\\beta}_j)$ olup aralığın toplam genişliği $2 \\cdot t_{\\alpha/2; n-k} \\cdot \\text{se}(\\hat{\\beta}_j)$’dir. Dolayısıyla standart hata arttıkça güven aralığı genişler (aralarında pozitif ilişki vardır).'
      }
    ],
    ozetDonus: 'Tekil katsayı, katsayı toplamı veya iki katsayının eşitliği gibi tek bir doğrusal kısıt içeren her iddiada $t_{\\text{hes}}$ hesaplanır ve $sd = n - k$ ile tablo eşiği (veya $p$-değeri ile $\\alpha$) karşılaştırılır. Hesaplanan $t$ ret bölgesine düştüğünde ($p < \\alpha$) örnekleme tesadüfü ihtimali $\\alpha$’dan küçük olduğundan $H_0$ reddedilir.'
  };
})(window);
