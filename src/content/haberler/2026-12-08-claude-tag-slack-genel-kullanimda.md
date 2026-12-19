---
title: "Claude Tag, Slack'te genel kullanıma açıldı"
seoTitle: "Claude Tag Slack'te genel kullanımda"
description: "Slack kanalında @Claude diyerek iş devredebildiğiniz Claude Tag, beta'dan çıkıp Team ve Enterprise planlarında genel kullanıma geçti."
date: "2026-12-08"
source: "https://claude.com/changelog/claude-tag-in-slack-is-generally-available"
sourceTitle: "Claude Tag in Slack is now generally available"
image: "/images/haberler/claude-tag-slack-genel-kullanimda.png"
imageAlt: "Slack konusunda bir çalışanın @Claude'dan haftanın müşteri geri bildirimlerini özetlemesini istediği ve Claude'un üç ana başlıkla yanıt verdiği örnek"
tags: ["claude-tag", "slack", "team", "enterprise"]
---

## Kısaca

Claude Tag, Slack kanalında Claude'u etiketleyip ona iş verdiğiniz özellik. 8 Aralık'ta genel kullanıma geçti; herkese açık beta sona erdi. Team ve Enterprise planlarında kullanılabiliyor.

## Sizin için ne değişiyor?

Bir kuruluşun Owner'ı (sahibi) Claude Tag'i bir kez kurduğunda, Claude'un eklendiği kanalın üyeleri onu bir konuya çağırıp iş devredebiliyor. Kaynaktaki örnekte bir çalışan "@Claude bu haftanın geri bildirimini özetler misin?" diye soruyor. Claude, konuşmanın altında bir kontrol listesi paylaşıyor, çalıştıkça işaretliyor ve sonucu aynı konuşmaya bırakıyor. Yani iş, kanaldaki herkesin göreceği yerde ilerliyor.

Dokümantasyonda verilen kullanım alanlarından bazıları: kanalda bildirilen bir hatayı taslak değişiklik önerisine (pull request) çevirmek, bitmiş bir tartışmayı karar belgesine ya da bilet kayıtlarına dönüştürmek, bir sorunun yanıtını şirket belgelerinden kaynağıyla bulmak, sade bir soruyu veri ambarı sorgusuna ve grafiğe çevirmek.

## Nasıl denersiniz?

Kurulumu Claude kuruluşunuzun Owner'ı yapıyor:

1. claude.ai/admin-settings/claude-tag adresini açın.
2. Slack'te `@Claude connect` yazıp aldığınız eşleştirme kodunu bu sayfaya girin.
3. Aylık harcama sınırını belirleyin, Claude'u kanallara ekleyin ve başlatın.

Başlatıldıktan sonra Claude'un bulunduğu kanalda herkes kullanabiliyor, kişi başına kurulum gerekmiyor. Claude, başta şirketinizin dış sistemlerine erişemiyor; yönetici sonradan bilet sistemi, veri ambarı ya da kod deposu gibi bağlantıları ekliyor.

## Bilmeniz gerekenler

- Plan: yalnızca Team ve Enterprise. Free, Pro, Max ve Ultra gibi bireysel planlarda ve üçüncü taraf bulut dağıtımlarında yok.
- Maliyet: dokümantasyona göre Slack'e Claude eklemek koltuk başına ücret getirmiyor. Kanal, konu ve grup mesajı işleri, Owner'ın yüklediği kullanım bakiyesinden düşüyor ve Owner'ın koyduğu harcama sınırıyla kapanıyor. Birebir mesajlarda, Claude hesabını bağlamış kişinin kendi koltuğu kullanılıyor.
- Slack'teki herkesin Claude koltuğu olması gerekmiyor. Varsayılan olarak eşleştirilmiş Slack çalışma alanındaki herkes @Claude diyebiliyor; Owner bunu Claude kuruluşundaki kişilerle ya da Enterprise'ta belirli rollerle sınırlayabiliyor.
- Claude işi geçici bir sanal ortamda (sandbox) yürütüyor; konuşma boşta kalınca bu ortam siliniyor.

Slack ve Teams bağlantıları için [Slack ve Teams entegrasyonu](/wiki/araclar/slack-teams-entegrasyon/) wiki sayfasına bakabilirsiniz.

*Kaynak: [Claude Tag in Slack is now generally available](https://claude.com/changelog/claude-tag-in-slack-is-generally-available), Anthropic. Bu yazı Zamana tarafından Türkçeye uyarlanmıştır.*
