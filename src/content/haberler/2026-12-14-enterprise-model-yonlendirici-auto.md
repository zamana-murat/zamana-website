---
title: "Claude Enterprise'a model yönlendirici geldi: Auto"
seoTitle: "Claude Enterprise model yönlendirici"
description: "Auto, Enterprise'ta her yeni sohbetin ilk mesajına bakıp Haiku, Sonnet ya da Opus'u ve çaba düzeyini seçiyor. Beta, yönetici açıyor."
date: "2026-12-14"
source: "https://claude.com/resources/articles/auto-model-router"
sourceTitle: "Introducing a model router for Claude Enterprise"
image: "/images/haberler/enterprise-model-yonlendirici-auto.png"
imageAlt: "Somon renkli zeminde, iki kaydırma çubuğundan birini parmağıyla ayarlayan bir el çizimi"
tags: ["model", "enterprise", "beta", "maliyet"]
---

## Kısaca

Auto, Claude Enterprise için beta olarak açılan bir model yönlendirici (router). Her yeni sohbetin ilk mesajını okuyup Claude Haiku 5.5, Sonnet 5.5 ya da Opus 5.5 arasından birini ve bir çaba düzeyini seçiyor. Yönetici açtığında model seçicide varsayılan oluyor. Sohbet ve Cowork'un birleştiği tek Claude deneyiminde çalışıyor.

## Sizin için ne değişiyor?

Birçok şirket maliyeti kontrol etmek için herkesi tek bir modele sabitliyor ya da en güçlü modelleri kısıtlıyor. Bu da karmaşık bir iş çıktığında çalışanı daha güçlü modelden mahrum bırakabiliyor. Auto, modeli işe göre seçerek çalışanın her sohbette model düşünmesini gereksiz kılmayı hedefliyor.

Kaynağın eşleştirmesi:

- **Haiku 5.5:** kısa, basit işler; e-posta zincirini özetlemek, veri ayıklamak, yazım hatası düzeltmek.
- **Sonnet 5.5:** günlük işler; belge taslağı yazmak, bağlı uygulamalarda kayıt güncellemek, finans ve muhasebe işleri.
- **Opus 5.5:** çok adımlı ya da riskli işler; veri analizi, strateji.

Sohbet selamla ya da genel bir soruyla başlarsa Auto genelde somut bir görev gelene kadar Sonnet 5.5'te başlıyor. Model seçildikten sonra sohbet genelde aynı modelde kalıyor; her modelin kendi önbelleği (cache) olduğundan sohbet ortasında model değiştirmek tüm konuşmayı daha pahalıya yeniden işletiyor. Önbellekteki geçmiş standart girdi maliyetinin yaklaşık yüzde 5-10'una kullanılıyor.

## Nasıl denersiniz?

1. Yönetici, Organization settings > Models bölümünden Auto'yu tüm kuruluş ya da seçilen özel roller için açar.
2. Açıldıktan sonra model seçicide Auto varsayılan olur.
3. Kullanıcılar istedikleri zaman başka bir modele geçebilir.

Yönetici, yeni bir Analytics sayfasında Auto kullanan üyeleri ve sohbetleri, kullanılan modelleri ve açıldıktan sonra kullanım ve harcamadaki değişimi görebiliyor.

## Bilmeniz gerekenler

- **Maliyet:** Yönlendirici için ek ücret yok; her sohbet seçilen modelin standart fiyatından faturalanıyor. Anthropic'in testlerinde Auto genel olarak maliyet açısından yaklaşık nötr çıktı, ama sonuç kuruluşa göre değişiyor. Daha önce Sonnet ya da Haiku'yu varsayılan yapan kuruluşlar, açtıktan sonra biraz daha fazla ödeme eğilimindeydi. Auto, diğer kontrollerin yerini alabilir ama daha ucuz olacak şekilde tasarlanmadı.
- **Limitler:** Auto'yu açmak, birleşik Claude'da Haiku 5.5, Sonnet 5.5 ve Opus 5.5 için konmuş mevcut model ve çaba limitlerinin üzerine geçiyor. Fable dahil diğer modellerin limitleri değişmiyor.
- **Uygunluk:** Yalnızca isteğe bağlı. Verimli (Efficient) moddaki üyelerde yok. Sıfır veri saklama, HIPAA uyumlu yapılandırma ya da müşteri yönetimli şifreleme anahtarı kullanan kuruluşlarda henüz yok. Changelog, her kuruluşun uygun olmadığını da belirtiyor.

Çaba düzeyi hakkında [Çaba kontrolü](/wiki/yetenekler/effort-control/) wiki sayfasına bakabilirsiniz.

*Kaynak: [Introducing a model router for Claude Enterprise](https://claude.com/resources/articles/auto-model-router), Anthropic. Bu yazı Zamana tarafından Türkçeye uyarlanmıştır.*
