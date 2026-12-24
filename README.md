<img src="assets/icon.svg" width="64" height="64" alt="">

# EKO 303 — Ekonometriye Giriş I (İnteraktif Çalışma Sayfası)

**Canlı Adres:** [https://ekonometri-hacettepe.hasdemir.me/](https://ekonometri-hacettepe.hasdemir.me/)

Hacettepe Üniversitesi **EKO 303 — Ekonometriye Giriş I** müfredatı ve Gujarati & Porter (*Temel Ekonometri*) temel alınarak hazırlanmış, `econ101.orhon.tr` pedagojisinden ve sakin tasarım dilinden ilham alan tamamen çevrimdışı (self-contained) interaktif çalışma platformu.

## Hızlı Başlangıç

Harici bir paket kurulumu veya internet bağlantısı gerektirmez (KaTeX matematik motoru ve Inter yazı tipi `vendor/` altında gömülüdür).

### Yerel sunucu ile açma (önerilen)

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Ardından tarayıcıda `http://127.0.0.1:4173` adresini açın. Doğrudan `index.html` dosyasını tarayıcıda açarak da kullanabilirsiniz.

## İçerik ve Bölümler (10 Bölüm)

| Bölüm | Konu | İnteraktif Simülasyon / Araç |
|---|---|---|
| **01** | Temel Kavramlar, ARF ve ÖRF | ARF vs. ÖRF Örnekleme Simülatörü |
| **02** | Basit Doğrusal Regresyon, SEKK ve İşlemciler | SEKK Kalıntı Kareleri Oyun Alanı (5 örnek gözlem) |
| **03** | KDRM Varsayımları ve Gauss–Markov (BLUE) | 4 Senaryolu KDRM Varsayım Laboratuvarı |
| **04** | Tahminci Varyansı, Etkinlik, $R^2$ ve $\bar{R}^2$ | $\text{Var}(\hat{\beta}_2)$ ve $R^2$–$\bar{R}^2$ Yarışı |
| **05** | Fonksiyon Kalıpları, Esneklik, Polinom & Cobb–Douglas | 5 Modelli Fonksiyon Kalıbı & Dönüm Noktası Keşifçisi |
| **06** | Hipotez Testleri (I): Tekli Parametre ve $t$-Testi | Canlı $t$-Testi & Güven Aralığı Laboratuvarı ($n=1200$ önayarlı) |
| **07** | Hipotez Testleri (II): Kısıtlı–Kısıtlanmamış ve Bütünsel $F$-Testi | Canlı $F$-Testi Laboratuvarı (Model 1 vs 2, Final S1) |
| **08** | Kukla Değişkenler, Referans Grup ve Kukla Tuzağı | Kukla Değişken, Referans Grup ve Tuzak Simülatörü |
| **09** | Dışlanmış Değişken Sapması (OVB) | Canlı OVB Saçılım & Eğim Sapması Simülatörü |
| **10** | Sınav Atölyesi: Karar Ağacı ve 2020–21 / 2021–22 Vize–Final | Sınav Sınama Karar Ağacı ($t$ mi, $F$ mi?) |

## Öne Çıkan Özellikler

- **Çevrimdışı Matematik (`KaTeX`)**: Tüm LaTeX ifadeleri tarayıcıda anında ve hatasız işlenir.
- **Sözel Sezgi Kutuları ve 30 Adım Adım İspat / Çıkmış Sınav Çözümü**: Model 1–2–3 SEKK türetimleri, $\sum\hat{u}_i=0$ (FOC + indirgemeli), çoklu normal denklemler, $\text{Var}(X)=E(X^2)-\mu_X^2$ ve $\text{Var}(aX)=a^2\text{Var}(X)$, eşanlılık içselliği, 4 sapmasızlık ispatı, $\text{Var}(\hat{\beta}_2)$, $TKT=AKT+KKT$, 4 fonksiyon kalıbı eğim/esneklik türetimleri, $\text{se}(\hat{\beta}_2\pm\hat{\beta}_3)$, $KKT\to R^2$ $F$-testi geçişi, kukla parametre ilişkisi & tuzağı, OVB ispatları ve 2020–21 Vize, 2021–22 Vize ile 2020–21 Final sınavlarının tüm sorularının tam puanlık çözümleri adım adım yer alır.
- **Sık Yapılan Hatalar ve Notasyon Uyarıları**: Sınavlarda en çok puan kaybettiren noktalar ($n-k$ vs $n-k-1$, `se` vs `sd`, $H_1: H_0 \text{ doğru değil}$, $+2\text{Cov}$ vs $-2\text{Cov}$, kukla tuzağı ve OVB koşulları) her bölümde doğrudan vurgulanır.
- **Parametrik Sayısal Alıştırmalar**: Türkçe virgül/nokta toleranslı kontrol, adım adım çözüm ve **"Yeni sayılarla dene"** ile sınırsız yeni soru üretimi.
- **Kavram Baloncukları, Sözlük ve Yazdırılabilir Formül Haritası**: Metin içi tıklanabilir tanımlar, 38 terimlik Sözlük + 25 notasyon tablosu (`#sozluk`) ve tek sayfalık yazdırılabilir Formül & Sınama Haritası (`#formul`).
- **Anlık Arama (`/` veya `Ctrl+K`), Aydınlık/Karanlık Tema ve İlerleme Yedekleme**: Çözülen sorular `localStorage` üzerinde saklanır; JSON olarak dışa/içe aktarılabilir.

## Dosya Yapısı

- `index.html` — Tek sayfalık uygulama (SPA) iskeleti ve arama penceresi
- `assets/site.css` — Aydınlık/karanlık tema stilleri ve yazdırma düzeni
- `assets/tema.js` — İlk boyama öncesi tema başlatıcı
- `assets/core.js` — Yönlendirici, KaTeX işleyici, ilerleme kaydı, alıştırma/test/sözlük/formül motoru
- `assets/sims.js` — Saf JS Student-$t$ ve Fisher-$F$ dağılım motoru ve 10 interaktif SVG simülasyonu
- `data/genel.js` — Ders üstverisi, 38 kavram sözlüğü ve 25 notasyon girişi
- `data/bolum-01-03.js`, `data/bolum-04-06.js`, `data/bolum-07-10.js` — 10 bölümün tam içeriği
- `vendor/katex/`, `vendor/inter/` — Gömülü çevrimdışı KaTeX ve Inter varlıkları
