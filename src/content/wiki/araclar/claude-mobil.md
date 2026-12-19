---
title: "Claude Mobil: iOS ve Android Uygulamaları"
seoTitle: "Claude Mobil Uygulama: iOS ve Android Rehberi"
description: "Claude'un iPhone ve Android uygulamaları, mobil Cowork ve telefondan görev verme, Duet, Apple Watch. Kamera, sesli giriş ve masaüstüyle farkı."
tags:
  - araclar
  - mobil
  - ios
  - android
lastUpdated: "2026-12-19"
---

Claude'un mobil uygulamaları, masaüstü Claude'un cebinizdeki uzantısıdır. App Store ve Google Play'den ücretsiz indirilir ([resmi indirme bağlantıları](/claude-indir/)). Hesabınızla giriş yaptığınız anda sohbet geçmişiniz, [Projects](/wiki/araclar/projects/)'iniz ve aboneliğiniz aynen orada olur.

## Ne İşe Yarar?

Mobil Claude, arada kalan zamanı işe çevirmenizi sağlar. Bekleme salonunda, takside ya da iki toplantı arasında, masaüstüne dönmeden önce epey iş halledebilirsiniz.

Tipik kullanımlar:

- E-posta taslağı: telefonun klavye dikte özelliğiyle konuşup yazdırın, Claude düzgün bir e-posta hâline getirsin (Claude'un sesli modu da Türkçe konuşur, aşağıya bakın)
- Fotoğraf çekip soru sorma: el yazısı not, kartvizit, tabela, ürün etiketi, makine ekranı
- Toplantı öncesi hızlı brief: "Demirtaş Metal son altı ayda neler yaptı, bana üç dakikalık özet ver"
- Yolda sohbete devam: masaüstünde başlattığınız konuşmayı telefonda devam ettirme

## Ne Yapamaz?

Mobil uygulamanın masaüstüne göre eksikleri belirgin. Karar verirken şu tabloya bakın:

| Özellik | Mobil | [Claude Desktop](/wiki/araclar/claude-desktop/) / Web |
|---|---|---|
| Sohbet, dosya yükleme | ✅ | ✅ |
| [Projects](/wiki/araclar/projects/) erişimi | ✅ | ✅ |
| Sesli giriş ([Voice Mode](/wiki/araclar/voice-mode/), beta, Türkçe dahil) | ✅ | ✅ |
| Kamera ile görsel | ✅ | Yok |
| [Cowork](/wiki/araclar/cowork-modu/) | ✅ Beta (Pro, Max, Ultra, Team; Enterprise'da yönetici açtıysa; 7 Tem 2026'dan beri) | ✅ (tam sürüm masaüstünde) |
| [Skills](/wiki/yetenekler/skills/) (.docx, .xlsx, .pptx üretme) | ✅ Mobil Cowork betasında var | ✅ |
| Yerel dosya sistemi erişimi | ⚠️ Kısmi (masaüstü uygulaması açık olmalı) | ✅ (Desktop) |
| [Connector'lar](/wiki/araclar/connectors/) | ✅ Mobil Cowork betasında var | ✅ |
| [Scheduled Tasks](/wiki/araclar/scheduled-tasks/) | ✅ Mobil Cowork betasında var | ✅ |
| Uzun [artifact](/wiki/yetenekler/artifacts/) önizleme | ⚠️ Küçük ekran | ✅ |

Mobil hızlı giriş ve takip için, masaüstü üretim ve otomasyon için.

Mobil Cowork 7 Temmuz 2026'dan beri beta olarak çalışıyor; telefondan görev atma Pro, Max, Ultra ve Team'de otomatik açık (aşağıda). [Connector](/wiki/sozluk/#connector)'lar, [skill](/wiki/sozluk/#skill)'ler, zamanlanmış görevler ve cihazlar arası devam mobilde de var. Yerel dosya erişimi ve tarayıcı kullanımı kısmi; sandbox'ta kod çalıştırma ve computer use masaüstü uygulamasına bağlı. Cowork ile sohbet 16 Eylül 2026'dan itibaren tek Claude içinde birleşiyor (kademeli yayılım, ayrıntı: [Cowork Modu](/wiki/araclar/cowork-modu/)). Hafıza sohbet ve Cowork arasında ortak, bkz. [Memory](/wiki/yetenekler/memory/). Mobilde etkileşimli uygulamalar (interactive apps) da 25 Mart 2026'dan beri var.

## Sesli Mod (Voice Mode)

Mobil uygulamada bir de sesli mod var (beta, tüm planlarda). Mikrofona basıp konuşursunuz, Claude sesle cevap verir; yazıya dökülmüş hâli de paralel olarak ekrana düşer. Kullanım, normal sohbet gibi planınızın limitinden düşer. Detay için [Voice Mode](/wiki/araclar/voice-mode/) sayfasına bakın.

Türkçe notu: Sesli mod 17 Aralık 2026'dan beri 50 dili destekliyor ve Türkçe bu listede; İngilizce dışındaki diller beta. Kendi sesinizle ve kendi iş kelimelerinizle deneyin. Diktesiyle yazdırmak da seçenek olarak durur. Ayrıntı ve canlı çeviri: [Voice Mode](/wiki/araclar/voice-mode/#türkçe-sesli-mod-dikte-ve-canlı-çeviri). Genel kalite için [Türkçe Performansı](/wiki/temeller/turkce-performansi/) sayfasına bakın.

Sesli mod şu işlerde işe yarar:

- Yürüyüş esnasında brainstorm
- Toplantı sonrası "bana neyi konuştuğumuzu sözlü hatırlat" tarzı taze bellek aktarımı
- Yabancı bir kelimenin telaffuzunu öğrenme

## Kamera ve Görsel

Telefonun kamerasını doğrudan Claude'a açabilirsiniz. Pratik kullanımlar:

- Tabela / menü tercümesi: yurtdışında bir restoran menüsü, müzede bir levha
- Ürün etiketi okuma: gıda etiketi, kozmetik içerik listesi, ilaç prospektüsü
- El yazısı not transkripsiyonu: toplantıda alınan kâğıt notları metne dök
- Makine paneli teşhisi: endüstriyel ekran, hata kodu, ölçüm değeri
- Kartvizit dijitalleştirme: fotoğraf çek, "bu kişiyi LinkedIn'de aramam için bilgileri çıkar"

Kameranın teknik tarafı için [Görsel ve Görüntü](/wiki/yetenekler/vision-image/) sayfasına bakın.

## Telefondan görev: mobil Cowork

Telefondan iş vermenin yolu Cowork'ün kendisi. Telefondan görev atma Pro, Max, Ultra ve Team planlarında otomatik açık, Enterprise'ta kurum isterse açılır. Görev bulutta çalışır, dizüstünüz kapalıyken de sürer. Mobil ve web Cowork 7 Temmuz 2026'dan beri beta (Pro, Max, Ultra, Team; Enterprise'da yönetici açtıysa): connector'lar, skill'ler, zamanlanmış görevler ve cihazlar arası devam mobilde çalışır. Bulut görevinin bilgisayarınızdaki dosyaya ne zaman ulaşabildiği [Cowork Modu](/wiki/araclar/cowork-modu/#hangi-planda-nerede-çalışır) sayfasında anlatılıyor. Mobilde [Scheduled Tasks](/wiki/araclar/scheduled-tasks/) hem izlenir hem kurulur: pazartesi sabah 09:00'da hazırlanan haftalık raporun bittiğini telefonunuzdan görürsünüz.

Eski Dispatch özelliği 11 Aralık 2026'da kapandı, telefondan görev Cowork ile veriliyor.

Claude Duet: 21 Ekim 2026'da önizleme olarak başlayan Duet, ana Claude uygulamasından ayrı bir proaktif ajan uygulaması. 10 Aralık 2026'da araştırma önizlemesinden çıktı ve bekleme listesi kalktı. Kendi sanal makinesinde çalıştığı için telefonunuzun ya da bilgisayarınızın açık olması gerekmez; bağlı hesaplarınızı birkaç saatte bir kontrol eder, günlük özet gönderir ve yalnız dikkat gerektiren bir şey olduğunda yazar. Hafızanızı, skill'lerinizi ve bağlı uygulamalarınızı Claude hesabınızdan taşır. Mesaj göndermeden, ödeme yapmadan, belge imzalamadan ya da bir şey silmeden önce ne yapacağını gösterip onayınızı bekler; menkul kıymet alım satımı ve hesaplar arası para transferini onayla bile yapmaz. Pro, Max, Ultra ve Team planlarında, iOS, Android, Mac ve web'de kullanılabiliyor; Enterprise için özel beta talebi gerekiyor. Avrupa Ekonomik Alanı, Birleşik Krallık ve İsviçre dışında 150'den fazla ülkede açık, Türkiye hariç tutulan ülkeler arasında değil. Kullanım plan limitinizden düşer. Team ve Enterprise'ta mobilde Duet sesli aramaları, kuruluşun mobil erişim ayarına bağlıdır. Kaynak: [Introducing Claude Duet](https://claude.com/resources/articles/claude-duet) (Anthropic).

Apple Watch uygulaması 1 Aralık 2026'dan beri tüm planlarda genel kullanımda. iPhone, iPad ve Android için ana ekran widget'ı Pro, Max ve Ultra'da beta (14 Aralık 2026).

### Ne tür görevler atılır?

Masaüstünde otururken Claude'a söyleyeceğiniz her şeyi telefondan da söyleyebilirsiniz. Örnekler:

- *"Tedarikçi klasöründeki fiyat dosyalarını çıkar, karşılaştırma tablosu yap"*: klasör bilgisayarınızdaysa masaüstü uygulaması açık ve bağlı olmalı, sonuç telefonunuza gelir
- *"Geçen haftaki Slack mesajlarımı tara, ihracat projesinin durumunu özetle"*: Slack connector'ından çeker
- *"Proje klasöründe bıraktığım kurul paketinden tek sayfalık özet hazırla"*
- *"Haftalık operasyon raporunu çalıştır"*: önceden kurduğunuz zamanlanmış görevi tetikler
- *"Ege Tekstil toplantı notlarından PowerPoint sunum yap"*: pptx skill'i ile dosyayı üretir

Telefondan konuşarak iş vermek istiyorsanız sesli modu ya da telefonun klavye diktesini kullanabilirsiniz. Sesli mod birleşik Claude arayüzünde görevlerde de çalışır, ayrı Cowork ve Claude Code ekranlarında ise yalnız dikte vardır, bkz. [Voice Mode](/wiki/araclar/voice-mode/).

Güvenlik notu: Telefondan gönderdiğiniz görev (Cowork), masaüstünüzdeki dosyalara ve bağlı connector'lara erişir. Telefonunuzu kilitsiz bırakmayın, görevleri yazarken içine gereksiz kişisel veri koymayın ve masaüstünde hangi klasörü Claude'a açtığınızı bilin. Genel çerçeve için [Gizlilik ve KVKK](/wiki/temeller/gizlilik-kvkk/).

## Gizlilik ve KVKK

Mobil cihazda Claude'a yüklediğiniz fotoğraf, ses kaydı ve dosya, web/masaüstü ile aynı hesaba ve aynı veri politikasına tabidir. Detay için [Gizlilik ve KVKK](/wiki/temeller/gizlilik-kvkk/).

Pratik uyarılar:

- Çalıştığınız şirket cep telefonunuza MDM (mobile device management) uygulamışsa, IT departmanı uygulamanın kurulumunu kontrol edebilir
- Hassas müşteri görsellerini telefonun yerel galerisinden Claude'a aktarmak yerine, mümkünse şirket onaylı kanaldan aktarın
- Şirket içi politika için [Şirket İçi Politika](/wiki/temeller/sirket-ici-politika/) sayfasına bakın

## Plan ve Abonelik

Mobil uygulamada hangi planı kullandığınızdan bağımsız oturum açarsınız. Free, Pro, Max, Ultra, Team veya Enterprise, hangisi varsa o planın limitiyle çalışır. Plan farkları için [Planlar](/wiki/temeller/planlar/).

Pratik öneri: Yeni başlayanlara ilk ay Max (eski adıyla Max 5x, $100/ay) öneririz, zorunlu değil. Pro planla başlayıp gerektiğinde yükseltmek de olur. Detay [Planlar](/wiki/temeller/planlar/) sayfasında.

## Pratik Tavsiyeler

Mobil Claude telefonun ana sayfasında durmalı. Açması 2 saniyeyi geçerse "kafamda halledeyim" deyip kullanmaz olursunuz.

Dikteye başlamadan önce 30 saniye düşünüp ana noktaları toparlayın. Dağınık dikte düşük kaliteli çıktı verir.

Yolda dikteyle taslak çıkarın, masaya dönünce [Cowork](/wiki/araclar/cowork-modu/)'te düzeltin.

Fotoğrafta metin net ve düz olmalı, çünkü Claude görseli okuyarak çalışır. Eğri açı, gölge ve parlama okuma kalitesini düşürür.

## İlgili Sayfalar

- [Voice Mode](/wiki/araclar/voice-mode/): Sesli kullanımın detayı, Türkçe, dikte ve canlı çeviri
- [Claude Chat](/wiki/araclar/claude-chat/): Tarayıcıdan kullanım
- [Claude Desktop](/wiki/araclar/claude-desktop/): Masaüstü uygulaması ve [Cowork](/wiki/araclar/cowork-modu/)
- [Scheduled Tasks](/wiki/araclar/scheduled-tasks/): Zamanlanmış görevler
- [Skills](/claude/skills/) ve [Connector'lar](/claude/connectors/): Claude ürün tanıtım sayfaları
- [İlk Kurulum](/wiki/temeller/ilk-kurulum/): Hesap açma ve uygulama indirme
- [Claude'u resmi kaynaklardan indirme rehberi](/claude-indir/): iOS ve Android bağlantıları
- [Planlar](/wiki/temeller/planlar/): Mobil hangi plan üzerinde çalışır
- [Görsel ve Görüntü](/wiki/yetenekler/vision-image/): Kamera ile çekim mantığı
