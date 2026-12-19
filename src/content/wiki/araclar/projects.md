---
title: "Projects (claude.ai): Kalıcı Çalışma Alanları"
seoTitle: "Claude Projects Nedir? Kurulum ve Örnekler"
description: "Claude Projects ile her sohbette tekrar eden bağlamı kalıcı yapın: bilgi tabanı, özel talimatlar, ekip paylaşımı, plan farkları ve Türkçe örnekler."
tags:
  - araclar
  - projects
  - claude-chat
  - bilgi-tabani
lastUpdated: "2026-12-19"
---

Projects, claude.ai'de kalıcı çalışma alanları açan özelliktir. Normal bir konuşma her seferinde sıfırdan başlar; bir Project ise bilgi tabanı ve özel talimatlar sayesinde her sohbete aynı bağlamla başlar.

## Eski ve Yeni Projects

Projects'in iki yapısı yan yana yaşıyor.

- **Eski projeler** klasör mantığındadır: dosya ve talimat toplarsınız, her sohbeti kendiniz başlatırsınız. Aşağıdaki sayfa bu yapıyı anlatıyor ve eski projeler çalışmaya devam ediyor.
- **Yeni projeler** hedefle başlar. Projenin bir ana sohbeti (koordinatör) vardır; işi orada anlatırsınız, Claude her görev için ayrı bir iş parçacığı açıp bunları paralel yürütür. Talimatları bir kez yazarsınız, her iş parçacığı onlarla başlar. Bulutta çalışan iş parçacıkları proje hafızasını kullanır ve bilgisayarınızı kapattıktan sonra da sürer.

Yeni yapı Pro ve Max'te Eylül 2026'dan beri var. Team ve Enterprise'ta 30 Kasım 2026'dan beri beta: kuruluşun owner'ı Organization settings > Projects bölümünden açar, üyeler kenar çubuğundan New project der. Yeni projeler diğer üyelerle paylaşılmaz. Eski projeyi yeni yapıya yükseltmek isteğe bağlıdır ve yalnız projeyi oluşturan yapabilir; yükseltince asıl proje arşivlenir, yeni projede yapılan iş geri taşınmaz. Yeni projeler tek sohbetten daha hızlı plan limiti tüketir. HIPAA uyumlu yapılandırma, sıfır veri saklama ya da müşteri yönetimli anahtar kullanan kuruluşlar şimdilik yeni yapıyı kullanamaz. Ayrıntı: [Yeni Projects, Team ve Enterprise'ta beta oldu](/haberler/2026-11-30-projects-team-enterprise-beta/).

Pro, Max ve Ultra'da sohbetleri var olan bir projeye taşımak da mümkün (beta).

## Bir Project Nelerden Oluşur?

### Bilgi Tabanı (Knowledge Base)

O projeye dosya, belge ve metin yüklersiniz, Claude bu içeriği projedeki her sohbette referans alır. Bir kere yüklersiniz, Claude hatırlar.

Örnek içerikler:

- Şirket dokümanları
- Ürün katalogları, teknik özellikler
- Marka kılavuzları
- Araştırma materyalleri
- Düzenleyici çerçeveler (KVKK, TTK metinleri)
- Kişisel referans notları

Ücretli planlarda bilgi tabanı RAG (Retrieval Augmented Generation) kullanır; yani büyük içeriği tarar ve yalnız ilgili kısımları Claude'a getirir. Yüzlerce sayfa belge yükleyebilirsiniz. Proje dosyası başına sınır 30 MB; dosya sayısı sınırsızdır ama içerik bağlama sığmalıdır, sığmayınca Claude RAG moduna geçer.

### Özel Talimatlar (Custom Instructions)

Proje düzeyindeki talimatlar Claude'a bu projede nasıl davranacağını söyler: ton, rol, kısıtlar, "her zaman yap" ve "asla yapma" kuralları. Projedeki her yeni sohbet bu talimatlarla başlar, bağlamı yeniden açıklamanız gerekmez.

### Ayrı Konuşma Geçmişi

Her projenin kendi sohbet geçmişi vardır, bu yüzden işi konuya, müşteriye ya da proje tipine göre ayırabilirsiniz. Projeler arasında veri sızmaz.

### Proje Hafızası

Hafıza açıksa her projenin ayrı bir hafızası ve özeti olur; proje dışındaki sohbetlerden ayrı tutulur. Projede söylediğiniz bir tercih o projede hatırlanır, başka müşterinin projesine taşınmaz. Hafızayı sohbette söyleyerek ya da düzenleyerek değiştirirsiniz. Ayrıntı: [Memory](/wiki/yetenekler/memory/).

### Paylaşılan Projeler (Team ve Enterprise)

Projects, meslektaşlarınızla belirli izin seviyelerinde paylaşılabilir:

- "Kullanabilir" (Can use): sadece okur ve sohbet eder
- "Düzenleyebilir" (Can edit): içerik ekler/değiştirir, erişim yönetir

Birden fazla ekip üyesi aynı anda belge katabilir. Böylece Projects hafif bir ekip bilgi tabanına dönüşür.

## Projects, Klasörde CLAUDE.md ve Profil Talimatı

Üçü de kalıcı bağlam ihtiyacını karşılar; ama farklı yerlerde durur ve farklı yerlerde okunur. Sohbet CLAUDE.md dosyasını okumaz; sohbetteki karşılığı proje talimatı ve profil talimatıdır:

| Özellik | Proje talimatı (claude.ai) | Klasörde CLAUDE.md (yerel Cowork) | Profil talimatı |
|---|---|---|---|
| Nerede durur | Projenin ayarlarında | Çalışma klasöründe, dosya olarak | Settings > General > "Instructions for Claude" |
| Nerede geçerli | Sohbet ve o projedeki oturumlar | Yerel Cowork oturumu (masaüstü, klasör bağlı); bulut oturumunda okunduğu belgelenmemiştir | Tüm sohbetler ve Cowork, her yerde |
| Bilgi tabanı / yüklenen dosyalar | ✅ | ✅ (klasördeki dosyalar) | Yok, yalnız kısa metin |
| Tarayıcıda çalışır (kurulum yok) | ✅ | | ✅ |
| Plugins, masaüstü klasörlerine erişim | | ✅ | |
| Yerel script ve otomasyon | | ✅ | |
| Ekiple paylaşılır | ✅ (Team/Enterprise) | Manuel dosya paylaşımı | Hayır, kişiseldir |
| RAG ile ölçeklenir | ✅ (ücretli planlar) | Manuel yönetim | Hayır |

Skills, kod çalıştırma ve dosya üretimi (.docx / .pptx / .xlsx) bu üç yerden birine bağlı değildir; kullandığınız ortamda (claude.ai ya da Cowork) açıksa çalışır. Kod çalıştırma claude.ai'de tüm planlarda vardır, Team ve Enterprise'ta yönetici kapatabilir.

### Hangisini Ne Zaman?

- Proje talimatı: tarayıcı merkezli, paylaşım odaklı, çok sayıda ekip üyesinin aynı bağlama erişmesi gerektiğinde
- Klasörde CLAUDE.md: tek çalışanın masaüstü merkezli, yerel klasör, plugin ve otomasyon gerektiren yoğun Cowork kullanımı için
- Profil talimatı: nerede çalışırsanız çalışın geçmesini istediğiniz kısa kurallar için (dil, ton, rol)

Üçünü birlikte de kullanabilirsiniz. Masaüstünde Cowork ve klasörde CLAUDE.md ile çalışan biri, ekibin genelinin eriştiği bilgileri Projects'te de tutabilir. Yerlerin tam karşılaştırması için [Talimat ve Hafıza Yerleri](/wiki/claude-md/memory-yonetimi/) sayfasına bakın.

## Pratik Project Örnekleri

### Satış Ekibi Projesi

Yüklenenler:

- Ürün kataloğu ve teknik özellikler
- Fiyat listesi (güncel)
- Rakip analiz notları
- Teklif şablonu
- Müşteri itiraz kütüphanesi

Sonuç: Her satış temsilcisinin o projedeki Claude sohbeti şirketin tekliflerine tam bağlamla başlar, tekrar tekrar açıklama gerekmez.

### İhracat Projesi

Yüklenenler:

- Standart proforma fatura ve niyet mektubu (LOI) şablonları
- Hedef pazara göre sevkiyat ve ödeme koşulları notları
- Müşteri bazlı geçmiş teklif ve yazışma özetleri
- Teslim şekli (Incoterms) hatırlatma notu

Sonuç: Yeni bir alıcı için proforma ya da LOI taslağı şirketin kendi kalıbıyla başlar; her seferinde koşulları baştan anlatmazsınız. Hukuki ve gümrük yönü yine uzman kontrolünden geçer.

### Hukuk Projesi

Yüklenenler:

- Şirketin standart sözleşmeleri
- KVKK politikası
- Tercih edilen sözleşme maddeleri kütüphanesi
- İç hukuki görüş şablonları

Sonuç: Her sözleşme incelemesi şirketin hukuki standartları yüklü olarak başlar; "Bu bizim standart maddemizle uyumlu mu?" sorusuna hemen cevap alırsınız.

### İnsan Kaynakları Projesi

Yüklenenler:

- İş tanımı kütüphanesi
- Çalışan el kitabı
- İş Kanunu referans notları (fazla mesai, izin, ihbar süreleri gibi sık sorulanlar)
- Şirket iç prosedürleri

Sonuç: Her İK görevi şirkete özel bağlamda çalışır, genel tavsiye yerine şirketinize uygun çıktı alırsınız. Mevzuat yorumu için yüklediğiniz notların güncelliğini siz tutarsınız.

### Pazarlama Projesi

Yüklenenler:

- Marka ses kılavuzu
- Geçmiş kampanya arşivi
- Ürün mesaj dokümanları
- Hedef kitle araştırmaları

Sonuç: Her içerik taslağı marka standartlarına uygun gelir ve genel pazarlama dili yerine şirketin kendi sesiyle yazılır.

## Hangi Planda Ne Kadar?

| Plan | Projects erişimi |
|---|---|
| Free | 5 projeye kadar; standart bilgi tabanı boyutu |
| Pro / Max / Ultra | Proje sayısı için yayımlanmış üst sınır yok; bilgi tabanı bağlam sınırına yaklaşınca Claude RAG moduna geçer ve kapasiteyi 10 kata kadar artırır |
| Team | Pro / Max / Ultra'daki RAG ve izin kontrollü paylaşılan projeler |
| Enterprise | Team özellikleri + kurum çapında görünürlük, SSO, yönetici kontrolleri; projelere etiket verip harcamayı proje bazında izleme (proje etiketleri 18 Aralık 2026'dan beri genel kullanımda) |

Yeni kullanıcılara ilk ay Max (eski adı Max 5x) öneriyoruz, zorunlu değil. Pro ile başlayıp gerektiğinde yükseltebilirsiniz; ikinci aydan itibaren kullanım ritmine göre Pro'ya da inebilirsiniz, Projects Pro'da tam çalışır.

## İlk Project'inizi Nasıl Kurarsınız?

1. [claude.ai](https://claude.ai) → sol menü → Projects → + Create project
2. Projeye anlamlı bir ad verin ("İhracat Departmanı", "Q2 Pazarlama" gibi)
3. Custom instructions alanına Claude'un nasıl davranmasını istediğinizi yazın: kim olduğunuzu, bağlamı, tonu, kuralları
4. Knowledge base'e ilgili dosyaları yükleyin: şirket belgeleri, kılavuzlar, örnekler
5. Projenin içinde yeni bir sohbet başlatın, Claude artık tüm bağlamı bilir

İlk denemede 3-5 dosya yeter, sonra ekleyebilirsiniz.

**Süre:** ilk projenin kurulumu (talimat yazma ve dosya yükleme) 15-30 dakika. *Zamana gözlemi, tipik aralık; kendi rakamınız için [ROI hesaplayıcı](/wiki/temeller/roi-hesaplayici/).*

## İlgili Sayfalar

- [Claude Chat](/wiki/araclar/claude-chat/): Projects'in içinde yaşadığı arayüz
- [Skills](/claude/skills/): Projects içinde de kullanılabilen [skill](/wiki/sozluk/#skill)'lerin tanıtımı
- [Sohbet Geçmişi ve Arama](/wiki/araclar/gecmis-ve-arama/): Sohbetleri projelerle organize etmek
- [CLAUDE.md Nedir?](/wiki/claude-md/nedir/): Yerel Cowork'te klasörden okunan kalıcı bağlam dosyası
- [Claude Desktop](/wiki/araclar/claude-desktop/): Cowork ve CLAUDE.md için masaüstü uygulaması
- [Araçlar Ana Sayfası](/wiki/araclar/): Tüm Claude araçlarının karar tablosu

