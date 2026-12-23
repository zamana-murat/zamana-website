---
title: "Tarayıcı işlerinde şifre ve kod güvenliği"
description: "PIN ve API anahtarı artık sohbete yazılmadan güvenli formla giriliyor. Claude, onayınızla doğrulama kodunu e-postanızdan bulup girebiliyor."
date: "2026-12-18"
source: "https://claude.com/changelog/secure-form-pins-and-api-keys"
sourceTitle: "You can now enter PINs and API keys in a secure form"
image: "/images/haberler/claude-tarayici-gorevleri-sifre-ve-dogrulama-kodu.webp"
imageAlt: "Bir web sitesinin API anahtarını girmek için düğme gösteren güvenli giriş kartı"
tags: ["güvenlik", "gizlilik", "tarayıcı"]
---

## Kısaca

Claude sizin yerinize bir web sitesinde iş yaparken giriş bilgileri gerekebiliyor. Anthropic 18 Aralık'ta bu adım için üç yenilik duyurdu: PIN ve API anahtarı (bir servisin programlara verdiği erişim şifresi) için güvenli form, doğrulama kodunu Claude'un bulabilmesi ve girişleri kaydetme.

## Sizin için ne değişiyor?

- **Güvenli form:** Cowork'ün yerleşik tarayıcısında, Claude in Chrome'da ya da bulut tarayıcıda PIN veya API anahtarını sohbete yapıştırmak yerine ayrı bir forma yazıyorsunuz. Bilgiyi sayfaya tarayıcı dolduruyor.
- **Doğrulama kodu:** Site iki adımlı doğrulama kodu istediğinde Claude kodu bağlı bir uygulamada, örneğin e-postanızda bulup sizin onayınızla girebiliyor. Claude bulduğu kodu görüyor. Bunu istemiyorsanız kodu kendiniz yazabilirsiniz.
- **Kayıtlı girişler (ABD):** Bulut tarayıcıda bir girişi bir kez kaydedip sonraki ziyaretlerde Claude'un oturum açmasını sağlayabiliyorsunuz. Şifreyi tarayıcı giriyor, şifre alanları Claude'dan gizli.

Örnek: Claude'dan tedarikçi portalından geçen ayın faturalarını indirmesini istediniz. Portal e-postanıza kod gönderdi. Claude kodu bulup sizden onay alıyor, iş yarıda kalmıyor.

## Nasıl denersiniz?

1. Claude'a tarayıcıda yapılacak bir iş verin.
2. PIN ya da anahtar gerektiğinde açılan güvenli formu kullanın.
3. Kod istendiğinde e-postanız bağlıysa Claude'a kodu bulmasını söyleyin, ya da kendiniz yazın.
4. Team yöneticisiyseniz kod bulma varsayılan açık; kapatmak için Organization settings'e bakın.

## Bilmeniz gerekenler

- **Güvenli form:** Pro, Max, Ultra ile uygun Team ve Enterprise planlarında kademeli olarak açılıyor.
- **Kod bulma:** Pro, Max ve Ultra'da zaten vardı, Team'de genel kullanıma geçti. Enterprise'ta 19 Ocak 2027'de varsayılan açık olacak. Kuruluşunuz istemiyorsa o tarihten önce karar verin.
- **Bulut tarayıcı:** Team ve Enterprise planlarında yok.
- **Kayıtlı girişler:** Beta, yalnız ABD'de Pro, Max ve Ultra'da kademeli açılıyor, yani Türkiye'den şu an kullanılamıyor. "Always allow" (her zaman izin ver) seçilen girişlerde şifreleme anahtarını Anthropic tutuyor ve şifreyi açabiliyor. Banka ve tek oturum açma (SSO) girişlerinin çoğu gibi bazıları kaydedilemiyor.
- **Alışkanlık:** Şifre, PIN ve anahtarları sohbet metnine yazmayın. E-postanızı bağlamadan önce Claude'un kodları görebileceğini hesaba katın.

Kişisel ve şirket verisi için [gizlilik ve KVKK](/wiki/temeller/gizlilik-kvkk/), bağlı uygulamalar için [Connectors](/wiki/araclar/connectors/) sayfasına bakabilirsiniz.

*Kaynak: [You can now enter PINs and API keys in a secure form](https://claude.com/changelog/secure-form-pins-and-api-keys), Anthropic ([doğrulama kodu](https://claude.com/changelog/claude-finds-verification-codes), [kayıtlı girişler](https://claude.com/changelog/saved-logins-for-browser-tasks)). Bu yazı Zamana tarafından Türkçeye uyarlanmıştır.*
