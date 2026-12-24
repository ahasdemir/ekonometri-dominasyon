<img src="assets/icon.svg" width="64" height="64" alt="">

# EKO 303 — Ekonometriye Giriş I (İnteraktif Çalışma Sayfası)

Hacettepe Üniversitesi **EKO 303 — Ekonometriye Giriş I** (Prof. Dr. Ali Berker / Gujarati & Porter) ders notları, defter PDF'leri, Gujarati slaytları ve 2020–2021 Vize–Final sınav soruları sentezlenerek hazırlanmış, `econ101.orhon.tr` pedagojisinden ve sakin tasarım dilinden ilham alan tamamen çevrimdışı (self-contained) interaktif çalışma platformu.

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
| **02** | Basit Doğrusal Regresyon ve SEKK | SEKK Kalıntı Kareleri Oyun Alanı (5 defter gözlemi) |
| **03** | KDRM Varsayımları ve Gauss–Markov (BLUE) | 4 Senaryolu KDRM Varsayım Laboratuvarı |
| **04** | Tahminci Varyansı, Güvenilirlik, $R^2$ ve $\bar{R}^2$ | $\text{Var}(\hat{\beta}_2)$ ve $R^2$–$\bar{R}^2$ Yarışı |
| **05** | Doğrusallık, Fonksiyon Kalıpları ve Polinom Modeller | 5 Modelli Fonksiyon Kalıbı & Dönüm Noktası Keşifçisi |
| **06** | Hipotez Testleri (I): Tekli Parametre ve $t$-Testi | Canlı $t$-Testi & Güven Aralığı Laboratuvarı ($n=1200$ önayarlı) |
| **07** | Hipotez Testleri (II): Kısıtlı–Kısıtlanmamış ve Bütünsel $F$-Testi | Canlı $F$-Testi Laboratuvarı (Model 1 vs 2, Final S1) |
| **08** | Kukla Değişkenler, Referans Grup ve Kukla Tuzağı | Kukla Değişken, Referans Grup ve Tuzak Simülatörü |
| **09** | Dışlanmış Değişken Sapması (OVB) | Canlı OVB Saçılım & Eğim Sapması Simülatörü |
| **10** | Sınav Atölyesi: Doğru/Yanlış ve Geçmiş Sorular | Sınav Sınama Karar Ağacı ($t$ mi, $F$ mi?) |

## Öne Çıkan Özellikler

- **Çevrimdışı Matematik (`KaTeX`)**: 1.200+ LaTeX ifadesi tarayıcıda anında ve hatasız işlenir.
- **Açılır–Kapanır İspatlar**: SEKK normal denklemleri, yansızlık, $\text{Var}(\hat{\beta}_2)$, OVB sapma yönü gibi türetimler adım adım gerekçeleriyle açılır.
- **Defter Düzeltme Kutuları**: Ders PDF'lerinde işaretlenmiş kritik düzeltmeler ($n-k$ vs $n-k-1$, OVB paydasında $\text{Var}(X_2)$, $H_1: H_0 \text{ doğru değil}$, $+2\text{Cov}$ vs $-2\text{Cov}$, Model 1 s. 35/38) ayrı uyarı kutularında vurgulanır.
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
