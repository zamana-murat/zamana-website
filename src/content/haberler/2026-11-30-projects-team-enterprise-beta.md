---
title: "Yeni Projects, Team ve Enterprise'ta beta oldu"
seoTitle: "Yeni Projects Team ve Enterprise'ta"
description: "Paralel iş parçacıkları ve koordinatörle çalışan yeni Projects, Team ve Enterprise planlarında beta olarak açıldı. Eski projeler yerinde duruyor."
date: "2026-11-30"
source: "https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise"
sourceTitle: "Claude projects are now in beta on Team and Enterprise plans"
image: "/images/haberler/projects-team-enterprise-beta.png"
imageAlt: "Ürün lansmanı adlı bir projede Claude'un lansman sayfası, duyuru e-postası ve destek SSS'si için üç iş parçacığı başlattığını gösteren ekran"
tags: ["projects", "team", "enterprise", "beta"]
---

## Kısaca

Eylül'de Pro ve Max için açılan yeni Projects yapısı, 30 Kasım'da Team ve Enterprise planlarına beta olarak geldi. Her yeni projenin bir ana sohbeti (koordinatör) var. Siz işi orada anlatıyorsunuz, Claude her görev için ayrı bir iş parçacığı (thread) açıp bunları aynı anda yürütüyor.

## Sizin için ne değişiyor?

Eski projeler, dosya ve talimat topladığınız klasörlerdi; her sohbeti kendiniz başlatıyordunuz. Yeni projede önce hedefi yazıyorsunuz. Örneğin "Gelecek ay lansmana hazırla" dediğinizde Claude lansman sayfası, duyuru e-postası ve destek SSS'si için üç ayrı iş parçacığı açabiliyor ve işin bitmesini ya da sizin kararınızı beklediğini ana sohbette bildiriyor.

Projenin talimatlarını bir kez yazıyorsunuz, her iş parçacığı onlarla başlıyor. Bulutta çalışan iş parçacıkları projenin hafızasını da kullanıyor, yani siz bilgisayarı kapattıktan sonra çalışmaya devam ediyor.

Kaynağın verdiği örnekler: destek talebi dışa aktarımından en sık yapılan 10 entegrasyon hatasını çıkarıp yazıyı projeye kaydetmek, birden fazla depoda aynı ayarı değiştirip her biri için ayrı değişiklik önerisi (pull request) açmak, kullanımdan kalkan bir kütüphaneden geçişi iş parçacıklarına bölmek.

## Nasıl denersiniz?

1. Kuruluşunuzun Owner'ı (sahibi) Organization settings > Projects bölümünden özelliği açar. Kaynak, "Project coordinator" ayarının hâlâ kademeli açıldığını belirtiyor.
2. Üyeler kenar çubuğunda Projects'i açıp New project'e tıklar.

Özellik web, masaüstü ve mobilde çalışıyor. Her yeni proje Chat ve Code sekmelerinden açılıyor ve diğer üyelerle paylaşılmıyor.

Eski projeleri yükseltmek isteğe bağlı ve yalnızca oluşturan kişi yapabiliyor. Eski projeler eskisi gibi çalışmaya devam ediyor ve üyeler ikisini aynı listede görüyor. Yükseltince asıl proje arşivleniyor ve geri getirilebiliyor, ama yeni projede yapılan iş geri taşınmıyor. Paylaşılmış projeler ve bazı diğerleri yükseltilemiyor.

## Bilmeniz gerekenler

- Şu kuruluşlar kullanamıyor: HIPAA uyumlu yapılandırması, sıfır veri saklama (Claude Code dahil), müşteri yönetimli şifreleme anahtarı, bazı özel veri saklama ayarları olanlar ve Amazon Bedrock gibi üçüncü taraf sağlayıcıdan erişenler. Özel veri saklaması olan kuruluşlar başlangıçta yükseltme yapamıyor.
- Projeler tek bir sohbetten daha hızlı plan limiti tüketiyor.
- Kullanım, projenin açıldığı yere göre faturalanıyor: Chat sekmesinden açılan Cowork, Code sekmesinden açılan Claude Code olarak sayılıyor. İki planda da fiyat değişmiyor.
- Enterprise'ta oluşturanlar yeni projelere proje etiketi (beta, maliyet koduna benzer) ekleyebiliyor. 30 Kasım'dan sonra yükseltilen projeler etiketlerini koruyor.

Eski yapıdaki Projects için [Projects](/wiki/araclar/projects/) wiki sayfasına bakabilirsiniz. Yeni yapının ilk duyurusu Eylül'de yazdığımız [Projects yeniden tasarlandı](/haberler/2026-09-17-projects-yeniden-tasarlandi/) haberinde.

*Kaynak: [Claude projects are now in beta on Team and Enterprise plans](https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise), Anthropic. Bu yazı Zamana tarafından Türkçeye uyarlanmıştır.*
