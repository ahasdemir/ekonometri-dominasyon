(function (kok) {
  var SITE = kok.SITE = kok.SITE || {};
  SITE.bolumler = SITE.bolumler || {};
  SITE.LISTE = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'];

  SITE.GENEL = {
    kurs: {
      kod: 'EKO 303',
      ad: 'Ekonometriye Giriş I',
      altBaslik: 'Hacettepe Üniversitesi İktisat Bölümü · Etkileşimli Çalışma Rehberi',
      kaynaklar: 'EKO 303 ders notları (s. 1–49), 10. Hafta Hipotez Testleri, Varyans & R² notları, Gujarati & Porter (Temel Ekonometri) ve 2020–2021 Vize & Final soruları'
    },

    notasyon: [
      ['$Y_i$', 'Bağımlı (açıklanan) değişkenin $i$-inci gözlem değeri'],
      ['$X_i, X_{2i}, \\dots, X_{ki}$', 'Bağımsız (açıklayıcı) değişkenlerin $i$-inci gözlem değerleri'],
      ['$u_i$', 'Anakütle hata (bozucu / rassal) terimi: $u_i = Y_i - E(Y_i \\mid X_i)$'],
      ['$\\hat{Y}_i$', 'Örneklem regresyon fonksiyonundan elde edilen tahmin (uyum) değeri'],
      ['$\\hat{u}_i$', 'Kalıntı (artık): gözlenen değer ile tahmin arasındaki fark ($\\hat{u}_i = Y_i - \\hat{Y}_i$)'],
      ['$\\beta_1, \\beta_2, \\dots, \\beta_k$', 'Bilinmeyen anakütle parametreleri ($\\beta_1$: sabit terim, $\\beta_2 \\dots \\beta_k$: eğim katsayıları)'],
      ['$\\hat{\\beta}_1, \\hat{\\beta}_2, \\dots, \\hat{\\beta}_k$', 'SEKK (OLS) ile örneklem verisinden elde edilen katsayı tahmin edicileri'],
      ['$E(Y_i \\mid X_i)$', 'Anakütle Regresyon Fonksiyonu (ARF): $X_i$ veri iken $Y_i$\'nin koşullu beklenen değeri'],
      ['$x_i, y_i$', 'Ortalamadan sapma değişkenleri: $x_i = X_i - \\bar{X}$, $y_i = Y_i - \\bar{Y}$'],
      ['$n$', 'Örneklemdeki toplam gözlem sayısı'],
      ['$k$', 'Modelde tahmin edilen toplam parametre sayısı (Gujarati gösterimi: sabit terim dâhil)'],
      ['$sd = n - k$', 'Serbestlik derecesi (gözlem sayısı eksi tahmin edilen toplam katsayı sayısı)'],
      ['$\\sigma^2, \\hat{\\sigma}^2$', 'Hata teriminin gerçek varyansı ve sapmasız tahmincisi: $\\hat{\\sigma}^2 = \\frac{\\sum \\hat{u}_i^2}{n - k}$'],
      ['$\\text{Var}(\\hat{\\beta}_j), \\text{se}(\\hat{\\beta}_j)$', '$\\hat{\\beta}_j$ tahmincisinin varyansı ve standart hatası ($\\text{se} = \\sqrt{\\text{Var}}$)'],
      ['$TKT, AKT, KKT$', 'Toplam Kareler Toplamı $\\sum(Y_i-\\bar{Y})^2$, Açıklanan Kareler Toplamı $\\sum(\\hat{Y}_i-\\bar{Y})^2$, Kalıntı Kareler Toplamı $\\sum \\hat{u}_i^2$'],
      ['$R^2, \\bar{R}^2$', 'Belirlilik (uyum) katsayısı ve serbestlik derecesine göre düzeltilmiş belirlilik katsayısı'],
      ['$\\varepsilon_{YX}$', 'Esneklik: $X$\'teki %1 değişime karşılık $Y$\'deki yüzdesel değişim ($\\frac{dY}{dX}\\cdot\\frac{X}{Y}$)'],
      ['$H_0, H_1$', 'Sıfır (boş) hipotezi ve alternatif (karşı) hipotez'],
      ['$\\alpha$', 'İstatistiksel anlamlılık düzeyi (Tip I hata olasılığı; genellikle %5 veya %1)'],
      ['$t_{\\text{hes}}, t_{\\alpha/2; n-k}$', 'Hesaplanan $t$ istatistiği ve tablodan okunan kritik (eşik) $t$ değeri'],
      ['$q$', 'Bir $F$ testinde eşanlı sınanan doğrusal kısıt (dışlanan değişken) sayısı'],
      ['$UR, R$', 'Kısıtlanmamış (Unrestricted) ve Kısıtlanmış (Restricted) regresyon modelleri'],
      ['$F_{\\text{hes}}, F_{\\alpha; q, n-k}$', 'Hesaplanan $F$ istatistiği ve $(sd_1=q, sd_2=n-k)$ serbestlik dereceli tablo $F$ değeri'],
      ['$D_i$', 'Yalnızca $0$ ve $1$ değerlerini alan kukla (gölge / nitel) değişken'],
      ['$\\text{Cov}(X_2, X_3)$', 'Modeldeki $X_2$ ile dışlanan $X_3$ arasındaki kovaryans (dışlanmış değişken sapmasının belirleyicisi)']
    ],

    kavramlar: [
      { terim: 'ekonometri', baslik: 'Ekonometri', bolum: '01', tanim: 'İktisat kuramına görgül (ampirik) içerik kazandırmak için matematiksel ve istatistiksel yöntemleri kullanan, ekonomik ilişkileri ölçen, önsavları sınayan ve yordama yapan uygulamalı bilim dalıdır.' },
      { terim: 'ARF', baslik: 'Anakütle Regresyon Fonksiyonu (ARF)', bolum: '01', tanim: 'Açıklayıcı değişkenin bilinen değerlerine koşullu olarak bağımlı değişkenin anakütledeki beklenen (ortalama) değerini veren kuramsal ilişkidir: $E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i$.' },
      { terim: 'ÖRF', baslik: 'Örneklem Regresyon Fonksiyonu (ÖRF)', bolum: '01', tanim: 'Anakütleden çekilen bir örneklem kullanılarak ARF\'nin tahmin edilmesiyle elde edilen doğrusal ilişkidir: $\\hat{Y}_i = \\hat{\\beta}_1 + \\hat{\\beta}_2 X_i$.' },
      { terim: 'hata terimi', baslik: 'Hata Terimi ($u_i$)', bolum: '01', tanim: 'Modelde yer almayan faktörleri, ölçüm hatalarını, rassal insan davranışlarını ve fonksiyon kalıbı yaklaşımlarını temsil eden gözlemlenemeyen stokastik bileşendir.' },
      { terim: 'yatay kesit', baslik: 'Yatay Kesit Verisi (Cross-Section)', bolum: '01', tanim: 'Tek bir zaman noktasında birden fazla birey, hane, firma veya ülke için toplanan verilerdir (örn. 2025 yılında 1200 çalışanın ücreti ve eğitimi).' },
      { terim: 'zaman serisi', baslik: 'Zaman Serisi Verisi (Time Series)', bolum: '01', tanim: 'Tek bir birimin (örn. Türkiye ekonomisinin) farklı zaman aralıklarındaki (yıllık, çeyreklik, aylık) gözlemlerinden oluşan verilerdir.' },
      { terim: 'panel veri', baslik: 'Panel (Karma) Veri', bolum: '01', tanim: 'Aynı yatay kesit birimlerinin birden fazla dönem boyunca izlenmesiyle oluşan, hem kesit hem zaman boyutu taşıyan veri yapısıdır.' },
      { terim: 'SEKK', baslik: 'Sıradan En Küçük Kareler (SEKK / OLS)', bolum: '02', tanim: 'Gözlenen değerler ile regresyon doğrusunun tahminleri arasındaki farkların (kalıntıların) karelerinin toplamını ($\\sum \\hat{u}_i^2$) minimize ederek katsayıları bulan tahmin yöntemidir.' },
      { terim: 'kalıntı', baslik: 'Kalıntı / Artık ($\\hat{u}_i$)', bolum: '02', tanim: 'Örneklemde gözlenen $Y_i$ ile tahmin edilen $\\hat{Y}_i$ arasındaki farktır ($\\hat{u}_i = Y_i - \\hat{Y}_i$). Hata terimi $u_i$\'nin gözlemlenebilir örneklem karşılığıdır.' },
      { terim: 'normal denklemler', baslik: 'Normal Denklemler', bolum: '02', tanim: 'Kalıntı kareler toplamının ($\\sum \\hat{u}_i^2$) her bir $\\hat{\\beta}_j$ parametresine göre kısmi türevlerinin sıfıra eşitlenmesiyle elde edilen birinci derece koşul (FOC) denklem sistemidir.' },
      { terim: 'KDRM', baslik: 'Klasik Doğrusal Regresyon Modeli (KDRM)', bolum: '03', tanim: 'SEKK tahmincilerinin sapmasız, etkin (BLUE) ve istatistiksel çıkarsamaya uygun olmasını sağlayan 7 temel varsayımdan oluşan teorik çerçevedir.' },
      { terim: 'parametrede doğrusallık', baslik: 'Parametreler Cinsinden Doğrusallık', bolum: '03', tanim: 'KDRM\'nin 1. varsayımıdır. Değişkenler ($X^2, \\ln X$) doğrusal olmak zorunda değildir; ancak tüm $\\beta_j$ parametreleri kesinlikle birinci dereceden ve doğrusal biçimde yer almalıdır.' },
      { terim: 'dışsallık', baslik: 'Dışsallık / Sıfır Koşullu Ortalama', bolum: '03', tanim: 'KDRM\'nin 4. varsayımıdır: $E(u_i \\mid X_i) = 0$. Hata teriminin ortalaması açıklayıcı değişkenin değerine bağlı değildir; SEKK\'in sapmasızlığı için en kritik koşuldur.' },
      { terim: 'sabit varyans', baslik: 'Sabit Varyans (Homoskedasticity)', bolum: '03', tanim: 'KDRM\'nin 5. varsayımıdır: $\\text{Var}(u_i \\mid X_i) = \\sigma^2$. Hata teriminin yayılımı $X$\'in tüm düzeylerinde aynıdır. Bozulursa değişen varyans (heteroskedasticity) ortaya çıkar.' },
      { terim: 'otokorelasyon', baslik: 'Otokorelasyon (Ardışık Bağımlılık)', bolum: '03', tanim: 'Farklı gözlemlerin hata terimleri arasında ilişki olmasıdır: $\\text{Cov}(u_i, u_j \\mid X) \\neq 0$ ($i \\neq j$). KDRM 6. varsayımı otokorelasyonun olmamasını gerektirir.' },
      { terim: 'çoklu doğrusal bağlantı', baslik: 'Tam Çoklu Doğrusal Bağlantı', bolum: '03', tanim: 'Bir bağımsız değişkenin diğer bağımsız değişkenlerin tam doğrusal bir bileşimi olması durumudur (örn. kukla değişken tuzağı). SEKK tahmincilerinin tekil hesaplanmasını engeller.' },
      { terim: 'sapmasızlık', baslik: 'Sapmasızlık (Unbiasedness)', bolum: '03', tanim: 'Bir tahmin edicinin tekrarlı örneklemlerdeki beklenen değerinin gerçek anakütle parametresine eşit olmasıdır: $E(\\hat{\\beta}_j) = \\beta_j$.' },
      { terim: 'BLUE', baslik: 'BLUE (En İyi Doğrusal Sapmasız Tahminci)', bolum: '03', tanim: 'Gauss-Markov Teoremi uyarınca KDRM 1–6 varsayımları sağlandığında SEKK tahmincilerinin tüm doğrusal ve sapmasız tahminciler arasında en küçük varyansa (en yüksek etkinliğe) sahip olması özelliğidir.' },
      { terim: 'etkinlik', baslik: 'Etkinlik (Efficiency)', bolum: '04', tanim: 'Birden fazla sapmasız tahminci arasında varyansı en küçük olan (yani gerçek parametre etrafında en dar yayılıma sahip) tahmincinin daha güvenilir ve üstün olmasıdır.' },
      { terim: 'serbestlik derecesi', baslik: 'Serbestlik Derecesi ($sd = n - k$)', bolum: '04', tanim: 'Gözlem sayısından ($n$) modelde tahmin edilen toplam katsayı sayısının ($k$, sabit terim dâhil) çıkarılmasıyla elde edilen bağımsız bilgi sayısıdır.' },
      { terim: 'belirlilik katsayısı', baslik: 'Belirlilik Katsayısı ($R^2$)', bolum: '04', tanim: 'Bağımlı değişken $Y$\'deki toplam değişimin (varyansın) ne kadarlık oranının modeldeki bağımsız değişkenlerce açıklandığını ölçer: $R^2 = AKT/TKT = 1 - KKT/TKT$, $0 \\le R^2 \\le 1$.' },
      { terim: 'düzeltilmiş R2', baslik: 'Düzeltilmiş $R^2$ ($\\bar{R}^2$)', bolum: '04', tanim: 'Modele ilgisiz değişken eklendikçe $R^2$\'nin yapay olarak şişmesini engellemek için serbestlik derecesi cezası uygulayan uyum ölçütüdür: $\\bar{R}^2 = 1 - \\frac{KKT/(n-k)}{TKT/(n-1)}$.' },
      { terim: 'esneklik', baslik: 'Esneklik ($\\varepsilon_{YX}$)', bolum: '05', tanim: 'Açıklayıcı değişken $X$ %1 arttığında bağımlı değişken $Y$\'nin yüzde kaç değiştiğini gösteren birimsiz ölçüttür: $\\varepsilon_{YX} = \\frac{dY}{dX} \\cdot \\frac{X}{Y}$.' },
      { terim: 'yarı-logaritmik model', baslik: 'Yarı-Logaritmik Model (Log-Lin / Lin-Log)', bolum: '05', tanim: 'Yalnızca bağımlı değişkenin ($\\ln Y = \\beta_1 + \\beta_2 X$, büyüme modeli) veya yalnızca bağımsız değişkenin ($Y = \\beta_1 + \\beta_2 \\ln X$) logaritmasının alındığı regresyon kalıplarıdır.' },
      { terim: 'Cobb-Douglas', baslik: 'Cobb-Douglas Üretim Fonksiyonu', bolum: '05', tanim: '$Q = A K^{\\beta_2} L^{\\beta_3} e^u$ biçimindeki çarpımsal üretim modelidir. Logaritma alınarak çift-log doğrusal modele dönüşür; $\\beta_2$ ve $\\beta_3$ girdi esneklikleri, $\\beta_2+\\beta_3$ ölçeğe göre getiridir.' },
      { terim: 'polinom model', baslik: 'Polinom (Yüksek Dereceli) Model', bolum: '05', tanim: '$X^2, X^3$ gibi üslü değişken terimleri ekleyerek azalan/artan marjinal etki ve dönüm noktalarını (örn. Yaş–Ücret ilişkisi) parametrede doğrusallığı bozmadan yakalayan modeldir.' },
      { terim: 'sıfır hipotezi', baslik: 'Sıfır Hipotezi ($H_0$) ve Alternatif Hipotez ($H_1$)', bolum: '06', tanim: '$H_0$ sınanan başlangıç iddiasıdır (örn. $\\beta_j = 0$, etki yoktur). $H_1$ ise $H_0$\'ın reddedilmesi hâlinde desteklenen karşı iddiadır.' },
      { terim: 't testi', baslik: '$t$ Testi (Tek Kısıt Sınaması)', bolum: '06', tanim: 'Tek bir doğrusal kısıtı (tekil katsayı $\\beta_j = a$, katsayı eşitliği $\\beta_2 = \\beta_3$ veya katsayı toplamı $\\beta_2 + \\beta_3 = 1$) $sd = n - k$ ile sınayan test istatistiğidir.' },
      { terim: 'standart hata', baslik: 'Standart Hata ($\\text{se}(\\hat{\\beta}_j)$)', bolum: '06', tanim: 'Bir tahmin edicinin örnekleme dağılımının standart sapmasının tahminidir: $\\text{se}(\\hat{\\beta}_j) = \\sqrt{\\widehat{\\text{Var}}(\\hat{\\beta}_j)}$.' },
      { terim: 'güven aralığı', baslik: 'Güven Aralığı', bolum: '06', tanim: 'Bilinmeyen anakütle parametresini $(1-\\alpha)$ güven düzeyinde kapsayan aralıktır: $\\hat{\\beta}_j \\pm t_{\\alpha/2; n-k} \\cdot \\text{se}(\\hat{\\beta}_j)$. Standart hata büyüdükçe aralık genişler.' },
      { terim: 'parmak kuralı', baslik: 'Parmak Kuralı ($\\pm 2$ ve $\\pm 1{,}645$)', bolum: '06', tanim: 'Gözlem sayısı $n \\ge 30$ ve anlamlılık düzeyi $\\alpha = 0{,}05$ iken iki yönlü kritik $t$ değeri yaklaşık $\\pm 2$ ($1{,}96$), tek yönlü kritik $t$ değeri ise $\\pm 1{,}645$ alınabilir.' },
      { terim: 'F testi', baslik: '$F$ Testi (Çoklu Kısıt Sınaması)', bolum: '07', tanim: 'İki veya daha fazla doğrusal kısıtın ($q \\ge 2$) aynı anda geçerli olup olmadığını kısıtlanmamış ($UR$) ve kısıtlanmış ($R$) modellerin $KKT$ veya $R^2$ değerlerini karşılaştırarak sınar.' },
      { terim: 'kısıtlanmamış model', baslik: 'Kısıtlanmamış ($UR$) ve Kısıtlanmış ($R$) Model', bolum: '07', tanim: '$UR$ tüm değişkenleri içeren tam modeldir; $R$ ise $H_0$ kısıtları uygulandıktan sonra kalan alt modeldir. Her zaman $R^2_{UR} \\ge R^2_R$ ve $KKT_{UR} \\le KKT_R$ sağlanır.' },
      { terim: 'bütünsel anlamlılık', baslik: 'Bütünsel Anlamlılık Testi', bolum: '07', tanim: 'Modeldeki tüm eğim katsayılarının birlikte sıfır olup olmadığını ($H_0: \\beta_2 = \\dots = \\beta_k = 0$) sınayan özel $F$ testidir; $R^2_R = 0$ olduğundan $F = \\frac{R^2/(k-1)}{(1-R^2)/(n-k)}$ olur.' },
      { terim: 'kukla değişken', baslik: 'Kukla (Gölge / Nitel) Değişken ($D_i$)', bolum: '08', tanim: 'Cinsiyet, şehir, eğitim düzeyi gibi kategorik (nitel) özellikleri regresyona katmak için belirli bir özellik varsa $1$, yoksa $0$ değerini alan yapay değişkendir.' },
      { terim: 'referans grup', baslik: 'Referans (Baz / Temel) Grup', bolum: '08', tanim: 'Sabit terimli modelde $m$ kategorili bir nitel değişken için dışarıda bırakılan 1 kategoridir. Sabit terim $\\beta_1$ bu grubun ortalamasını, diğer kukla katsayıları ise bu gruba göre farkı verir.' },
      { terim: 'kukla değişken tuzağı', baslik: 'Kukla Değişken Tuzağı', bolum: '08', tanim: 'Sabit terimli bir modele bir nitel özelliğin tüm ($m$) kategorileri için kukla eklenmesi sonucu $D_1 + \\dots + D_m = 1$ eşitliğiyle tam çoklu doğrusal bağlantı oluşması ve modelin tahmin edilememesidir.' },
      { terim: 'dışlanmış değişken sapması', baslik: 'Dışlanmış Değişken Sapması (OVB)', bolum: '09', tanim: 'Bağımlı değişkeni etkileyen ($\\beta_3 \\neq 0$) ve modeldeki $X_2$ ile ilişkili ($\\text{Cov}(X_2, X_3) \\neq 0$) bir $X_3$ değişkeninin modelden çıkarılması sonucu SEKK tahmincisinin sapmalı olmasıdır: $\\text{Sapma} = \\beta_3 \\frac{\\text{Cov}(X_2, X_3)}{\\text{Var}(X_2)}$.' }
    ]
  };
})(window);
