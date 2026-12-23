---
title: "Anthropic ve Claude'un Tarihçesi"
seoTitle: "Anthropic Nedir? Kurucuları ve Claude'un Tarihçesi"
description: "Claude'u yapan şirket Anthropic'i tanıyın, kurucular, ayrılış hikâyesi, Constitutional AI, model tarihçesi ve neden güvenilir bir AI ortağı."
tags:
  - temeller
  - anthropic
  - tarihce
lastUpdated: "2026-12-23"
---

Anthropic, Claude'u yapan şirkettir. Kurumsal bir aracı sözleşmeye bağlamadan önce arkasındaki şirketi tanımak doğaldır. Aşağıda şirketin kuruluşu, değerleri ve Claude'un model tarihçesi var.

> **Kısa cevap:** Claude'u **Anthropic** yapar, ABD'li bir yapay zekâ şirketidir ve merkezi San Francisco'dadır. **2021'de** kuruldu; kurucuların başında kardeşler **Dario Amodei** (CEO) ve **Daniela Amodei** (Başkan) gelir. İlk Claude **Mart 2023'te** çıktı. "Claude" adının, bilgi kuramının babası **Claude Shannon**'dan geldiği düşünülüyor (Anthropic resmen doğrulamadı).

[Claude Nedir?](/wiki/temeller/claude-nedir/) sayfası ürünün ne olduğunu anlatır; burada onu kimin yaptığına ve neye değer verdiğine bakıyoruz.

## Kuruluş: 2021, OpenAI'den Ayrılış

Anthropic, **2021 yılı başında** kuruldu. Yedi kişilik kurucu ekip OpenAI'dan ayrıldı; aralarında en bilinenleri **Dario Amodei** (CEO, eski OpenAI Araştırma Başkan Yardımcısı) ve kız kardeşi **Daniela Amodei** (Başkan). Diğer kurucular arasında Tom Brown (GPT-3 baş yazarı), Jack Clark, Sam McCandlish, Chris Olah ve Jared Kaplan var.

**Neden ayrıldılar?** Yön farkı. OpenAI'ın ticari hızla büyümesini, güvenlik araştırmalarının önüne geçmesini doğru bulmadılar. Anthropic'i **AI güvenliği önce gelen** bir araştırma şirketi olarak kurdular.

İlk yatırım: Mayıs 2021'de **124 milyon dolar Seri A**.

## Kurumsal Yapı: Public Benefit Corporation

Anthropic **Public Benefit Corporation (PBC)** olarak yapılandırılmıştır; yani yönetim kurulu yalnızca hissedar getirisini değil, **kamu yararını** da gözetmek zorundadır.

Bunun üzerine **Long-Term Benefit Trust** adlı bir vakıf, Anthropic'in uzun vadeli kararlarını insanlık yararına yönlendirme yetkisine sahiptir. Bu yapı, ticari baskı arttıkça güvenlik tavizini kontrol altında tutmak için tasarlandı.

**Pratik anlamı:** Anthropic, hızlı kazanç uğruna risk almayacak şekilde yapılandırılmış. Bu, kurumsal alıcı için bir güven işaretidir, özellikle [KVKK](/wiki/temeller/gizlilik-kvkk/) ve veri konularında.

## Constitutional AI: Anthropic'in Ayırt Edici Yöntemi

Anthropic'in temel araştırma katkısı **Constitutional AI** (Anayasal AI) yöntemidir. Geleneksel AI eğitiminde model, insan etiketleyicilerin verdiği geri bildirimle "iyi" davranışı öğrenir (RLHF). Constitutional AI bunu bir adım ileri taşır:

1. Modele bir **"anayasa"** verilir: insan haklarına dayalı, zarar vermeme odaklı bir ilkeler seti
2. Model kendi çıktılarını bu anayasaya göre değerlendirir
3. Kendi cevaplarını eleştirir, düzeltir, daha iyi versiyonlar üretir

**Pratik sonucu:** Claude diğer modellere göre daha **dengeli, dürüst, tehlikeli içerikten kaçınan** üretim yapar. Bu Anthropic'in kendi iddiası; bağımsız güvenlik kıyaslamaları da yapılıyor, ama sıralama kıyaslamaya ve model sürümüne göre değişir.

## Yatırımcılar ve Mali Durum

- **Google ve Amazon:** Anthropic'in en bilinen yatırımcıları ve bulut ortakları arasındadır. Yatırım tutarları turlarla çok değişti; güncel rakam için Anthropic'in resmî duyurularına bakın, eski "2 milyar / 4 milyar dolar" rakamları artık geçerli bir resim vermiyor
- **Diğer:** Spark Capital, Lightspeed, Salesforce Ventures, Menlo Ventures
- **Series G (12 Şubat 2026):** 30 milyar dolarlık tur, **380 milyar dolar** işlem sonrası (post-money) değerleme
- **Series H (28 Mayıs 2026):** 65 milyar dolarlık tur (bunun 15 milyar doları büyük bulut sağlayıcılarından taahhüt edilen yatırım), **965 milyar dolar** işlem sonrası değerleme; Anthropic yıllıklandırılmış gelirinin (run-rate) 47 milyar doları geçtiğini bildirdi
- Toplam toplanan sermayeye dair "17 turda yaklaşık 67 milyar dolar" gibi rakamlar yalnızca ikincil kaynaklarda geçiyor, Anthropic bu toplamı kendi sayfasında vermiyor

**Ne anlama geliyor?** Anthropic kısa vadede kapanma veya satılma riski olan bir startup değil. Kurumsal bir alıcı için **uzun vadeli tedarikçi güvenilirliği** açısından bu önemli bir veridir.

## Sorumlu Ölçekleme: Responsible Scaling Policy (RSP)

Anthropic, AI modellerinin yetenek seviyelerini **AI Safety Levels (ASL)** sistemi ile sınıflar:

- **ASL-1:** Bariz risksiz modeller (basit chat botlar)
- **ASL-2:** Bilinen riskleri yönetilebilir modeller (önceki kuşakların düzeyi)
- **ASL-3:** Belirgin yeni risk barındıran modeller (örn. biyolojik silah ya da siber güvenlik riski). Anthropic, 2025'ten itibaren en yetenekli Claude modellerinde ASL-3 korumalarını uyguluyor
- **ASL-4 ve üzeri:** Henüz var olmayan, çok ileri yetenek seviyeleri

Şirket her seviye için **önceden tanımlanmış güvenlik kontrolleri** uygular. Bir modelin yeteneği bir üst seviyeye geçtiğinde, o seviyenin gerektirdiği güvenlik mekanizmaları kurulmadan model dağıtılmaz.

Kurumsal alıcı açısından bu, denetlenebilir bir taahhüttür.

## 2026 Gelişmeleri

2026'nın başlıca gelişmeleri:

- **Halka arz:** Anthropic, 1 Haziran 2026'da ABD menkul kıymet düzenleyicisine (SEC) gizli taslak kayıt beyanı (S-1) sundu ve halka arzı 20 Kasım 2026'da tamamladı; hisse başına fiyat 83 dolar. Kurumsal alıcı için anlamı: kamuya açık bir şirket olarak denetim ve açık raporlama yükümlülüğü olan bir tedarikçi.
- **Project Glasswing:** Anthropic'in, en yetenekli modelinin erişimini kontrollü bir katılımcı grubuyla sınırladığı program. Mythos 5.1 bu programla sunulmuştu; Mythos 5.2 için Anthropic Glasswing'i anmıyor, erişim doğrulama programlarıyla (Cyber Verification, Life Sciences Verification) veriliyor. Güvenlik tarafındaki ürünler için [Claude Security](/claude/security/) sayfasına bakın.
- **Avrupa yayılımı:** 27 Mayıs 2026'da **Milano ofisinin** açılacağı duyuruldu (Avrupa'da Londra, Dublin, Paris, Zürih ve Münih'ten sonra altıncı ofis). Anthropic'in uluslararası kurumsal varlığı büyüyor.
- **Ürün tarafı (Haziran-Eylül 2026):** Claude Tag (Slack, 23 Haziran), Cowork'ün web ve mobilde açılması (7 Temmuz), Claude in Chrome'un genel kullanıma açılması (26 Ağustos) ve 16 Eylül'de Cowork ile sohbetin tek Claude'da birleşmesi.
- **Ürün tarafı (Ekim-Kasım 2026):** Google Dokümanlar, E-Tablolar ve Slaytlar eklentisi (6 Ekim, genel beta), Design, Slides ve Docs'un betadan çıkıp Free dahil tüm planlara açılması (8 Ekim), Enterprise'ta birleşik Cowork ve sohbet arayüzünün genel kullanıma açılması (23 Ekim), Max 20x'in Ultra adını alması (30 Ekim dolayı) ve Enterprise güvenlik merkezi (5 Kasım). Model tarafı için aşağıdaki tabloya bakın.
- **Ürün tarafı (Aralık 2026):** Apple Watch uygulaması (1 Aralık), Claude Tag'in Slack'te genel kullanıma açılması (8 Aralık), eski Dispatch'in emekli olması (11 Aralık), Claude Design'ın her konuşmanın içine taşınıp ayrı claude.ai/design sitesinin kapanması (14 Aralık) ve Sheets, Whiteboards ile Motion'ın genel kullanıma açılması (17 Aralık).


## Claude Model Tarihçesi

Claude'un model tarihçesinde ana noktalar:

| Tarih | Model | Önemi |
|---|---|---|
| Mart 2023 | **Claude 1** | İlk halka açık sürüm |
| Temmuz 2023 | **Claude 2** | Daha uzun bağlam, daha iyi muhakeme |
| Mart 2024 | **Claude 3 (Opus / Sonnet / Haiku)** | Üç katmanlı isimlendirme; görsel anlama |
| Haziran 2024 | **Claude 3.5 Sonnet** | Orta seviye, üst seviyeyi geride bıraktı; [Artifacts](/wiki/yetenekler/artifacts/) tanıtıldı |
| Ekim 2024 | **Claude 3.5 Sonnet v2** | [Computer Use](/wiki/yetenekler/computer-use/), bilgisayar arayüzü kontrolü |
| Şubat 2025 | **Claude 3.7 Sonnet** | Genişletilmiş düşünme (extended thinking), adım adım muhakeme |
| Mayıs 2025 | **Claude 4** | Profesyonel kod üretiminde sıçrama; Claude Code günlük araç oldu |
| Ekim 2025 | **Claude Haiku 4.5** | En hızlı ve en ucuz model; Ekim 2026'da yerini Haiku 5.5 aldı, 4.5 legacy kaldı |
| Şubat 2026 | **Claude Sonnet 4.6** (17 Şubat) | Sonnet'in 4.x serisinde güncel sürüm |
| Nisan 2026 | **Claude Opus 4.7** (16 Nisan) | `xhigh` çaba düzeyi, task budgets (beta), yüksek çözünürlüklü görsel |
| Mayıs 2026 | **Claude Opus 4.8** (28 Mayıs) | Daha güçlü agentic muhakeme, varsayılan yüksek çaba, dynamic workflows; üç kat ucuz Fast mode (30 Kasım 2026'da kaldırıldı) |
| Haziran 2026 | **Claude Fable 5** ve **Mythos 5** (9 Haziran) | Yeni üst model katmanı. Erişim 12 Haziran ile 1 Temmuz arası askıya alındı, 1 Temmuz'da geri geldi |
| Haziran 2026 | **Claude Sonnet 5** (30 Haziran) | Yeni kuşak Sonnet |
| Temmuz 2026 | **Claude Opus 5** (24 Temmuz) | Yeni kuşak Opus |
| Eylül 2026 | **Claude Fable 5.1** (1 Eylül) | En güçlü genel model, 1M bağlam. Mythos 5.1 aynı yetenekte ama yalnızca Project Glasswing katılımcılarına davetle; artık legacy |
| Eylül 2026 | **Claude Opus 5.5** (22 Eylül) | Fable 5.1 düzeyinde performans, Opus 5'ten yaklaşık %40 ucuz |
| Eylül 2026 | **Claude Sonnet 5.5** (28 Eylül) | Günlük iş modeli; Sonnet 5'ten yaklaşık %30 hızlı |
| Ekim 2026 | **Claude Haiku 5.5** (7 Ekim) | En hızlı ve en ucuz model, 1M bağlam; aynı gün Max ve Team planlarına aylık API kredisi geldi |
| Ekim 2026 (30 Ekim dolayı) | **Ultra planı** | Max 20x yeni adıyla Ultra, Max 5x yeni adıyla Max oldu; fiyatlar aynı |
| Kasım 2026 | **Claude Fable 5.2** ve **Mythos 5.2** (9 Kasım) | Fable 5.2 en güçlü genel model ($8 / $40); Mythos 5.2 yalnızca doğrulama programlarındaki kuruluşlara |
| Aralık 2026 | **Claude Opus 5.6** ve **Sonnet 5.6** (21 Aralık) | Güncel Opus ve Sonnet, 1M bağlam, API fiyatı 5.5 ile aynı; Sonnet 5.6 Free planın varsayılan modeli |

Tabloda yalnızca dönüm noktaları var; 4.5 ve 4.6 sürümleri (Opus 4.5, Sonnet 4.5, Opus 4.6 dahil) arada çıktı, ayrıntıları ve tarihleri Anthropic'in model sayfasında bulabilirsiniz.

Güncel dört model (Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5) ve hangisini ne zaman seçeceğiniz için [Modeller](/wiki/temeller/modeller/) sayfasına, plan ve görev bazlı seçim için [Claude modelleri](/claude/modeller/) tanıtımına bakın.

## "Claude" İsmi Nereden?

Modelin adı büyük olasılıkla, bilgi kuramının ve dijital iletişimin babası **Claude Shannon**'dan geliyor. Anthropic bunu resmen doğrulamadı ama reddetmedi de. Shannon, bilgiyi ölçülebilir bir kavrama indirgeyerek modern hesaplama ve iletişimin matematiksel temellerini attı.

## Sık Sorulan Sorular

### Anthropic ne zaman kuruldu?
2021'de. Yedi kişilik bir ekip OpenAI'dan ayrılarak kurdu; ilk yatırım Mayıs 2021'de 124 milyon dolarlık Seri A oldu. İlk Claude modeli Mart 2023'te yayımlandı.

### Anthropic nerenin şirketi?
Amerikan şirketidir, merkezi San Francisco'dadır. Türkiye'de doğrudan ofisi yoktur (aşağıdaki "Türkiye'de Anthropic" bölümüne bakın).

### Claude'u kim yaptı?
Anthropic'in araştırma ve mühendislik ekibi. Şirketin kurucuları arasında Dario Amodei (CEO), Daniela Amodei (Başkan), Tom Brown, Jack Clark, Sam McCandlish, Chris Olah ve Jared Kaplan var.

### Claude'un ismi ne anlama geliyor?
Resmî bir açıklama yok; yaygın kanı bilgi kuramının kurucusu Claude Shannon'a gönderme olduğu yönünde.

## Anthropic Kültürü

Bilinen çizgiler:

- Araştırmacı ağırlıklı. Şirkette doğrudan AI güvenliği ve hizalama (alignment) araştırması yapan ekipler var
- Şeffaflık önceliği. Model sınırları, [yetersizlikleri](/wiki/temeller/sinirlamalar/), hata türleri Anthropic tarafından açıkça belgeleniyor
- Temkinli yayın. Yeni modeller önce güvenlik değerlendirmesinden geçer; Mythos 5.2 genel kullanıma açılmadı, yalnızca doğrulama programlarından geçen kuruluşlara veriliyor
- CEO erişilebilir. Dario Amodei düzenli olarak teknik yazılar yazıyor, sektörün önemli sorularına kamuoyu önünde cevap veriyor

## Türkiye'de Anthropic

Anthropic'in **Türkiye'de doğrudan ofisi yoktur.** Lokalize satış, teknik destek veya hukuki temsilci bulunmaz. Türkiye, Claude.ai ve API için desteklenen ülkeler arasındadır; kullanıcılar Claude'u doğrudan claude.ai üzerinden kullanır. Türkçe iş bağlamında uyum, faturalandırma ve KVKK tarafı ayrıca yönetilmesi gereken konulardır.

Yerel destek olmadığı için ekiplerin Claude'a geçişi çoğunlukla kendi başına kalır. Bu boşluğu Türkçe, iş odaklı ve sizin şirketinizin süreçleri üzerinden dolduran bir [şirket içi Claude eğitimi](/yapay-zeka-egitimi/) seçeneğimiz var.

[Türkçe Performansı](/wiki/temeller/turkce-performansi/) sayfası dil tarafının kalitesini, [Gizlilik ve KVKK](/wiki/temeller/gizlilik-kvkk/) sayfası Türkiye'deki yasal duruma uyum tarafını anlatır. Erişim, satın alma, fatura ve destek sorularının tek sayfalık cevabı için [Türkiye'de Claude](/wiki/temeller/turkiyede-claude/) sayfasına bakın.

## Anthropic Neden Önemli?

**Pazar gücü.** ChatGPT'nin tek alternatifi değil; OpenAI ve Google ile birlikte üst sıradaki üç oyuncudan biri. Tek tedarikçiye kilitlenmemek için kurumların portföylerinde Claude bulundurmasının stratejik gerekçesi var.

**Güvenlik kültürü.** Constitutional AI, RSP ve PBC yapısı, "ticari hız mı güvenlik mi" tartışmasında güvenliğe ağırlık veren tasarımlardır. Hassas veriyle çalışan kurumlar için (hukuk, finans, sağlık) bu önemlidir.

**Mali sağlamlık.** Yukarıdaki finansman verileri tedarikçi sürekliliği açısından önemlidir.

## İlgili Sayfalar

- [Claude Nedir?](/wiki/temeller/claude-nedir/): Ürünün kendisi
- [Modeller](/wiki/temeller/modeller/): Fable / Opus / Sonnet / Haiku seçimi
- [Gizlilik ve KVKK](/wiki/temeller/gizlilik-kvkk/): Veri uygulamaları
- [Sınırlamalar](/wiki/temeller/sinirlamalar/): Anthropic'in kabul ettiği kısıtlar
- [Claude vs ChatGPT](/wiki/temeller/claude-vs-chatgpt/): Rakip karşılaştırması
- [Yaygın İtirazlar](/wiki/temeller/itirazlar/): "Bu şirkete neden güvenelim?" itirazına detay cevap

