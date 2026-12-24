 <div align="center">

<img src="assets/images/favicon.svg" alt="DizinAtlas Logo" width="76" height="76">

# DizinAtlas | Güvenlik Politikası

**Güvenlik Açığı Bildirimi · Sorumlu Açıklama · Kullanıcı Gizliliği**

[![Güvenlik Politikası](https://img.shields.io/badge/GÜVENLİK-POLİTİKASI-2563eb?style=for-the-badge&logo=shield&logoColor=white)](#)
[![Desteklenen Sürüm](https://img.shields.io/badge/DESTEKLENEN-v1.x-16a34a?style=for-the-badge&logo=checkmarx&logoColor=white)](#desteklenen-sürümler)
[![Mimari](https://img.shields.io/badge/MİMARİ-SUNUCUSUZ-0891b2?style=for-the-badge&logo=cloudflare&logoColor=white)](#kapsam-ve-mimari-güvenlik)
[![Gizlilik](https://img.shields.io/badge/GİZLİLİK-ÖNCELİKLİ-7c3aed?style=for-the-badge&logo=protonmail&logoColor=white)](#güvenlik-ilkelerimiz)

<img src="https://img.shields.io/badge/Veri_Toplama-Yok-16a34a?style=flat-square" alt="Veri Toplama Yok">
<img src="https://img.shields.io/badge/Arka_Uç_Sunucu-Yok-0891b2?style=flat-square" alt="Arka Uç Sunucu Yok">
<img src="https://img.shields.io/badge/Lisans-MIT-blue?style=flat-square" alt="MIT Lisansı">

**Güvenli yazılım geliştirme ve kullanıcı gizliliği, DizinAtlas'ın temel tasarım ilkeleridir.**

</div>

---

## İçindekiler

- [1. Desteklenen Sürümler](#-1-desteklenen-sürümler)
- [2. Güvenlik Açığı Bildirimi](#-2-güvenlik-açığı-bildirimi)
- [3. Bildirim Şablonu](#-3-bildirim-şablonu)
- [4. Yanıt ve Değerlendirme Süreci](#-4-yanıt-ve-değerlendirme-süreci)
- [5. Kapsam ve Mimari Güvenlik](#-5-kapsam-ve-mimari-güvenlik)
- [6. Güvenlik İlkelerimiz](#-6-güvenlik-ilkelerimiz)
- [7. Kapsam Dışı Konular](#-7-kapsam-dışı-konular)
- [8. Sorumlu Açıklama İlkeleri](#-8-sorumlu-açıklama-i̇lkeleri)

---

## 1. Desteklenen Sürümler

DizinAtlas, aktif olarak geliştirilen ana sürüm üzerinden yayımlanır. Güvenlik güncellemeleri ve düzeltmeleri öncelikli olarak desteklenen güncel sürüme uygulanır.

| Sürüm | Durum | Güvenlik Desteği |
|:---:|:---:|:---:|
| **v1.x (main)** | ![Aktif](https://img.shields.io/badge/AKTİF-16a34a?style=flat-square) | Destekleniyor |
| **v1.0 öncesi** | ![Eski](https://img.shields.io/badge/ESKİ-gray?style=flat-square) | Desteklenmiyor |

> **Önemli:** Güvenlik açığı bildirimi yapmadan önce mümkünse uygulamanın en güncel sürümünü kullandığınızdan emin olun.

---

## 2. Güvenlik Açığı Bildirimi

DizinAtlas'ın güvenliği ve kullanıcıların gizliliği önceliklerimiz arasındadır.

Uygulamada bir güvenlik açığı keşfettiyseniz, sorunun ayrıntılarını herkese açık GitHub Issue, tartışma veya yorum alanlarında paylaşmayın.

Güvenlik açıklarının kötüye kullanılmasını önlemek amacıyla bildirimlerin doğrudan geliştiriciye iletilmesini ve sorumlu açıklama ilkelerine uygun hareket edilmesini bekliyoruz.

### İletişim Kanalları

| Kanal | İletişim Adresi | Kullanım Amacı |
|:---:|---|---|
| **E-posta** | [arslanengin3175@mail.com](mailto:arslanengin3175@mail.com) | Birincil güvenlik bildirim kanalı |
| **GitHub** | [EnginArslan49](https://github.com/EnginArslan49) | Alternatif iletişim kanalı |

### E-posta Konu Başlığı

Güvenlik bildirimlerinin kolayca ayırt edilebilmesi için aşağıdaki konu başlığını kullanın:

```text
[SECURITY] DizinAtlas — Güvenlik Açığı Bildirimi
```

### Bildirim ve Değerlendirme Süreleri

| İşlem | Hedef Süre |
|---|---:|
| İlk yanıt ve alındı onayı | 48 saat |
| Teknik değerlendirme ve doğrulama | 3–5 gün |
| Düzeltme geliştirme ve test | 7–14 gün |

*Belirtilen süreler hedef sürelerdir. Açığın karmaşıklığına, etkisine ve çözümün gerektirdiği çalışmaya göre değişiklik gösterebilir.*

---

## 3. Bildirim Şablonu

Güvenlik bildiriminizin daha hızlı ve doğru değerlendirilebilmesi için aşağıdaki şablonu kullanabilirsiniz.

```markdown
### Açıklama
Güvenlik açığının kısa ve anlaşılır açıklaması.

### Etki
- Açık hangi senaryoda kullanılabilir?
- Hangi güvenlik risklerini oluşturabilir?
- Kullanıcıları veya uygulamayı nasıl etkileyebilir?

### Yeniden Üretim Adımları
1. İlk adım
2. İkinci adım
3. Üçüncü adım

### Etkilenen Ortam
- DizinAtlas sürümü:
- İşletim sistemi:
- Tarayıcı:
- Tarayıcı sürümü:

### Kanıt
Varsa ekran görüntüsü, hata çıktısı veya
güvenli test senaryosu.

### Önerilen Düzeltme
Varsa çözüm önerisi veya teknik referans.
```

> **Güvenlik uyarısı:** Bildirim sırasında gerçek kullanıcı verilerini, kişisel dosyaları, parolaları veya erişim bilgilerini paylaşmayın. Testlerinizi yalnızca yetkili olduğunuz ortamlarda gerçekleştirin.

---

## 4. Yanıt ve Değerlendirme Süreci

DizinAtlas'a iletilen güvenlik bildirimleri, teknik etkileri ve çözüm öncelikleri dikkate alınarak aşağıdaki aşamalardan geçirilir.

### Güvenlik Bildirimi İş Akışı

<div align="center">

<img src="https://img.shields.io/badge/01-BİLDİRİM-2563eb?style=for-the-badge" alt="01 Bildirim">

<br>↓<br>

<img src="https://img.shields.io/badge/02-İLK_DEĞERLENDİRME-0891b2?style=for-the-badge" alt="02 İlk Değerlendirme">

<br>↓<br>

<img src="https://img.shields.io/badge/03-TEKNİK_ANALİZ-7c3aed?style=for-the-badge" alt="03 Teknik Analiz">

<br>↓<br>

<img src="https://img.shields.io/badge/04-DÜZELTME_VE_TEST-16a34a?style=for-the-badge" alt="04 Düzeltme ve Test">

<br>↓<br>

<img src="https://img.shields.io/badge/05-GÜVENLİ_YAYIN-059669?style=for-the-badge" alt="05 Güvenli Yayın">

<br>↓<br>

<img src="https://img.shields.io/badge/06-TEŞEKKÜR-CA8A04?style=for-the-badge" alt="06 Teşekkür">

</div>

### Süreç Aşamaları

| Aşama | Gerçekleştirilen İşlem |
|:---:|---|
| **01** | Güvenlik bildiriminin alınması |
| **02** | Bildirimin alındığının onaylanması ve ilk değerlendirme |
| **03** | Açığın teknik olarak doğrulanması ve etkisinin belirlenmesi |
| **04** | Gerekli düzeltmelerin geliştirilmesi ve test edilmesi |
| **05** | Düzeltilmiş sürümün yayımlanması ve değişiklik kayıtlarının güncellenmesi |
| **06** | Bildirim sahibine, izni alınması koşuluyla teşekkür edilmesi |

### Yayın ve Düzeltme İlkeleri

- Bildirilen güvenlik açığı teknik olarak doğrulanır.
- Açığın etki alanı ve öncelik seviyesi belirlenir.
- Gerekli kod değişiklikleri gerçekleştirilir.
- İlgili güvenlik ve regresyon testleri uygulanır.
- Düzeltilmiş sürüm yayımlanır.
- Gerekli durumlarda değişiklik kayıtları güncellenir.
- Bildirim sahibinin izniyle katkısı belirtilir.

---

## 5. Kapsam ve Mimari Güvenlik

DizinAtlas, **sunucu bağımlılığı bulunmayan istemci taraflı bir mimari** üzerine tasarlanmıştır.

Uygulamanın temel işlemleri kullanıcının tarayıcısında gerçekleştirilir. Kullanıcı tarafından seçilen dosya ve klasörlere ait bilgiler, uygulamanın normal çalışma akışında harici bir sunucuya aktarılmaz.

### Mimari Güvenlik Katmanları

| Bileşen | Durum | Açıklama |
|---|:---:|---|
| Uygulama sunucusu | Yok | Uygulama işlemleri için özel bir arka uç sunucusu bulunmaz. |
| Veritabanı | Yok | Kullanıcı dosyaları için sunucu tabanlı veritabanı kullanılmaz. |
| Kullanıcı hesabı | Yok | Üyelik, oturum açma veya kimlik doğrulama sistemi bulunmaz. |
| Dosya aktarımı | Yok | Kullanıcı dosyaları uzak sunucuya yüklenmez. |
| Dosya içeriği | Okunmuyor | Dosya içerikleri yerine dosya ve klasör üst verileri işlenir. |
| Dosya sistemi | Salt okunur | Kullanıcının dosyaları üzerinde değişiklik yapılmaz. |
| Yerel depolama | Sınırlı | Yalnızca uygulama tercihleri saklanır. |

### Veri Akışı ve İşlem Mimarisi

DizinAtlas'ın veri işleme süreci, kullanıcının cihazında başlar ve tarayıcı ortamında tamamlanır.

Aşağıdaki mimari şema, kullanıcı verilerinin uygulama içerisindeki hareketini ve işlem sınırlarını göstermektedir.

<div align="center">

<img src="assets/images/security-data-flow.svg" alt="DizinAtlas Veri Akışı ve Güvenlik Mimarisi" width="100%">

<sub>Şekil 1. DizinAtlas istemci taraflı veri işleme mimarisi.</sub>

</div>

### Veri İşleme Aşamaları

**01. Klasör Seçimi**

Kullanıcı, tarayıcının sunduğu dosya ve klasör erişim mekanizması üzerinden incelemek istediği klasörü seçer.

**02. İzin Kontrolü**

Tarayıcının sağladığı erişim izinleri kontrol edilir. Kullanıcı onayı gerektiren işlemler ilgili tarayıcı mekanizmaları üzerinden gerçekleştirilir.

**03. Bilgi İşleme**

Dosya ve klasör adları, boyutları ve uygulamanın ihtiyaç duyduğu diğer üst veriler tarayıcı belleğinde işlenir.

**04. Görselleştirme**

Elde edilen bilgiler kullanıcı arayüzünde hiyerarşik bir dizin ağacı olarak görüntülenir.

**05. Dışa Aktarma**

Kullanıcının isteğine bağlı olarak PNG görseli oluşturulur veya desteklenen bilgiler panoya aktarılır.

**06. Tercihlerin Saklanması**

Tema, dil ve geliştirici mesajı durumu gibi uygulama tercihleri tarayıcının yerel depolama alanında saklanır.

### Veri Gizliliği ve İşlem Sınırları

| Güvenlik Alanı | Uygulanan Yaklaşım |
|---|---|
| Veri gizliliği | Kullanıcı dosyaları uzak sunucuya aktarılmaz. |
| Veri bütünlüğü | Dosya sistemi üzerinde değişiklik yapılmaz. |
| Erişim kontrolü | Tarayıcının izin mekanizmaları kullanılır. |
| Veri saklama | Yalnızca gerekli uygulama tercihleri yerel olarak saklanır. |
| Ağ iletişimi | Kullanıcı dosyalarına ait bilgiler harici servislere gönderilmez. |
| Hata yönetimi | Beklenmeyen girdiler ve erişim hataları kontrollü biçimde ele alınır. |

> **Gizlilik sınırı:** Uygulamanın HTML, CSS, JavaScript ve diğer statik kaynakları GitHub Pages veya tarayıcı önbelleği üzerinden yüklenebilir. Bu durum, kullanıcı dosyalarının içeriğinin dışarı gönderildiği anlamına gelmez.

**Temel yaklaşım:** Kullanıcının dosyaları kendi cihazında kalır. DizinAtlas, dosya ve klasör yapısını görüntülemeye yardımcı olan bir araçtır; kullanıcı dosyalarını uzak sunucuda işleyen bir hizmet değildir.

---

## 6. Güvenlik İlkelerimiz

DizinAtlas'ın geliştirme sürecinde aşağıdaki güvenlik ilkeleri esas alınır.

### 6.1. Güvenli DOM İşlemleri

Kullanıcıdan gelen veriler HTML olarak yorumlanmaz. DOM işlemlerinde mümkün olduğunca `textContent` ve `createElement` gibi güvenli API'ler kullanılır.

### 6.2. XSS Koruması

Dosya ve klasör adları güvenilmeyen kullanıcı girdisi olarak değerlendirilir. Bu verilerin HTML veya JavaScript kodu olarak çalıştırılmasına izin verilmez.

### 6.3. İzin Minimalizmi

Tarayıcıdan yalnızca uygulamanın işlevlerini yerine getirmesi için gerekli izinler istenir. Gereksiz erişim taleplerinden kaçınılır.

### 6.4. Güvenli Harici Bağlantılar

Yeni sekmede açılan harici bağlantılarda uygun güvenlik özellikleri kullanılır.

Örnek:

```html
<a
  href="https://example.com"
  target="_blank"
  rel="noopener noreferrer"
>
  Harici bağlantı
</a>
```

### 6.5. Hata Yalıtımı

Erişilemeyen klasörler, bozuk dosya girdileri ve beklenmeyen tarayıcı hataları uygulamanın tamamının çökmesine neden olmamalıdır.

### 6.6. Derinlik ve Kaynak Koruması

Çok derin klasör yapıları ve aşırı büyük girdiler için uygun sınırlar uygulanarak sonsuz döngü, bellek tüketimi ve performans sorunları azaltılır.
- **Giriş Sayısı Sınırı** - Tek bir klasörde 50.000'den fazla girdi taranmaz; aşırı büyük dizinlerde bellek tükenmesi önlenir.
- **DOM Render Sınırı** - Aynı anda en fazla 5.000 düğüm DOM'a eklenir; kalanı için arama/filtre kullanılması önerilir.

### 6.7. Güvenli Depolama

`localStorage` erişiminin başarısız olması durumunda uygulamanın temel işlevleri çalışmaya devam etmelidir. Depolama işlemleri hata yönetimiyle gerçekleştirilir.

### 6.8. Hassas Veri Saklamama

Uygulamanın yerel tercih depolamasında API anahtarı, parola, erişim token'ı veya hassas kişisel veri tutulmaz.

### 6.9. Bağımlılık Yönetimi

Gereksiz üçüncü taraf kütüphanelerden kaçınılır. Kullanılan bağımlılıklar güvenlik, performans ve bakım açısından değerlendirilir.

CDN üzerinden yüklenen kaynaklarda mümkün olduğunda alt kaynak bütünlüğü doğrulaması (SRI) ve sürüm sabitleme yöntemleri tercih edilir.

---

## 7. Kapsam Dışı Konular

Aşağıdaki durumlar, DizinAtlas'ın doğrudan güvenlik açığı kapsamı içerisinde değerlendirilmez:

- Tarayıcıların kendi güvenlik açıkları.
- İşletim sistemi kaynaklı güvenlik sorunları.
- Kullanıcının cihazındaki zararlı yazılımlar.
- GitHub Pages altyapısının genel güvenliği.
- Üçüncü taraf CDN hizmetlerinin kesintiye uğraması.
- Sosyal mühendislik saldırıları.
- Kullanıcının kendi cihazındaki yetkisiz erişim.
- Güvenlik etkisi bulunmayan salt görsel tasarım sorunları.
- Uygulamanın güvenliğini etkilemeyen uzun dosya ve klasör isimleri.

> **Not:** Kapsam dışında listelenen bir durum, DizinAtlas kodunda doğrudan bir güvenlik açığına yol açıyorsa ayrıca değerlendirilebilir.

---

## 8. Sorumlu Açıklama İlkeleri

DizinAtlas'ın güvenliğine katkıda bulunmak isteyen araştırmacılardan aşağıdaki ilkelere uymaları beklenir:

1. Keşfedilen güvenlik açıklarını doğrudan geliştiriciye bildirin.
2. Açıklama yapılmadan önce güvenlik açığının giderilmesi için makul süre tanıyın.
3. Başka kullanıcıların verilerine izinsiz erişmeye veya bu verileri değiştirmeye çalışmayın.
4. Hizmetin kullanılabilirliğini etkileyebilecek saldırı ve testlerden kaçının.
5. Gerçek kullanıcı verilerini toplamaktan, saklamaktan veya paylaşmaktan kaçının.
6. Güvenlik açığının doğrulanması için gereken minimum testleri gerçekleştirin.
7. Düzeltme yayımlanmadan önce güvenlik açığını kamuya açık şekilde paylaşmayın.

**Amacımız:** Güvenlik araştırmacılarıyla iş birliği yaparak DizinAtlas'ın güvenilirliğini ve kullanıcı gizliliğini korumaktır.

---

<div align="center">

## Güvenli Yazılım, Güvenilir Deneyim

DizinAtlas'ın geliştirilmesinde güvenlik, gizlilik ve kullanıcı deneyimi temel önceliklerdir.

Güvenlik açıklarını sorumlu şekilde bildiren ve projenin güvenliğine katkıda bulunan herkese teşekkür ederiz.

<br>

**Geliştirici**

[Engin ARSLAN](https://github.com/EnginArslan49)

**Proje**

[DizinAtlas](https://github.com/EnginArslan49/dizin-atlas)

<br>

[![GitHub](https://img.shields.io/badge/GitHub-EnginArslan49-181717?style=for-the-badge&logo=github)](https://github.com/EnginArslan49)

[![DizinAtlas](https://img.shields.io/badge/PROJE-DizinAtlas-2563eb?style=for-the-badge&logo=github)](https://github.com/EnginArslan49/dizin-atlas)

<br>

<sub>Son Güncelleme: 24 Aralık 2026</sub>

<sub>MIT Lisansı kapsamında yayımlanmaktadır.</sub>

</div>