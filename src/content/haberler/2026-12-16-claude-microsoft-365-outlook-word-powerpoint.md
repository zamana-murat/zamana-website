---
title: "Claude for Microsoft 365: Outlook genel kullanımda"
seoTitle: "Claude for Microsoft 365 güncellemesi"
description: "Claude for Outlook tüm ücretli planlarda genel kullanımda; Word'de düzeltmeler tek listede, PowerPoint'te slaytlar aynı anda hazırlanıyor."
date: "2026-12-16"
source: "https://claude.com/resources/articles/claude-for-microsoft-365-enterprise"
sourceTitle: "Advancing Claude for Microsoft 365"
image: "/images/haberler/claude-microsoft-365-outlook-word-powerpoint.png"
imageAlt: "Açık yeşil zeminde, ortasında fare imleci olan ayaklı bir ekran çizimi"
tags: ["microsoft-365", "outlook", "word", "powerpoint", "enterprise"]
---

## Kısaca

Claude'un Microsoft 365 eklentileri güncellendi. Claude for Outlook, tüm ücretli planlarda genel kullanıma geçti ve Excel, PowerPoint ve Word eklentilerine katıldı. Word'de Claude'un düzeltmeleri tek listede toplanıyor, PowerPoint'te birden fazla slayt aynı anda hazırlanıyor. Enterprise yöneticilerine yeni güvenlik ve denetim seçenekleri geldi.

## Sizin için ne değişiyor?

- **Outlook:** Claude okunmamış e-postaları toparlamanıza ve yanıt taslağı yazmanıza yardım ediyor. Taslağı beğenmezseniz, örneğin çok resmî ya da çok uzun bulursanız, bunu söylüyorsunuz; Claude bu geri bildirimi sonraki taslaklar için saklıyor. Tekrarlayan toplantılar için de destek eklendi.
- **Word:** Redlining (karşı tarafın metnini değiştirme önerileriyle düzeltme) yeniden tasarlandı, özellikle sözleşme inceleyen hukuk ekipleri için. Takip edilen değişiklik modunda Claude'un yaptığı her düzeltme tek yerde listeleniyor ve her birini siz kabul ya da reddediyorsunuz. Genişletilmiş kenar çubuğu, düzenlemeleri sohbetin yanında gösteriyor, böylece değişiklik hakkında soru sorabiliyorsunuz.
- **PowerPoint:** Claude şirket şablonlarına daha sıkı uyuyor ve veriye uygun grafik seçiyor. Aynı anda birkaç slayt üretiyor; ilk hazırladığı slaytı kalan sunum için stil rehberi olarak kullanıyor.

## Nasıl denersiniz?

Eklentileri yönetici Microsoft 365 yönetim merkezinden yüklüyor: Excel, PowerPoint ve Word için tek, Outlook için ayrı bir listeleme var. Eklentiler tüm ücretli planlarda; mevcut Claude hesabınız ve kullanım limitlerinizle çalışıyor. PowerPoint web, Windows ve Mac'te, desteklenen sürümlerde kullanılabiliyor.

Ayrıca 9 Aralık'ta bir değişiklik başladı: Microsoft 365 connector'ında (Claude'un Microsoft hesabınızdaki verilere bağlanma aracı) varsayılan olarak kapalı yazma araçları, 9 Kasım'dan önce connector'ı eklemiş uygun Team ve Enterprise kuruluşlarında kademeli olarak "Always ask" (her seferinde sor) ayarıyla açılıyor. Hiçbir yönetici tarafından engellenmemiş araçlar etkileniyor; engellenmiş araç ya da connector engelli kalıyor.

## Bilmeniz gerekenler

- **Yöneticiler:** Bir araç "Always allow" (her zaman izin ver) durumundaysa Claude onay istemeden kullanabilir; buna "Automatically approve" modu ve bazı zamanlanmış görevler dahil. Connectors ayarlarından yazma araçlarını gözden geçirip istemediğinizi engelleyebilirsiniz. Kaydettiğiniz anda etkili oluyor.
- **Enterprise güvenliği:** Güvenlik ekipleri eklenti oturumlarını Compliance API ile inceleyebiliyor, etkinlik OpenTelemetry toplayıcısına aktarılabiliyor, eklenti verisi müşteri yönetimli anahtarlarla şifrelenebiliyor. Microsoft Purview ile hangi duyarlılık etiketli içeriğin Claude'a kapalı olacağını seçebilirsiniz.
- Amazon Bedrock, Google Cloud Vertex AI, Microsoft Foundry ya da kendi ağ geçidiyle Claude kullananlar, eklentileri Enterprise Admin Console'dan yönetebiliyor. Bu kısım beta.

Office eklentileri için [Office ve Chrome](/wiki/araclar/office-ve-chrome/) ve connector'lar için [Connectors](/wiki/araclar/connectors/) wiki sayfalarına bakabilirsiniz.

*Kaynak: [Advancing Claude for Microsoft 365](https://claude.com/resources/articles/claude-for-microsoft-365-enterprise) ve changelog notları ([PowerPoint](https://claude.com/changelog/claude-for-powerpoint-parallel-slides), [Word](https://claude.com/changelog/claude-for-word-redlining), [connector yazma araçları](https://claude.com/changelog/microsoft-365-write-tools-turning-on)), Anthropic. Bu yazı Zamana tarafından Türkçeye uyarlanmıştır.*
