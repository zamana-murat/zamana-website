---
title: "Claude Opus 5.6 ve Sonnet 5.6 çıktı"
description: "İki yeni model kullanıma açıldı. Sonnet 5.6 ücretsiz planda varsayılan oldu, uygun ücretli planlarda 3 Ocak'a kadar 2 kata varan limit var."
date: "2026-12-21"
source: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6"
sourceTitle: "Introducing Claude Opus 5.6 and Claude Sonnet 5.6"
image: "/images/haberler/claude-opus-5-6-ve-sonnet-5-6.webp"
imageAlt: "Solda koyu zeminde Claude Opus 5.6, sağda mavi zeminde Claude Sonnet 5.6 yazısı"
tags: ["model", "plan", "güvenlik"]
---

## Kısaca

Anthropic 21 Aralık'ta Claude Opus 5.6 ve Claude Sonnet 5.6 modellerini yayımladı. Ücretli planlarda ikisi de kullanılabiliyor. Ücretsiz planın varsayılan modeli artık Sonnet 5.6. Yanında yılbaşı dönemi için bir limit artışı da geldi.

## Sizin için ne değişiyor?

- **Günlük işler:** Sonnet 5.6, rapor taslağı, form doldurma, tablo ya da gelen kutusu kontrolü gibi çok tekrarlanan işler için tasarlandı. Anthropic'in aktardığı bir dış testte model 540 sayfalık şirket belgesine yerleştirilen hataların yüzde 94'ünü buldu; Sonnet 5.5'te bu oran yüzde 65'ti.
- **Uzun ve karmaşık işler:** Opus 5.6 az yönlendirmeyle saatlerce çalışabiliyor ve grafik, şema, yoğun belge okumada öncekinden iyi. Örneğin uzun bir faaliyet raporunu grafikleriyle birlikte inceletebilirsiniz.
- **Daha fazla kullanım (süreli):** Uygun Pro, Max, Ultra, Team ve kullanıcı başı lisanslı Enterprise planlarında limitler 2 katına kadar çıkıyor. Süre 4 Ocak 2027 Türkiye saatiyle 03.00'te doluyor. Hesabın (Team ve Enterprise'ta kuruluşun) 21 Aralık 21.00'den önce açılmış olması gerekiyor; artış kendiliğinden geliyor.
- **Limit sıfırlama hakkı:** O tarihte uygun bir planda olan kullanıcıların çoğuna bir kerelik, saklanabilen bir sıfırlama hakkı da verildi. **Son kullanım 25 Aralık, Türkiye saatiyle 10.59.**

## Nasıl denersiniz?

1. Claude'u açın, sohbet kutusundaki model adına dokunun.
2. Zor ve çok adımlı işte Opus 5.6'yı, günlük işte Sonnet 5.6'yı seçin.
3. Enterprise'taysanız modeller başlangıçta kapalı. Owner (hesap sahibi) Organization settings > Models bölümünden açabilir. 5 Ocak'ta Enterprise erişimi ve varsayılanlar mevcut ayarlara göre güncelleniyor; owner isterse önceden bunun dışında kalabiliyor.

## Bilmeniz gerekenler

- **Bazı sorular eski modele gidiyor:** Güvenlik önlemleri nedeniyle biyoloji, siber güvenlik, kriptografi ve ileri matematik gibi konulardaki bazı istekler daha eski bir modele yönlendirilebiliyor ve size bildirim gösteriliyor.
- **Veri saklama:** Free, Pro, Max ve Ultra planlarında veri saklama kuralları değişmedi.
- **Geliştiriciler için:** API fiyatı 5.5 modelleriyle aynı (Opus 5.6 milyon token, yani metin parçası, başına girdi 4 $, çıktı 20 $; Sonnet 5.6 2 $ ve 10 $). İki modelde de thinking (yanıttan önce düşünme) kapatılamıyor. Claude Code'da Sonnet 5.6 varsayılan ayarda yaklaşık yüzde 10 daha maliyetli olabiliyor.
- **Ek davet hakkı:** 31 günü aşan Max ve Ultra abonelerine ek misafir davetleri veriliyor. Yalnız web'den ödeme yapanlar için; AB, Birleşik Krallık ve bazı ülkelerde yok.

Hangi modeli ne zaman seçeceğinizi [modeller](/wiki/temeller/modeller/), limitlerin nasıl işlediğini [kullanım limitleri](/wiki/temeller/kullanim-limitleri/) sayfasında okuyabilirsiniz.

*Kaynak: [Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), Anthropic ([Enterprise ayarı](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6), [veri saklama](https://claude.com/changelog/claude-opus-5-6-data-retention)). Bu yazı Zamana tarafından Türkçeye uyarlanmıştır.*
