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
    soru: 'İki tahmin edici de sapmasızsa hangisini seçmeliyiz ve modele alakasız bir değişken eklemek $R^2$\'yi neden her zaman artırır?',
    etiketler: ['Var(β̂₂)', 'Serbestlik Derecesi', 'TKT = AKT + KKT', 'Düzeltilmiş R̄²', 'Simülasyon'],
    beceriler: [
      'sapmasız tahminciler arasında varyansı en küçük olanın neden en etkin olduğunu açıklamak',
      '$\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum(X_i-\\bar{X})^2}$ formülünü türetmek ve varyansı küçülten 3 etkeni yorumlamak',
      '$\\hat{\\sigma}^2 = \\frac{\\sum \\hat{u}_i^2}{n-k}$ ile serbestlik derecesindeki ($n-k$ vs. $n-k-1$) gösterim farkını ayırt etmek',
      '$TKT = AKT + KKT$ ayrışımını ispatlamak, $R^2$ ve düzeltilmiş $\\bar{R}^2$ hesaplayıp yorumlamak'
    ],
    sikHata: {
      baslik: '“Yüksek $R^2$ her zaman iyi modeldir” veya “$n$ artınca $\\text{Var}(\\hat{\\beta}_2)$ artar” yanılgısı',
      metin: '<p>İki yaygın sınav tuzağı: (1) Gözlem sayısı $n$ ve $X$\'teki değişkenlik $\\sum(X_i - \\bar{X})^2$ arttıkça $\\text{Var}(\\hat{\\beta}_2)$ <strong>yükselmez, azalır</strong> (2020–21 Vize Q4b!). (2) Ekonometride amaç $R^2$ maksimizasyonu değildir; modele tamamen ilgisiz bir değişken eklense bile $KKT$ düşeceğinden $R^2$ şişer. Bu yüzden düzeltilmiş $\\bar{R}^2$ kullanılır.</p>'
    },
    adimlar: [
      {
        baslik: 'Etkinlik, $\\hat{\\beta}_2$\'nin varyansı ve $\\hat{\\sigma}^2$ tahmini',
        icerik:
          '<p>Üç tahmincimiz ($\\hat{\\beta}_{1A}, \\hat{\\beta}_{1B}, \\hat{\\beta}_{1C}$) aynı parametrenin sapmasız tahmincileri olsun ($E(\\hat{\\beta}_{1A}) = E(\\hat{\\beta}_{1B}) = E(\\hat{\\beta}_{1C}) = \\beta_1$). Merkezleri aynı olduğundan fark yalnızca yayılımdadır: varyansı en küçük olan tahminci <strong><span class="k-ref" data-k="etkinlik">en etkin</span></strong> tahmincidir. (Gerçek hayat sezgi örneği: $\\text{Var}(\\text{Ücret}_{\\text{kamu}}) < \\text{Var}(\\text{Ücret}_{\\text{özel}})$ ise kamu ücreti daha öngörülebilirdir.)</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Eğim Tahmincisinin Varyansı ve Hata Varyansı Tahmini</span>$$\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum_{i=1}^n (X_i - \\bar{X})^2}, \\qquad \\hat{\\sigma}^2 = \\frac{\\sum_{i=1}^n \\hat{u}_i^2}{n - k}, \\qquad \\widehat{\\text{Var}}(\\hat{\\beta}_2) = \\frac{\\hat{\\sigma}^2}{\\sum_{i=1}^n (X_i - \\bar{X})^2}$$</div>' +
          '<p>Formüle baktığımızda $\\text{Var}(\\hat{\\beta}_2)$\'nin (dolayısıyla tahmin belirsizliğinin) <strong>küçülmesini</strong> sağlayan üç temel mekanizma görürüz:</p>' +
          '<ol><li><strong>Hata varyansı ($\\sigma^2$) küçülürse</strong> (modele önemli açıklayıcı değişkenler eklendikçe açıklanamayan gürültü azalır).</li><li><strong>$X$\'in ortalamadan yayılımı $\\sum(X_i - \\bar{X})^2$ artarsa</strong> (payda büyür, eğim daha keskin tespit edilir).</li><li><strong>Gözlem sayısı ($n$) artarsa</strong> (daha çok pozitif $(X_i - \\bar{X})^2$ terimi toplandığı için payda büyür, varyans küçülür).</li></ol>',
        turetim: {
          baslik: 'Adım adım türetim: $\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum(X_i - \\bar{X})^2}$',
          adimlar: [
            { islem: '$$\\hat{\\beta}_2 = \\beta_2 + \\frac{\\sum (X_i - \\bar{X}) u_i}{\\sum (X_i - \\bar{X})^2} = \\beta_2 + \\sum_{i=1}^n w_i u_i$$', gerekce: 'Bölüm 03\'teki sapmasızlık açılımından doğrudan alınır; $w_i = (X_i - \\bar{X}) / \\sum(X_i - \\bar{X})^2$.' },
            { islem: '$$\\text{Var}(\\hat{\\beta}_2 \\mid X) = \\text{Var}(\\beta_2) + \\text{Var}\\!\\left(\\sum_{i=1}^n w_i u_i \\;\\Big|\\; X\\right) = 0 + \\sum_{i=1}^n w_i^2 \\text{Var}(u_i \\mid X)$$', gerekce: '$\\beta_2$ sabit olduğu için $\\text{Var}(\\beta_2)=0$; Varsayım 6 (otokorelasyon yok) sayesinde çapraz kovaryans terimleri sıfırlanır.' },
            { islem: '$$= \\sigma^2 \\sum_{i=1}^n w_i^2 = \\sigma^2 \\frac{\\sum (X_i - \\bar{X})^2}{\\left[\\sum (X_i - \\bar{X})^2\\right]^2}$$', gerekce: 'Varsayım 5 (sabit varyans: $\\text{Var}(u_i \\mid X) = \\sigma^2$) ile $\\sigma^2$ toplamın dışına alınır.' }
          ],
          sonuc: 'Sadeleştirme sonucunda $\\text{Var}(\\hat{\\beta}_2) = \\dfrac{\\sigma^2}{\\sum(X_i - \\bar{X})^2}$ ve standart hata $\\text{se}(\\hat{\\beta}_2) = \\sqrt{\\widehat{\\text{Var}}(\\hat{\\beta}_2)}$ elde edilir.'
        },
        kutular: [
          {
            tip: 'duzeltme',
            baslik: 'Notlardaki Gösterim Uyarısı: $n - k$ mı, $n - k - 1$ mi?',
            metin: '<p>İki farklı kitap/not geleneği aynı sayıyı farklı yazar: Gujarati gösteriminde model $Y_i = \\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki} + u_i$ şeklinde sabit terim dâhil toplam $k$ parametre içerir ve <span class="k-ref" data-k="serbestlik derecesi">serbestlik derecesi</span> <strong>$n - k$</strong> olur. Wooldridge gösteriminde sabit $\\beta_0$ ile başlayıp $k$ tane eğim değişkeni varsa toplam $k+1$ parametre vardır ve $sd = n - k - 1$ yazılır. <strong>Pratik kural:</strong> Her zaman “gözlem sayısı eksi modeldeki toplam $\\beta$ sayısı” deyin (basit regresyonda daima $n - 2$).</p>'
          }
        ]
      },
      {
        baslik: 'Belirlilik katsayısı ($R^2$), $TKT = AKT + KKT$ ispatı ve düzeltilmiş $\\bar{R}^2$',
        icerik:
          '<p><span class="k-ref" data-k="belirlilik katsayısı">Belirlilik katsayısı ($R^2$)</span>, bağımlı değişken $Y_i$\'deki toplam değişkenliğin ne kadarlık oranının modeldeki bağımsız değişkenler tarafından açıklandığını gösterir ($0 \\le R^2 \\le 1$). Örneğin $\\text{Tüketim}_i = \\beta_1 + \\beta_2 \\text{Gelir}_i + \\beta_3 \\text{Servet}_i + u_i$ modelinde $R^2 = 0{,}85$ bulunmuşsa, tüketim harcamalarındaki değişimin <strong>%85\'i</strong> gelir ve servet tarafından açıklanmaktadır.</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Kareler Toplamları Ayrışımı, $R^2$ ve Düzeltilmiş $\\bar{R}^2$</span>$$\\underbrace{\\sum (Y_i - \\bar{Y})^2}_{TKT} = \\underbrace{\\sum (\\hat{Y}_i - \\bar{Y})^2}_{AKT} + \\underbrace{\\sum \\hat{u}_i^2}_{KKT}$$ $$R^2 = \\frac{AKT}{TKT} = 1 - \\frac{KKT}{TKT}, \\qquad \\bar{R}^2 = 1 - \\frac{KKT / (n - k)}{TKT / (n - 1)} = 1 - (1 - R^2)\\frac{n - 1}{n - k}$$</div>' +
          '<p>Modele yeni bir bağımsız değişken eklendiğinde $KKT$ hiçbir zaman artmaz (genelde azalır) ve $TKT$ sabit kalır; dolayısıyla $R^2$ <strong>daima artar veya sabit kalır</strong>. Bu şişmeyi düzeltmek için serbestlik derecesi kaybını cezalandıran <span class="k-ref" data-k="düzeltilmiş R2">düzeltilmiş $\\bar{R}^2$</span> kullanılır: yeni eklenen değişkenin $t$ istatistiği mutlak değerce $1$\'den küçükse $\\bar{R}^2$ düşer!</p>',
        turetim: {
          baslik: 'Adım adım ispat: $TKT = AKT + KKT$ ayrışımı',
          adimlar: [
            { islem: '$$Y_i = \\hat{Y}_i + \\hat{u}_i \\implies \\bar{Y} = \\bar{\\hat{Y}}$$', gerekce: 'Her iki tarafı toplayıp $n$\'e bölersek $\\sum \\hat{u}_i = 0$ olduğundan $\\bar{\\hat{Y}} = \\bar{Y}$ elde edilir.' },
            { islem: '$$Y_i - \\bar{Y} = (\\hat{Y}_i - \\bar{Y}) + \\hat{u}_i$$', gerekce: 'Eşitliğin her iki yanından $\\bar{Y}$ çıkarılır: Toplam sapma = Açıklanan sapma + Açıklanamayan sapma.' },
            { islem: '$$\\sum (Y_i - \\bar{Y})^2 = \\sum (\\hat{Y}_i - \\bar{Y})^2 + \\sum \\hat{u}_i^2 + 2 \\underbrace{\\sum (\\hat{Y}_i - \\bar{Y}) \\hat{u}_i}_{0}$$', gerekce: 'Karesi alınıp toplanır. Çapraz terim $\\sum \\hat{Y}_i \\hat{u}_i - \\bar{Y}\\sum \\hat{u}_i = 0$ (çünkü $\\sum \\hat{u}_i = 0$ ve $\\sum X_i \\hat{u}_i = 0$).' }
          ],
          sonuc: '$TKT = AKT + KKT$. Her iki tarafı $TKT$\'ye bölerek $1 = \\frac{AKT}{TKT} + \\frac{KKT}{TKT} \\implies R^2 = \\frac{AKT}{TKT} = 1 - \\frac{KKT}{TKT}$ bulunur.'
        },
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
              '$R^2 = 1 - \\dfrac{KKT}{TKT} = 1 - \\dfrac{' + kkt + '}{' + tkt + '} = ' + String(r2.toFixed(2)).replace('.', ',') + '$ (Y\'deki değişimin %' + Math.round(r2 * 100) + '\'i modelle açıklanmaktadır).'
            ]
          };
        }
      }
    ],
    dogruYanlis: [
      {
        id: 'b04-dy1',
        onerme: '“$Y_i = \\beta_1 + \\beta_2 X_i + u_i$ modelindeki $\\hat{\\beta}_2$\'nin varyansı $X$\'teki değişkenlik ile gözlem sayısı arttıkça yükselmektedir.” (2020–2021 Güz Arasınavı, Soru 4b)',
        dogru: false,
        aciklama: '<strong>Yanlış.</strong> $\\text{Var}(\\hat{\\beta}_2) = \\frac{\\sigma^2}{\\sum(X_i - \\bar{X})^2}$ formülünde $X$\'teki değişkenlik ve gözlem sayısı ($n$) <strong>paydada</strong> yer alır. Dolayısıyla $X$ değişkenliği ve $n$ arttıkça payda büyür ve $\\text{Var}(\\hat{\\beta}_2)$ <strong>azalır</strong> (tahmin daha etkin hâle gelir).'
      },
      {
        id: 'b04-dy2',
        onerme: '“Bir regresyon modelinde açıklayan değişken sayısı arttıkça, kalıntı kareleri toplamı artarken, belirlilik katsayısı azalmaktadır.” (2020–2021 Güz Final Sınavı, Soru 5a)',
        dogru: false,
        aciklama: '<strong>Yanlış — tam tersi!</strong> Modele yeni açıklayan değişken eklendikçe SEKK daha esnek bir uyum sağladığından $KKT = \\sum \\hat{u}_i^2$ <strong>azalır</strong> (veya en kötü ihtimalle sabit kalır); $TKT$ değişmediği için $R^2 = 1 - KKT/TKT$ <strong>artar</strong> (veya sabit kalır). Azalabilen büyüklük $R^2$ değil, düzeltilmiş $\\bar{R}^2$\'dir.'
      }
    ],
    ozetDonus: 'İki tahminci de sapmasızsa varyansı en küçük (en dar yayılımlı) olan en etkindir. Modele ilgisiz bir değişken eklendiğinde bile $KKT$ düşeceğinden $R^2$ yapay olarak artar; bu yüzden farklı değişken sayılı modeller $R^2$ ile değil düzeltilmiş $\\bar{R}^2$ ile karşılaştırılır.'
  };

  /* ================================================================
     BÖLÜM 05 — FONKSİYON KALIPLARI, ESNEKLİK VE COBB–DOUGLAS
     ================================================================ */
  SITE.bolumler['05'] = {
    kod: '05',
    no: 5,
    baslik: 'Fonksiyon Kalıpları: Eğim, Yorum, Esneklik, Polinomlar ve Cobb–Douglas',
    kisaAd: 'Fonksiyon Kalıpları ve Esneklik',
    soru: 'Regresyon çıktısında $\\hat{\\beta}_2 = 0{,}085$ gördüğümüzde “0,085 TL artış” mı, “%8,5 artış” mı yoksa “%0,085 artış” mı demeliyiz?',
    etiketler: ['4 Temel Kalıp', 'Esneklik', 'Polinom (Yaş²)', 'Cobb–Douglas', 'Simülasyon'],
    beceriler: [
      '4 temel fonksiyon kalıbında (Lin-Lin, Log-Lin, Lin-Log, Log-Log) eğimi ($dY/dX$), katsayı yorumunu ve esnekliği ($\\varepsilon_{YX}$) hatasız çıkarmak',
      'polinom modellerde ($\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Yaş} + \\beta_3 \\text{Yaş}^2$) marjinal etkiyi ve dönüm noktasını ($-\\beta_2/(2\\beta_3)$) türetmek',
      'Cobb–Douglas üretim fonksiyonunu logaritma alarak doğrusallaştırmak ve ölçeğe göre getiri ($\\beta_2 + \\beta_3$) yorumu yapmak'
    ],
    sikHata: {
      baslik: 'Log–Lin modelde $\\beta_2$\'yi 100 ile çarpmayı unutmak veya Log–Log ile karıştırmak',
      metin: '<p>$\\ln Y = \\beta_1 + \\beta_2 X$ (Log–Lin) modelinde $X$ 1 birim arttığında $Y$ yaklaşık <strong>$\\%(100 \\cdot \\beta_2)$</strong> değişir (örn. $\\beta_2 = 0{,}085 \\implies \\%8{,}5$). Oysa $\\ln Y = \\beta_1 + \\beta_2 \\ln X$ (Log–Log) modelinde 100 ile çarpılmaz: $X$ %1 artınca $Y$ doğrudan <strong>$\\%\\beta_2$</strong> değişir!</p>'
    },
    adimlar: [
      {
        baslik: 'Dört temel fonksiyon kalıbının karşılaştırma matrisi',
        icerik:
          '<p>Ekonometrik yorumun anahtarı üç değişim türünü bilmektir: <strong>mutlak değişim</strong> ($dY$), <strong>oransal değişim</strong> ($dY/Y = d\\ln Y$) ve <strong>yüzdesel değişim</strong> ($100 \\cdot dY/Y$). <span class="k-ref" data-k="esneklik">Esneklik</span> ise daima $\\varepsilon_{YX} = \\frac{dY}{dX} \\cdot \\frac{X}{Y}$ olarak tanımlanır:</p>' +
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Model Kalıbı</th><th>Denklem</th><th>Eğim ($\\frac{dY}{dX}$)</th><th>$\\beta_2$ Yorumu</th><th>Esneklik ($\\varepsilon_{YX}$)</th></tr></thead><tbody>' +
          '<tr><td><strong>Lin–Lin</strong> (Doğrusal)</td><td>$Y = \\beta_1 + \\beta_2 X$</td><td>$\\beta_2$ (sabit)</td><td>$X$ 1 birim $\\uparrow \\implies Y$ $\\beta_2$ birim değişir</td><td>$\\beta_2 \\cdot \\frac{X}{Y}$ (değişken)</td></tr>' +
          '<tr><td><strong>Log–Lin</strong> (<span class="k-ref" data-k="yarı-logaritmik model">Büyüme</span>)</td><td>$\\ln Y = \\beta_1 + \\beta_2 X$</td><td>$\\beta_2 \\cdot Y$</td><td>$X$ 1 birim $\\uparrow \\implies Y$ %$(100\\beta_2)$ değişir</td><td>$\\beta_2 \\cdot X$</td></tr>' +
          '<tr><td><strong>Lin–Log</strong> (Yarı-Log)</td><td>$Y = \\beta_1 + \\beta_2 \\ln X$</td><td>$\\frac{\\beta_2}{X}$</td><td>$X$ %1 $\\uparrow \\implies Y$ $\\frac{\\beta_2}{100}$ birim değişir</td><td>$\\frac{\\beta_2}{Y}$</td></tr>' +
          '<tr><td><strong>Log–Log</strong> (Çift-Log)</td><td>$\\ln Y = \\beta_1 + \\beta_2 \\ln X$</td><td>$\\beta_2 \\cdot \\frac{Y}{X}$</td><td>$X$ %1 $\\uparrow \\implies Y$ %$\\beta_2$ değişir</td><td>$\\beta_2$ (<strong>sabit!</strong>)</td></tr>' +
          '</tbody></table></div>',
        kutular: [
          {
            tip: 'cozum',
            baslik: 'Çıkmış Sınav Örneği (2020–2021 Final, Soru 2)',
            metin: '<p>Model: $\\ln(\\text{Tüketim}_i) = 0{,}3 + 0{,}2\\,\\ln(\\text{Gelir}_i) + 0{,}6\\,\\text{Servet}_i$</p><ul><li><strong>$\\ln(\\text{Gelir})$ katsayısı ($0{,}2$):</strong> Log–Log ilişkidir. Servet sabitken (<em>ceteris paribus</em>) gelir <strong>%1</strong> arttığında tüketim ortalama <strong>%0,2</strong> artar (tüketimin gelir esnekliği $0{,}2$\'dir).</li><li><strong>Servet katsayısı ($0{,}6$):</strong> Log–Lin ilişkidir. Gelir sabitken servet <strong>1 birim</strong> arttığında tüketim ortalama $100 \\times 0{,}6 = $ <strong>%60</strong> artar.</li></ul>'
          }
        ],
        simulasyon: 'sim-fonksiyon'
      },
      {
        baslik: 'Polinom modeller (Yaş–Ücret) ve Cobb–Douglas üretim fonksiyonu',
        icerik:
          '<p>İktisatta yaş–ücret veya çıktı–maliyet ilişkileri her zaman sabit eğimli değildir. <span class="k-ref" data-k="polinom model">Polinom modeller</span> parametrelerde doğrusallığı koruyarak azalan marjinal etkiyi yakalar:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Karesel Yaş–Ücret Modeli (s. 39–42 &amp; 2020–21 Vize Q3)</span>$$\\text{Ücret}_i = \\beta_1 + \\beta_2 \\text{Yaş}_i + \\beta_3 \\text{Yaş}_i^2 + u_i \\implies \\frac{\\partial \\text{Ücret}}{\\partial \\text{Yaş}} = \\beta_2 + 2\\beta_3 \\text{Yaş}, \\qquad \\text{Yaş}^* = -\\frac{\\beta_2}{2\\beta_3}$$</div>' +
          '<p>$\\beta_2 > 0$ ve $\\beta_3 < 0$ olduğunda yaş arttıkça ücret önce artar (azalan hızla), dönüm noktası $\\text{Yaş}^* = -\\beta_2 / (2\\beta_3)$ noktasında zirve yapar, ardından düşer.</p>' +
          '<p><strong><span class="k-ref" data-k="Cobb-Douglas">Cobb–Douglas Üretim Fonksiyonu</span>:</strong> Çarpımsal model $Q_i = A K_i^{\\beta_2} L_i^{\\beta_3} e^{u_i}$ her iki tarafın doğal logaritması alınarak doğrusallaştırılır:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">Doğrusallaştırılmış Cobb–Douglas Modeli</span>$$\\ln Q_i = \\beta_1 + \\beta_2 \\ln K_i + \\beta_3 \\ln L_i + u_i \\qquad (\\beta_1 = \\ln A)$$</div>' +
          '<p>Burada $\\beta_2$ üretimin sermayeye ($K$) göre esnekliği, $\\beta_3$ üretimin emeğe ($L$) göre esnekliğidir. <strong>Ölçeğe göre getiri</strong> $\\beta_2 + \\beta_3$ toplamıyla ölçülür: toplam $=1$ ise sabit, $>1$ ise artan, $<1$ ise azalan getiri vardır.</p>',
        kutular: [
          {
            tip: 'duzeltme',
            baslik: 'Notlardaki İfade Düzeltmesi (10. Hafta PDF, s. 2)',
            metin: '<p>El yazısı notta “$\\beta_2$\'nin $K$\'ya göre esnekliği” yazılmış. Doğrusu: <strong>$\\beta_2$, üretimin ($Q$ veya $Y$\'nin) sermayeye ($K$) göre esnekliğidir</strong>; $\\beta_3$ ise üretimin emeğe ($L$) göre esnekliğidir.</p>'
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
          { metin: '$Y$ mutlak olarak $40$ birim artar.', dogru: false, geri: '$40$ birim artması için $\\ln X$\'in 1 birim (yaklaşık %100) artması gerekir.' }
        ]
      }
    ],
    ozetDonus: 'Katsayının birimi tamamen fonksiyon kalıbına bağlıdır: Lin–Lin\'de doğrudan $0{,}085$ TL, Log–Lin\'de $100 \\times 0{,}085 = \\%8{,}5$ artış, Log–Log\'da ise %1 artışa karşılık %$0{,}085$ artış (sabit esneklik) anlamına gelir.'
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
    etiketler: ['t Testi (4 Aşama)', 'Güven Aralığı', 'β₂+β₃=1 & β₂=β₃', 'Model 1 (n=1200)', 'Simülasyon'],
    beceriler: [
      'tekil katsayı sınamasını ($H_0: \\beta_j = a$ ve anlamlılık testi $a=0$) 4 aşamalı akademik düzende yürütmek',
      'çift yönlü ($\\pm t_{\\alpha/2; n-k} \\approx \\pm 2$) ve tek yönlü ($\\pm 1{,}645$) kritik değer ayrımını uygulamak',
      'katsayı toplamı ($H_0: \\beta_2 + \\beta_3 = 1$, $+2\\text{Cov}$) ile iki katsayının eşitliği ($H_0: \\beta_2 = \\beta_3$, $-2\\text{Cov}$) testlerini hatasız kurmak',
      'güven aralığını yorumlamak ve standart hata ile aralık genişliği arasındaki ilişkiyi açıklamak'
    ],
    sikHata: {
      baslik: '$\\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3)$ ile $\\text{se}(\\hat{\\beta}_2 - \\hat{\\beta}_3)$ formüllerinde kovaryans işaretini karıştırmak',
      metin: '<p>İki katsayının <strong>toplamında</strong> (örn. Cobb–Douglas ölçeğe göre sabit getiri $\\beta_2 + \\beta_3 = 1$) kovaryans <strong>artı</strong> gelir: $\\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) \\mathbf{+ 2\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}}$. İki katsayının <strong>farkında/eşitliğinde</strong> ($\\beta_2 - \\beta_3 = 0$) ise <strong>eksi</strong> gelir: $\\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) \\mathbf{- 2\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}}$.</p>'
    },
    adimlar: [
      {
        baslik: 'Tekil katsayının sınanması: $t$ testinin 4 aşaması ve güven aralığı',
        icerik:
          '<p>Çoklu doğrusal regresyon $Y_i = \\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki} + u_i$ modelinde tek bir doğrusal kısıt içeren her hipotez <span class="k-ref" data-k="t testi">$t$ testi</span> ile sınanır (10. Hafta PDF, s. 1–2):</p>' +
          '<ol>' +
            '<li><strong>0. Aşama (Hipotezler):</strong> Çift yönlüde $H_0: \\beta_j = a$, $H_1: \\beta_j \\neq a$ (anlamlılık testi için $a = 0$). Tek yönlüde $H_0: \\beta_j \\le a$, $H_1: \\beta_j > a$.</li>' +
            '<li><strong>1. Aşama (Hesaplanan $t$):</strong> $t_{\\text{hes}} = \\dfrac{\\hat{\\beta}_j - a}{\\text{se}(\\hat{\\beta}_j)}$.</li>' +
            '<li><strong>2. Aşama (Tablo $t$):</strong> $sd = n - k$ ile çift yönlüde $\\pm t_{\\alpha/2; n-k}$, tek yönlüde $+t_{\\alpha; n-k}$ (veya $-t_{\\alpha; n-k}$). <em><span class="k-ref" data-k="parmak kuralı">Parmak kuralı</span> ($n \\ge 30, \\alpha = 0{,}05$):</em> çift yönlü $\\pm 2$ ($\\pm 1{,}96$), tek yönlü $\\pm 1{,}645$.</li>' +
            '<li><strong>3. Aşama (Karar):</strong> $|t_{\\text{hes}}| > t_{\\alpha/2; n-k}$ ise $H_0$ <strong>reddedilir</strong> (katsayı istatistiksel olarak anlamlıdır); arada kalırsa $H_0$ reddedilemez.</li>' +
          '</ol>' +
          '<div class="formul-kutu"><span class="formul-etiket">$(1-\\alpha)$ Güven Aralığı</span>$$\\hat{\\beta}_j - t_{\\alpha/2; n-k}\\cdot \\text{se}(\\hat{\\beta}_j) \\;\\le\\; \\beta_j \\;\\le\\; \\hat{\\beta}_j + t_{\\alpha/2; n-k}\\cdot \\text{se}(\\hat{\\beta}_j)$$</div>' +
          '<p>Dikkat (2020–21 Final Q5b): <span class="k-ref" data-k="standart hata">Standart hata</span> $\\text{se}(\\hat{\\beta}_j)$ büyüdükçe <span class="k-ref" data-k="güven aralığı">güven aralığı</span> daralmaz, aksine <strong>genişler</strong> (pozitif ilişki vardır!).</p>',
        kutular: [
          {
            tip: 'duzeltme',
            baslik: 'Dersteki Kapsamlı Uygulama (Model 1, $n = 1200, k = 5, sd = 1195$) ve Not Düzeltmesi',
            metin: '<p>$\\ln(\\text{Ücret}_i) = \\beta_1 + \\beta_2 \\text{Eğitim}_i + \\beta_3 \\text{Deneyim}_i + \\beta_4 \\text{Kıdem}_i + \\beta_5 \\text{Kadın}_i + u_i$ ($R^2 = 0{,}38$):</p>' +
              '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Değişken</th><th>$\\hat{\\beta}_j$</th><th>$\\text{se}(\\hat{\\beta}_j)$</th><th>$t_{\\text{hes}}$ ($H_0: \\beta_j=0$)</th><th>Yorum</th></tr></thead><tbody>' +
              '<tr><td>Sabit ($\\beta_1$)</td><td class="sayi">1,250</td><td class="sayi">(0,100)</td><td class="sayi">[12,50]</td><td>Tüm $X=0$ iken beklenen $\\ln(\\text{Ücret})$</td></tr>' +
              '<tr><td>Eğitim ($\\beta_2$)</td><td class="sayi">0,085</td><td class="sayi">(0,007)</td><td class="sayi">[12,14]</td><td>Eğitim +1 yıl $\\implies$ ücret ortalama +%8,5</td></tr>' +
              '<tr><td>Deneyim ($\\beta_3$)</td><td class="sayi">0,012</td><td class="sayi">(0,004)</td><td class="sayi">[3,00]</td><td>Deneyim +1 yıl $\\implies$ ücret ortalama +%1,2</td></tr>' +
              '<tr><td>Kıdem ($\\beta_4$)</td><td class="sayi">0,006</td><td class="sayi">(0,005)</td><td class="sayi">[1,20]</td><td>Anlamsız ($1{,}20 < 2$)</td></tr>' +
              '<tr><td>Kadın ($\\beta_5$)</td><td class="sayi">−0,180</td><td class="sayi">(0,030)</td><td class="sayi">[−6,00]</td><td>Kadınlar erkeklerden ortalama %18 daha az kazanır</td></tr>' +
              '</tbody></table></div>' +
              '<p><em>Düzeltme (s. 35):</em> El yazısı notta sabit $t = [11{,}35]$ ve kadın $t = [6]$ işaretsiz yazılmıştır; doğru bölme sonuçları $1{,}250/0{,}100 = 12{,}50$, $0{,}085/0{,}007 = 12{,}14$ ve $-0{,}180/0{,}030 = -6{,}00$\'dır. Ayrıca $sd = n - k = 1200 - 5 = 1195$\'tir ($n-k-1$ değil!).</p>'
          }
        ],
        simulasyon: 'sim-t-test'
      },
      {
        baslik: 'Katsayıların doğrusal bileşimi ($\\beta_2 + \\beta_3 = 1$) ve iki katsayının eşitliği ($\\beta_2 = \\beta_3$)',
        icerik:
          '<p>Tek bir doğrusal kısıt içerdiği için hem <strong>ölçeğe göre sabit getiri</strong> hem de <strong>iki değişkenin etkisinin eşitliği</strong> $t$ testi ile sınanır:</p>' +
          '<div class="formul-kutu"><span class="formul-etiket">1) Katsayı Toplamı (Cobb–Douglas Ölçeğe Göre Sabit Getiri: $H_0: \\beta_2 + \\beta_3 = 1$)</span>$$t_{\\text{hes}} = \\frac{\\hat{\\beta}_2 + \\hat{\\beta}_3 - 1}{\\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3)}, \\qquad \\text{se}(\\hat{\\beta}_2 + \\hat{\\beta}_3) = \\sqrt{\\text{Var}(\\hat{\\beta}_2) + \\text{Var}(\\hat{\\beta}_3) + 2\\,\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)}$$</div>' +
          '<div class="formul-kutu"><span class="formul-etiket">2) İki Katsayının Eşitliği ($H_0: \\beta_3 = \\beta_4 \\iff \\beta_3 - \\beta_4 = 0$)</span>$$t_{\\text{hes}} = \\frac{\\hat{\\beta}_3 - \\hat{\\beta}_4}{\\text{se}(\\hat{\\beta}_3 - \\hat{\\beta}_4)}, \\qquad \\text{se}(\\hat{\\beta}_3 - \\hat{\\beta}_4) = \\sqrt{\\text{Var}(\\hat{\\beta}_3) + \\text{Var}(\\hat{\\beta}_4) - 2\\,\\text{Cov}(\\hat{\\beta}_3, \\hat{\\beta}_4)}$$</div>',
        kutular: [
          {
            tip: 'cozum',
            baslik: 'Dersteki Uygulama (s. 37, Soru 4): Deneyim ve Kıdemin Etkileri Eşit mi?',
            metin: '<p>Model 1\'de $\\hat{\\beta}_3 = 0{,}012$, $\\hat{\\beta}_4 = 0{,}006$, $\\text{Var}(\\hat{\\beta}_3) = 0{,}000016$, $\\text{Var}(\\hat{\\beta}_4) = 0{,}000025$ ve $\\text{Cov}(\\hat{\\beta}_3, \\hat{\\beta}_4) = 0{,}000008$ verilmiştir.</p>' +
              '<ol><li><strong>0. Aşama:</strong> $H_0: \\beta_3 = \\beta_4$ ($\\beta_3 - \\beta_4 = 0$), $H_1: \\beta_3 \\neq \\beta_4$.</li>' +
              '<li><strong>1. Aşama:</strong> $\\text{se}(\\hat{\\beta}_3 - \\hat{\\beta}_4) = \\sqrt{0{,}000016 + 0{,}000025 - 2(0{,}000008)} = \\sqrt{0{,}000025} = 0{,}005$. Buradan $t_{\\text{hes}} = \\frac{0{,}012 - 0{,}006}{0{,}005} = 1{,}20$.</li>' +
              '<li><strong>2–3. Aşama:</strong> $t_{\\text{tablo}} = \\pm 2$. $-2 < 1{,}20 < 2$ olduğu için <strong>$H_0$ reddedilemez</strong>: deneyim ve kıdemin ücrete etkileri arasında istatistiksel olarak anlamlı bir fark yoktur.</li></ol>'
          },
          {
            tip: 'duzeltme',
            baslik: 'Notlardaki İşaret & Terim Düzeltmesi (10. Hafta PDF, s. 4)',
            metin: '<p>Ders defterinin 4. sayfasında $\\text{Var}(\\hat{\\beta}_2 + \\hat{\\beta}_3)$ açılımında $+2\\text{Cov}(\\hat{\\beta}_2, \\hat{\\beta}_3)$ öncesindeki artı işareti unutulmuş, ayrıca $\\text{se}$ altına “standart sapma” yazılmıştır. Tahmincinin dağılımı söz konusu olduğunda doğru terim <strong>standart hata</strong> (<em>standard error</em>) olur.</p>'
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
          var seDiff = Math.sqrt(v3 + v4 - 2 * cov); // 0.005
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
        aciklama: '<strong>Yanlış.</strong> Güven aralığı $\\hat{\\beta}_j \\pm t_{\\alpha/2; n-k} \\cdot \\text{se}(\\hat{\\beta}_j)$ olup aralığın toplam genişliği $2 \\cdot t_{\\alpha/2; n-k} \\cdot \\text{se}(\\hat{\\beta}_j)$\'dir. Dolayısıyla standart hata arttıkça güven aralığı <strong>genişler</strong> (aralarında <strong>pozitif</strong> ilişki vardır).'
      }
    ],
    ozetDonus: 'Tekil katsayı, katsayı toplamı veya iki katsayının eşitliği gibi tek bir doğrusal kısıt içeren her iddiada $t_{\\text{hes}}$ hesaplanır ve $sd = n - k$ ile tablo eşiği karşılaştırılır. Hesaplanan $t$ ret bölgesine düştüğünde örnekleme tesadüfü ihtimali $\\alpha$\'dan küçük olduğundan $H_0$ reddedilir.'
  };
})(window);
