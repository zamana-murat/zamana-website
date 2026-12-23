---
title: "Claude'da aralık sonu kısa kısa"
description: "Bağlı uygulamalara dosya gönderme, projeler arası mesaj, Claude Duet'te model seçimi ve auto mode için 16 Şubat 2027 tarihli değişiklik."
date: "2026-12-22"
source: "https://claude.com/changelog/files-now-work-with-connectors"
sourceTitle: "Transfer files with connectors"
image: "/images/haberler/aralik-sonu-kisa-kisa-claude.webp"
imageAlt: "Dört açık renk şeklin siyah çizgi ve noktalarla birbirine bağlandığı çizim"
tags: ["özet", "entegrasyon", "projects"]
---

## Kısaca

18-22 Aralık arasında Claude'a günlük kullanımı etkileyen birkaç küçük yenilik geldi. Dosyalar bağlı uygulamalarla iki yönlü taşınabiliyor, projeler birbirine mesaj gönderebiliyor ve Claude Duet'te model seçilebiliyor.

## Sizin için ne değişiyor?

- **Dosya gönderme ve alma (18 Aralık, genel kullanımda):** Claude'un hazırladığı bir sunumu bulut depolamanıza koymasını ya da bağlı uygulamadaki bir dosyayı kaydetmesini isteyebilirsiniz. Her uygulamaya ilk dosyayı göndermeden önce izin soruyor. Yalnız geliştiricisi dosya desteği eklemiş, dizindeki connector'larda (bağlayıcı) çalışıyor.
- **Projeler arası mesaj (22 Aralık, beta):** Birden fazla projeniz varsa biri diğerine mesaj yollayabiliyor. Örneğin teklif projeniz, fiyat listesini tutan projeye soru gönderebilir. İlk seferde "Allow once" (bir kez) ya da "Always allow" (her zaman) diye izin veriyorsunuz; proje ayarından kapatabilirsiniz.
- **Claude Duet'te model ve effort (21 Aralık):** Duet (sizin adınıza görev alan ajan) için Settings bölümünden model ve effort (Claude'un işe ne kadar emek harcayacağı) seçilebiliyor. Seçim sohbete ve başlattığınız görevlere uygulanıyor.

## Nasıl denersiniz?

1. Customize bölümünden kullandığınız bulut depolama uygulamasını bağlayın.
2. Claude'a "bu sunumu Drive'ıma kaydet" gibi açık bir istek yazın ve çıkan izni okuyun.
3. Projeler için mesajlaşmayı bir projeden diğerine soru sorarak deneyin.

## Bilmeniz gerekenler

- **Dosya aktarımı planlara göre değişiyor:** Pro, Max ve Ultra'da açık. Ücretsiz planda yalnız sohbette çalışıyor ve hâlâ kademeli açılıyor. Team ve Enterprise'ta owner açana kadar kapalı. Web, masaüstü, iOS, Android ve Claude Code'da var; Claude Code'un web sürümünde yok.
- **Projeler arası mesaj:** Pro, Max ve Ultra'da beta; beta süresince değişebilir.
- **Duet seçimi:** Pro, Max, Ultra ve kuruluş ayarı izin veriyorsa Team. Gördüğünüz modeller planınıza göre değişiyor.
- **Claude Code kullanan ekipler:** 16 Şubat 2027'den itibaren auto mode (onay sormadan ilerleme modu) sunucu tarafında güvenlik kontrolü istiyor. O tarihten önce Claude Code'u 2.1.345, Claude Desktop'ı 19.9903.1 ya da daha yeni sürüme güncelleyin. Ara bir ağ geçidi (LLM gateway) kullanıyorsanız ayrıca kontrol edin, yoksa auto mode erişimini kaybedebilirsiniz. [Ayrıntı](https://claude.com/changelog/auto-mode-changes-february-16).

İlgili sayfalar: [Connectors](/wiki/araclar/connectors/) ve [Projects](/wiki/araclar/projects/).

*Kaynak: [Transfer files with connectors](https://claude.com/changelog/files-now-work-with-connectors), Anthropic ([projeler arası mesaj](https://claude.com/changelog/projects-can-message-each-other), [Duet model seçimi](https://claude.com/changelog/choose-claude-duet-model-on-more-plans)). Bu yazı Zamana tarafından Türkçeye uyarlanmıştır.*
