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
    etiketler: ['Var(β̂₂) & Var(β̂₁)', 'Cov(β̂₁, β̂₂)', 'TKT = AKT + KKT', 'R² & İlinti r', 'Simülasyon'],
    beceriler: [
      'sapmasız tahminciler arasında varyansı en küçük olanın neden en etkin olduğunu sözel ve grafiksel olarak açıklamak',
      '$\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum x_i^2}$, $\\text{Var}(\\hat{\\beta}_1) = \\frac{\\sum X_i^2}{n\\sum x_i^2}\\sigma^2$ ve $\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2) = -\\bar{X}\\,\\text{Var}(\\hat{\\beta}_2)$ formüllerini adım adım türetmek ve yorumlamak',
      '$\\hat{\\sigma}^2 = \\frac{\\sum \\hat{u}_i^2}{n-k}$ ile serbestlik derecesindeki ($n-k$ vs. $n-k-1$) gösterim farkını ayırt etmek',
      '$TKT = AKT + KKT$ ayrışımını ispatlamak, $R^2$, düzeltilmiş $\\bar{R}^2$ ve ilinti (korelasyon) katsayısı $r = \\pm\\sqrt{r^2}$ arasındaki ilişkiyi açıklamak'
    ],
    sikHata: {
      baslik: '“Yüksek $R^2$ her zaman iyi modeldir” veya “$n$ artınca $\\text{Var}(\\hat{\\beta}_2)$ artar” yanılgısı',
      metin: '<p>İki yaygın sınav tuzağı: (1) Gözlem sayısı $n$ ve $X$’teki değişkenlik $\\sum(X_i - \\bar{X})^2$ arttıkça $\\text{Var}(\\hat{\\beta}_2)$ <strong>yükselmez, azalır</strong> (2020–21 Vize Q4b!). (2) Ekonometride amaç $R^2$ maksimizasyonu değildir; modele tamamen ilgisiz bir değişken eklense bile $KKT$ düşeceğinden $R^2$ şişer. Ayrıca <strong>yüksek $R^2$ nedensellik göstermez</strong> ve bağımlı değişkeni farklı olan modellerin (örn. $Y$ ile $\\ln Y$) $R^2$ değerleri asla karşılaştırılmaz.</p>'
    },
    adimlar: [
      {
        baslik: 'Etkinlik, $\\hat{\\beta}_2$ ve $\\hat{\\beta}_1$’in varyansları, $\\text{Cov}(\\hat{\\beta}_1,\\hat{\\beta}_2)$ ve $\\hat{\\sigma}^2$ tahmini',
        icerik:
          '<p>Bir okçunun hedef tahtasına yaptığı atışları düşünelim. <strong>Sapmasızlık</strong>, atışların ortalamasının tam on ikide toplanmasıdır. Ancak iki okçunun ikisi de ortalamada tam merkezi vuruyorsa hangisi daha iyidir? Elbette atışları merkezin hemen etrafında dar bir alanda toplanan — yani <strong>varyansı en küçük olan</strong> okçu! Ekonometride de üç ayrı sapmasız tahminci düşünelim: $E(\\hat{\\beta}_1^*) = E(\\hat{\\beta}_1^{**}) = E(\\hat{\\beta}_1^{***}) = \\beta_1$. Eğer $\\text{Var}(\\hat{\\beta}_1^*) < \\text{Var}(\\hat{\\beta}_1^{**}) < \\text{Var}(\\hat{\\beta}_1^{***})$ ise $\\hat{\\beta}_1^*$ <strong><span class="k-ref" data-k="etkinlik">en etkin</span></strong> tahmincidir.</p>' +
          '<p>Gerçek hayattan basit bir sezgi: $\\text{Var}(\\text{Ücret}_{\\text{kamu}}) < \\text{Var}(\\text{Ücret}_{\\text{özel}})$ ise kamu sektörü ücreti özel sektöre kıyasla <em>daha öngörülebilir</em> (daha dar dalgalanan) bir dağılıma sahiptir; benzer şekilde varyansı küçük olan tahminci her yeni örneklemde gerçek parametreye daha yakın sonuç üretir.</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">SEKK Tahmincilerinin Varyansları, Standart Hataları ve Kovaryansı</span>$$\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum x_i^2}, \\qquad \\text{Var}(\\hat{\\beta}_1) = \\frac{\\sum X_i^2}{n \\sum x_i^2}\\sigma^2 = \\left(\\frac{1}{n} + \\frac{\\bar{X}^2}{\\sum x_i^2}\\right)\\sigma^2, \\qquad \\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2) = -\\bar{X}\\,\\text{Var}(\\hat{\\beta}_2)$$ $$\\hat{\\sigma}^2 = \\frac{\\sum_{i=1}^n \\hat{u}_i^2}{n - k} = \\frac{KKT}{n - k} \\quad \\left(KKT = \\sum y_i^2 - \\hat{\\beta}_2^2 \\sum x_i^2\\right), \\qquad \\text{se}(\\hat{\\beta}_2) = \\frac{\\hat{\\sigma}}{\\sqrt{\\sum x_i^2}}, \\qquad \\text{se}(\\hat{\\beta}_1) = \\sqrt{\\frac{\\sum X_i^2}{n\\sum x_i^2}}\\,\\hat{\\sigma}$$</div>' +
          '<p><strong>Formülü sözel okumak:</strong> $\\text{Var}(\\hat{\\beta}_2)$ ve $\\text{Var}(\\hat{\\beta}_1)$’in (dolayısıyla tahmin belirsizliğinin) küçülmesi için üç mekanizma çalışır:</p>' +
          '<ol>' +
            '<li><strong>Hata varyansı ($\\sigma^2$) küçülürse:</strong> Gözlemler regresyon doğrusuna daha sıkı yapışır; açıklanamayan gürültü azaldığı için eğimi daha keskin ölçeriz.</li>' +
            '<li><strong>$X$’in yayılımı $\\sum(X_i - \\bar{X})^2$ artarsa:</strong> Payda büyür. Düşünün: yalnızca 11 ve 12 yıl eğitim almış kişilere bakarak eğitimin etkisini görmek zordur; ama 5 yıldan 20 yıla kadar geniş eğitim aralığı varsa doğrunun eğimi çok daha net ortaya çıkar.</li>' +
            '<li><strong>Gözlem sayısı ($n$) artarsa:</strong> Paydadaki toplama her yeni gözlemde pozitif bir $(X_i - \\bar{X})^2$ terimi eklendiği için payda büyür, $\\text{Var}(\\hat{\\beta}_2)$ ve $\\text{Var}(\\hat{\\beta}_1)$ küçülür ve tahmin hassaslaşır.</li>' +
          '</ol>',
        turetimler: [
          {
            baslik: 'Adım adım türetim 1: Eğim Varyansı $\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum(X_i - \\bar{X})^2}$',
            adimlar: [
              { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum (X_i - \\bar{X}) Y_i}{\\sum (X_i - \\bar{X})^2} = \\beta_2 + \\frac{\\sum (X_i - \\bar{X}) u_i}{\\sum (X_i - \\bar{X})^2} = \\beta_2 + \\sum_{i=1}^n k_i u_i$$', gerekce: 'Bölüm 03’teki sapmasızlık açılımından alınır; burada $k_i = (X_i - \\bar{X}) / \\sum(X_i - \\bar{X})^2$ olup $X$’e koşullandığında sabit bir ağırlıktır.' },
              { islem: '$$\\text{Var}(\\hat{\\beta}_2 \\mid X) = \\text{Var}(\\beta_2) + \\text{Var}\\!\\left(\\sum_{i=1}^n k_i u_i \\;\\Big|\\; X\\right) = 0 + \\sum_{i=1}^n k_i^2 \\text{Var}(u_i \\mid X)$$', gerekce: '$\\beta_2$ anakütle sabiti olduğundan $\\text{Var}(\\beta_2)=0$; Bölüm 02’deki $\\text{Var}(aX)=a^2\\text{Var}(X)$ kuralıyla $k_i$ dışarı $k_i^2$ olarak çıkar; Varsayım 6 (otokorelasyon yok) sayesinde çapraz kovaryanslar sıfırlanır.' },
              { islem: '$$= \\sigma^2 \\sum_{i=1}^n k_i^2 = \\sigma^2 \\frac{\\sum (X_i - \\bar{X})^2}{\\left[\\sum (X_i - \\bar{X})^2\\right]^2}$$', gerekce: 'Varsayım 5 (sabit varyans: $\\text{Var}(u_i \\mid X) = \\sigma^2$) ile $\\sigma^2$ toplamın dışına alınır ve $k_i^2$ açık hâliyle yazılır.' }
            ],
            sonuc: 'Sadeleştirme sonucunda $\\text{Var}(\\hat{\\beta}_2) = \\dfrac{\\sigma^2}{\\sum(X_i - \\bar{X})^2}$ elde edilir. Gerçek $\\sigma^2$ bilinmediğinden yerine sapmasız tahmini $\\hat{\\sigma}^2 = \\frac{\\sum \\hat{u}_i^2}{n-k}$ konur ve karekök alınarak <strong>standart hata</strong> $\\text{se}(\\hat{\\beta}_2) = \\sqrt{\\widehat{\\text{Var}}(\\hat{\\beta}_2)}$ hesaplanır.'
          },
          {
            baslik: 'Adım adım türetim 2: Sabit Terim Varyansı $\\text{Var}(\\hat{\\beta}_1)$ ve $\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2)$',
            adimlar: [
              { islem: '$$\\hat{\\beta}_1 - \\beta_1 = \\bar{u} - (\\hat{\\beta}_2 - \\beta_2)\\bar{X} = \\sum_{i=1}^n \\left(\\frac{1}{n} - \\bar{X}k_i\\right)u_i$$', gerekce: 'Bölüm 03 İspat 2’deki $\\hat{\\beta}_1 = \\beta_1 - (\\hat{\\beta}_2 - \\beta_2)\\bar{X} + \\bar{u}$ eşitliği $u_i$ cinsinden yazılır.' },
              { islem: '$$\\text{Var}(\\hat{\\beta}_1 \\mid X) = \\sigma^2 \\sum_{i=1}^n \\left(\\frac{1}{n} - \\bar{X}k_i\\right)^2 = \\sigma^2 \\left(\\frac{1}{n} - \\frac{2\\bar{X}}{n}\\underbrace{\\sum k_i}_{0} + \\bar{X}^2 \\underbrace{\\sum k_i^2}_{1/\\sum x_i^2}\\right)$$', gerekce: 'Sabit varyans (V5) ve otokorelasyonsuzluk (V6) uygulanır; $\\sum k_i = 0$ olduğu için çapraz terim sıfırlanır!' },
              { islem: '$$\\text{Var}(\\hat{\\beta}_1) = \\left(\\frac{1}{n} + \\frac{\\bar{X}^2}{\\sum x_i^2}\\right)\\sigma^2 = \\frac{\\sum x_i^2 + n\\bar{X}^2}{n\\sum x_i^2}\\sigma^2 = \\frac{\\sum X_i^2}{n\\sum x_i^2}\\sigma^2$$', gerekce: 'Payda eşitlenip $\\sum(X_i - \\bar{X})^2 + n\\bar{X}^2 = \\sum X_i^2$ özdeşliği kullanıldığında ders kitabındaki kompakt biçim elde edilir!' },
              { islem: '$$\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2) = E\\big[(\\bar{u} - \\bar{X}(\\hat{\\beta}_2 - \\beta_2))(\\hat{\\beta}_2 - \\beta_2)\\big] = 0 - \\bar{X}\\,\\text{Var}(\\hat{\\beta}_2)$$', gerekce: '$\\text{Cov}(\\bar{u}, \\hat{\\beta}_2) = \\frac{\\sigma^2}{n}\\sum k_i = 0$ olduğu için ilk terim sıfırlanır ve geriye $-\\bar{X}\\,\\text{Var}(\\hat{\\beta}_2)$ kalır.' }
            ],
            sonuc: '$\\text{Var}(\\hat{\\beta}_1) = \\dfrac{\\sum X_i^2}{n\\sum x_i^2}\\sigma^2$ ve $\\text{Cov}(\\hat{\\beta}_1, \\hat{\\beta}_2) = -\\bar{X}\\,\\text{Var}(\\hat{\\beta}_2)$. <strong>Tahterevalli sezgisi:</strong> $\\bar{X} > 0$ ise kovaryans negatiftir; çünkü SEKK doğrusu $(\\bar{X}, \\bar{Y})$ noktasından geçmek zorundadır — eğim $\\hat{\\beta}_2$ olduğundan büyük tahmin edilirse doğru $(\\bar{X},\\bar{Y})$ etrafında döner ve dikey ekseni kestiği sabit terim $\\hat{\\beta}_1$ otomatik olarak aşağı iner!'
          }
        ],
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Sözel Sezgi — Neden $\\hat{\\sigma}^2$ Paydasında $n$ Değil de $n - k$ (Serbestlik Derecesi) Var?',
            metin: '<p>Elimizde $n$ adet bağımsız bilgi parçası (gözlem) vardır. Ancak kalıntıları ($\\hat{u}_i$) hesaplayabilmek için önce bu veriden $k$ adet parametre ($\\hat{\\beta}_1, \\dots, \\hat{\\beta}_k$) tahmin etmek zorundayız. Her tahmin edilen parametre veriden 1 “serbestlik” harcar (örneğin basit regresyonda $\\sum \\hat{u}_i = 0$ ve $\\sum \\hat{u}_i X_i = 0$ iki kısıt koyar; son iki kalıntı diğerlerinden otomatik belirlenir). Geriye kalan bağımsız bilgi sayısı <strong>$sd = n - k$</strong>’dır. Paydaya $n$ yazsaydık $\\hat{\\sigma}^2$ gerçek $\\sigma^2$’yi sistematik olarak olduğundan küçük (sapmalı) tahmin ederdi.</p>'
          },
          {
            tip: 'duzeltme',
            baslik: 'Gösterim Farkı: Serbestlik Derecesi $n - k$ mı, $n - k - 1$ mi?',
            metin: '<p>İki farklı ders kitabı geleneği aynı sayıyı farklı harflerle yazar: Gujarati gösteriminde model $Y_i = \\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki} + u_i$ şeklinde sabit terim dâhil toplam $k$ parametre içerir ve <span class="k-ref" data-k="serbestlik derecesi">serbestlik derecesi</span> <strong>$n - k$</strong> olur. Wooldridge gösteriminde sabit $\\beta_0$ ile başlayıp $k$ tane eğim değişkeni varsa toplam $k+1$ parametre vardır ve $sd = n - k - 1$ yazılır. <strong>Pratik kural:</strong> Harfe takılmayın; her zaman “gözlem sayısı eksi modeldeki toplam $\\beta$ sayısı” deyin (basit regresyonda daima $n - 2$).</p>'
          }
        ]
      },
      {
        baslik: 'Belirlilik katsayısı ($R^2$), $TKT = AKT + KKT$ ispatı, düzeltilmiş $\\bar{R}^2$ ve ilinti katsayısı ($r$)',
        icerik:
          '<p>Bir modeli tahmin ettikten sonra sorduğumuz en doğal soru şudur: <em>“Kurduğumuz model bağımlı değişkendeki ($Y_i$) iniş çıkışların yüzde kaçını açıklayabiliyor?”</em> Bu soruyu <span class="k-ref" data-k="belirlilik katsayısı">belirlilik katsayısı ($R^2$)</span> yanıtlar ($0 \\le R^2 \\le 1$). Örneğin $\\text{Ücret}_i = \\beta_1 + \\beta_2 \\text{Eğitim}_i + \\beta_3 \\text{Yaş}_i + u_i$ modelinde $R^2 = 0{,}90$ ise çalışanlar arasındaki ücret farklarının <strong>%90’ı</strong> eğitim ve yaşla açıklanıyor, kalan <strong>%10’u</strong> ise hata teriminde (açıklanamayan kısımda) kalıyor demektir.</p>' +
          '<p>Bunun matematiksel temeli çok zarif bir ayrışımdır: herhangi bir gözlemin ortalamadan toplam sapması $(Y_i - \\bar{Y})$, iki parçanın toplamıdır — <strong>modelin açıkladığı kısım</strong> $(\\hat{Y}_i - \\bar{Y})$ ve <strong>modelin açıklayamadığı kalıntı</strong> $\\hat{u}_i$. Karelerini alıp topladığımızda çapraz çarpım terimi normal denklemler sayesinde tam sıfırlanır:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Kareler Toplamları Ayrışımı, $R^2$ ve Düzeltilmiş $\\bar{R}^2$</span>$$\\underbrace{\\sum (Y_i - \\bar{Y})^2}_{TKT} = \\underbrace{\\sum (\\hat{Y}_i - \\bar{Y})^2}_{AKT} + \\underbrace{\\sum \\hat{u}_i^2}_{KKT}$$ $$R^2 = \\frac{AKT}{TKT} = 1 - \\frac{KKT}{TKT}, \\qquad \\bar{R}^2 = 1 - \\frac{KKT / (n - k)}{TKT / (n - 1)} = 1 - (1 - R^2)\\frac{n - 1}{n - k}$$</div>' +
          '<p><strong>$R^2$’nin tuzağı ve Düzeltilmiş $\\bar{R}^2$:</strong> Modele yeni bir bağımsız değişken (örneğin kişinin ayakkabı numarası!) eklediğinizde SEKK’in hareket alanı genişlediği için $KKT$ hiçbir zaman artmaz (genelde azalır); $TKT$ ise veriye bağlı sabit bir sayıdır. Dolayısıyla $R^2$ mekanik olarak <strong>daima yükselir veya sabit kalır</strong>. Bu yapay şişmeyi engellemek için her yeni değişkenin götürdüğü serbestlik derecesini cezalandıran <span class="k-ref" data-k="düzeltilmiş R2">düzeltilmiş $\\bar{R}^2$</span> kullanılır: eklenen değişken gerçekten yararlı değilse ($|t| < 1$), $\\bar{R}^2$ <strong>düşer</strong>!</p>',
        turetimler: [
          {
            baslik: 'Adım adım ispat: $TKT = AKT + KKT$ ayrışımı ve $R^2$’nin türetilmesi',
            adimlar: [
              { islem: '$$Y_i = \\hat{Y}_i + \\hat{u}_i \\implies \\frac{1}{n}\\sum Y_i = \\frac{1}{n}\\sum \\hat{Y}_i + \\frac{1}{n}\\underbrace{\\sum \\hat{u}_i}_{0} \\implies \\bar{Y} = \\bar{\\hat{Y}}$$', gerekce: 'Sabit terimli modelde $\\sum \\hat{u}_i = 0$ olduğu için tahminlerin ortalaması gerçek gözlemlerin ortalamasına eşittir.' },
              { islem: '$$Y_i - \\bar{Y} = (\\hat{Y}_i - \\bar{Y}) + \\hat{u}_i$$', gerekce: 'Her iki taraftan $\\bar{Y}$ çıkarılır: Toplam sapma = Açıklanan sapma + Açıklanamayan sapma.' },
              { islem: '$$\\sum (Y_i - \\bar{Y})^2 = \\sum (\\hat{Y}_i - \\bar{Y})^2 + \\sum \\hat{u}_i^2 + 2\\sum (\\hat{Y}_i - \\bar{Y}) \\hat{u}_i$$', gerekce: 'Her iki tarafın karesi alınıp tüm gözlemler üzerinden toplanır.' },
              { islem: '$$\\sum (\\hat{Y}_i - \\bar{Y}) \\hat{u}_i = \\hat{\\beta}_1 \\underbrace{\\sum \\hat{u}_i}_{0} + \\hat{\\beta}_2 \\underbrace{\\sum X_i \\hat{u}_i}_{0} - \\bar{Y} \\underbrace{\\sum \\hat{u}_i}_{0} = 0$$', gerekce: '$\\hat{Y}_i = \\hat{\\beta}_1 + \\hat{\\beta}_2 X_i$ yerine konduğunda, normal denklemler ($\\sum \\hat{u}_i = 0$ ve $\\sum X_i \\hat{u}_i = 0$) gereği çapraz çarpım terimi tam olarak sıfırlanır!' }
            ],
            sonuc: '$TKT = AKT + KKT$ ispatlanmıştır. İki tarafı $TKT$’ye bölersek $1 = \\frac{AKT}{TKT} + \\frac{KKT}{TKT} \\implies R^2 = \\frac{AKT}{TKT} = 1 - \\frac{KKT}{TKT}$ elde edilir.'
          },
          {
            baslik: '5 Gözlemli Tam Sayısal Uygulama: $(3,7), (2,5), (6,11), (4,5), (8,13)$',
            adimlar: [
              { islem: '$$\\bar{X} = \\frac{3+2+6+4+8}{5} = 4{,}6, \\qquad \\bar{Y} = \\frac{7+5+11+5+13}{5} = 8{,}2$$', gerekce: 'Beş gözlemin örneklem ortalamaları hesaplanır.' },
              { islem: '$$\\sum(X_i - \\bar{X})^2 = 23{,}2, \\qquad \\sum(X_i - \\bar{X})(Y_i - \\bar{Y}) = 34{,}4, \\qquad TKT = \\sum(Y_i - \\bar{Y})^2 = 52{,}8$$', gerekce: 'Ortalamadan sapmaların kareleri ve çarpımları toplanır.' },
              { islem: '$$\\hat{\\beta}_2 = \\frac{34{,}4}{23{,}2} \\approx 1{,}483, \\qquad \\hat{\\beta}_1 = 8{,}2 - 1{,}483(4{,}6) \\approx 1{,}379$$', gerekce: 'SEKK eğim ve sabit terim tahminleri bulunur (Bölüm 02 simülasyonundaki tam optimum değerler!).' },
              { islem: '$$KKT = \\sum \\hat{u}_i^2 \\approx 1{,}793, \\qquad AKT = TKT - KKT \\approx 51{,}007$$', gerekce: 'Her gözlem için $\\hat{Y}_i$ ve $\\hat{u}_i = Y_i - \\hat{Y}_i$ hesaplanıp kareleri toplanır.' }
            ],
            sonuc: '$R^2 = 1 - \\frac{1{,}793}{52{,}8} \\approx 0{,}966$ (%96,6). Düzeltilmiş $\\bar{R}^2 = 1 - (1 - 0{,}966)\\frac{5-1}{5-2} \\approx 0{,}955$.'
          }
        ],
        kutular: [
          {
            tip: 'ek',
            baslik: '<span class="k-ref" data-k="ilinti katsayısı">İlinti (Korelasyon) Katsayısı ($r$)</span> ve Belirlilik Katsayısı ($r^2$) İlişkisi',
            metin: '<p>İki değişkenli basit regresyonda $R^2$ (sıklıkla küçük harfle $r^2$ yazılır) ile yakından ilişkili fakat kavramsal olarak farklı büyüklük <strong>örneklem ilinti (korelasyon) katsayısı $r$</strong>’dir:</p>' +
              '<div class="formul-kutu">$$r = \\pm\\sqrt{r^2} = \\frac{\\sum x_i y_i}{\\sqrt{\\sum x_i^2 \\sum y_i^2}}, \\qquad -1 \\le r \\le +1$$</div>' +
              '<ul><li><strong>İşaret:</strong> $r$’nin işareti daima eğim katsayısı $\\hat{\\beta}_2$ ile aynıdır ($\\hat{\\beta}_2 > 0 \\implies r > 0$).</li>' +
              '<li><strong>Bakışımlılık (Simetri):</strong> $r_{XY} = r_{YX}$; bağımlı ve bağımsız değişken ayrımı yoktur.</li>' +
              '<li><strong>Ölçekten ve orijinden bağımsızlık:</strong> $X$ veya $Y$ bir sabit sayı ile çarpılır ya da toplanırsa $r$ değişmez.</li>' +
              '<li><strong>Kritik uyarı:</strong> $r$ yalnızca <em>doğrusal</em> ilişkinin gücünü ölçer ve nedensellik göstermez. İki değişken arasında $r = 0$ olması onların bağımsız olduğu anlamına gelmez (örneğin simetrik $Y = X^2$ parabolünde kesin bir ilişki olmasına rağmen $r = 0$ çıkabilir!).</li></ul>'
          }
        ],
        simulasyon: 'sim-varyans-r2'
      }
    ],
    alistirmalar: [
      {
        id: 'b04-a1',
        baslik: 'Sayısal Alıştırma 1 — $\\widehat{\\text{Var}}(\\hat{\\beta}_2)$ Hesabı (2020–21 Vize Q1b Tipi)',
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
        baslik: 'Sayısal Alıştırma 2 — $R^2$ ve Düzeltilmiş $\\bar{R}^2$ Hesabı',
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
        aciklama: '<strong>Yanlış.</strong> $\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum(X_i - \\bar{X})^2}$ formülünde $X$’teki değişkenlik ve gözlem sayısı ($n$) <strong>paydada</strong> yer alır. Dolayısıyla $X$ değişkenliği ve $n$ arttıkça payda büyür ve $\\text{Var}(\\hat{\\beta}_2)$ <strong>azalır</strong> (tahmin daha etkin hâle gelir).'
      },
      {
        id: 'b04-dy2',
        onerme: '“Bir regresyon modelinde açıklayan değişken sayısı arttıkça, kalıntı kareleri toplamı artarken, belirlilik katsayısı azalmaktadır.” (2020–2021 Güz Final Sınavı, Soru 5a)',
        dogru: false,
        aciklama: '<strong>Yanlış — tam tersi!</strong> Modele yeni açıklayan değişken eklendikçe SEKK daha esnek bir uyum sağladığından $KKT = \\sum \\hat{u}_i^2$ <strong>azalır</strong> (veya en kötü ihtimalle sabit kalır); $TKT$ değişmediği için $R^2 = 1 - KKT/TKT$ <strong>artar</strong> (veya sabit kalır). Azalabilen büyüklük $R^2$ değil, düzeltilmiş $\\bar{R}^2$’dir.'
      }
    ],
    ozetDonus: 'İki tahminci de sapmasızsa varyansı en küçük (en dar yayılımlı) olan en etkindir. $\\text{Var}(\\hat{\\beta}_1)$ ve $\\text{Var}(\\hat{\\beta}_2)$ hata varyansıyla doğru, $X$ yayılımı ve $n$ ile ters orantılıdır. Modele ilgisiz bir değişken eklendiğinde bile $KKT$ düşeceğinden $R^2$ yapay olarak artar; bu yüzden farklı değişken sayılı modeller $R^2$ ile değil düzeltilmiş $\\bar{R}^2$ ile karşılaştırılır.'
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
    etiketler: ['4 Temel Kalıp', 'Üstel & Ters Model', 'Esneklik Türetimleri', 'Polinom & Cobb–Douglas', 'Simülasyon'],
    beceriler: [
      'mutlak ($dY$), oransal ($dY/Y$) ve yüzdesel ($100\\cdot dY/Y$) değişim ayrımını yapmak; Log–Lin modelde yaklaşık ($100\\beta_2$) ve kesin ($100(e^{\\beta_2}-1)$) yüzde değişimi ayırt etmek',
      '4 temel fonksiyon kalıbında (Lin-Lin, Log-Lin, Lin-Log, Log-Log) ve ters (reciprocal) modelde ($1/X$) eğimi ($dY/dX$), katsayı yorumunu ve esnekliği ($\\varepsilon_{YX}$) türeterek çıkarmak',
      'üstel regresyon modelini ($Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i}$) ve Cobb–Douglas üretim fonksiyonunu logaritma alarak doğrusallaştırmak, sabit esnekliği ve ölçeğe göre getiriyi ($\\beta_2 + \\beta_3$) kanıtlamak',
      'polinom modellerde ($\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Yaş} + \\beta_3 \\text{Yaş}^2$) marjinal etkiyi ve dönüm noktasını ($-\\beta_2/(2\\beta_3)$) türetmek'
    ],
    sikHata: {
      baslik: 'Log–Lin modelde $\\beta_2$’yi 100 ile çarpmayı unutmak veya Log–Log ile karıştırmak',
      metin: '<p>$\\ln Y = \\beta_1 + \\beta_2 X$ (Log–Lin) modelinde $X$ 1 birim arttığında $Y$ yaklaşık <strong>$\\%(100 \\cdot \\beta_2)$</strong> değişir (örn. $\\beta_2 = 0{,}085 \\implies \\%8{,}5$). Oysa $\\ln Y = \\beta_1 + \\beta_2 \\ln X$ (Log–Log) modelinde 100 ile çarpılmaz: $X$ %1 artınca $Y$ doğrudan <strong>$\\%\\beta_2$</strong> değişir! Pratik kural: <em>Logaritma hangi taraftaysa o taraf “yüzde”, logaritmasız taraf ise “birim” olarak okunur.</em></p>'
    },
    adimlar: [
      {
        baslik: 'Dört temel fonksiyon kalıbı: sözel mantık, karşılaştırma matrisi ve örnekler',
        icerik:
          '<p>İktisadi değişkenleri her zaman düz (doğrusal) hâliyle modele koymayız. Örneğin 1 yıl ek eğitimin bir işçinin maaşını “sabit 2.000 TL” artırdığını söylemek yerine “maaşını yaklaşık <strong>%8</strong> artırdığını” söylemek iktisadi olarak çok daha anlamlıdır; çünkü hem enflasyondan etkilenmez hem de para biriminden (TL, dolar, avro) bağımsızdır. İşte bu yüzden doğal logaritma ($\\ln$) kullanırız.</p>' +
          '<p>Kalıpları ezberlemek yerine şu üç değişim türünü bilmeniz yeterlidir: <strong>mutlak değişim</strong> ($dY$), <strong>oransal değişim</strong> ($dY/Y = d(\\ln Y)$) ve <strong>yüzdesel değişim</strong> ($100 \\cdot dY/Y$). <span class="k-ref" data-k="esneklik">Esneklik</span> ise her modelde aynı evrensel formülle hesaplanır: $\\varepsilon_{YX} = \\frac{dY/Y}{dX/X} = \\frac{dY}{dX} \\cdot \\frac{X}{Y}$.</p>' +
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Model Kalıbı</th><th>Denklem</th><th>Eğim ($\\frac{dY}{dX}$)</th><th>$\\beta_2$ Yorumu</th><th>Esneklik ($\\varepsilon_{YX}$)</th></tr></thead><tbody>' +
          '<tr><td><strong>Lin–Lin</strong> (Doğrusal)</td><td>$Y = \\beta_1 + \\beta_2 X$</td><td>$\\beta_2$ (sabit)</td><td>$X$ 1 birim $\\uparrow \\implies Y$ $\\beta_2$ birim değişir</td><td>$\\beta_2 \\cdot \\frac{X}{Y}$ (değişken)</td></tr>' +
          '<tr><td><strong>Log–Lin</strong> (<span class="k-ref" data-k="yarı-logaritmik model">Büyüme</span>)</td><td>$\\ln Y = \\beta_1 + \\beta_2 X$</td><td>$\\beta_2 \\cdot Y$</td><td>$X$ 1 birim $\\uparrow \\implies Y$ %$(100\\beta_2)$ değişir</td><td>$\\beta_2 \\cdot X$</td></tr>' +
          '<tr><td><strong>Lin–Log</strong> (Yarı-Log)</td><td>$Y = \\beta_1 + \\beta_2 \\ln X$</td><td>$\\frac{\\beta_2}{X}$</td><td>$X$ %1 $\\uparrow \\implies Y$ $\\frac{\\beta_2}{100}$ birim değişir</td><td>$\\frac{\\beta_2}{Y}$</td></tr>' +
          '<tr><td><strong>Log–Log</strong> (Çift-Log)</td><td>$\\ln Y = \\beta_1 + \\beta_2 \\ln X$</td><td>$\\beta_2 \\cdot \\frac{Y}{X}$</td><td>$X$ %1 $\\uparrow \\implies Y$ %$\\beta_2$ değişir</td><td>$\\beta_2$ (<strong>sabit!</strong>)</td></tr>' +
          '<tr><td><strong><span class="k-ref" data-k="ters model">Ters (Reciprocal)</span></strong></td><td>$Y = \\beta_1 + \\beta_2 \\frac{1}{X}$</td><td>$-\\frac{\\beta_2}{X^2}$</td><td>$X \\to \\infty$ iken $Y \\to \\beta_1$ asimptotuna yaklaşır</td><td>$-\\frac{\\beta_2}{X Y}$</td></tr>' +
          '</tbody></table></div>',
        turetimler: [
          {
            baslik: 'Adım adım türetim: 4 Temel Kalıp ve Ters Modelde Eğim & Esneklik Formülleri',
            adimlar: [
              { islem: '$$\\textbf{1) Lin–Lin: } Y = \\beta_1 + \\beta_2 X \\implies \\frac{dY}{dX} = \\beta_2, \\quad \\varepsilon_{YX} = \\frac{dY}{dX}\\frac{X}{Y} = \\beta_2 \\frac{X}{Y}$$', gerekce: 'Eğim sabittir; ancak esneklik her $(X,Y)$ noktasında değişir (uygulamada ortalama noktasında $\\beta_2 \\frac{\\bar{X}}{\\bar{Y}}$ hesaplanır).' },
              { islem: '$$\\textbf{2) Log–Lin: } \\ln Y = \\beta_1 + \\beta_2 X \\implies \\frac{1}{Y}\\frac{dY}{dX} = \\beta_2 \\implies \\frac{dY}{dX} = \\beta_2 Y$$', gerekce: 'Logaritma türevi $\\frac{d(\\ln Y)}{dX} = \\frac{1}{Y}\\frac{dY}{dX}$ kullanılır. İki taraf $100$ ile çarpılırsa $100\\frac{dY}{Y} = (100\\beta_2)dX$ (yüzde değişim). Esneklik: $\\varepsilon_{YX} = (\\beta_2 Y)\\frac{X}{Y} = \\beta_2 X$.' },
              { islem: '$$\\textbf{3) Lin–Log: } Y = \\beta_1 + \\beta_2 \\ln X \\implies \\frac{dY}{dX} = \\frac{\\beta_2}{X}$$', gerekce: '$dY = \\beta_2 \\frac{dX}{X} = \\frac{\\beta_2}{100}\\left(100\\frac{dX}{X}\\right)$ yazıldığı için $X$ %1 artınca $Y$ mutlak $\\frac{\\beta_2}{100}$ birim değişir. Esneklik: $\\varepsilon_{YX} = \\frac{\\beta_2}{X}\\cdot\\frac{X}{Y} = \\frac{\\beta_2}{Y}$.' },
              { islem: '$$\\textbf{4) Log–Log: } \\ln Y = \\beta_1 + \\beta_2 \\ln X \\implies \\frac{dY}{Y} = \\beta_2 \\frac{dX}{X} \\implies \\frac{dY}{dX} = \\beta_2 \\frac{Y}{X}$$', gerekce: 'Esneklik doğrudan $\\varepsilon_{YX} = \\left(\\beta_2 \\frac{Y}{X}\\right)\\frac{X}{Y} = \\beta_2$ çıkar; yani eğim her noktada değişirken <strong>esneklik tüm eğri boyunca sabittir</strong>!' },
              { islem: '$$\\textbf{5) Ters Model: } Y = \\beta_1 + \\beta_2 X^{-1} \\implies \\frac{dY}{dX} = -\\frac{\\beta_2}{X^2}, \\quad \\varepsilon_{YX} = -\\frac{\\beta_2}{X^2}\\cdot\\frac{X}{Y} = -\\frac{\\beta_2}{XY}$$', gerekce: 'Ters model parametrelerde doğrusal olduğundan SEKK ile tahmin edilir. $X \\to \\infty$ iken $\\frac{\\beta_2}{X} \\to 0$ ve $Y \\to \\beta_1$ olur (örneğin <strong>Phillips Eğrisi</strong>: işsizlik $X$ arttıkça ücret enflasyonu $Y$, $\\beta_1$ tabanına asimptotik yaklaşır!).' }
            ],
            sonuc: 'Beş kalıbın hiçbirini ezberlemenize gerek yoktur: yalnızca $d(\\ln Z) = dZ/Z$ ve $d(X^{-1})/dX = -X^{-2}$ kurallarını bilmek tüm tabloyu 30 saniyede üretir.'
          }
        ],
        kutular: [
          {
            tip: 'sezgi',
            baslik: '4 Somut İktisat Örneği (Ücret, Engel Eğrisi ve Talep)',
            metin: '<ul>' +
              '<li><strong>Lin–Lin (Ücret):</strong> $\\text{Ücret} = 10.000 + 1.500\\,\\text{Eğitim}$ ($\\bar{X}=10,\\;\\bar{Y}=25.000$). Eğitim $+1$ yıl $\\implies$ ücret $+1.500$ TL; ortalama esneklik $\\varepsilon = 1.500 \\times \\frac{10}{25.000} = 0{,}6$.</li>' +
              '<li><strong>Log–Lin (Mincer Ücret):</strong> $\\ln(\\text{Ücret}) = 9{,}33 + 0{,}08\\,\\text{Eğitim}$. Eğitim $+1$ yıl $\\implies$ ücret ortalama <strong>%8</strong> artar ($100 \\times 0{,}08$).</li>' +
              '<li><strong>Lin–Log (Engel Eğrisi):</strong> $\\text{Gıda} = -13.160 + 2.000\\,\\ln(\\text{Harcama})$ ($\\bar{Y}=8.000$). Toplam harcama <strong>%1</strong> artınca gıda harcaması $2.000/100 = 20$ TL artar; esneklik $\\varepsilon = 2.000/8.000 = 0{,}25 < 1$ (zorunlu mal!).</li>' +
              '<li><strong>Log–Log (Talep):</strong> $\\ln(\\text{Miktar}) = 11{,}60 - 1{,}2\\,\\ln(\\text{Fiyat})$. Fiyat %1 artınca talep %1,2 azalır; fiyat esnekliği sabit $-1{,}2$ (esnek talep).</li>' +
              '</ul>'
          },
          {
            tip: 'ek',
            baslik: 'İnce Ayrıntı: Log–Lin Modelde Yaklaşık ($100\\beta_2$) vs. Kesin ($100(e^{\\beta_2}-1)$) Yüzde Değişim',
            metin: '<p>$\\ln Y = \\beta_1 + \\beta_2 X$ modelinde $X$ bir birim arttığında ($\\Delta X = 1$), $\\ln(Y_{\\text{yeni}}/Y_{\\text{eski}}) = \\beta_2 \\implies Y_{\\text{yeni}}/Y_{\\text{eski}} = e^{\\beta_2}$ olur. Dolayısıyla <strong>kesin yüzde değişim</strong> $\\%100(e^{\\beta_2} - 1)$’dir. Küçük katsayılarda ($|\\beta_2| \\le 0{,}10$) $100\\beta_2$ yaklaşımı neredeyse birebir doğrudur ($e^{0{,}08}-1 = 0{,}0833 \\approx 0{,}08$); ancak büyük katsayılarda (özellikle kukla değişkenlerde veya $\\hat{\\beta}_2 = 0{,}60$ gibi değerlerde!) kesin yüzde değişim $100(e^{0{,}60}-1) \\approx \\%82{,}2$ ile yaklaşık %60 arasında ciddi fark oluşur.</p>'
          },
          {
            tip: 'cozum',
            baslik: 'Çıkmış Sınav Örneği: Karma Log–Log & Log–Lin Modeli (2020–2021 Final, Soru 2)',
            metin: '<p>Model: $\\ln(\\text{Tüketim}_i) = 0{,}3 + 0{,}2\\,\\ln(\\text{Gelir}_i) + 0{,}6\\,\\text{Servet}_i$</p><ul><li><strong>$\\ln(\\text{Gelir})$ katsayısı ($0{,}2$):</strong> Log–Log ilişkidir. Servet sabitken (<em>ceteris paribus</em>) gelir <strong>%1</strong> arttığında tüketim ortalama <strong>%0,2</strong> artar (tüketimin gelir esnekliği $0{,}2$’dir).</li><li><strong>Servet katsayısı ($0{,}6$):</strong> Log–Lin ilişkidir. Gelir sabitken servet <strong>1 birim</strong> arttığında tüketim yaklaşık $100 \\times 0{,}6 = $ <strong>%60</strong> (kesin formülle $100(e^{0{,}6}-1) \\approx \\%82{,}2$) artar.</li></ul>'
          }
        ],
        simulasyon: 'sim-fonksiyon'
      },
      {
        baslik: 'Üstel model, Cobb–Douglas üretim fonksiyonu ve polinom modeller (Yaş–Ücret)',
        icerik:
          '<p>İktisat kuramındaki birçok ilişki başlangıçta çarpımsal/üstel biçimdedir ve parametrelerde doğrusal görünmez. En temel örnek <strong>Üstel Regresyon Modeli</strong> ($Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i}$) ve onun iki girdili genellemesi olan <strong><span class="k-ref" data-k="Cobb-Douglas">Cobb–Douglas Üretim Fonksiyonu</span></strong>dur ($Q_i = A K_i^{\\beta_2} L_i^{\\beta_3} e^{u_i}$). Her iki tarafın doğal logaritması ($\\ln$) alındığında bu modeller <em>tamamen parametrelerde doğrusal bir çift-log (Log–Log) modele</em> dönüşür ve SEKK ile tahmin edilebilir:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Üstel Regresyon Modeli (2021–22 Vize Q3) ve Cobb–Douglas Doğrusallaştırması</span>$$Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i} \\;\\xrightarrow{\\;\\ln\\;}\\; \\ln Y_i = \\alpha + \\beta_2 \\ln X_i + u_i \\quad (\\alpha = \\ln \\beta_1, \\; \\varepsilon_{YX} = \\beta_2)$$ $$Q_i = A K_i^{\\beta_2} L_i^{\\beta_3} e^{u_i} \\;\\xrightarrow{\\;\\ln\\;}\\; \\ln Q_i = \\beta_1 + \\beta_2 \\ln K_i + \\beta_3 \\ln L_i + u_i \\quad (\\beta_1 = \\ln A)$$</div>' +
          '<p>Cobb–Douglas modelinde $\\beta_2$ üretimin sermayeye ($K$) göre esnekliği, $\\beta_3$ üretimin emeğe ($L$) göre esnekliğidir. <strong>Ölçeğe göre getiri</strong> $\\beta_2 + \\beta_3$ toplamıyla ölçülür: tüm girdiler (hem $K$ hem $L$) %1 artırıldığında çıktı %$(\\beta_2 + \\beta_3)$ artar. Dolayısıyla $\\beta_2 + \\beta_3 = 1$ ise <strong>sabit</strong>, $>1$ ise <strong>artan</strong>, $<1$ ise <strong>azalan</strong> getiri vardır.</p>' +
          '<p><strong><span class="k-ref" data-k="polinom model">Polinom Modeller</span> (Yaş–Ücret):</strong> Gerçek iktisadi ilişkiler çoğu zaman sabit eğimli değildir. Örneğin yaş ilerledikçe deneyim biriktiği için ücretler önce hızla artar; ancak orta yaşlardan sonra bu artış yavaşlar ve emekliliğe yaklaştıkça ücret düzleşebilir ya da düşebilir. Benzer şekilde firmaların toplam maliyet eğrileri de $U$ veya $S$ biçimlidir. Polinom modeller, parametrelerde doğrusallığı bozmadan bu eğrisel ilişkileri yakalar:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Karesel Yaş–Ücret Modeli (2020–21 Vize Q3)</span>$$\\text{Ücret}_i = \\beta_1 + \\beta_2 \\text{Yaş}_i + \\beta_3 \\text{Yaş}_i^2 + u_i \\implies \\frac{\\partial \\text{Ücret}}{\\partial \\text{Yaş}} = \\beta_2 + 2\\beta_3 \\text{Yaş}, \\qquad \\text{Yaş}^* = -\\frac{\\beta_2}{2\\beta_3}$$</div>' +
          '<p><strong>Sözel okuma:</strong> $\\beta_2 > 0$ ve $\\beta_3 < 0$ olduğunda yaşın ücrete marjinal etkisi sabit değildir; her yaşta farklıdır. Genç yaşlarda marjinal etki pozitiftir ama yaş büyüdükçe $2\\beta_3\\text{Yaş}$ negatif terimi ağırlaşır; $\\text{Yaş}^* = -\\beta_2/(2\\beta_3)$ noktasında ücret zirve yapar, sonrasında düşüşe geçer. Üçüncü derece modelde ($\\beta_4\\text{Yaş}^3$) ise marjinal etki $\\beta_2 + 2\\beta_3\\text{Yaş} + 3\\beta_4\\text{Yaş}^2$ olur.</p>',
        turetimler: [
          {
            baslik: 'Adım adım ispat: Üstel Modelde Doğrusallaştırma ve Sabit Esneklik ($\\varepsilon_{YX} = \\beta_2$)',
            adimlar: [
              { islem: '$$Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i} \\implies \\ln Y_i = \\ln(\\beta_1 X_i^{\\beta_2} e^{u_i}) = \\underbrace{\\ln \\beta_1}_{\\alpha} + \\beta_2 \\ln X_i + u_i$$', gerekce: 'Logaritmanın çarpım ($\\ln(ab)=\\ln a + \\ln b$), üs ($\\ln(a^b)=b\\ln a$) ve $\\ln(e^u)=u$ kurallarıyla model parametrelerde doğrusal hâle gelir ve SEKK uygulanabilir! (Dikkat: Hata terimi çarpımsal $e^{u_i}$ yerine toplamsal $+u_i$ olsaydı logaritma alınarak doğrusallaştırılamazdı!)' },
              { islem: '$$\\frac{dY}{dX} = \\beta_1 \\cdot \\beta_2 X^{\\beta_2 - 1} e^u = \\beta_2 \\frac{\\beta_1 X^{\\beta_2} e^u}{X} = \\beta_2 \\frac{Y}{X}$$', gerekce: 'Üstel fonksiyonun doğrudan $X$’e göre türevi alınarak eğim hesaplanır.' },
              { islem: '$$\\varepsilon_{YX} = \\frac{dY}{dX} \\cdot \\frac{X}{Y} = \\left(\\beta_2 \\frac{Y}{X}\\right) \\cdot \\frac{X}{Y} = \\beta_2$$', gerekce: '$Y$ ve $X$ sadeleşir; üstel (çift-log) modelde esneklik tüm noktalar için sabit ve $\\beta_2$’ye eşittir!' }
            ],
            sonuc: 'Üstel model ($Y_i = \\beta_1 X_i^{\\beta_2} e^{u_i}$) logaritmayla doğrusallaştırıldığında doğrudan Log–Log modele dönüşür ve $\\beta_2$ sabit esnekliği verir.'
          },
          {
            baslik: 'Adım adım türetim: Cobb–Douglas Doğrusallaştırma ve Karesel Dönüm Noktası',
            adimlar: [
              { islem: '$$Q_i = A \\cdot K_i^{\\beta_2} \\cdot L_i^{\\beta_3} \\cdot e^{u_i} \\implies \\ln Q_i = \\underbrace{\\ln A}_{\\beta_1} + \\beta_2 \\ln K_i + \\beta_3 \\ln L_i + u_i$$', gerekce: 'Çarpımsal Cobb–Douglas modelinin iki tarafının doğal logaritması alınır; parametreler doğrusallaşır.' },
              { islem: '$$\\frac{\\partial \\text{Ücret}}{\\partial \\text{Yaş}} = \\beta_2 + 2\\beta_3 \\text{Yaş} = 0 \\implies \\text{Yaş}^* = -\\frac{\\beta_2}{2\\beta_3}$$', gerekce: 'Karesel modelde marjinal etki sıfıra eşitlenerek maksimum/minimum dönüm noktası bulunur ($\\beta_3 < 0$ ise ikinci türev $2\\beta_3 < 0$ olduğundan maksimumdur!).' }
            ],
            sonuc: 'Cobb–Douglas modeli logaritma ile doğrusallaştırılır; karesel polinom modelde zirve noktası daima $-\\beta_2/(2\\beta_3)$’tür.'
          }
        ]
      }
    ],
    alistirmalar: [
      {
        id: 'b05-a1',
        baslik: 'Sayısal Alıştırma 1 — Karesel Modelde Marjinal Etki ve Dönüm Noktası',
        uret: function (rng, ilk) {
          var b2 = ilk ? 1200 : rng.sec([800, 1000, 1200, 1600]);
          var b3 = ilk ? -12 : rng.sec([-10, -12, -16, -20]);
          var yasStar = -b2 / (2 * b3);
          return {
            problem: 'Tahmin edilen ücret modeli $\\widehat{\\text{Ücret}} = 5000 + ' + b2 + '\\,\\text{Yaş} - ' + Math.abs(b3) + '\\,\\text{Yaş}^2$ şeklindedir. Ücretin en yüksek düzeye ulaştığı <strong>dönüm noktası yaşı ($\\text{Yaş}^*$)</strong> kaçtır?',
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
        baslik: 'Sayısal Alıştırma 2 — Log–Lin Modelde Yüzdesel Yorum',
        uret: function (rng, ilk) {
          var b2 = ilk ? 0.085 : rng.sec([0.045, 0.065, 0.085, 0.115, 0.072]);
          var yuzde = Number((b2 * 100).toFixed(2));
          return {
            problem: '$\\ln(\\widehat{\\text{Ücret}}_i) = 1{,}25 + ' + String(b2).replace('.', ',') + '\\,\\text{Eğitim}_i$ modelinde eğitim <strong>1 yıl</strong> arttığında ücret yaklaşık <strong>yüzde kaç</strong> artar?',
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
          { metin: '$Y$ mutlak olarak $0{,}40$ birim artar.', dogru: true, geri: 'Doğru! Lin–Log modelde $X$ %1 arttığında $Y$ mutlak olarak $\\beta_2 / 100 = 40 / 100 = 0{,}40$ birim değişir.' },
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
    etiketler: ['t Testi (4 Aşama)', 'Tip I/II & p-Değeri', 'Güven Aralığı', 'se(β̂₂±β̂₃) İspatı', 'Simülasyon'],
    beceriler: [
      'hipotez testinin mantığını ($H_0$ masumiyet karinesi, Tip I ($\\alpha$) ve Tip II ($\\beta$) hataları, $p$-değeri kuralı ve neden “$H_0$ reddedilemez” dendiğini) sözel olarak açıklamak',
      'tekil katsayı sınamasını ($H_0: \\beta_j = a$ ve anlamlılık testi $a=0$) 4 aşamalı akademik düzende yürütmek ve $t$-istatistiğinden tersine standart hata ($\\text{se} = \\hat{\\beta}_j / t_{\\text{hes}}$) bulmak',
      'çift yönlü ($\\pm t_{\\alpha/2; n-k} \\approx \\pm 2$) ve tek yönlü ($\\pm 1{,}645$) kritik değer ayrımını uygulamak',
      'katsayı toplamı ($H_0: \\beta_2 + \\beta_3 = 1$, $+2\\text{Cov}$) ile iki katsayının eşitliği ($H_0: \\beta_2 = \\beta_3$, $-2\\text{Cov}$) standart hata formüllerini türetmek ve uygulamak',
      'güven aralığını yorumlamak ve standart hata ile aralık genişliği arasındaki pozitif ilişkiyi açıklamak'
    ],
    sikHata: {
      baslik: '$\\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3)$ ile $\\text{se}(\\hat{\\beta}_2 - \\hat{\\beta}_3)$ formüllerinde kovaryans işaretini karıştırmak',
      metin: '<p>İki katsayının <strong>toplamında</strong> (örn. Cobb–Douglas ölçeğe göre sabit getiri $\\beta_2 + \\beta_3 = 1$) kovaryans <strong>artı</strong> gelir: $\\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) \\mathbf{+ 2\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}}$. İki katsayının <strong>farkında/eşitliğinde</strong> ($\\beta_2 - \\beta_3 = 0$) ise <strong>eksi</strong> gelir: $\\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) \\mathbf{- 2\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}}$.</p>'
    },
    adimlar: [
      {
        baslik: 'Hipotez testinin sözel mantığı, $t$ testinin 4 aşaması ve güven aralığı',
        icerik:
          '<p>Örneklemimizden $\\hat{\\beta}_2 = 0{,}085$ bulduk. Peki anakütledeki gerçek $\\beta_2$ aslında $0$ olsaydı, sadece örnekleme şansıyla $0{,}085$ bulma ihtimalimiz nedir? <strong>Hipotez testi</strong> tıpkı bir mahkeme duruşması gibi çalışır: <strong>Sıfır hipotezi ($H_0$)</strong> sanığın “masumiyet karinesi”dir (aksi güçlü delille kanıtlanana dek doğru varsayılır). Elimizdeki veri (yani $t_{\\text{hes}}$) bu varsayımla bağdaşmayacak kadar uçta kalıyorsa $H_0$’ı <strong>reddederiz</strong>. Yeterli delil yoksa $H_0$’ın kesin doğru olduğunu kanıtlamış olmayız; bu yüzden istatistikte “$H_0$ kabul edildi” değil, <strong>“$H_0$ reddedilemez”</strong> deriz!</p>' +
          '<p>Peki $t_{\\text{hes}} = \\frac{\\hat{\\beta}_j - a}{\\text{se}(\\hat{\\beta}_j)}$ neyi ölçer? Pay, tahminimle iddia ettiğim $a$ değeri arasındaki <strong>mesafedir</strong>; payda ise tahminimin tipik <strong>belirsizliğidir (standart hatası)</strong>. Yani $t_{\\text{hes}}$, basitçe <em>“Tahminim, $H_0$ iddiasından kaç standart hata uzakta?”</em> sorusunun yanıtıdır. Eğer $2$ standart hatadan daha uzaktaysa ($|t_{\\text{hes}}| > 2$), bu farkın tesadüf olma olasılığı %5’ten küçüktür!</p>' +
          '<ol>' +
            '<li><strong>0. Aşama (Hipotezler):</strong> Çift yönlüde $H_0: \\beta_j = a$, $H_1: \\beta_j \\neq a$ (anlamlılık testi için $a = 0$). Tek yönlüde $H_0: \\beta_j \\le a$, $H_1: \\beta_j > a$ (veya tersi).</li>' +
            '<li><strong>1. Aşama (Hesaplanan $t$):</strong> $t_{\\text{hes}} = \\dfrac{\\hat{\\beta}_j - a}{\\text{se}(\\hat{\\beta}_j)}$.</li>' +
            '<li><strong>2. Aşama (Tablo $t$):</strong> $sd = n - k$ ile çift yönlüde $\\pm t_{\\alpha/2; n-k}$, tek yönlüde $+t_{\\alpha; n-k}$ (veya $-t_{\\alpha; n-k}$). <em><span class="k-ref" data-k="parmak kuralı">Parmak kuralı</span> ($n \\ge 30, \\alpha = 0{,}05$):</em> çift yönlü $\\pm 2$ ($\\pm 1{,}96$), tek yönlü $\\pm 1{,}645$.</li>' +
            '<li><strong>3. Aşama (Karar ve İktisadi Yorum):</strong> $|t_{\\text{hes}}| > t_{\\alpha/2; n-k}$ ise $H_0$ <strong>reddedilir</strong> (katsayı istatistiksel olarak anlamlıdır); arada kalırsa $H_0$ reddedilemez.</li>' +
          '</ol>' +
          '<div class="formul-kutu"><span class="formul-etiket">$(1-\\alpha)$ Güven Aralığı</span>$$\\hat{\\beta}_j - t_{\\alpha/2; n-k}\\cdot \\text{se}(\\hat{\\beta}_j) \\;\\le\\; \\beta_j \\;\\le\\; \\hat{\\beta}_j + t_{\\alpha/2; n-k}\\cdot \\text{se}(\\hat{\\beta}_j)$$</div>' +
          '<p><strong>Güven aralığı ile $t$ testi ikiz kardeştir:</strong> %95 güven aralığı $a$ değerini (örneğin $0$’ı) <em>içermiyorsa</em>, $H_0: \\beta_j = a$ hipotezi %5 düzeyinde kesinlikle reddedilir. Ayrıca (2020–21 Final Q5b): <span class="k-ref" data-k="standart hata">standart hata</span> $\\text{se}(\\hat{\\beta}_j)$ büyüdükçe belirsizlik artar ve <span class="k-ref" data-k="güven aralığı">güven aralığı</span> daralmaz, aksine <strong>genişler</strong> (aralarında pozitif ilişki vardır!).</p>',
        kutular: [
          {
            tip: 'sezgi',
            baslik: '<span class="k-ref" data-k="Tip I ve Tip II hata">Tip I ($\\alpha$) ve Tip II ($\\beta$) Hataları</span> ile <span class="k-ref" data-k="p-değeri">$p$-Değeri</span> Kuralı',
            metin: '<p>Mahkeme benzetmesinde iki tür yanlış karar vardır:</p>' +
              '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Kararımız \\ Gerçek Durum</th><th>$H_0$ Doğru (Sanık Masum)</th><th>$H_0$ Yanlış (Sanık Suçlu)</th></tr></thead><tbody>' +
              '<tr><td><strong>$H_0$ Reddedilemez</strong></td><td>Doğru Karar ($1 - \\alpha$)</td><td><strong>Tip II Hata ($\\beta$)</strong> — Gerçek etkiyi kaçırmak</td></tr>' +
              '<tr><td><strong>$H_0$ Reddedilir</strong></td><td><strong>Tip I Hata ($\\alpha$)</strong> — Masumu mahkûm etmek</td><td>Doğru Karar ($1 - \\beta$: <em>Testin Gücü</em>)</td></tr>' +
              '</tbody></table></div>' +
              '<p><strong>$p$-değeri ($p$-value) nedir?</strong> Gretl, Stata veya R çıktılarında gördüğümüz $p$-değeri, <em>“$H_0$ doğru olsaydı, en az bu kadar uç bir $t_{\\text{hes}}$ değerini yalnızca şans eseri görme olasılığımız kaçtır?”</em> sorusunu yanıtlar. <strong>Altın kural:</strong> $p < \\alpha$ (örn. $p < 0{,}05$) ise $H_0$ <strong>reddedilir</strong>; $p$ ne kadar küçükse $H_0$ aleyhindeki delil o kadar güçlüdür!</p>'
          },
          {
            tip: 'ek',
            baslik: 'Sınav Pratiği: $t$-İstatistiğinden Tersine Standart Hata Bulma ve Tek Yönlü Test',
            metin: '<ul><li><strong>Tersinden standart hata bulma (2021–22 Vize Q2e):</strong> Regresyon tablosunda bazen standart hata yerine yalnızca $\\hat{\\beta}_j$ ve $t$-istatistiği ($H_0: \\beta_j = 0$ için) verilir. Bu durumda $t_{\\text{hes}} = \\frac{\\hat{\\beta}_j}{\\text{se}(\\hat{\\beta}_j)}$ eşitliğinden hemen <strong>$\\text{se}(\\hat{\\beta}_j) = \\dfrac{\\hat{\\beta}_j}{t_{\\text{hes}}}$</strong> çekilir (örn. $\\hat{\\beta}_2 = 0{,}60$ ve $t = 3{,}00 \\implies \\text{se}(\\hat{\\beta}_2) = 0{,}60/3{,}00 = 0{,}20$).</li>' +
              '<li><strong>Tek yönlü (sağ kuyruk) test örneği:</strong> Eğitim getirisi için “%5’ten büyük mü?” sorusunda $H_0: \\beta_2 \\le 0{,}05$, $H_1: \\beta_2 > 0{,}05$ yazılır. $\\hat{\\beta}_2 = 0{,}085$, $\\text{se} = 0{,}007$ için $t_{\\text{hes}} = \\frac{0{,}085 - 0{,}05}{0{,}007} = 5{,}00$. Tek yönlü kritik değer ($\\alpha=0{,}05, n\\ge 30$) $+1{,}645$’tir; $5{,}00 > 1{,}645$ olduğundan $H_0$ reddedilir!</li></ul>'
          },
          {
            tip: 'sezgi',
            baslik: 'Terminoloji Notu — Standart Hata ($\\text{se}$) ve Standart Sapma ($\\text{sd}$) Farkı',
            metin: '<p>Farklı kaynaklarda paydada $\\text{se}(\\hat{\\beta}_j)$ veya $\\text{sd}(\\hat{\\beta}_j)$ gösterimiyle karşılaşabilirsiniz. Hesaplama açısından ikisi <strong>birebir aynı büyüklüktür</strong>: $\\sqrt{\\widehat{\\text{Var}}(\\hat{\\beta}_j)}$. Aradaki fark terminolojiktir: ham verinin yayılımına <em>standart sapma</em> ($\\text{sd}$), bir <strong>tahmincinin</strong> ($\\hat{\\beta}_j$) örneklemden örnekleme yayılımına ise <strong>standart hata</strong> ($\\text{se}$, <em>standard error</em>) denir. Sınav kâğıdında $\\text{se}(\\hat{\\beta}_j)$ yazmak en doğru ve yerleşik gösterimdir.</p>'
          },
          {
            tip: 'cozum',
            baslik: 'Kapsamlı Uygulama: Ücret Denklemi (Model 1, $n = 1200, k = 5, sd = 1195$)',
            metin: '<p>$\\ln(\\text{Ücret}_i) = \\beta_1 + \\beta_2 \\text{Eğitim}_i + \\beta_3 \\text{Deneyim}_i + \\beta_4 \\text{Kıdem}_i + \\beta_5 \\text{Kadın}_i + u_i$ ($R^2 = 0{,}38$):</p>' +
              '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Değişken</th><th>$\\hat{\\beta}_j$</th><th>$\\text{se}(\\hat{\\beta}_j)$</th><th>$t_{\\text{hes}}$ ($H_0: \\beta_j=0$)</th><th>Yorum</th></tr></thead><tbody>' +
              '<tr><td>Sabit ($\\beta_1$)</td><td class="sayi">1,250</td><td class="sayi">(0,100)</td><td class="sayi">[12,50]</td><td>Tüm $X=0$ iken beklenen $\\ln(\\text{Ücret})$</td></tr>' +
              '<tr><td>Eğitim ($\\beta_2$)</td><td class="sayi">0,085</td><td class="sayi">(0,007)</td><td class="sayi">[12,14]</td><td>Eğitim +1 yıl $\\implies$ ücret ortalama +%8,5</td></tr>' +
              '<tr><td>Deneyim ($\\beta_3$)</td><td class="sayi">0,012</td><td class="sayi">(0,004)</td><td class="sayi">[3,00]</td><td>Deneyim +1 yıl $\\implies$ ücret ortalama +%1,2</td></tr>' +
              '<tr><td>Kıdem ($\\beta_4$)</td><td class="sayi">0,006</td><td class="sayi">(0,005)</td><td class="sayi">[1,20]</td><td>Anlamsız ($1{,}20 < 2$)</td></tr>' +
              '<tr><td>Kadın ($\\beta_5$)</td><td class="sayi">−0,180</td><td class="sayi">(0,030)</td><td class="sayi">[−6,00]</td><td>Kadınlar erkeklerden ortalama %18 daha az kazanır</td></tr>' +
              '</tbody></table></div>' +
              '<p><em>Yorum:</em> Modelde sabit terim dâhil $k = 5$ parametre olduğundan serbestlik derecesi $sd = n - k = 1200 - 5 = 1195$’tir. %5 düzeyinde parmak kuralı eşiği $\\pm 2$ ile karşılaştırıldığında eğitim, deneyim ve kadın katsayıları istatistiksel olarak anlamlı ($|t_{\\text{hes}}| > 2$), kıdem katsayısı ise ($1{,}20 < 2$) anlamsızdır.</p>'
          }
        ],
        simulasyon: 'sim-t-test'
      },
      {
        baslik: 'Katsayıların doğrusal bileşimi ($\\beta_2 + \\beta_3 = 1$) ve iki katsayının eşitliği ($\\beta_2 = \\beta_3$)',
        icerik:
          '<p>Bazen tek bir parametreyi değil, iki parametrenin toplamını ya da farkını sınamak isteriz. Örneğin Cobb–Douglas üretim fonksiyonunda <em>“Ölçeğe göre sabit getiri var mı?”</em> ($H_0: \\beta_2 + \\beta_3 = 1$) ya da ücret modelinde <em>“Deneyim ile kıdemin ücrete etkisi eşit mi?”</em> ($H_0: \\beta_3 = \\beta_4 \\iff \\beta_3 - \\beta_4 = 0$). Dikkat: Burada hâlâ <strong>tek bir doğrusal kısıt ($q = 1$)</strong> vardır; dolayısıyla <strong>$t$ testi</strong> kullanılır!</p>' +
          '<p>Peki paydadaki standart hatayı nasıl bulacağız? İki tahminci aynı veri setinden birlikte tahmin edildiği için genellikle bağımsız değildir — aralarında bir <strong>kovaryans</strong> ($\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)$) bulunur. Bu yüzden varyansları basitçe toplayamayız; toplamda $+2\\text{Cov}$, farkta $-2\\text{Cov}$ terimini mutlaka eklemeliyiz:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">1) Katsayı Toplamı (Cobb–Douglas Ölçeğe Göre Sabit Getiri: $H_0: \\beta_2 + \\beta_3 = 1$)</span>$$t_{\\text{hes}} = \\frac{\\hat{\\beta}_2 + \\hat{\\beta}_3 - 1}{\\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3)}, \\qquad \\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3) = \\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) + 2\\,\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}$$</div>' +
          '<div class="formul-kutu"><span class="formul-etiket">2) İki Katsayının Eşitliği ($H_0: \\beta_3 = \\beta_4 \\iff \\beta_3 - \\beta_4 = 0$)</span>$$t_{\\text{hes}} = \\frac{\\hat{\\beta}_3 - \\hat{\\beta}_4}{\\text{se}(\\hat{\\beta}_3 - \\hat{\\beta}_4)}, \\qquad \\text{se}(\\hat{\\beta}_3 - \\hat{\\beta}_4) = \\sqrt{\\text{Var}(\\hat{\\beta}_3) + \\text{Var}(\\hat{\\beta}_4) - 2\\,\\text{Cov}(\\hat{\\beta}_3, \\hat{\\beta}_4)}$$</div>',
        turetimler: [
          {
            baslik: 'Adım adım ispat: $\\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3)$ ve $\\text{se}(\\hat{\\beta}_2 - \\hat{\\beta}_3)$ Formüllerinin Türetilmesi',
            adimlar: [
              { islem: '$$\\text{Var}(A \\pm B) = E\\Big[\\big((A \\pm B) - E(A \\pm B)\\big)^2\\Big] = E\\Big[\\big((A - \\mu_A) \\pm (B - \\mu_B)\\big)^2\\Big]$$', gerekce: 'Herhangi iki rassal değişken $A = \\hat{\\beta}_2$ ve $B = \\hat{\\beta}_3$ için varyansın tanımı yazılır.' },
              { islem: '$$= E[(A - \\mu_A)^2] + E[(B - \\mu_B)^2] \\pm 2\\,E[(A - \\mu_A)(B - \\mu_B)]$$', gerekce: 'Tam kare açılır ve beklenen değerin doğrusallığıyla üç terime ayrılır.' },
              { islem: '$$\\text{Var}(\\hat{\\beta}_2 + \\hat{\\beta}_3) = \\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) + 2\\,\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)$$', gerekce: 'İlk iki terim varyansların, üçüncü terim ise kovaryansın tanımıdır! (Unutmayın: $\\text{Var}(\\hat{\\beta}_j) = [\\text{se}(\\hat{\\beta}_j)]^2$.)' },
              { islem: '$$\\text{Var}(\\hat{\\beta}_2 - \\hat{\\beta}_3) = \\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) - 2\\,\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)$$', gerekce: 'Farkta yalnızca kovaryans teriminin işareti eksi olur; $\\text{Var}(-\\hat{\\beta}_3) = (-1)^2\\text{Var}(\\hat{\\beta}_3) = +\\text{Var}(\\hat{\\beta}_3)$ olduğu için varyanslar daima toplanır!' }
            ],
            sonuc: 'Karekök alınarak $\\text{se}(\\hat{\\beta}_2 \\pm \\hat{\\beta}_3) = \\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) \\pm 2\\,\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}$ elde edilir.'
          }
        ],
        kutular: [
          {
            tip: 'cozum',
            baslik: 'Çözümlü Uygulama 1: Deneyim ve Kıdemin Etkileri Eşit mi?',
            metin: '<p>Model 1’de $\\hat{\\beta}_3 = 0{,}012$, $\\hat{\\beta}_4 = 0{,}006$, $\\text{Var}(\\hat{\\beta}_3) = 0{,}000016$, $\\text{Var}(\\hat{\\beta}_4) = 0{,}000025$ ve $\\text{Cov}(\\hat{\\beta}_3, \\hat{\\beta}_4) = 0{,}000008$ verilmiştir.</p>' +
              '<ol><li><strong>0. Aşama:</strong> $H_0: \\beta_3 = \\beta_4$ ($\\beta_3 - \\beta_4 = 0$), $H_1: \\beta_3 \\neq \\beta_4$.</li>' +
              '<li><strong>1. Aşama:</strong> $\\text{se}(\\hat{\\beta}_3 - \\hat{\\beta}_4) = \\sqrt{0{,}000016 + 0{,}000025 - 2(0{,}000008)} = \\sqrt{0{,}000025} = 0{,}005$. Buradan $t_{\\text{hes}} = \\frac{0{,}012 - 0{,}006}{0{,}005} = 1{,}20$.</li>' +
              '<li><strong>2–3. Aşama:</strong> $t_{\\text{tablo}} = \\pm 2$. $-2 < 1{,}20 < 2$ olduğu için <strong>$H_0$ reddedilemez</strong>: deneyim ve kıdemin ücrete etkileri arasında istatistiksel olarak anlamlı bir fark yoktur.</li></ol>'
          },
          {
            tip: 'cozum',
            baslik: 'Çözümlü Uygulama 2: Cobb–Douglas Ölçeğe Göre Sabit Getiri',
            metin: '<p>Model: $\\ln Q = 0{,}5 + 0{,}7\\,\\ln K + 0{,}4\\,\\ln L$, $\\text{se}(\\hat{\\beta}_2) = 0{,}10$, $\\text{se}(\\hat{\\beta}_3) = 0{,}15$, $\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3) = -0{,}005$ ($n$ büyük, $\\alpha=0{,}05$).</p>' +
              '<ol><li><strong>0. Aşama:</strong> $H_0: \\beta_2 + \\beta_3 = 1$, $H_1: \\beta_2 + \\beta_3 \\neq 1$.</li>' +
              '<li><strong>1. Aşama:</strong> $\\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3) = \\sqrt{(0{,}10)^2 + (0{,}15)^2 + 2(-0{,}005)} = \\sqrt{0{,}01 + 0{,}0225 - 0{,}01} = \\sqrt{0{,}0225} = 0{,}15$. Buradan $t_{\\text{hes}} = \\frac{0{,}7 + 0{,}4 - 1}{0{,}15} = \\frac{0{,}10}{0{,}15} = 0{,}67$.</li>' +
              '<li><strong>2–3. Aşama:</strong> $|0{,}67| < 2$ olduğundan <strong>$H_0$ reddedilemez</strong>: veri ölçeğe göre sabit getiriyle tutarlıdır.</li></ol>'
          }
        ]
      }
    ],
    alistirmalar: [
      {
        id: 'b06-a1',
        baslik: 'Sayısal Alıştırma 1 — Tekil $t$ İstatistiği ($H_0: \\beta_j = a$)',
        uret: function (rng, ilk) {
          var bhat = ilk ? 0.085 : rng.sec([0.072, 0.085, 0.115, 0.064]);
          var a = ilk ? 0.10 : rng.sec([0.10, 0.05, 0.08]);
          var se = ilk ? 0.007 : rng.sec([0.005, 0.007, 0.008, 0.010]);
          var tVal = (bhat - a) / se;
          return {
            problem: 'Bir ücret regresyonunda eğitimin getirisi $\\hat{\\beta}_2 = ' + String(bhat).replace('.', ',') + '$ ve $\\text{se}(\\hat{\\beta}_2) = ' + String(se).replace('.', ',') + '$ bulunmuştur. $H_0: \\beta_2 = ' + String(a).replace('.', ',') + '$ hipotezi için <strong>hesaplanan $t$ istatistiği ($t_{\\text{hes}}$)</strong> kaçtır? (2 ondalık basamakla)',
            etiket: 'Cevabınız ($t_{\\text{hes}}$):',
            birim: '',
            cevap: tVal,
            basamak: 2,
            adimlar: [
              '$t_{\\text{hes}} = \\dfrac{\\hat{\\beta}_2 - a}{\\text{se}(\\hat{\\beta}_2)} = \\dfrac{' + String(bhat).replace('.', ',') + ' - ' + String(a).replace('.', ',') + '}{' + String(se).replace('.', ',') + '} = ' + String(tVal.toFixed(2)).replace('.', ',') + '$.',
              '$|t_{\\text{hes}}| = ' + String(Math.abs(tVal).toFixed(2)).replace('.', ',') + '$ değeri parmak kuralı eşiği $2$ ile karşılaştırılır: ' + (Math.abs(tVal) > 2 ? '$> 2$ olduğundan $H_0$ reddedilir!' : '$\\le 2$ olduğundan $H_0$ reddedilemez.')
            ]
          };
        }
      },
      {
        id: 'b06-a2',
        baslik: 'Sayısal Alıştırma 2 — Katsayı Eşitliği Testinde Standart Hata ve $t_{\\text{hes}}$',
        uret: function (rng, ilk) {
          var b3 = ilk ? 0.012 : rng.sec([0.012, 0.020, 0.018]);
          var b4 = ilk ? 0.006 : rng.sec([0.006, 0.008, 0.010]);
          var v3 = 0.000016, v4 = 0.000025, cov = 0.000008;
          var seDiff = Math.sqrt(v3 + v4 - 2 * cov);
          var tVal = (b3 - b4) / seDiff;
          return {
            problem: '$\\hat{\\beta}_3 = ' + String(b3).replace('.', ',') + '$, $\\hat{\\beta}_4 = ' + String(b4).replace('.', ',') + '$, $\\text{Var}(\\hat{\\beta}_3) = 0{,}000016$, $\\text{Var}(\\hat{\\beta}_4) = 0{,}000025$ ve $\\text{Cov}(\\hat{\\beta}_3, \\hat{\\beta}_4) = 0{,}000008$ verilmiştir. $H_0: \\beta_3 = \\beta_4$ testi için <strong>$t_{\\text{hes}}$</strong> kaçtır?',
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
        aciklama: '<strong>Yanlış.</strong> Güven aralığı $\\hat{\\beta}_j \\pm t_{\\alpha/2; n-k} \\cdot \\text{se}(\\hat{\\beta}_j)$ olup aralığın toplam genişliği $2 \\cdot t_{\\alpha/2; n-k} \\cdot \\text{se}(\\hat{\\beta}_j)$’dir. Dolayısıyla standart hata arttıkça güven aralığı <strong>genişler</strong> (aralarında <strong>pozitif</strong> ilişki vardır).'
      }
    ],
    ozetDonus: 'Tekil katsayı, katsayı toplamı veya iki katsayının eşitliği gibi tek bir doğrusal kısıt içeren her iddiada $t_{\\text{hes}}$ hesaplanır ve $sd = n - k$ ile tablo eşiği (veya $p$-değeri ile $\\alpha$) karşılaştırılır. Hesaplanan $t$ ret bölgesine düştüğünde ($p < \\alpha$) örnekleme tesadüfü ihtimali $\\alpha$’dan küçük olduğundan $H_0$ reddedilir.'
  };
})(window);
