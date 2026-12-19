---
title: "Anthropic ve OpenAI'dan şifreleme açıklaması"
seoTitle: "Anthropic ve OpenAI şifreleme açıklaması"
description: "İki şirket, internetteki bazı şifrelemelerde zayıflık buldu ve ABD hükümetine bildirdi. Kendi sistemlerini 2027'nin ilk yarısında taşıyacaklar."
date: "2026-12-05"
source: "https://www.anthropic.com/news/joint-statement-cryptography"
sourceTitle: "Joint statement from Anthropic and OpenAI on recent advances in cryptography"
image: "/images/haberler/anthropic-openai-kriptografi-aciklamasi.jpg"
imageAlt: "Anthropic haber görseli: renkli dondurma çubukları, bir hava durumu haritası ve filmin bir karesi yan yana, altında News yazısı ve Anthropic logosu"
tags: ["güvenlik", "kriptografi", "anthropic", "openai"]
---

## Kısaca

Anthropic ve OpenAI, 5 Aralık'ta ortak bir açıklama yayımladı. İki şirketin araştırmacıları, henüz yayımlanmamış modelleri test ederken birbirinden bağımsız olarak internetin kullandığı bazı şifreleme (kriptografi) yöntemlerinde zayıflık buldu. Şirketler bunun halk için acil bir tehdit olmadığını söylüyor ve ABD hükümetini zayıflıklardan hemen haberdar ettiklerini belirtiyor.

## Sizin için ne değişiyor?

Şifreleme, tarayıcınızdaki kilit simgesinden banka uygulamasına kadar verinin yolda okunmasını engelleyen matematiksel yöntemlerdir. Açıklamaya göre bulunan zayıflıklar yöntemlerin matematiğinde, yani "hep var olmuş".

İşletmeniz bugün bir şey yapmak zorunda değil. Şirketler bunun NIST'in kuantum sonrası (post-quantum) standartlarını etkilemediğini söylüyor. Bu yeni standartlar, zayıflıkları paylaşmayan farklı matematik ilkelerine dayanıyor.

Üç gün önce, 2 Aralık'ta, aralarında Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI ve Oracle'ın bulunduğu dokuz şirket ayrı bir ortak açıklama yayımlamıştı. Bu şirketler, kuruluşları NIST'in kuantum sonrası şifreleme standartlarındaki algoritmalara geçmeye çağıran ABD hükümeti yönlendirmesini "güçlü biçimde destekliyor" ve geçişin mümkün olan en kısa sürede hızlandırılması gerektiğini söylüyor. Bu ikinci açıklama başka teknik ayrıntı ya da takvim vermiyor.

## Şirketler ne yapacak?

- Kendi sistemlerinin geçişini birkaç yıl sonrasından 2027'nin ilk yarısına çekiyorlar; kritik sistemler daha erken bitecek.
- Modellerin şifreleme yeteneklerini yayımlamadan önce test edecekler, böylece zayıflıklar bulunup savunma yapılabilecek.
- En yetenekli modellerin güvenliğini sıkılaştıracaklar.
- Ticari ve dahili modellerde, yaygın şifrelemeye yeni saldırılar geliştirmeye yardım edilmesini önleyen korumaları artıracaklar.

## Bilmeniz gerekenler

- Şirketler bulguların ayrıntılarına erişimi kısıtladı, yöntemleri ve tam keşif tarihlerini yayımlamıyor. Hangi şifrelemenin etkilendiği açıklamada yok.
- Bulgular, Anthropic'in yakın zamandaki kafes tabanlı (lattice) kriptografi makaleleriyle ilgisiz.
- Anthropic, 8 Aralık'ta Kullanım Politikası'nı da güncelledi: Claude'u yaygın şifrelemeyi kıran yeni ya da geliştirilmiş yöntemler için kullanmak yasak. Anthropic'e göre uygulamaya şifreleme eklemek ya da eski şifre paketleri gibi sorunları düzeltmek bu kapsamda değil. Ayrıntı için [changelog notuna](https://claude.com/changelog/cyber-safeguards-cryptanalysis) bakın.
- Kaynaklar, işletmelere somut bir adım listesi vermiyor. Bilgi işlem ya da yazılım sağlayıcınıza şifreleme geçiş planlarını sormak makul bir ilk adım olabilir; bu bizim önerimiz, kaynakta geçmiyor.

*Kaynak: [Joint statement from Anthropic and OpenAI on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography) ve [Joint statement on transition to post-quantum cryptography](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography), Anthropic. Bu yazı Zamana tarafından Türkçeye uyarlanmıştır.*
