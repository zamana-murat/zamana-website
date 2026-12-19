---
title: "Artifacts: Interaktif ve Canlı Çıktılar"
seoTitle: "Claude Artifacts Nasıl Kullanılır? Panel ve Rapor"
description: "Artifacts, Claude'un ürettiği interaktif sayfa ve panellerdir. Yerinde düzenlenir, paylaşılır, zamanlanmış görevle yenilenir."
tags:
  - yetenekler
  - artifacts
  - dashboard
  - cowork
lastUpdated: "2026-12-19"
---

**Artifacts, Claude'un ürettiği kendi kendine yeten, interaktif çıktılardır.** Sohbetin yanında bir panelde açılır; metin cevabı yerine **dönüp bakabileceğiniz, düzenleyebileceğiniz, paylaşabileceğiniz** bir şeye dönüşür.

Sohbet ve Cowork 16 Eylül 2026'dan beri tek Claude içinde birleşiyor (Pro, Max ve Ultra'da kademeli; Team ve Enterprise'ta yönetici açınca, Enterprise'ta 23 Ekim 2026'dan beri genel kullanımda). Bu yüzden artifact'i artık "sohbet artifact'i" ve "Cowork artifact'i" diye ikiye bölmek gerekmez: **standart artifact** her yerde aynı davranır. Yayılım durumu için [Cowork Modu](/wiki/araclar/cowork-modu/) sayfasına bakın.

> Ürün tanıtım sayfası: [Claude Artifacts](/claude/artifacts/).

## Standart Artifact Neler Yapar?

- **Düzenlenir:** taslağı yerinde düzenler, Claude'a "bu sütunu çıkar, şu grafiği ekle" diyerek iterasyon yaparsınız
- **Paylaşılır:** çıktının bağlantısını oluşturabilirsiniz; hesap ayarlarınıza ve kuruluşunuzun kurallarına göre paylaşım kapsamı değişir
- **İndirilir:** belge Word, PDF ya da Google Docs, sunum PowerPoint olarak dışa aktarılır
- **Plan:** artifacts Free dahil her planda açıktır; Team ve Enterprise'ta yönetici ayarını kontrol eder (Organization settings > Artifacts)

Üretilebilen tipler:

- **HTML sayfalar** (stil ve JavaScript dahil)
- **React bileşenleri** (etkileşimli arayüz)
- **Veri görselleştirmeleri** (grafikler, tablolar)
- **SVG grafikler ve diyagramlar**
- **Mermaid akış şemaları**
- **Markdown belgeleri**
- **İnteraktif hesaplayıcılar ve araçlar**

## Eski Canlı Artifact (Live Artifact) Ne Oldu?

20 Nisan 2026'da Cowork'te **live artifact** tanıtıldı: bağlı servislerden veri çeken, her açılışta tazelenen sayfalar. **19 Ağustos 2026'dan beri bu biçim "legacy" sayılıyor.** Eskiden oluşturduklarınız çalışmaya ve kuruluş içinde paylaşılmaya devam eder, ama yerinde düzenlenemez. Bu tarihten sonra oluşturduklarınız standart artifact'tir ve tam düzenlenebilir.

Pratik sonuç: "her açılışta kendiliğinden tazelenir" vaadine güvenerek yeni bir panel kurmayın. Yeni artifact'lerin veri davranışı için [Cowork'te artifact kullanımı](https://support.claude.com/en/articles/14729249-use-live-artifacts-in-claude-cowork) yardım sayfasına bakın.

**Güncel yöntem:** panelin her hafta taze veriyle yeniden üretilmesini istiyorsanız [zamanlanmış görev](/wiki/araclar/scheduled-tasks/) kurun. Görev her Pazartesi connector'lardan veriyi çeker ve artifact'i yeniden üretir; siz açıp bakarsınız.

**Yeni seçenek: Claude Dashboards (8 Ekim 2026, beta, ücretli planlar).** Veriniz Snowflake, BigQuery, Databricks, Salesforce gibi bağlı bir kaynaktaysa, Claude Dashboards panoyu kurar ve veri değiştikçe kendisi güncel tutar; her grafik son yenilenme zamanını, her sayı arkasındaki sorguyu gösterir. Kaynağınız Excel dökümüyse yukarıdaki zamanlanmış görev yolu geçerli kalır. Ayrıntı: [Claude Design, Dashboards ve Motion](/wiki/yetenekler/claude-design/).

## Uygulama Olarak Kurma, Değişiklik İsteme ve Explore

Artifact'i Mac ya da Windows'ta ayrı bir uygulama olarak kurabilirsiniz (beta); Team'de varsayılan açıktır, Enterprise'ta owner açana kadar kapalıdır. Çalışan bir artifact'in içinden Claude'dan değişiklik istemek de mümkün (beta). Team ve Enterprise'ta Explore (beta) iş arkadaşlarınızın artifact'lerini bulmanızı sağlar.

## Hangi Durumda Artifact, Hangi Durumda Belge?

| Durum | Artifact | Belge |
|---|---|---|
| Veri haftalık veya günlük değişiyor | ✅ (zamanlanmış görevle yenilenir) | |
| Çalışan tekrar tekrar açacak | ✅ | |
| E-posta veya dış paylaşım gerekiyor | | ✅ Belge |
| Tek seferlik teslimat | | ✅ Belge |
| İnteraktif filtreleme gerekiyor | ✅ | |
| Resmi rapor, letterhead formatında | | ✅ Belge |

## Pratik Örnekler

Aşağıdaki şirketler kurgusaldır.

### Haftalık Satış Pipeline Paneli

Anadolu Yapı Market'in satış yöneticisi her Pazartesi pipeline raporu yazıyor. Bunun yerine bir artifact kurulur ve zamanlanmış görev her Pazartesi sabahı yeniler:

- CRM connector'ından tüm açık fırsatları çeker
- Her fırsatı aşamasına göre sıralar
- Gecikmiş olanları kırmızıyla vurgular
- "Bu hafta kapanması muhtemel" listesini ayrı bölümde gösterir

Pazartesi sabahı paneli açıp toplantıya girersiniz, rapor yazmanız gerekmez.

**Süre:** elle 1-2 saat, Claude ile 15-20 dk (kontrol dahil). *Zamana gözlemi, tipik aralık; kendi rakamınız için [ROI hesaplayıcı](/wiki/temeller/roi-hesaplayici/).*

### Operasyon KPI Paneli

Karadeniz Gıda'nın operasyon yöneticisi günlük üretim metrikleriyle çalışıyor. Bir artifact:

- Google Sheets'teki üretim verilerinden KPI'ları okur
- Hedef karşılaştırmasını renk kodlarıyla gösterir
- "Bu hafta dikkat gerekenler" bölümünü kural tabanlı üretir

Her sabah açılır, gün planı oradan çıkar.

### Müşteri Hizmetleri Şikayet Tablosu

Ege Tekstil'in müşteri hizmetleri ekibi Slack ve CRM'de dağınık şikayet kayıtlarını tek panelde toplar:

- Slack'teki "#musteri-sikayet" kanalından son 7 günü çeker
- CRM'deki açık ticket'larla eşleştirir
- Tekrar eden şikayetleri tema bazında gruplar

Ekip lideri haftalık toplantıya tek sayfayla gelir.

## Pratik Yaklaşım

Çalışanlar genellikle artifact değil **rapor ister**, çünkü iş dünyasında alışılmış biçim rapordur.

Bir çalışan "bunu haftaya yine görmek isteyeceğim" dediğinde artifact devreye girer. Belge anında eskir; artifact ise yeniden üretilerek güncel tutulabilir.

Kendinize sorabileceğiniz tek soru:

> **"Bu veriye bir hafta sonra yine bakmak isteyecek miyim?"**

Cevap "evet"se artifact, "hayır"sa belge.

## İlgili Sayfalar

- [Claude Artifacts (ürün tanıtımı)](/claude/artifacts/): Ürünün Türkçe tanıtımı
- [Skills](/wiki/yetenekler/skills/): Artifact üreten skill'ler
- [Scheduled Tasks](/wiki/araclar/scheduled-tasks/): Panelin düzenli yenilenmesi
- [Cowork Modu](/wiki/araclar/cowork-modu/): Artifact'lerin ve zamanlanmış görevlerin çalıştığı ortam
- [MCP Bağlantı Listesi](/wiki/mcp/baglanti-listesi/): Connector'lar paneli besler
- [Telefondan görev](/wiki/araclar/claude-mobil/#telefondan-görev-mobil-cowork): Panel hazırlığını telefondan başlatmak (mobil Cowork)
- [Claude Design](/wiki/yetenekler/claude-design/): Görsel tasarım, sunum ve belge odaklı kardeş yüzey
