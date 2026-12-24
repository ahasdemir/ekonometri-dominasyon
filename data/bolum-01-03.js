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
    beceriler: [
      'Ekonometri, kuramsal iktisat ve matematiksel iktisattan farklı olarak modele stokastik hata terimi ($u_i$) ekler ve gerçek verilerle tahmin, hipotez sınaması ve yordama yapar',
      'İktisadi veriler yatay kesit, zaman serisi ve panel veri olarak üç ana yapıda; oransal, aralıklı, sıralı ve isimsel olmak üzere dört ölçme ölçeğinde sınıflanır',
      'Regresyon (bağlanım) $X$ veri iken $Y$’nin koşullu ortalamasını ($E(Y_i \\mid X_i)$) tahmin eden tek yönlü bir çözümdür; korelasyon (ilinti) ise simetriktir ve tek başına nedensellik kanıtlamaz',
      'Hata terimi ($u_i$) modele alınmayan dış etkenleri, ölçüm hatalarını ve insan davranışındaki rassallığı toplar; örneklem kalıntısı ($\\hat{u}_i = Y_i - \\hat{Y}_i$) ise bunun örneklemdeki karşılığıdır',
      'Anakütle Regresyon Fonksiyonu (ARF) bilinmeyen gerçek doğruyu temsil eder; Örneklem Regresyon Fonksiyonu (ÖRF) örneklemden örnekleme değişerek onu tahmin eder'
    ],
    sikHata: {
      baslik: 'Korelasyon bulunca nedensellik kanıtlandığını sanmak',
      metin: '<p>İki değişkenin birlikte hareket etmesi, birinin diğerine neden olduğunu göstermez. Yaz aylarında dondurma satışları ile boğulma vakaları aynı anda artar; fakat dondurma boğulmaya yol açmaz, ikisini de artıran ortak etken sıcaklıktır. İstatistik yalnızca birlikte hareketin yönünü ve gücünü ölçer; nedensellik yönü veriden değil, iktisat teorisinden ve araştırma tasarımından gelir.</p>'
    },
    adimlar: [
      {
        baslik: 'Teoriden ekonometrik modele',
        baglam: '<p>İktisat derslerinde bir tüketici için “gelir artınca tüketim artar” ya da bir firma için “fiyat yükselince talep azalır” gibi yön belirten önermelerle karşılaşırız. Politika kararları alırken ise yön tek başına yetmez: “Hane geliri 100 TL arttığında tüketim ortalama kaç TL artar?” sorusuna sayısal bir yanıt gerekir. Ekonometri, kuramsal iktisadın bu nitel önermelerini gerçek verilerle ölçülebilir ve sınanabilir modellere dönüştürür.</p>',
        tahmin: {
          id: 'b01-t1',
          kok: 'Keynes, “gelir arttıkça tüketim artar ama gelirdeki artış kadar artmaz” ($0 < MPC < 1$) der. Bu ifadeyi gerçek verilerle ölçüp $MPC = 0{,}75$ gibi bir sayıya dönüştüren disiplin hangisidir?',
          siklar: [
            { metin: 'Kuramsal iktisat', dogru: false, geri: 'Kuramsal iktisat ilişkinin yönünü ve sınırlarını ($0 < MPC < 1$) söyler, sayısal ölçüm yapmaz.' },
            { metin: 'Matematiksel iktisat', dogru: false, geri: 'Matematiksel iktisat kuramı kesin (deterministik) bir denkleme döker ($C = \\beta_1 + \\beta_2 Y$), gerçek veriyle tahmin etmez.' },
            { metin: 'Ekonometri', dogru: true, geri: 'Ekonometri iktisat kuramına görgül (ampirik) içerik katar, hata terimi ekler ve verilerle tahmin ile sınama yapar.' }
          ]
        },
        icerik:
          '<p>Sözcük anlamıyla <span class="k-ref" data-k="ekonometri">ekonometri</span>, “ekonomik ölçüm” demektir. İktisadi aktörlerin (tüketici, firma, devlet) belirli <em>kısıtlar</em> altında (bütçe, teknoloji, vergi geliri) <em>amaç fonksiyonlarını</em> (fayda, kâr, toplumsal refah) ençoklamaya çalıştığı kuramsal çerçeveyi veriyle buluşturur. Üç temel görevi vardır: ekonomik ilişkilerin sayısal ölçümü, ekonomik önsavların (hipotezlerin) sınanması ve yordama (öngörü ile politika değerlendirmesi).</p>' +
          '<p>Bir ekonometrik araştırma sekiz aşamada yürütülür:</p>' +
          '<ol>' +
            '<li><strong>Kuram ya da önsavın oluşturulması:</strong> İktisat teorisinden sınanabilir bir iddia çıkarılır (örneğin Keynesyen tüketim kuramında marjinal tüketim eğilimi $0 < \\beta_2 < 1$ aralığındadır).</li>' +
            '<li><strong>Matematiksel modelin belirlenmesi:</strong> $Y = \\beta_1 + \\beta_2 X$. Bu denklem <em>deterministiktir</em>; aynı gelire sahip herkesin kuruşu kuruşuna aynı tüketimi yapacağını varsayar.</li>' +
            '<li><strong>Ekonometrik modelin belirlenmesi:</strong> $Y_i = \\beta_1 + \\beta_2 X_i + u_i$. Aynı gelire sahip iki haneden biri kira, çocuk eğitimi ya da tasarruf alışkanlığı yüzünden farklı harcama yapar. Bu bireysel sapmalar stokastik <span class="k-ref" data-k="hata terimi">hata terimi</span> $u_i$ ile modele katılır.</li>' +
            '<li><strong>Verilerin elde edilmesi:</strong> Araştırmanın analiz birimine (birey, hane, firma, il, ülke) uygun yatay kesit, zaman serisi veya panel veri derlenir.</li>' +
            '<li><strong>Parametrelerin tahmin edilmesi:</strong> SEKK (OLS) gibi yöntemlerle bilinmeyen anakütle parametrelerinin ($\\beta_1, \\beta_2$) örneklem tahminleri ($\\hat{\\beta}_1, \\hat{\\beta}_2$) hesaplanır.</li>' +
            '<li><strong>Önsav (hipotez) sınaması:</strong> $t$ ve $F$ testleriyle elde edilen sayıların tesadüf mü yoksa istatistiksel olarak anlamlı bir iktisadi etki mi olduğu sınanır.</li>' +
            '<li><strong>Öngörü (yordama):</strong> Geçerliliği sınanmış model, gelecek dönemler veya yeni birimler için tahmin üretir.</li>' +
            '<li><strong>Politika ve karar amaçlı kullanım:</strong> Vergi indirimi, asgari ücret artışı veya eğitim yatırımı gibi kararların olası etkileri ölçülür.</li>' +
          '</ol>',
        kutular: [
          {
            tip: 'ek',
            baslik: 'İktisadi veri türleri ve analiz birimi',
            metin: '<ul><li><strong><span class="k-ref" data-k="yatay kesit">Yatay kesit verisi</span>:</strong> Tek bir zaman diliminde birden fazla birimin (birey, hane, firma, il) gözlemlenmesidir. Örneğin 2025 yılında 1.200 çalışanın ücreti, eğitimi ve deneyimi.</li><li><strong><span class="k-ref" data-k="zaman serisi">Zaman serisi verisi</span>:</strong> Tek bir birimin ardışık dönemlerde izlenmesidir. Örneğin Türkiye’nin 1990–2025 yıllık GSYH ve enflasyon serisi. Gözlemler zamana göre sıralı olduğundan otokorelasyon riski taşır.</li><li><strong><span class="k-ref" data-k="panel veri">Panel (karma) veri</span>:</strong> Aynı birimlerin birden fazla dönem boyunca izlenmesidir. Örneğin 81 ilin 2010–2025 işsizlik oranları veya ABD PSID hane halkı paneli.</li></ul>'
          },
          {
            tip: 'ek',
            baslik: 'Ölçme ölçekleri ve veri doğruluğu',
            metin: '<p>Veriler aldıkları değerlere göre <strong>nicel</strong> (sayısal: gelir, fiyat, faiz, para arzı) ve <strong>nitel</strong> (kategorik: cinsiyet, medeni durum, şehir, mezuniyet) olarak ayrılır. <span class="k-ref" data-k="ölçme ölçekleri">Ölçme ölçekleri</span> dört basamakta sınıflanır:</p>' +
              '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Ölçek türü</th><th>Özellik</th><th>İktisadi örnek</th></tr></thead><tbody>' +
              '<tr><td><strong>Oransal (Ratio)</strong></td><td>Gerçek sıfır noktası vardır; oran ($Y_1/Y_2$) ve fark ($Y_1-Y_2$) anlamlıdır.</td><td>Gelir, GSYH, fiyat, üretim, yaş</td></tr>' +
              '<tr><td><strong>Aralıklı (Interval)</strong></td><td>Farklar anlamlıdır ama sıfır noktası keyfidir; oran anlamsızdır.</td><td>Takvim yılı, Celsius sıcaklık, bazı endeksler</td></tr>' +
              '<tr><td><strong>Sıralı (Ordinal)</strong></td><td>Büyüklük sıralaması vardır ($A > B > C$), fakat aralarındaki mesafe eşit değildir.</td><td>Kredi notu (AAA, AA, B), memnuniyet ölçeği (1–5), eğitim kademesi</td></tr>' +
              '<tr><td><strong>İsimsel (Nominal)</strong></td><td>Yalnızca kategori etiketi taşır; sıralama veya aritmetik yapılamaz, modele kukla değişkenle girer.</td><td>Cinsiyet, yaşanılan şehir, sektör, medeni durum</td></tr>' +
              '</tbody></table></div>' +
              '<p>İktisadi veriler çoğunlukla deneysel olmadığından gözlem ve ölçüm hataları, anketlerde yanıt alamama, örnekleme yanlılığı ve makro düzeyde toplulaştırma (<em>aggregation</em>) kayıpları içerebilir. Ekonometrik tahminin güvenilirliği her zaman verinin kalitesiyle sınırlıdır.</p>'
          },
          {
            tip: 'cozum',
            baslik: 'Örnek uygulama: Türkiye tüketim–GSYH modeli (1987–2006)',
            metin: '<p>Türkiye’nin 1987–2006 ($n = 20$ yıllık zaman serisi) özel nihai tüketim harcamaları ($Y$, milyon TL) ve GSYH ($X$, milyon TL) verileriyle Keynesyen tüketim fonksiyonu SEKK ile tahmin edildiğinde şu sonuç elde edilir:</p>' +
              '$$\\hat{Y}_i = 8{,}03 + 0{,}593 X_i, \\qquad \\text{se}(\\hat{\\beta}_1) = 1{,}855, \\quad \\text{se}(\\hat{\\beta}_2) = 0{,}0170, \\quad \\hat{\\sigma} = 1{,}748, \\quad r^2 = 0{,}985$$' +
              '<ul><li><strong>Eğim yorumu (marjinal tüketim eğilimi):</strong> $\\hat{\\beta}_2 = 0{,}593 \\in (0,1)$ Keynesyen kuramla uyumludur; GSYH 1 TL arttığında özel tüketimin ortalama 59,3 kuruş artması beklenir.</li>' +
              '<li><strong>Sabit terime dikkat:</strong> $\\hat{\\beta}_1 = 8{,}03$ mekanik olarak “GSYH sıfırken tüketim 8,03 milyon TL’dir” der; ancak $X = 0$ gözlem aralığının tamamen dışındadır ve gerçek hayatta mümkün değildir. Bu nedenle sabit terimin mekanik okuması her zaman iktisadi anlam taşımaz.</li>' +
              '<li><strong>Varyanslar:</strong> Standart hataların karesi alınarak $\\widehat{\\text{Var}}(\\hat{\\beta}_1) = 1{,}855^2 \\approx 3{,}441$, $\\widehat{\\text{Var}}(\\hat{\\beta}_2) = 0{,}0170^2 \\approx 0{,}00029$ ve $\\hat{\\sigma}^2 = 1{,}748^2 \\approx 3{,}056$ bulunur.</li></ul>'
          }
        ],
        gecis: 'Gerçek hayatta bir iktisadi sonuç tek bir değişkene bağlı kalmaz; modele almadığımız etkenler nereye gider?'
      },
      {
        baslik: 'Çoklu modelleme, sistematik kısım ve hata terimi',
        baglam: '<p>Aynı yıl üniversiteden mezun olmuş iki çalışanın aynı maaşı alması nadirdir. Birinin iş deneyimi, yabancı dili, çalıştığı sektör, ailesinin desteği ya da kişisel becerileri farklıdır. İktisatta bir sonucun oluşumunu açıklarken çoğu zaman fiziki sermaye, beşeri sermaye (eğitim, sağlık, deneyim) ve sosyal sermaye (güven, ilişkiler ağı, kurumlar) gibi birden fazla etken birlikte çalışır.</p>',
        icerik:
          '<p>“Regresyon” (Türkçe karşılığı: <em>bağlanım</em>) terimini istatistiğe kazandıran Sir Francis Galton, çok uzun ya da çok kısa boylu anne-babaların çocuklarının ortalama boyunun toplum ortalamasına doğru çekildiğini (“sıradanlığa çekilme”) gözlemlemiştir. Modern ekonometride regresyon, bir bağımlı değişken $Y$’nin <strong>koşullu ortalama değerini</strong> açıklayıcı değişkenler $X$ cinsinden tahmin etmektir.</p>' +
          '<p>Birden fazla açıklayıcı değişkenle kurulan genel modeli iki parçaya ayırırız: açıklanan sistematik kısım ve sistematik olmayan hata terimi:</p>' +
          '$$Y_i = \\underbrace{\\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki}}_{\\text{Sistematik kısım } E(Y_i \\mid X_i)} + \\underbrace{u_i}_{\\text{Hata terimi}}$$' +
          '<p>Buradaki <strong>hata terimi ($u_i$)</strong> işlem hatası demek değildir; bağımlı değişken $Y_i$’yi etkilediği hâlde modele açıkça yazmadığımız etkenlerin toplamıdır. Başlıca yedi kaynağı vardır:</p>' +
          '<ol>' +
            '<li><strong>Kuramın belirsizliği veya eksikliği:</strong> İktisat teorisi $Y$’yi etkileyen tüm değişkenleri her zaman eksiksiz belirleyemez.</li>' +
            '<li><strong>Veri eksikliği ve dışlanan değişkenler:</strong> Verisi bulunmayan ya da ölçülmesi güç etkenler (ücret modelinde doğuştan gelen yetenek, motivasyon, aile desteği gibi).</li>' +
            '<li><strong>Yalınlık ilkesi (<em>parsimony</em>):</strong> Ortak etkisi küçük yüzlerce değişkeni modele koymak yerine en temel açıklayıcıları tutup ufak etkileri $u_i$’de bırakmak.</li>' +
            '<li><strong>İnsan davranışlarındaki içsel rassallık:</strong> Tüm şartlar özdeş olsa bile bireylerin anlık tercihleri değişebilir.</li>' +
            '<li><strong>Yaklaşık değişkenler (<em>proxy variables</em>):</strong> Gerçek değişkenin (sürekli gelir veya yetenek gibi) yerine kullanılan yaklaşık ölçümün taşıdığı farklar.</li>' +
            '<li><strong>Ölçüm hataları:</strong> Ankette gelirin yanlış beyan edilmesi veya veride yuvarlama farkları.</li>' +
            '<li><strong>Bilinmeyen fonksiyon kalıbı:</strong> Gerçekte hafif eğrisel olan bir ilişkiyi doğrusal bir doğruyla yaklaşık temsil etmek.</li>' +
          '</ol>',
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Bağlanım (regresyon) ile ilinti (korelasyon) farkı',
            metin: '<p>İki yöntem yakından ilişkili olsa da kavramsal olarak temel bir fark taşır:</p>' +
              '<ul><li><strong>İlinti (korelasyon) çözümlemesi simetriktir:</strong> İki değişken arasındaki doğrusal ilişkinin gücünü ölçer ($r_{XY} = r_{YX}$). Bağımlı ve bağımsız değişken ayrımı yoktur; iki değişken de rassal kabul edilir ve tek yönlü bir açıklama iddiası taşımaz.</li>' +
              '<li><strong>Bağlanım (regresyon) çözümlemesi tek yönlüdür (asimetriktir):</strong> Bağımlı değişken $Y$’nin rassal, açıklayıcı değişken $X$’in ise tekrarlı örneklemlerde sabit değerler aldığı varsayılır; amaç $X$ veri iken $Y$’nin koşullu ortalamasını ($E(Y \\mid X)$) tahmin etmektir.</li></ul>'
          }
        ],
        sikHata: true,
        gecis: 'Anakütledeki tüm bireyleri gözlemleyemediğimize göre, elimizdeki sınırlı örneklemden gerçek ilişkiye nasıl yaklaşırız?'
      },
      {
        baslik: 'Anakütle ve örneklem regresyon fonksiyonları',
        baglam: '<p>Türkiye’deki tüm çalışanların ücret ve eğitim bilgisine, yani anakütlenin tamamına ulaşmak hem çok maliyetlidir hem de çoğu zaman olanaksızdır. Anakütlede belirli bir gelir düzeyi $X_i$’ye sahip ailelerin tüketim harcamaları $Y_i$ tek bir sayı değil, bir koşullu olasılık dağılımı oluşturur. Bu dağılımların ortalamalarını ($E(Y \\mid X_i)$) birleştiren kuramsal doğruya <span class="k-ref" data-k="ARF">Anakütle Regresyon Fonksiyonu (ARF)</span> denir.</p>',
        icerik:
          '<p>Anakütlenin tamamı yerine rastgele çekilen bir örneklemle (örneğin $n = 1200$ çalışanla) <span class="k-ref" data-k="ÖRF">Örneklem Regresyon Fonksiyonu (ÖRF)</span> tahmin ederiz:</p>' +
          '$$\\text{ARF: } Y_i = \\beta_1 + \\beta_2 X_i + u_i \\qquad \\Longleftrightarrow \\qquad \\text{ÖRF: } Y_i = \\hat{\\beta}_1 + \\hat{\\beta}_2 X_i + \\hat{u}_i = \\hat{Y}_i + \\hat{u}_i$$' +
          '<p>Gösterimde tutarlı bir ayrım izleriz: üzerinde <strong>şapka olmayan</strong> simgeler ($\\beta_1, \\beta_2, u_i, \\sigma^2$) anakütledeki bilinmeyen gerçek değerleri; üzerinde <strong>şapka olan</strong> simgeler ($\\hat{\\beta}_1, \\hat{\\beta}_2, \\hat{Y}_i, \\hat{u}_i, \\hat{\\sigma}^2$) ise elimizdeki örneklemden hesaplanan tahminleri gösterir.</p>' +
          '<p>Aynı anakütleden ($Y_i = 17 + 0{,}6 X_i + u_i$) çekilen iki farklı rastsal örneklem iki farklı ÖRF doğrusu üretir (örneğin $\\hat{Y}_i = 24{,}5 + 0{,}509 X_i$ ve $\\hat{Y}_i = 17{,}2 + 0{,}576 X_i$). Gerçek ARF hiç kıpırdamaz, ama ÖRF örneklemden örnekleme salınır.</p>',
        simulasyon: 'sim-arf-orf',
        turetim: {
          baslik: 'Türetimi göster: Koşullu ortalama tanımından $E(u_i \\mid X_i) = 0$',
          adimlar: [
            { islem: '$$u_i = Y_i - E(Y \\mid X_i) \\iff Y_i = E(Y \\mid X_i) + u_i$$', gerekce: 'Tekil bir gözlemin ($Y_i$) aynı $X_i$ düzeyindeki anakütle ortalamasından ($E(Y \\mid X_i)$) sapması rassal hata terimi $u_i$ olarak tanımlanır.' },
            { islem: '$$E(Y_i \\mid X_i) = E\\!\\left[E(Y \\mid X_i) \\mid X_i\\right] + E(u_i \\mid X_i)$$', gerekce: 'Her iki tarafın $X_i$’ye koşullu beklenen değeri alınır ve beklenen değerin doğrusallığı kullanılır.' },
            { islem: '$$E(Y_i \\mid X_i) = E(Y \\mid X_i) + E(u_i \\mid X_i)$$', gerekce: '$E(Y \\mid X_i)$ belirli bir $X_i$ düzeyi için sabit bir sayı olduğundan, bir sabitin beklenen değeri yine kendisine eşittir.' }
          ],
          sonuc: '$E(Y_i \\mid X_i)$ terimleri iki taraftan birbirini götürür ve $E(u_i \\mid X_i) = 0$ elde edilir. Regresyon doğrusu her $X_i$ düzeyinde $Y$’nin koşullu ortalamasından geçer.'
        },
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Hata terimi ($u_i$) ile kalıntı ($\\hat{u}_i$) arasındaki fark',
            metin: '<p>Bir gözlemin gerçek (bilinmeyen) ARF doğrusuna dikey uzaklığı <strong>hata terimi $u_i$</strong>’dir; ARF’yi bilmediğimiz için $u_i$’yi doğrudan gözlemleyemeyiz. Aynı gözlemin bizim çizdiğimiz ÖRF doğrusuna dikey uzaklığı ise <strong>kalıntı $\\hat{u}_i = Y_i - \\hat{Y}_i$</strong>’dir ve veriden tek tek hesaplanabilir. Ekonometrik çıkarsama, gözlenebilen $\\hat{u}_i$ kalıntılarını kullanarak gözlenemeyen $u_i$ ve $\\beta$ hakkında güvenilir sonuçlar çıkarmaya dayanır.</p>'
          }
        ]
      }
    ],
    sorular: [
      {
        id: 'b01-s1',
        kok: 'Aşağıdakilerden hangisi bir yatay kesit (cross-section) veri setine örnektir?',
        siklar: [
          { metin: 'Türkiye’nin 1980–2025 arası yıllık enflasyon oranları', dogru: false, geri: 'Tek bir ülkenin farklı yıllardaki gözlemi zaman serisidir.' },
          { metin: '2025 yılında Hacettepe Üniversitesindeki 400 öğrencinin not ortalaması ve haftalık çalışma saati', dogru: true, geri: 'Tek bir zaman diliminde birden fazla analiz birimi (öğrenci) gözlemlenmektedir.' },
          { metin: '50 firmanın 2015–2025 yılları arasındaki yıllık kâr ve Ar-Ge harcamaları', dogru: false, geri: 'Hem çok birim hem çok dönem bulunduğu için bu bir panel veri setidir.' }
        ]
      },
      {
        id: 'b01-s2',
        kok: 'Örneklem Regresyon Fonksiyonunda $\\hat{u}_i = Y_i - \\hat{Y}_i$ büyüklüğü ile $u_i = Y_i - E(Y_i \\mid X_i)$ büyüklüğü arasındaki temel fark nedir?',
        siklar: [
          { metin: 'Hiçbir fark yoktur; ikisi de her zaman aynı sayıya eşittir.', dogru: false, geri: '$\\hat{\\beta}_1, \\hat{\\beta}_2$ gerçek $\\beta_1, \\beta_2$’den örnekleme hatası kadar saptığı için $\\hat{u}_i$ ve $u_i$ farklıdır.' },
          { metin: '$u_i$ anakütle hata terimidir ve gözlemlenemez; $\\hat{u}_i$ ise örneklem kalıntısıdır ve hesaplanabilir.', dogru: true, geri: 'Gerçek ARF bilinmediğinden $u_i$ gözlemlenemez; elimizdeki örneklem tahmininden $\\hat{u}_i$ kalıntılarını hesaplarız.' },
          { metin: '$u_i$ yalnızca doğrusal olmayan modellerde ortaya çıkar.', dogru: false, geri: 'Hata terimi tüm stokastik ekonometrik modellerde bulunur.' }
        ]
      }
    ],
    dogruYanlis: [
      {
        id: 'b01-dy1',
        onerme: '“X ile Y arasında korelasyon ilişkisi olması, bu iki değişken arasında nedensellik ilişkisi olduğunu işaret eder.” (2020–2021 Güz Arasınavı, Soru 4a)',
        dogru: false,
        aciklama: 'Korelasyon yalnızca iki değişkenin birlikte (doğrusal) hareket etme derecesini ölçer; nedensellik yönünü göstermez. Üçüncü bir gizli değişken (ortak neden) ya da tesadüfi trend güçlü korelasyon yaratabilir. Nedensellik ekonometride iktisat teorisi ve dışsallık varsayımıyla kurulur.'
      },
      {
        id: 'b01-dy2',
        onerme: '“$E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i$ eşitliğinin sağlanması için bağımsız değişken ile hata terimi arasında ilişki olmaması ($E(u_i \\mid X_i) = 0$) varsayımı yeterlidir.” (2020–2021 Güz Arasınavı, Soru 4c)',
        dogru: true,
        aciklama: '$Y_i = \\beta_1 + \\beta_2 X_i + u_i$ modelinin $X_i$’ye koşullu beklenen değeri alındığında $E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i + E(u_i \\mid X_i)$ elde edilir. $E(u_i \\mid X_i) = 0$ (sıfır koşullu ortalama) sağlandığında son terim sıfırlanır ve $E(Y_i \\mid X_i) = \\beta_1 + \\beta_2 X_i$ olur.'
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
    beceriler: [
      'SEKK yöntemi kalıntı kareler toplamını ($KKT = \\sum \\hat{u}_i^2$) en küçük yapan $(\\hat{\\beta}_1, \\hat{\\beta}_2)$ değerlerini birinci derece koşullarıyla (normal denklemler) bulur',
      'Model 1 (sabit terimli), Model 2 (orijinden geçen: $\\hat{\\beta}_2 = \\sum X_i Y_i / \\sum X_i^2$) ve Model 3 (yalnız sabit: $\\hat{\\beta}_1 = \\bar{Y}$) aynı minimizasyon mantığının üç özel biçimidir',
      'Sabit terimli her SEKK doğrusu $(\\bar{X}, \\bar{Y})$ noktasından geçer ve beş cebirsel özelliği ($\\sum \\hat{u}_i = 0$, $\\sum \\hat{u}_i X_i = 0$, $\\sum \\hat{u}_i \\hat{Y}_i = 0$, $\\bar{\\hat{Y}} = \\bar{Y}$) kendiliğinden sağlar',
      'Toplam ($\\sum$), beklenen değer ($E[\\cdot]$), varyans ($\\text{Var}(aX+b)=a^2\\text{Var}(X)$) ve kovaryans kuralları dersin tüm teorik ispatlarının temelini oluşturur',
      'Ölçüm birimi ölçeklendiğinde ($Y^* = w_1 Y$, $X^* = w_2 X$) katsayılar ve standart hatalar aynı oranda değişir; $t$ istatistiği ve $R^2$ değişmez'
    ],
    sikHata: {
      baslik: 'Kalıntıların toplamını ($\\sum \\hat{u}_i$) minimize etmeye çalışmak',
      metin: '<p>Kalıntıların kendisi yerine karelerinin toplamını ($\\sum \\hat{u}_i^2$) en küçük yaparız; çünkü artı ve eksi kalıntılar birbirini götürür. Örneğin $+100$ ve $-100$ hata yapan çok kötü bir doğru bile $\\sum \\hat{u}_i = 0$ verir. Karesini almak üç sorunu birden çözer: tüm hataları pozitif kılar, büyük sapmalara daha ağır ceza verir ve her noktada türevlenebilir pürüzsüz bir amaç fonksiyonu üretir.</p>'
    },
    adimlar: [
      {
        baslik: 'SEKK amaç fonksiyonu, ham toplam formülü ve sapma biçimi',
        baglam: '<p>Beş öğrencinin haftalık çalışma saati ile sınav puanını bir eksen takımına işaretlediğimizi düşünelim. Bu beş noktanın arasından sonsuz sayıda doğru geçirebiliriz. Hangisinin veriyi en iyi temsil ettiğine karar vermek için, her gözlemin doğrudan ne kadar uzakta kaldığını ölçen açık bir kural gerekir.</p>',
        icerik:
          '<p><span class="k-ref" data-k="SEKK">Sıradan En Küçük Kareler (SEKK / OLS)</span> yöntemi şu kuralı koyar: her noktanın doğruya olan dikey mesafesini (<span class="k-ref" data-k="kalıntı">kalıntı</span> $\\hat{u}_i = Y_i - \\hat{Y}_i$) al, karesini hesapla, hepsini topla ve bu <strong>Kalıntı Kareler Toplamını ($KKT = \\sum \\hat{u}_i^2$) en küçük yapan</strong> $(\\hat{\\beta}_1, \\hat{\\beta}_2)$ ikilisini seç:</p>' +
          '$$\\min_{\\hat{\\beta}_1, \\hat{\\beta}_2} \\sum_{i=1}^n \\hat{u}_i^2 = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i)^2$$' +
          '$$\\hat{\\beta}_2 = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\frac{\\sum (X_i - \\bar{X})Y_i}{\\sum (X_i - \\bar{X})^2} = \\frac{n\\sum X_i Y_i - (\\sum X_i)(\\sum Y_i)}{n\\sum X_i^2 - (\\sum X_i)^2}, \\qquad \\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$$' +
          '<p>Formülde $\\hat{\\beta}_2$’nin payı $X$ ile $Y$’nin birlikte ne kadar hareket ettiğini (örneklem kovaryansının payı), paydası ise $X$’in kendi başına ne kadar değiştiğini (örneklem varyansının payı) ölçer. Yani eğim katsayısı, $X$’teki 1 birimlik değişime karşılık $Y$’nin ortalama kaç birim hareket ettiğini gösteren orandır. Sınavda ortalamadan sapmalar yerine doğrudan $\\sum X_i$, $\\sum Y_i$, $\\sum X_i Y_i$ ve $\\sum X_i^2$ verilirse sağdaki ham toplam formülü kullanılır.</p>',
        simulasyon: 'sim-ols',
        turetim: {
          baslik: 'Türetimi göster: Model 1 için $\\hat{\\beta}_1$ ve $\\hat{\\beta}_2$ (FOC)',
          adimlar: [
            { islem: '$$S(\\hat{\\beta}_1, \\hat{\\beta}_2) = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i)^2$$', gerekce: 'Amaç fonksiyonu yazılır. Minimum noktada her iki parametreye göre kısmi türevler sıfır olmalıdır (birinci derece koşulları, FOC).' },
            { islem: '$$\\frac{\\partial S}{\\partial \\hat{\\beta}_1} = -2 \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i) = 0 \\implies \\sum Y_i - n\\hat{\\beta}_1 - \\hat{\\beta}_2 \\sum X_i = 0$$', gerekce: '1. Normal denklem: Her iki tarafı $-2$ ve ardından $n$’e bölersek $\\bar{Y} - \\hat{\\beta}_1 - \\hat{\\beta}_2 \\bar{X} = 0 \\implies \\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$ elde edilir. Geometrik olarak SEKK doğrusu daima $(\\bar{X}, \\bar{Y})$ ağırlık merkezinden geçer.' },
            { islem: '$$\\frac{\\partial S}{\\partial \\hat{\\beta}_2} = -2 \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i) X_i = 0$$', gerekce: '2. Normal denklem: $-2$’ye bölersek $\\sum \\hat{u}_i X_i = 0$ bulunur (kalıntılar $X$ ile tamamen ilişkisizdir).' },
            { islem: '$$\\sum \\left[(Y_i - \\bar{Y}) - \\hat{\\beta}_2 (X_i - \\bar{X})\\right] X_i = 0$$', gerekce: 'İlk aşamadan bulduğumuz $\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$ ifadesini ikinci normal denklemde yerine koyup parantezleri düzenleriz.' },
            { islem: '$$\\sum (X_i - \\bar{X})(Y_i - \\bar{Y}) - \\hat{\\beta}_2 \\sum (X_i - \\bar{X})^2 = 0$$', gerekce: '$\\sum (Y_i - \\bar{Y}) = 0$ ve $\\sum (X_i - \\bar{X}) = 0$ olduğu için, $X_i$ yerine $(X_i - \\bar{X})$ yazmak toplamı değiştirmez.' }
          ],
          sonuc: 'Çözümden $\\hat{\\beta}_2 = \\dfrac{\\sum x_i y_i}{\\sum x_i^2} = \\dfrac{n\\sum X_i Y_i - (\\sum X_i)(\\sum Y_i)}{n\\sum X_i^2 - (\\sum X_i)^2}$ ve $\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$ elde edilir.'
        },
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'ÖRF’nin sapma biçimi: $y_i = \\hat{\\beta}_2 x_i + \\hat{u}_i$',
            metin: '<p>ÖRF denklemi $Y_i = \\hat{\\beta}_1 + \\hat{\\beta}_2 X_i + \\hat{u}_i$’den örneklem ortalaması $\\bar{Y} = \\hat{\\beta}_1 + \\hat{\\beta}_2 \\bar{X}$ çıkarıldığında sabit terim $\\hat{\\beta}_1$ elenir ve <strong>sapma biçimi</strong> (<em>deviation form</em>) elde edilir:</p>$$Y_i - \\bar{Y} = \\hat{\\beta}_2 (X_i - \\bar{X}) + \\hat{u}_i \\iff y_i = \\hat{\\beta}_2 x_i + \\hat{u}_i, \\qquad \\hat{y}_i = \\hat{\\beta}_2 x_i$$<p>Bu yazım özellikle $TKT = AKT + KKT$ ve ölçek değişikliği ispatlarında işlemleri ciddi biçimde kısaltır.</p>'
          }
        ],
        sikHata: true,
        gecis: 'Modelde sabit terim ya da eğim terimi bulunmadığında SEKK tahmincileri nasıl değişir?'
      },
      {
        baslik: 'Üç basit regresyon modeli (Model 1, Model 2, Model 3)',
        baglam: '<p>Her iktisadi ilişki sabit terimle başlamaz. Üretim sıfırken değişken maliyetin de sıfır olmasını bekleriz; öte yandan elimizde hiçbir açıklayıcı değişken $X$ yoksa $Y$ için verebileceğimiz en iyi tek tahmin ne olur? Basit regresyonun üç özel biçimi bu durumlara karşılık gelir.</p>',
        icerik:
          '<p>Vize sınavlarında (örneğin 2020–2021 Güz Arasınavı 2. Soru) bu üç modelin SEKK türetimleri sıklıkla sorulur:</p>' +
          '<ul>' +
            '<li><strong>Model 1 (Sabit terimli — standart):</strong> $X=0$ iken $Y$’nin sıfırdan farklı bir başlangıç değeri (örneğin otonom tüketim) olabiliyorsa kullanılır.</li>' +
            '<li><strong>Model 2 (Sabit terimsiz / Orijinden geçen):</strong> Teori gereği $X=0$ iken $Y$’nin kesinlikle $0$ olması gerekiyorsa sabit terim çıkarılır.</li>' +
            '<li><strong>Model 3 (Eğim terimsiz / Ortalama modeli):</strong> $Y$’yi açıklayan hiçbir $X$ değişkeni yoksa en iyi tahmin doğrudan örneklem ortalaması $\\bar{Y}$’dir (Bölüm 7’deki bütünsel $F$ testinin kısıtlanmış modeli budur).</li>' +
          '</ul>' +
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Model</th><th>Denklem</th><th>SEKK tahmincisi</th><th>Kalıntı özelliği</th></tr></thead><tbody>' +
          '<tr><td><strong>Model 1</strong> (Sabit terimli)</td><td>$Y_i = \\beta_1 + \\beta_2 X_i + u_i$</td><td>$\\hat{\\beta}_2 = \\frac{\\sum x_i y_i}{\\sum x_i^2},\\; \\hat{\\beta}_1 = \\bar{Y}-\\hat{\\beta}_2\\bar{X}$</td><td>$\\sum \\hat{u}_i = 0$ ve $\\sum \\hat{u}_i X_i = 0$</td></tr>' +
          '<tr><td><strong>Model 2</strong> (Orijinden geçen)</td><td>$Y_i = \\beta_2 X_i + u_i$</td><td>$\\hat{\\beta}_2 = \\dfrac{\\sum X_i Y_i}{\\sum X_i^2}$</td><td>$\\sum \\hat{u}_i X_i = 0$, fakat genelde $\\sum \\hat{u}_i \\neq 0$</td></tr>' +
          '<tr><td><strong>Model 3</strong> (Yalnız sabit)</td><td>$Y_i = \\beta_1 + u_i$</td><td>$\\hat{\\beta}_1 = \\bar{Y}$</td><td>$\\sum \\hat{u}_i = 0$</td></tr>' +
          '</tbody></table></div>',
        turetimler: [
          {
            baslik: 'Türetimi göster: Model 2 (sabit terimsiz) için $\\hat{\\beta}_2 = \\frac{\\sum X_i Y_i}{\\sum X_i^2}$',
            adimlar: [
              { islem: '$$S(\\hat{\\beta}_2) = \\min \\sum_{i=1}^n \\hat{u}_i^2 = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_2 X_i)^2$$', gerekce: 'Model $Y_i = \\beta_2 X_i + u_i$ (bazı sorularda eğim $\\beta_1$ diye adlandırılabilir; harf sonucu değiştirmez) için kalıntı $\\hat{u}_i = Y_i - \\hat{\\beta}_2 X_i$ yazılır.' },
              { islem: '$$\\frac{dS}{d\\hat{\\beta}_2} = -2 \\sum_{i=1}^n X_i (Y_i - \\hat{\\beta}_2 X_i) = 0$$', gerekce: 'Birinci derece koşulu (FOC): her iki taraf $-2$’ye bölünür ve parantez açılır.' },
              { islem: '$$\\sum_{i=1}^n X_i Y_i - \\hat{\\beta}_2 \\sum_{i=1}^n X_i^2 = 0$$', gerekce: '$\\hat{\\beta}_2$ gözlemler boyunca sabit olduğundan toplam işaretinin dışına alınır.' }
            ],
            sonuc: '$\\hat{\\beta}_2 = \\dfrac{\\sum X_i Y_i}{\\sum X_i^2}$. İkinci türev $\\frac{d^2 S}{d\\hat{\\beta}_2^2} = 2\\sum X_i^2 > 0$ olduğundan bu nokta kesin minimumdur. Model 1’deki gibi ortalamadan sapmalar değil, ham $X_i Y_i$ ve $X_i^2$ kullanılır.'
          },
          {
            baslik: 'Türetimi göster: Model 3 (eğim terimsiz) için $\\hat{\\beta}_1 = \\bar{Y}$',
            adimlar: [
              { islem: '$$S(\\hat{\\beta}_1) = \\min \\sum_{i=1}^n \\hat{u}_i^2 = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1)^2$$', gerekce: 'Model $Y_i = \\beta_1 + u_i$ olduğundan her gözlem için tahmin $\\hat{Y}_i = \\hat{\\beta}_1$ ve kalıntı $\\hat{u}_i = Y_i - \\hat{\\beta}_1$ olur.' },
              { islem: '$$\\frac{dS}{d\\hat{\\beta}_1} = -2 \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1) = 0 \\implies \\sum_{i=1}^n Y_i - \\sum_{i=1}^n \\hat{\\beta}_1 = 0$$', gerekce: 'FOC alınır, $-2$ ile sadeleştirilir ve toplam işaretleri dağıtılır.' },
              { islem: '$$\\sum_{i=1}^n Y_i - n\\hat{\\beta}_1 = 0 \\implies n\\bar{Y} - n\\hat{\\beta}_1 = 0$$', gerekce: 'Sabit bir sayının $n$ kez toplamı $n\\hat{\\beta}_1$’dir ve $\\sum Y_i = n\\bar{Y}$ özdeşliği yazılır.' }
            ],
            sonuc: '$\\hat{\\beta}_1 = \\bar{Y}$. Hiçbir açıklayıcı değişken olmadığında kareli hataları en küçük yapan tek sayı örneklem ortalamasıdır.'
          }
        ],
        gecis: 'Sabit terimli bir SEKK doğrusu çizildiğinde, veriler ne kadar dağınık olursa olsun hangi cebirsel eşitlikler kendiliğinden sağlanır?'
      },
      {
        baslik: 'SEKK doğrusunun beş cebirsel özelliği ve çoklu regresyon',
        baglam: '<p>SEKK tahmincilerini normal denklemlerden çıkardığımız anda, bu denklemlerin kendisi doğrunun veri bulutu içindeki konumunu kesin biçimde sabitler. Veri ister temiz ister çok dağınık olsun, sabit terimli her SEKK regresyonunda beş eşitlik otomatik olarak tutar.</p>',
        icerik:
          '<ol>' +
            '<li><strong>Örneklem ortalamasından geçme:</strong> $\\bar{Y} = \\hat{\\beta}_1 + \\hat{\\beta}_2 \\bar{X}$ (doğru daima $(\\bar{X}, \\bar{Y})$ noktasından geçer).</li>' +
            '<li><strong>Kalıntı toplamı ve ortalaması sıfırdır:</strong> $\\sum_{i=1}^n \\hat{u}_i = 0 \\implies \\bar{\\hat{u}} = 0$ (pozitif ve negatif kalıntılar birbirini tam dengeler).</li>' +
            '<li><strong>Kalıntılar açıklayıcı değişkenlerle ilişkisizdir:</strong> $\\sum_{i=1}^n \\hat{u}_i X_{ji} = 0$ (aksi hâlde $X_j$’deki bilgi henüz $\\hat{\\beta}_j$’ye tam aktarılmamış olurdu).</li>' +
            '<li><strong>Kalıntılar tahmin edilen değerlerle ilişkisizdir:</strong> $\\sum_{i=1}^n \\hat{u}_i \\hat{Y}_i = \\hat{\\beta}_1 \\sum \\hat{u}_i + \\hat{\\beta}_2 \\sum \\hat{u}_i X_i = 0$.</li>' +
            '<li><strong>Tahminlerin ortalaması gözlemlerin ortalamasına eşittir:</strong> $\\bar{\\hat{Y}} = \\bar{Y}$.</li>' +
          '</ol>' +
          '<p>Modeli birden fazla açıklayıcı değişkenli <strong>çoklu doğrusal regresyon</strong> biçimine ($Y_i = \\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki} + u_i$) genişlettiğimizde mantık değişmez: amaç fonksiyonunun $k$ parametrenin her birine göre kısmi türevini sıfıra eşitleyerek $k$ bilinmeyenli $k$ tane <span class="k-ref" data-k="normal denklemler">normal denklem</span> elde ederiz.</p>',
        turetimler: [
          {
            baslik: 'İspatı göster: Sabit terimli modelde $\\sum \\hat{u}_i = 0$ (iki ayrı yol)',
            adimlar: [
              { islem: '$$\\textbf{1. Yol (FOC): } \\frac{\\partial}{\\partial \\hat{\\beta}_1} \\sum (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i)^2 = -2\\sum (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i) = 0$$', gerekce: 'Her iki tarafı $-2$’ye böldüğümüzde parantez içi doğrudan $\\hat{u}_i$ olduğundan $\\sum \\hat{u}_i = 0$ bir satırda elde edilir.' },
              { islem: '$$\\textbf{2. Yol (İndirgemeli): } \\hat{u}_i = Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i = Y_i - (\\bar{Y} - \\hat{\\beta}_2 \\bar{X}) - \\hat{\\beta}_2 X_i$$', gerekce: 'Alternatif yolda $\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$ eşitliği kalıntı tanımında yerine konur.' },
              { islem: '$$\\hat{u}_i = (Y_i - \\bar{Y}) - \\hat{\\beta}_2 (X_i - \\bar{X}) \\implies \\sum \\hat{u}_i = \\sum (Y_i - \\bar{Y}) - \\hat{\\beta}_2 \\sum (X_i - \\bar{X})$$', gerekce: 'Terimler gruplanır ve tüm gözlemler üzerinden toplam alınır.' },
              { islem: '$$\\sum (Y_i - \\bar{Y}) = \\sum Y_i - n\\bar{Y} = 0, \\qquad \\sum (X_i - \\bar{X}) = \\sum X_i - n\\bar{X} = 0$$', gerekce: 'Ortalamadan sapmaların toplamı her zaman sıfırdır. Dolayısıyla $\\sum \\hat{u}_i = 0 - \\hat{\\beta}_2(0) = 0$.' }
            ],
            sonuc: 'Her iki yolla da $\\sum_{i=1}^n \\hat{u}_i = 0$ gösterilmiş olur. Bu özellik yalnızca modelde sabit terim $\\beta_1$ varsa garanti edilir; Model 2’de $\\hat{\\beta}_1$ olmadığı için ilk FOC yoktur ve genelde $\\sum \\hat{u}_i \\neq 0$ çıkar.'
          },
          {
            baslik: 'Türetimi göster: Çoklu regresyon normal denklemleri',
            adimlar: [
              { islem: '$$\\mathcal{L} = \\min \\sum_{i=1}^n \\hat{u}_i^2 = \\sum_{i=1}^n (Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_{2i} - \\hat{\\beta}_3 X_{3i} - \\dots - \\hat{\\beta}_k X_{ki})^2$$', gerekce: '$k$ parametreli çoklu doğrusal regresyonda (ÖRF) kalıntı kareler toplamı yazılır.' },
              { islem: '$$\\frac{\\partial \\mathcal{L}}{\\partial \\hat{\\beta}_1} = -2\\sum \\hat{u}_i = 0 \\implies \\sum \\hat{u}_i = 0$$', gerekce: 'Sabit terime göre birinci derece koşulu kalıntı toplamını sıfırlar.' },
              { islem: '$$\\frac{\\partial \\mathcal{L}}{\\partial \\hat{\\beta}_j} = -2\\sum X_{ji}\\hat{u}_i = 0 \\implies \\sum X_{ji}\\hat{u}_i = 0 \\quad (j = 2, 3, \\dots, k)$$', gerekce: 'Her açıklayıcı değişken $X_j$ için alınan kısmi türev, kalıntıların o değişkenle dikliğini verir.' }
            ],
            sonuc: 'Toplam $k$ adet normal denklem elde edilir; tam çoklu doğrusal bağlantı yoksa bu doğrusal sistemin tekil bir SEKK çözümü vardır.'
          }
        ],
        gecis: 'Bundan sonraki bölümlerde sapmasızlık, varyans ve dışlanmış değişken sapmasını ispatlamak için hangi işlemci kurallarına dayanacağız?'
      },
      {
        baslik: 'Toplam, beklenen değer, varyans ve kovaryans kuralları',
        baglam: '<p>Ekonometri ispatları uzun görünse de hemen hepsi birkaç temel kuralın tekrarından oluşur. Büyük resmi şöyle ayırabilirsiniz: örneklem hesaplarında toplam işlemcisi ($\\sum$), anakütle özelliklerinde beklenen değer işlemcisi ($E[\\cdot]$) kullanılır.</p>',
        icerik:
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>İşlemci</th><th>Doğrusal kurallar ($a, b$ sabit)</th><th>Dikkat edilecek nokta</th></tr></thead><tbody>' +
          '<tr><td><strong>Toplam ($\\sum$)</strong></td><td>$\\sum_{i=1}^n a = na$; $\\sum a X_i = a\\sum X_i$; $\\sum(aX_i + bY_i) = a\\sum X_i + b\\sum Y_i$</td><td>$\\sum(X_i Y_i) \\neq \\sum X_i \\cdot \\sum Y_i$ ve $\\sum(X_i/Y_i) \\neq \\sum X_i / \\sum Y_i$</td></tr>' +
          '<tr><td><strong>Beklenen değer ($E$)</strong></td><td>$E(a) = a$; $E(aX) = aE(X)$; $E(aX + bY) = aE(X) + bE(Y)$</td><td>$E(XY) \\neq E(X)E(Y)$ (yalnızca bağımsızken eşittir)</td></tr>' +
          '<tr><td><strong>Varyans ($\\text{Var}$)</strong></td><td>$\\text{Var}(a) = 0$; $\\text{Var}(aX + b) = a^2\\text{Var}(X)$</td><td>Sabit eklemek ($+b$) varyansı değiştirmez; sabitle çarpmak ($aX$) karesiyle ($a^2$) dışarı çıkar</td></tr>' +
          '<tr><td><strong>Kovaryans ($\\text{Cov}$)</strong></td><td>$\\text{Cov}(X,Y) = E[(X - \\mu_X)(Y - \\mu_Y)] = E(XY) - \\mu_X \\mu_Y$</td><td>$>0$: doğru yönlü; $<0$: ters yönlü; $=0$: doğrusal ilişki yok</td></tr>' +
          '</tbody></table></div>',
        turetimler: [
          {
            baslik: 'İspatı göster: $\\text{Var}(X) = E(X^2) - \\mu_X^2$ ve $\\text{Var}(aX) = a^2\\text{Var}(X)$',
            adimlar: [
              { islem: '$$\\text{Var}(X) = E\\left[(X - \\mu_X)^2\\right] = E\\left[X^2 - 2\\mu_X X + \\mu_X^2\\right]$$', gerekce: 'Varyansın tanımı yazılır (ortalamadan sapmaların karesinin beklenen değeri) ve tam kare açılır.' },
              { islem: '$$= E(X^2) - 2\\mu_X E(X) + E(\\mu_X^2) = E(X^2) - 2\\mu_X^2 + \\mu_X^2$$', gerekce: 'Beklenen değerin doğrusallığı kullanılır; $\\mu_X = E(X)$ bir sabit olduğu için $E(\\mu_X^2) = \\mu_X^2$ ve $2\\mu_X$ dışarı çıkar.' },
              { islem: '$$\\implies \\text{Var}(X) = E(X^2) - \\mu_X^2 = E(X^2) - [E(X)]^2$$', gerekce: '$-2\\mu_X^2 + \\mu_X^2 = -\\mu_X^2$ sadeleştirmesiyle kısa hesaplama formülü elde edilir.' },
              { islem: '$$\\text{Var}(aX) = E\\left[(aX - E(aX))^2\\right] = E\\left[a^2(X - \\mu_X)^2\\right] = a^2\\text{Var}(X)$$', gerekce: '$E(aX) = a\\mu_X$ yerine konup $a$ ortak parantezine alınınca karesi ($a^2$) beklenen değer dışına çıkar. Bölüm 4’teki $\\text{Var}(\\hat{\\beta}_2)$ ispatında bu adım kullanılır.' }
            ],
            sonuc: 'Hem $\\text{Var}(X) = E(X^2) - [E(X)]^2$ hem de $\\text{Var}(aX) = a^2\\text{Var}(X)$ elde edilmiştir.'
          }
        ],
        gecis: 'Aynı veriyi TL yerine bin TL cinsinden ölçersek tahmin edilen katsayılar, standart hatalar ve $R^2$ nasıl etkilenir?'
      },
      {
        baslik: 'Ölçüm birimleri ve ölçek değişikliği',
        baglam: '<p>Uygulamalı iktisatta değişkenlerin ölçüm birimlerini sık sık değiştiririz: tüketimi TL yerine bin TL, geliri dolar yerine milyon dolar ya da ağırlığı gram yerine kilogram cinsinden yazmak gibi. Birim değişince tablodaki sayılar küçülür veya büyür, ama altındaki iktisadi ilişki aynı kalır.</p>',
        icerik:
          '<p>Orijinal model $Y_i = \\hat{\\beta}_1 + \\hat{\\beta}_2 X_i + \\hat{u}_i$ iken değişkenleri sabit $w_1, w_2 > 0$ sayılarıyla ölçekleyerek $Y_i^* = w_1 Y_i$ ve $X_i^* = w_2 X_i$ tanımlayalım. Bu <span class="k-ref" data-k="ölçek değişikliği">ölçek değişikliği</span> altında yeni model:</p>' +
          '$$Y_i^* = \\hat{\\alpha}_1 + \\hat{\\alpha}_2 X_i^* + \\hat{u}_i^* \\qquad \\Longrightarrow \\qquad \\hat{\\alpha}_1 = w_1 \\hat{\\beta}_1, \\quad \\hat{\\alpha}_2 = \\frac{w_1}{w_2}\\hat{\\beta}_2, \\quad t^* = t, \\quad R^{2*} = R^2$$' +
          '<p>Ölçüm birimi değişince katsayılar ve standart hatalar birebir aynı oranda ölçeklenir; bu yüzden hiçbir istatistiksel sonuç ($t$, $F$, $p$-değeri ve $R^2$) değişmez:</p>' +
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>Büyüklük</th><th>Orijinal model ($Y, X$)</th><th>Ölçeklenmiş model ($Y^*=w_1 Y,\\; X^*=w_2 X$)</th><th>Etki</th></tr></thead><tbody>' +
          '<tr><td>Sabit terim</td><td>$\\hat{\\beta}_1$</td><td>$\\hat{\\alpha}_1 = w_1 \\hat{\\beta}_1$</td><td>Yalnızca $Y$ ölçeğiyle değişir</td></tr>' +
          '<tr><td>Eğim katsayısı</td><td>$\\hat{\\beta}_2$</td><td>$\\hat{\\alpha}_2 = \\dfrac{w_1}{w_2}\\hat{\\beta}_2$</td><td>$w_1/w_2$ oranıyla değişir</td></tr>' +
          '<tr><td>Kalıntı ve hata varyansı</td><td>$\\hat{u}_i, \\; \\hat{\\sigma}^2$</td><td>$\\hat{u}_i^* = w_1 \\hat{u}_i, \\; \\hat{\\sigma}^{*2} = w_1^2 \\hat{\\sigma}^2$</td><td>$Y$ ölçeğiyle ($w_1, w_1^2$) değişir</td></tr>' +
          '<tr><td>Standart hatalar</td><td>$\\text{se}(\\hat{\\beta}_1), \\; \\text{se}(\\hat{\\beta}_2)$</td><td>$\\text{se}(\\hat{\\alpha}_1) = w_1\\text{se}(\\hat{\\beta}_1), \\; \\text{se}(\\hat{\\alpha}_2) = \\dfrac{w_1}{w_2}\\text{se}(\\hat{\\beta}_2)$</td><td>Katsayılarla aynı oranda</td></tr>' +
          '<tr><td>$t$ istatistiği ve $R^2$</td><td>$t, \\; R^2$</td><td>$t^* = t, \\; R^{2*} = R^2$</td><td>Değişmez</td></tr>' +
          '</tbody></table></div>',
        turetim: {
          baslik: 'İspatı göster: $Y_i^* = w_1 Y_i$ ve $X_i^* = w_2 X_i$ altında $\\hat{\\alpha}_1, \\hat{\\alpha}_2, \\text{se}, t$ ve $R^{2*}$',
          adimlar: [
            { islem: '$$y_i^* = Y_i^* - \\bar{Y}^* = w_1(Y_i - \\bar{Y}) = w_1 y_i, \\qquad x_i^* = X_i^* - \\bar{X}^* = w_2(X_i - \\bar{X}) = w_2 x_i$$', gerekce: 'Ölçek sabitleri ($w_1, w_2$) ortalamadan ve sapmalardan doğrudan dışarı çıkar.' },
            { islem: '$$\\hat{\\alpha}_2 = \\frac{\\sum x_i^* y_i^*}{\\sum (x_i^*)^2} = \\frac{\\sum (w_2 x_i)(w_1 y_i)}{\\sum (w_2 x_i)^2} = \\frac{w_1 w_2 \\sum x_i y_i}{w_2^2 \\sum x_i^2} = \\frac{w_1}{w_2}\\hat{\\beta}_2$$', gerekce: 'Sabit çarpanlar toplam işaretinin dışına alınır ve birer $w_2$ sadeleşir.' },
            { islem: '$$\\hat{\\alpha}_1 = \\bar{Y}^* - \\hat{\\alpha}_2 \\bar{X}^* = w_1\\bar{Y} - \\left(\\frac{w_1}{w_2}\\hat{\\beta}_2\\right)(w_2\\bar{X}) = w_1(\\bar{Y} - \\hat{\\beta}_2\\bar{X}) = w_1\\hat{\\beta}_1$$', gerekce: '$w_2$’ler birbirini götürür; sabit terim yalnızca $Y$’nin ölçeği ($w_1$) ile çarpılır.' },
            { islem: '$$\\hat{u}_i^* = Y_i^* - \\hat{\\alpha}_1 - \\hat{\\alpha}_2 X_i^* = w_1(Y_i - \\hat{\\beta}_1 - \\hat{\\beta}_2 X_i) = w_1 \\hat{u}_i \\implies \\hat{\\sigma}^{*2} = w_1^2 \\hat{\\sigma}^2$$', gerekce: 'Kalıntılar $w_1$ katına, $KKT^*$ ve $\\hat{\\sigma}^{*2}$ ise $w_1^2$ katına çıkar.' },
            { islem: '$$\\text{se}(\\hat{\\alpha}_2) = \\sqrt{\\frac{w_1^2 \\hat{\\sigma}^2}{w_2^2 \\sum x_i^2}} = \\frac{w_1}{w_2}\\text{se}(\\hat{\\beta}_2) \\implies t^* = \\frac{\\hat{\\alpha}_2}{\\text{se}(\\hat{\\alpha}_2)} = \\frac{(w_1/w_2)\\hat{\\beta}_2}{(w_1/w_2)\\text{se}(\\hat{\\beta}_2)} = t$$', gerekce: 'Katsayı ve standart hata aynı $w_1/w_2$ oranıyla ölçeklendiği için $t$ istatistiğinde oranlar tam sadeleşir.' },
            { islem: '$$R^{2*} = 1 - \\frac{KKT^*}{TKT^*} = 1 - \\frac{w_1^2 \\sum \\hat{u}_i^2}{w_1^2 \\sum y_i^2} = 1 - \\frac{KKT}{TKT} = R^2$$', gerekce: 'Hem $KKT^*$ hem $TKT^*$ aynı $w_1^2$ çarpanıyla ölçeklendiğinden $R^{2*} = R^2$ değişmez.' }
          ],
          sonuc: 'Örneğin $Y^* = 10Y$ ve $X^* = X/10$ ($w_1 = 10, w_2 = 0{,}1$) seçildiğinde $\\hat{\\alpha}_1 = 10\\hat{\\beta}_1$, $\\hat{\\alpha}_2 = 100\\hat{\\beta}_2$, $\\text{se}(\\hat{\\alpha}_2) = 100\\,\\text{se}(\\hat{\\beta}_2)$, $t^* = t$ ve $R^{2*} = R^2$ bulunur.'
        },
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Sabit ekleme ve orijin kaydırması ($Y_i^* = Y_i + c_1$, $X_i^* = X_i + c_2$)',
            metin: '<p>Değişkenleri çarpmak yerine her gözleme sabit bir sayı eklersek (örneğin sıcaklık birimini çevirirken veya yılları $1980$’den çıkararak $t = 0, 1, 2, \\dots$ yazarken), ortalamadan sapmalar $y_i^* = y_i$ ve $x_i^* = x_i$ hiç değişmez. Dolayısıyla eğim $\\hat{\\beta}_2$, standart hatası $\\text{se}(\\hat{\\beta}_2)$ ve $R^2$ aynı kalır; yalnızca sabit terim $\\hat{\\alpha}_1 = \\hat{\\beta}_1 + c_1 - \\hat{\\beta}_2 c_2$ şeklinde kayar.</p>'
          }
        ]
      }
    ],
    alistirmalar: [
      {
        id: 'b02-a1',
        baslik: 'Özet istatistiklerden $\\hat{\\beta}_2$ ve $\\hat{\\beta}_1$ hesabı',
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
            problem: 'Basit doğrusal regresyon $Y_i = \\beta_1 + \\beta_2 X_i + u_i$ için $n = ' + n + '$, $\\sum X_i = ' + sumX + '$, $\\sum Y_i = ' + sumY + '$, $\\sum(X_i - \\bar{X})Y_i = ' + sxy + '$ ve $\\sum(X_i - \\bar{X})^2 = ' + sxx + '$ verilmiştir. Sabit terim tahmincisi $\\hat{\\beta}_1$ kaçtır?',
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
        baslik: 'Sabit terimsiz modelde eğim tahmini',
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
          { metin: 'Örneklem ortalamaları noktası $(\\bar{X}, \\bar{Y})$', dogru: true, geri: '$\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X}$ olduğu için $X = \\bar{X}$ iken $\\hat{Y} = \\bar{Y}$ çıkar.' },
          { metin: 'İlk gözlem noktası $(X_1, Y_1)$', dogru: false, geri: 'Regresyon doğrusu tekil veri noktalarının hiçbirinden geçmek zorunda değildir.' }
        ]
      }
    ],
    ozetDonus: 'SEKK, tüm gözlemlerin kalıntılarının karelerinin toplamını ($KKT = \\sum \\hat{u}_i^2$) en küçük yaparak tekil $(\\hat{\\beta}_1, \\hat{\\beta}_2)$ değerlerini bulur. Sabit terime göre alınan birinci derece koşul $-2\\sum \\hat{u}_i = 0$ doğrudan $\\sum \\hat{u}_i = 0$ sonucunu doğurur; ölçüm birimleri ölçeklendiğinde ($Y^* = w_1 Y$, $X^* = w_2 X$) katsayılar ve standart hatalar aynı oranda ölçeklenir, $t$ istatistiği ve $R^2$ değişmez.'
  };

  /* ================================================================
     BÖLÜM 03 — KDRM VARSAYIMLARI VE GAUSS–MARKOV TEOREMİ (BLUE)
     ================================================================ */
  SITE.bolumler['03'] = {
    kod: '03',
    no: 3,
    baslik: 'KDRM Temel Varsayımları ve Gauss–Markov Teoremi (BLUE)',
    kisaAd: 'KDRM Varsayımları ve BLUE',
    soru: 'SEKK tahmincilerinin “sapmasız” ve “en etkin (BLUE)” olmasını garanti eden yedi varsayım nelerdir; hangisi ihlal edilirse sonuçlar nasıl bozulur?',
    beceriler: [
      'Parametrede doğrusallık değişkenlerde değil $\\beta$ katsayılarında doğrusallık arar; $X_i^2$, $\\ln X_i$ veya $1/X_i$ içeren modeller SEKK ile tahmin edilebilir',
      'KDRM Varsayım 1–4 (özellikle dışsallık $E(u_i \\mid X_i) = 0$) SEKK tahmincilerinin sapmasız ($E(\\hat{\\beta}_j) = \\beta_j$) olmasını sağlar',
      'Dışsallığı bozan dört temel neden dışlanan değişken, yanlış fonksiyon kalıbı, ölçüm hatası ve eşanlılık (ters nedensellik) sorunlarıdır',
      'Sabit varyans (V5) ve otokorelasyonsuzluk (V6) eklendiğinde Gauss–Markov teoremi SEKK’in tüm doğrusal sapmasız tahminciler arasında en küçük varyanslı (BLUE / EDYT) olduğunu gösterir',
      'Hata terimlerinin normal dağılımı (V7) BLUE için gerekmez; küçük örneklemlerde kesin $t$ ve $F$ hipotez testleri yapabilmek için eklenir'
    ],
    sikHata: {
      baslik: '$Y_i = \\beta_1 + \\beta_2 X_i^2 + u_i$ modelini doğrusal değil sanmak',
      metin: '<p>KDRM’nin birinci varsayımı değişkenlerde değil, <strong>parametrelerde doğrusallık</strong> arar. $X_i^2$, $\\ln X_i$ veya $1/X_i$ içeren modeller, parametreler ($\\beta_1, \\beta_2$) birinci dereceden ve toplamsal olduğu sürece tamamen doğrusaldır ve SEKK ile tahmin edilebilir. Buna karşılık $Y_i = \\beta_1 + \\beta_2^2 X_i + u_i$ veya $Y_i = \\beta_1 + X_i^{\\beta_2} + u_i$ parametrede doğrusal değildir.</p>'
    },
    adimlar: [
      {
        baslik: 'Klasik doğrusal regresyon modelinin yedi varsayımı',
        baglam: '<p>SEKK formüllerini hesaplamak için hiçbir varsayıma gerek yoktur; bilgisayara hangi sayıları verirseniz verin bir $\\hat{\\beta}_1$ ve $\\hat{\\beta}_2$ döndürür. Asıl soru şudur: elde ettiğimiz bu sayılar anakütledeki gerçek $\\beta_1, \\beta_2$ değerlerine güvenilir biçimde yaklaşıyor mu? Bu soruya yanıt verebilmek için <span class="k-ref" data-k="KDRM">KDRM</span> varsayımlarının sağlanması gerekir.</p>',
        icerik:
          '<div class="tablo-kap"><table class="veri-tablo"><thead><tr><th>#</th><th>Varsayım</th><th>Matematiksel ifade</th><th>Anlamı ve ihlal edildiğinde sonuç</th></tr></thead><tbody>' +
          '<tr><td><strong>1</strong></td><td><span class="k-ref" data-k="parametrede doğrusallık">Parametrede doğrusallık</span></td><td>$Y_i = \\beta_1 + \\beta_2 X_{2i} + \\dots + \\beta_k X_{ki} + u_i$</td><td>Parametreler ($\\beta$) 1. dereceden ve toplamsal olmalıdır. Bozulursa klasik SEKK uygulanamaz.</td></tr>' +
          '<tr><td><strong>2</strong></td><td>Rassal örneklem</td><td>$(X_i, Y_i)$ anakütleden rastgele çekilmiştir</td><td>Her birimin seçilme olasılığı eşit olmalıdır. Bozulursa örneklem anakütleyi temsil etmez (seçim sapması).</td></tr>' +
          '<tr><td><strong>3</strong></td><td>$X$’te değişkenlik ve tam <span class="k-ref" data-k="çoklu doğrusal bağlantı">çoklu bağlantı</span> olmaması</td><td>$\\sum(X_i-\\bar{X})^2 > 0$; hiçbir $X_j$ diğerlerinin tam doğrusal bileşimi değildir</td><td>Herkesin eğitimi tam 12 yıl olsa eğitimin ücrete etkisi ölçülemez (payda $0$ olur). Tam çoklu bağlantıda da (örneğin kukla tuzağında) tekil çözüm yoktur.</td></tr>' +
          '<tr><td><strong>4</strong></td><td><span class="k-ref" data-k="dışsallık">Sıfır koşullu ortalama (Dışsallık)</span></td><td>$E(u_i \\mid X_i) = 0$</td><td>Model dışındaki etkenlerin ortalaması $X$’in düzeyine göre değişmemelidir. Bozulursa SEKK sapmalı olur ($E(\\hat{\\beta}_j) \\neq \\beta_j$).</td></tr>' +
          '<tr><td><strong>5</strong></td><td><span class="k-ref" data-k="sabit varyans">Sabit varyans (Homoskedastisite)</span></td><td>$\\text{Var}(u_i \\mid X_i) = \\sigma^2$</td><td>Hatanın yayılımı $X$’in her düzeyinde aynı olmalıdır. Bozulursa sapmasızlık kalır ama BLUE özelliği gider, klasik $t/F$ testleri bozulur.</td></tr>' +
          '<tr><td><strong>6</strong></td><td><span class="k-ref" data-k="otokorelasyon">Otokorelasyon</span> olmaması</td><td>$\\text{Cov}(u_i, u_j \\mid X) = 0\\;(i\\neq j)$</td><td>Bir gözlemin hatası başka bir gözlemin hatasını etkilememelidir (zaman serisinde krizin ertesi yıla sarkması gibi). Bozulursa sapmasızlık kalır ama BLUE ve $t/F$ bozulur.</td></tr>' +
          '<tr><td><strong>7</strong></td><td>Normal dağılım (KNDRM)</td><td>$u_i \\mid X \\sim N(0, \\sigma^2)$</td><td>Hata terimleri normal dağılır. Küçük örneklemlerde kesin $t$ ve $F$ hipotez testleri yapabilmek için eklenir; BLUE için şart değildir.</td></tr>' +
          '</tbody></table></div>',
        kutular: [
          {
            tip: 'sezgi',
            baslik: 'Sabit varyans gerçekçi midir?',
            metin: '<p>$\\text{Ücret} = \\beta_1 + \\beta_2 \\text{Eğitim} + u_i$ örneğini düşünelim. Sabit varyans $\\text{Var}(u \\mid \\text{Eğitim}=8) = \\text{Var}(u \\mid \\text{Eğitim}=12) = \\text{Var}(u \\mid \\text{Eğitim}=16) = \\sigma^2$ der. Gerçek hayatta ise ortaokul mezunlarının ücretleri daha dar bir aralıkta toplanırken, üniversite mezunları arasında asgari ücretle çalışan da üst düzey yönetici maaşı alan da bulunur; yani eğitim arttıkça yayılım açılır (<em>değişen varyans / heteroskedastisite</em>). Bu yüzden sabit varyans yatay kesitte çoğu zaman idealize edilmiş bir varsayımdır ve ihlalinde sapmasızlık bozulmasa bile standart hataların düzeltilmesi gerekir.</p>'
          },
          {
            tip: 'duzeltme',
            baslik: 'Dışsallığı ($E(u_i \\mid X_i) = 0$) bozan dört temel neden',
            metin: '<p>Dördüncü varsayımın ihlali SEKK’i doğrudan sapmalı kılar. Başlıca dört kaynağı vardır:</p><ol><li><strong>İhmal edilen (dışlanan) değişken:</strong> Ücret modelinde yetenek dışlanırsa $u_i$ yeteneği taşır; yetenek eğitimle ilişkili olduğundan $E(u_i \\mid \\text{Eğitim}) \\neq 0$ olur (Bölüm 9).</li><li><strong>Yanlış fonksiyon kalıbı:</strong> Gerçek ilişki $Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 X_i^2 + u_{2i}$ iken karesel terim atılırsa yeni hata $u_{1i} = \\beta_3 X_i^2 + u_{2i}$ olur ve $X_i$ ile korelasyon doğar.</li><li><strong>Ölçüm hatası:</strong> Açıklayıcı değişken $X$’in hatalı ölçülmesi (örneğin anket beyanı hatası) ölçüm hatasını $u_i$’nin içine atar ve $X$ ile korelasyon yaratır.</li><li><strong>Ters nedensellik / Eşanlılık (<em>simultaneity</em>):</strong> $X$’in $Y$’yi etkilemesi kadar $Y$’nin de $X$’i etkilemesi (gelir ile yaşam memnuniyeti ya da Ar-Ge ile firma kârı gibi).</li></ol>'
          }
        ],
        turetimler: [
          {
            baslik: 'İspatı göster: Eşanlılık ve yanlış fonksiyon kalıbı içselliği nasıl yaratır?',
            adimlar: [
              { islem: '$$\\textbf{1) Eşanlılık sistemi: } \\begin{cases} Y_i = \\beta_1 + \\beta_2 X_i + u_i \\\\ X_i = \\alpha_1 + \\alpha_2 Y_i + v_i \\end{cases}$$', gerekce: 'İki yönlü nedensellik: $X$ (örneğin gelir) $Y$’yi (örneğin yaşam memnuniyeti) etkilerken, $Y$ de $X$’i etkilemektedir ($\\alpha_2 \\neq 0$).' },
              { islem: '$$X_i = \\alpha_1 + \\alpha_2(\\beta_1 + \\beta_2 X_i + u_i) + v_i \\implies (1 - \\alpha_2 \\beta_2)X_i = (\\alpha_1 + \\alpha_2\\beta_1) + \\alpha_2 u_i + v_i$$', gerekce: 'İlk denklemdeki $Y_i$ ifadesi ikinci denklemde yerine konur ve $X_i$ terimleri solda toplanır.' },
              { islem: '$$X_i = \\frac{\\alpha_1 + \\alpha_2 \\beta_1}{1 - \\alpha_2 \\beta_2} + \\frac{\\alpha_2}{1 - \\alpha_2 \\beta_2} u_i + \\frac{1}{1 - \\alpha_2 \\beta_2} v_i \\implies \\text{Cov}(X_i, u_i) \\neq 0$$', gerekce: '$X_i$ doğrudan $u_i$’nin bir fonksiyonu hâline geldiği için $E(u_i \\mid X_i) \\neq 0$ olur ve SEKK sapmalı çıkar.' },
              { islem: '$$\\textbf{2) Yanlış kalıp: } Y_i = \\beta_1 + \\beta_2 X_i + \\underbrace{\\beta_3 X_i^2 + u_{2i}}_{u_{1i}} \\implies E(u_{1i} \\mid X_i) = \\beta_3 X_i^2 \\neq 0$$', gerekce: 'Gerçek model kareselken doğrusal model kurulursa $X_i^2$ terimi hata terimi $u_{1i}$’ye sızar ve sıfır koşullu ortalama bozulur.' }
            ],
            sonuc: 'Her iki durumda da $X_i$ ile hata terimi korelasyonlu ($E(u_i \\mid X_i) \\neq 0$) hâle geldiğinden SEKK tahmincisi sapmalı olur.'
          }
        ],
        sikHata: true,
        gecis: 'Bu varsayımlar sağlandığında SEKK tahmincisi neden tüm doğrusal ve sapmasız tahminciler arasında en iyi seçenektir?'
      },
      {
        baslik: 'Gauss–Markov teoremi (BLUE), sapmasızlık ve en az varyans',
        baglam: '<p>Aynı hedef tahtasına defalarca atış yapan iki okçuyu düşünelim. Atışlarının ortalaması tam merkeze düşen okçu <em>sapmasızdır</em>; atışları merkezin çevresinde en dar dairede toplanan okçu ise <em>en etkindir</em>. Gauss–Markov teoremi, KDRM varsayımları altında SEKK’in tam olarak bu iki özelliği bir arada sağladığını kanıtlar.</p>',
        icerik:
          '<p>Yedi varsayımın hangi sonucu garanti ettiği üç net katmanda toplanır:</p>' +
          '<ul>' +
            '<li><strong>Varsayım 1–4 sağlanırsa $\\implies$ Sapmasızlık ($E(\\hat{\\beta}_j) = \\beta_j$):</strong> Aynı anakütleden tekrar tekrar örneklem çekip $\\hat{\\beta}_j$ hesaplasaydık, bu tahminlerin ortalaması tam olarak gerçek $\\beta_j$ değerini verirdi.</li>' +
            '<li><strong>Varsayım 1–6 sağlanırsa $\\implies$ <span class="k-ref" data-k="BLUE">BLUE</span> (En İyi Doğrusal Sapmasız Tahminci / EDYT):</strong> Sabit varyans (V5) ve otokorelasyonsuzluk (V6) da eklendiğinde SEKK, tüm doğrusal ve sapmasız tahmin ediciler arasında en küçük varyansa sahip tahminci olur.</li>' +
            '<li><strong>Varsayım 1–7 sağlanırsa $\\implies$ Kesin hipotez testleri:</strong> Hata terimleri normal dağıldığında (V7), $\\hat{\\beta}_j$ de normal dağılır ve küçük örneklemlerde dahi kesin $t$ ve $F$ testleri yapılabilir. BLUE için Varsayım 7 gerekmez.</li>' +
          '</ul>',
        simulasyon: 'sim-kdrm',
        turetimler: [
          {
            baslik: 'İspatı göster (Model 1 eğim): $E(\\hat{\\beta}_2) = \\beta_2$',
            adimlar: [
              { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum (X_i - \\bar{X}) Y_i}{\\sum (X_i - \\bar{X})^2} = \\frac{\\sum x_i y_i}{\\sum x_i^2} = \\sum_{i=1}^n k_i Y_i, \\qquad k_i = \\frac{x_i}{\\sum x_i^2}$$', gerekce: '$k_i$ ağırlıklarının beş özelliği: (1) $X_i$ sabit olduğundan $k_i$ olasılıksal değildir; (2) $\\sum k_i = 0$; (3) $\\sum k_i^2 = \\frac{1}{\\sum x_i^2}$; (4) $\\sum k_i x_i = 1$; (5) $\\sum k_i X_i = \\sum k_i x_i = 1$. Bu yazım aynı zamanda $\\hat{\\beta}_2$’nin $Y_i$’lerin doğrusal bir fonksiyonu olduğunu gösterir.' },
              { islem: '$$\\hat{\\beta}_2 = \\sum_{i=1}^n k_i Y_i = \\sum_{i=1}^n k_i (\\beta_1 + \\beta_2 X_i + u_i) = \\beta_1 \\underbrace{\\sum k_i}_{0} + \\beta_2 \\underbrace{\\sum k_i X_i}_{1} + \\sum_{i=1}^n k_i u_i$$', gerekce: 'Gerçek anakütle modeli $Y_i = \\beta_1 + \\beta_2 X_i + u_i$ (Varsayım 1) yerine konur ve toplam dağıtılır.' },
              { islem: '$$\\hat{\\beta}_2 = \\beta_2 + \\sum_{i=1}^n k_i u_i = \\beta_2 + \\frac{\\sum (X_i - \\bar{X}) u_i}{\\sum (X_i - \\bar{X})^2}$$', gerekce: 'Tahminci “gerçek parametre + örnekleme hatası” biçiminde ayrıştırılır.' },
              { islem: '$$E(\\hat{\\beta}_2 \\mid X) = E(\\beta_2 \\mid X) + \\frac{\\sum (X_i - \\bar{X})\\, E(u_i \\mid X)}{\\sum (X_i - \\bar{X})^2} = \\beta_2 + 0 = \\beta_2$$', gerekce: '$\\beta_2$ sabit, $X_i$ koşullama altında sabit gibi dışarı çıkar. Varsayım 4 ($E(u_i \\mid X) = 0$) ile ikinci terim sıfırlanır.' }
            ],
            sonuc: '$E(\\hat{\\beta}_2) = \\beta_2$: Model 1’de SEKK eğim tahmincisi doğrusal ve sapmasızdır.'
          },
          {
            baslik: 'İspatı göster (Model 1 sabit terim): $E(\\hat{\\beta}_1) = \\beta_1$',
            adimlar: [
              { islem: '$$Y_i = \\beta_1 + \\beta_2 X_i + u_i \\implies \\bar{Y} = \\beta_1 + \\beta_2 \\bar{X} + \\bar{u}$$', gerekce: 'Anakütle modelinin tüm gözlemler üzerinden örneklem ortalaması alınır ($\\bar{u} = \\frac{1}{n}\\sum u_i$).' },
              { islem: '$$\\hat{\\beta}_1 = \\bar{Y} - \\hat{\\beta}_2 \\bar{X} = (\\beta_1 + \\beta_2 \\bar{X} + \\bar{u}) - \\hat{\\beta}_2 \\bar{X}$$', gerekce: 'SEKK sabit terim formülünde $\\bar{Y}$ yerine yukarıdaki anakütle ortalaması yerleştirilir.' },
              { islem: '$$\\hat{\\beta}_1 = \\beta_1 - (\\hat{\\beta}_2 - \\beta_2)\\bar{X} + \\bar{u}$$', gerekce: '$\\bar{X}$ ortak parantezine alınarak sadeleştirilir.' },
              { islem: '$$E(\\hat{\\beta}_1 \\mid X) = \\beta_1 - E(\\hat{\\beta}_2 - \\beta_2 \\mid X)\\bar{X} + E(\\bar{u} \\mid X) = \\beta_1 - 0 + 0 = \\beta_1$$', gerekce: '$E(\\hat{\\beta}_2 \\mid X) = \\beta_2$ ve Varsayım 4’ten $E(\\bar{u} \\mid X) = \\frac{1}{n}\\sum E(u_i \\mid X) = 0$ olduğu için son iki terim sıfırlanır.' }
            ],
            sonuc: '$E(\\hat{\\beta}_1) = \\beta_1$: Sabit terim tahmincisi $\\hat{\\beta}_1$ de sapmasızdır.'
          },
          {
            baslik: 'İspatı göster (Model 2 sabit terimsiz): $E(\\hat{\\beta}_2) = \\beta_2$',
            adimlar: [
              { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum X_i Y_i}{\\sum X_i^2}$$', gerekce: 'Bölüm 2’de türettiğimiz Model 2 SEKK eğim tahmincisi yazılır.' },
              { islem: '$$\\hat{\\beta}_2 = \\frac{\\sum X_i (\\beta_2 X_i + u_i)}{\\sum X_i^2} = \\frac{\\beta_2 \\sum X_i^2 + \\sum X_i u_i}{\\sum X_i^2} = \\beta_2 + \\frac{\\sum X_i u_i}{\\sum X_i^2}$$', gerekce: 'Gerçek model $Y_i = \\beta_2 X_i + u_i$ yerine konur ve kesir iki parçaya ayrılır.' },
              { islem: '$$E(\\hat{\\beta}_2 \\mid X) = \\beta_2 + \\frac{\\sum X_i \\, E(u_i \\mid X)}{\\sum X_i^2} = \\beta_2 + 0 = \\beta_2$$', gerekce: 'Koşullu beklenen değer alınır ve dışsallık varsayımı ($E(u_i \\mid X) = 0$) ile hata terimi sıfırlanır.' }
            ],
            sonuc: '$E(\\hat{\\beta}_2) = \\beta_2$: Gerçek anakütle doğrusu gerçekten orijinden geçiyorsa, Model 2 tahmincisi de sapmasızdır.'
          },
          {
            baslik: 'İspatı göster (Model 3 yalnız sabit): $E(\\hat{\\beta}_1) = \\beta_1$',
            adimlar: [
              { islem: '$$\\hat{\\beta}_1 = \\bar{Y} = \\frac{\\sum_{i=1}^n Y_i}{n}$$', gerekce: 'Model 3 için SEKK tahmincisi örneklem ortalaması $\\bar{Y}$’dir.' },
              { islem: '$$\\hat{\\beta}_1 = \\frac{\\sum_{i=1}^n (\\beta_1 + u_i)}{n} = \\frac{n\\beta_1 + \\sum u_i}{n} = \\beta_1 + \\bar{u}$$', gerekce: 'Gerçek model $Y_i = \\beta_1 + u_i$ yerine konur ve toplam bölünür.' },
              { islem: '$$E(\\hat{\\beta}_1) = \\beta_1 + E(\\bar{u}) = \\beta_1 + \\frac{1}{n}\\sum_{i=1}^n E(u_i) = \\beta_1$$', gerekce: '$E(u_i) = 0 \\implies E(\\bar{u}) = 0$ olduğundan sonuç doğrudan $\\beta_1$’e eşit olur.' }
            ],
            sonuc: '$E(\\hat{\\beta}_1) = \\beta_1$: Örneklem ortalaması anakütle ortalamasının sapmasız tahmincisidir.'
          },
          {
            baslik: 'İspatı göster (Gauss–Markov BLUE): $\\text{Var}(\\hat{\\beta}_2) \\le \\text{Var}(\\tilde{\\beta}_2)$',
            adimlar: [
              { islem: '$$\\tilde{\\beta}_2 = \\sum_{i=1}^n w_i Y_i \\implies E(\\tilde{\\beta}_2 \\mid X) = \\beta_1 \\sum w_i + \\beta_2 \\sum w_i X_i$$', gerekce: 'SEKK’e rakip, herhangi bir doğrusal tahminci $\\tilde{\\beta}_2 = \\sum w_i Y_i$ tanımlayalım. Bu rakip tahmincinin sapmasız ($E(\\tilde{\\beta}_2)=\\beta_2$) olması için $\\sum w_i = 0$ ve $\\sum w_i X_i = \\sum w_i x_i = 1$ koşulları gerekir.' },
              { islem: '$$\\text{Var}(\\tilde{\\beta}_2 \\mid X) = \\text{Var}\\!\\left(\\sum w_i Y_i \\mid X\\right) = \\sum w_i^2 \\text{Var}(Y_i \\mid X) = \\sigma^2 \\sum_{i=1}^n w_i^2$$', gerekce: 'Varsayım 6 (otokorelasyon yok: $\\text{Cov}(Y_i, Y_j \\mid X) = 0$) çapraz terimleri sıfırlar; Varsayım 5 (sabit varyans: $\\text{Var}(Y_i \\mid X) = \\text{Var}(u_i \\mid X) = \\sigma^2$) ile $\\sigma^2$ toplamın dışına çıkar.' },
              { islem: '$$w_i = \\left(w_i - k_i\\right) + k_i, \\qquad k_i = \\frac{x_i}{\\sum x_i^2}$$', gerekce: 'Rakip ağırlıklar SEKK ağırlığı $k_i$ artı fark $(w_i - k_i)$ biçiminde yazılır. Karesi alınıp toplanırsa $\\sum w_i^2 = \\sum (w_i - k_i)^2 + \\sum k_i^2 + 2\\sum (w_i - k_i)k_i$ olur.' },
              { islem: '$$\\sum (w_i - k_i)k_i = \\sum w_i \\frac{x_i}{\\sum x_i^2} - \\sum k_i^2 = \\frac{\\overbrace{\\sum w_i x_i}^{1}}{\\sum x_i^2} - \\frac{1}{\\sum x_i^2} = 0$$', gerekce: 'Rakip tahmincinin sapmasızlık koşulu ($\\sum w_i x_i = 1$) ile $\\sum k_i^2 = 1/\\sum x_i^2$ özelliği sayesinde çapraz terim tam olarak sıfırlanır.' },
              { islem: '$$\\text{Var}(\\tilde{\\beta}_2) = \\sigma^2 \\sum_{i=1}^n (w_i - k_i)^2 + \\frac{\\sigma^2}{\\sum x_i^2} = \\underbrace{\\text{Var}(\\hat{\\beta}_2)}_{\\sigma^2 / \\sum x_i^2} + \\underbrace{\\sigma^2 \\sum_{i=1}^n (w_i - k_i)^2}_{\\ge\\; 0}$$', gerekce: 'İkinci terim kareler toplamı olduğu için asla negatif olamaz; bu terimi sıfırlayan tek seçim her $i$ için $w_i = k_i$, yani $\\tilde{\\beta}_2 = \\hat{\\beta}_2$ olmasıdır.' }
            ],
            sonuc: '$\\text{Var}(\\hat{\\beta}_2) \\le \\text{Var}(\\tilde{\\beta}_2)$: KDRM 1–6 varsayımları altında SEKK, tüm doğrusal ve sapmasız tahminciler arasında en az varyanslı (BLUE / EDYT) tahmincidir.'
          }
        ],
        kutular: [
          {
            tip: 'ek',
            baslik: '<span class="k-ref" data-k="Monte Carlo benzetimi">Monte Carlo benzetim yöntemi</span>',
            metin: '<p>İstatistiksel çıkarsamanın temelindeki <strong>tekrarlı örnekleme</strong> (<em>repeated sampling</em>) fikrini ve SEKK’in sapmasızlığını bilgisayarla deneysel olarak doğrulamak için Monte Carlo benzetimi kullanılır:</p>' +
              '<ol><li>Gerçek anakütle parametreleri seçilir (örneğin $\\beta_1 = 20,\\; \\beta_2 = 0{,}6$) ve örneklem büyüklüğü belirlenir ($n = 25$).</li>' +
              '<li>Sabit $X_i$ değerleri belirlenir; rastsal sayı üreteciyle $u_i$ hataları çekilir ve $Y_i = \\beta_1 + \\beta_2 X_i + u_i$ hesaplanır.</li>' +
              '<li>Bu yapay örneklemle SEKK tahminleri ($\\hat{\\beta}_1, \\hat{\\beta}_2$) hesaplanır ve işlem örneğin 1.000 kez tekrarlanır.</li>' +
              '<li>1.000 tahminin ortalamaları ($\\bar{\\hat{\\beta}}_1, \\bar{\\hat{\\beta}}_2$) gerçek $\\beta_1, \\beta_2$’ye yakınsıyorsa $E(\\hat{\\beta}_1) = \\beta_1$ ve $E(\\hat{\\beta}_2) = \\beta_2$ deneysel olarak doğrulanmış olur.</li></ol>'
          }
        ]
      }
    ],
    sorular: [
      {
        id: 'b03-s1',
        kok: 'Aşağıdaki modellerden hangisi KDRM 1. Varsayımı (parametrede doğrusallık) açısından geçersizdir?',
        siklar: [
          { metin: '$Y_i = \\beta_1 + \\beta_2 X_i + \\beta_3 X_i^2 + u_i$', dogru: false, geri: 'Geçerlidir: $X_i^2$ değişkende kareseldir ama parametreler ($\\beta_1, \\beta_2, \\beta_3$) doğrusaldır.' },
          { metin: '$\\ln Y_i = \\beta_1 + \\beta_2 \\ln X_i + u_i$', dogru: false, geri: 'Geçerlidir: çift-log model parametrelerde doğrusaldır.' },
          { metin: '$Y_i = \\beta_1 + \\beta_2^2 X_i + u_i$', dogru: true, geri: '$\\beta_2^2$ ifadesi parametrelerde doğrusal olmadığı için KDRM 1. varsayımını ihlal eder.' },
          { metin: '$Y_i = \\beta_1 + \\beta_2 \\left(\\frac{1}{X_i}\\right) + u_i$', dogru: false, geri: 'Geçerlidir: ters (reciprocal) model parametrelerde doğrusaldır.' }
        ]
      },
      {
        id: 'b03-s2',
        kok: 'Bir regresyon modelinde sabit varyans (Varsayım 5) bozulmuş, ancak Varsayım 1–4 sağlanıyorsa SEKK tahmincisi hakkında ne söylenebilir?',
        siklar: [
          { metin: 'Hem sapmalı hem etkinsizdir.', dogru: false, geri: 'Sapmasızlık için yalnızca Varsayım 1–4 yeterlidir.' },
          { metin: 'Hâlâ sapmasızdır, ancak artık en etkin (BLUE) değildir ve klasik standart hatalar yanlıştır.', dogru: true, geri: 'Değişen varyans sapmasızlığı bozmaz, ama minimum varyans (etkinlik) özelliğini ve klasik $t/F$ testlerini bozar.' },
          { metin: 'Hâlâ BLUE’dur, hiçbir sorun olmaz.', dogru: false, geri: 'BLUE için Varsayım 5 (sabit varyans) ve Varsayım 6 (otokorelasyonsuzluk) şarttır.' }
        ]
      }
    ],
    ozetDonus: 'SEKK tahmincisinin sapmasız olması için Varsayım 1–4 (özellikle dışsallık $E(u_i \\mid X_i)=0$) yeterlidir; tüm doğrusal sapmasız tahminciler arasında en küçük varyansa sahip (BLUE) olması için Varsayım 5–6 (sabit varyans ve otokorelasyonsuzluk) gerekir; küçük örneklem $t$ ve $F$ testleri için ise Varsayım 7 (normallik) eklenir.'
  };
})(window);
