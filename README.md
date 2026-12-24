 <div align="center">

<img src="assets/images/logo.svg" alt="DizinAtlas Logo" width="250">

# DizinAtlas

### Yerel Dosya ve Klasör Ağacı Görüntüleyici

**Ücretsiz · Açık Kaynak · Gizlilik Odaklı · Sunucusuz**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Bootstrap 5](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![SweetAlert2](https://img.shields.io/badge/SweetAlert2-FF6B6B?style=for-the-badge&logo=javascript&logoColor=white)](https://sweetalert2.github.io/)
[![MIT License](https://img.shields.io/badge/License-MIT-22c55e?style=for-the-badge)](LICENSE)

[Özellikler](#özellikler) · [Kurulum](#kurulum) · [Kullanım](#kullanım) · [Gizlilik](#gizlilik-ve-güvenlik) · [SSS](#sıkça-sorulan-sorular) · [Katkıda Bulunma](#katkıda-bulunma)

</div>

---

## DizinAtlas Nedir?

**DizinAtlas**, bilgisayarınızdaki herhangi bir klasörün dosya ve alt klasör yapısını etkileşimli bir ağaç görünümünde incelemenizi sağlayan ücretsiz, açık kaynaklı ve gizlilik odaklı bir web uygulamasıdır.

Özellikle yazılım geliştiricilerin proje dizinlerini hızlıca inceleyebilmeleri ve bu dizin yapılarını ChatGPT, Claude, Gemini gibi yapay zekâ araçlarına kolayca aktarabilmeleri için geliştirilmiştir.

Uygulama tamamen tarayıcınızda çalışır. Sunucu, veritabanı, kullanıcı hesabı veya backend altyapısı gerektirmez.

> **Gizliliğiniz önceliğimizdir.** Dosyalarınız bilgisayarınızdan çıkmaz. Uygulama dosya içeriklerini okumaz ve herhangi bir sunucuya göndermez.

---

## Özellikler

### Temel Özellikler

| Özellik | Açıklama |
|---|---|
| Yerel Klasör Seçimi | File System Access API veya `webkitdirectory` ile klasör seçimi. |
| Sürükle ve Bırak | Klasörleri doğrudan uygulama alanına bırakarak inceleme. |
| Etkileşimli Ağaç Görünümü | Klasörleri genişletme, daraltma ve tüm ağacı yönetme. |
| Arama ve Filtreleme | Dosya ve klasör adına göre anlık arama ve uzantı filtreleme. |
| İstatistikler | Dosya sayısı, klasör sayısı, toplam boyut ve uzantı istatistikleri. |
| Panoya Kopyalama | Dizin yapısını Unicode veya ASCII formatında kopyalama. |
| PNG Dışa Aktarma | Dizin ağacını yüksek çözünürlüklü PNG olarak indirme. |
| Çift Dil Desteği | Türkçe ve İngilizce arayüz. |
| Tema Sistemi | Açık ve koyu tema seçenekleri. |
| Yüksek Performans | Büyük dizin yapıları için optimize edilmiş arama ve görüntüleme. |
| Gizlilik Odaklılık | Dosya içerikleri okunmaz, sunucuya veri gönderilmez. |
| Responsive Tasarım | Mobil, tablet ve masaüstü cihazlarla uyumlu arayüz. |

### Kimler İçin Geliştirildi?

- Yazılım geliştiriciler ve programlama öğrencileri.
- Proje klasör yapısını belgelemek isteyenler.
- Yapay zekâ araçlarına proje bağlamı aktaranlar.
- Dosya ve klasör organizasyonunu incelemek isteyenler.
- Teknik dokümantasyon hazırlayanlar.

---

## Kurulum

### Gereksinimler

- Güncel bir web tarayıcısı (Chrome, Edge, Firefox veya Safari).
- Yerel HTTP sunucusu.
- Git (depoyu klonlamak için).

> **Not:** JavaScript ES Modülleri nedeniyle uygulama `file://` protokolü üzerinden değil, HTTP sunucusu aracılığıyla çalıştırılmalıdır.

### 1. Depoyu Klonlayın

```bash
git clone https://github.com/EnginArslan49/dizin-atlas.git

cd dizin-atlas
```

### 2. Yerel Sunucuyu Başlatın

**Python ile (önerilen):**

```bash
python -m http.server 8090
```

**Node.js ile:**

```bash
npx serve .
```

**Visual Studio Code ile:**

1. Proje klasörünü Visual Studio Code ile açın.
2. Live Server eklentisini yükleyin.
3. `index.html` dosyasına sağ tıklayın.
4. **Open with Live Server** seçeneğini kullanın.

### 3. Uygulamayı Açın

Tarayıcınızdan aşağıdaki adresi ziyaret edin:

```text
http://localhost:8090/index.html
```

---

## Kullanım

### 1. Klasör Seçme

Ana sayfadaki **Klasör Seç** butonuna tıklayın ve incelemek istediğiniz klasörü seçin.

Alternatif olarak klasörü doğrudan uygulamanın sürükle-bırak alanına bırakabilirsiniz.

### 2. Dizin Ağacını İnceleme

Seçilen klasörün dosya ve alt klasör yapısı etkileşimli bir ağaç görünümünde listelenir.

- Klasörlerin yanındaki oklarla alt dizinleri genişletip daraltabilirsiniz.
- **Genişlet** ve **Daralt** seçenekleriyle ağacı toplu olarak yönetebilirsiniz.
- Dosya boyutlarını ilgili öğelerin yanında görüntüleyebilirsiniz.

### 3. Arama ve Filtreleme

- Arama kutusuna dosya veya klasör adını yazın.
- Uzantı filtresinden `.js`, `.html`, `.css` gibi uzantıları seçin.
- Eşleşen öğeler ve ilgili üst klasörler otomatik olarak görüntülenir.

### 4. Dizin Ağacını Panoya Kopyalama

**Ağacı Kopyala** butonunu kullanarak dizin yapısını metin formatında panoya aktarabilirsiniz.

Örnek çıktı:

```text
MyProject/
├── Controllers/
│   ├── HomeController.cs
│   └── UserController.cs
├── Models/
│   └── User.cs
├── Views/
│   └── Home/
│       └── Index.cshtml
└── Program.cs

— Engin ARSLAN | DizinAtlas
```

Kopyaladığınız metni doğrudan ChatGPT, Claude, Gemini veya diğer yapay zekâ araçlarına aktarabilirsiniz.

### 5. PNG Olarak Dışa Aktarma

**PNG İndir** butonuyla görüntülenen dizin ağacını yüksek çözünürlüklü PNG formatında indirebilirsiniz.

### 6. Dil ve Tema Ayarları

- **TR / EN:** Türkçe ve İngilizce arayüz arasında geçiş yapabilirsiniz.
- **Light / Dark:** Açık ve koyu tema arasında geçiş yapabilirsiniz.
- **Otomatik Dil Algılama:** İlk açılışta tarayıcı dili kontrol edilir.
- **Tercihlerin Saklanması:** Dil ve tema tercihleri `localStorage` üzerinde saklanır.

---

## Gizlilik ve Güvenlik

DizinAtlas, kullanıcı gizliliğini temel tasarım prensiplerinden biri olarak benimser.

Uygulama yerel tarayıcı ortamında çalışır ve seçilen dizinlerin yapısını görüntülemek dışında herhangi bir dosya işlemi gerçekleştirmez.

### Veri Güvenliği

| Kontrol | Durum |
|---|---|
| Dosyalar sunucuya yüklenir mi? | Hayır |
| Dosya içerikleri okunur mu? | Hayır |
| Veritabanı kullanılır mı? | Hayır |
| Kullanıcı hesabı gerekir mi? | Hayır |
| Backend veya API kullanılır mı? | Hayır |
| Dosya sistemi üzerinde değişiklik yapılır mı? | Hayır |
| Tema ve dil tercihleri saklanır mı? | Evet, `localStorage` üzerinde |

### Tarayıcı İzinleri

Klasör seçimi sırasında tarayıcı, seçilen dizine erişim izni ister.

- Erişim kullanıcının seçtiği klasörle sınırlıdır.
- Uygulama dosya sistemi üzerinde değişiklik yapmaz.
- İzinler tarayıcının izin yönetimi üzerinden kontrol edilebilir.

Gizlilik politikası ve kişisel verilerin korunması hakkında ayrıntılı bilgi için [Gizlilik ve KVKK](privacy.html) sayfasını inceleyebilirsiniz.

---

## Kullanılan Teknolojiler

| Teknoloji | Kullanım Amacı |
|---|---|
| HTML5 | Semantik sayfa yapısı |
| CSS3 | Arayüz tasarımı ve tema sistemi |
| Vanilla JavaScript (ES6+) | Uygulama mantığı |
| ES Modules | Modüler JavaScript mimarisi |
| Bootstrap 5 | Responsive grid ve arayüz bileşenleri |
| SweetAlert2 | Bildirim ve toast mesajları |
| JSON | Türkçe ve İngilizce çeviri dosyaları |

**Ek avantaj:** Projeyi çalıştırmak için herhangi bir framework, derleyici veya paket yöneticisi zorunlu değildir.

---

## Tarayıcı Uyumluluğu

| Tarayıcı | Klasör Seçimi | Sürükle-Bırak | Durum |
|---|---|---|---|
| Google Chrome 86+ | File System Access API | Desteklenir | Önerilen |
| Microsoft Edge 86+ | File System Access API | Desteklenir | Önerilen |
| Mozilla Firefox | `webkitdirectory` alternatifi | Sınırlı | Alternatif destek |
| Safari 15+ | `webkitdirectory` alternatifi | Sınırlı | Alternatif destek |

> **Not:** File System Access API desteklenmeyen tarayıcılarda uygulama, desteklenen alternatif klasör seçme yöntemine geçer. API desteği ve davranışlar tarayıcı sürümüne göre değişebilir.

---

## Sıkça Sorulan Sorular

Sıkça sorulan soruların yanıtlarına ulaşmak için [SSS (FAQ)](faq.html) sayfasını ziyaret edebilirsiniz.

---

## Katkıda Bulunma

DizinAtlas açık kaynaklı bir projedir. Projeyi geliştirmek, hata bildirmek veya yeni özellikler önermek isteyen herkes katkıda bulunabilir.

### Katkı Süreci

1. GitHub üzerinden depoyu Fork edin.
2. Yeni bir geliştirme dalı oluşturun.
3. Değişikliklerinizi gerçekleştirin.
4. Conventional Commits standardına uygun commit mesajları kullanın.
5. Değişikliklerinizi test edin.
6. Pull Request oluşturun.

Yeni bir geliştirme dalı oluşturmak için:

```bash
git checkout -b feat/yeni-ozellik
```

Commit örneği:

```bash
git commit -m "feat: dizin ağacı arama özelliği eklendi"
```

### Kodlama Standartları

- Vanilla JavaScript (ES6+) kullanılmalıdır.
- Gereksiz framework ve bağımlılıklar eklenmemelidir.
- Güvenli DOM yöntemleri tercih edilmelidir.
- Kullanıcı kaynaklı veriler doğrudan `innerHTML` ile DOM'a aktarılmamalıdır.
- Dosya içerikleri hiçbir koşulda okunmamalıdır.
- Kullanıcı arayüzündeki metinler `locales/` dizinindeki JSON dosyalarında tanımlanmalıdır.
- Mevcut modüler mimari ve kod standartları korunmalıdır.

---

## Lisans

DizinAtlas, **MIT Lisansı** altında yayımlanmaktadır.

Lisans koşulları ve kullanım hakları hakkında ayrıntılı bilgi için depodaki [LICENSE](LICENSE) dosyasını inceleyebilirsiniz.

---

## Geliştirici

<div align="center">

### Engin ARSLAN

**Yazılım Geliştirici**

DizinAtlas, Engin ARSLAN tarafından geliştirilen ücretsiz, açık kaynaklı ve gizlilik odaklı bir yazılım projesidir.

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/EnginArslan49)
[![E-posta](https://img.shields.io/badge/E--posta-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:iletisim@arslanengin.com.tr)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/enginarslan049/)
[![YouTube](https://img.shields.io/badge/YouTube-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://www.youtube.com/@EnginArslan049)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/)

[Proje Deposu](https://github.com/EnginArslan49/dizin-atlas) · [Hata Bildir](https://github.com/EnginArslan49/dizin-atlas/issues) · [Sürümler](https://github.com/EnginArslan49/dizin-atlas/releases)

</div>

---

<div align="center">

**Bu proje işinize yaradıysa GitHub üzerinden yıldız vererek destek olabilirsiniz.**

<sub>© 2026 Engin ARSLAN · DizinAtlas · MIT License</sub>

</div>