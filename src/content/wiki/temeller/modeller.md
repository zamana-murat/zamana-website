---
title: Claude Modelleri, Güncel Kılavuz
seoTitle: "Claude Modelleri 2026: Fable, Opus, Sonnet, Haiku"
description: "Opus 5.6 mı Sonnet 5.6 mı? Claude'un dört modeli Fable, Opus, Sonnet ve Haiku arasındaki farklar, effort (çaba) nedir, plan erişimi ve bağlam penceresi."
tags:
  - temeller
  - modeller
  - fable
  - sonnet
  - opus
  - haiku
lastUpdated: "2026-12-23"
---

Modeller, [Claude nedir](/wiki/temeller/claude-nedir/) sorusunun "hangi Claude" kısmıdır: aynı asistanın dört farklı gücü ve hızı vardır.

**Kısa cevap, Opus mu Sonnet mi:** Günlük iş için **Sonnet 5.6**. Sonnet'in yetmediği uzun, zor ve çok adımlı işler için **Opus 5.6**. Fable 5.2 yalnız ikisiyle de olmayan çok zor işlerde, Haiku 5.5 hızlı ve hafif işlerde.

| İş | Model |
|---|---|
| E-posta, rapor özeti, sözleşme taslağı, sunum metni | **Sonnet 5.6** |
| Büyük belge seti, uzun otonom görev, kritik metin | **Opus 5.6** |
| Sonnet ve Opus'un yetmediği, çok uzun ufuklu iş | **Fable 5.2** |
| Sınıflandırma, kısa çeviri, yüksek hacimli basit iş | **Haiku 5.5** |

> **Bu sayfa ile Claude bölümündeki sayfanın farkı:** Burada iş kullanıcısı için seçim kuralı, plan erişimi, bağlam penceresi ve effort ayrıntısı var. Modelleri ürün olarak tanıtan kısa özet için [Claude bölümündeki Modeller sayfasına](/claude/modeller/) bakın.

## Model Nedir?

"Model" bir yapay zekanın **beynidir**. Anthropic, OpenAI veya Google gibi şirketler büyük metin koleksiyonlarıyla bir sinir ağını eğitir; ortaya çıkan sistem **bir model**'dir. Claude ile her sohbet ettiğinizde aslında bir modelle konuşursunuz.

Aynı şirket farklı amaçlar için **farklı modeller** üretir. Bunlar üç eksende farklılaşır:

- **Hız:** soruya ne kadar çabuk cevap üretir
- **Zekâ:** ne kadar karmaşık akıl yürütme yapabilir, ne kadar nüans yakalar
- **Maliyet:** kullanım kotasını ne kadar tüketir (dolayısıyla aboneliğinizin sınırlarını ne kadar zorlar)

Bu üç eksen birbirine **bağlıdır**. Daha zeki bir model genellikle daha yavaş ve daha pahalıdır. Bu nedenle Anthropic her ihtiyaç tipi için ayrı bir model çıkarır: hızlı ve ucuz, dengeli, en güçlü.

## Güncel Aile: Dört Model

**23 Aralık 2026** itibarıyla doğrulanan bilgiye göre Claude.ai ve API'deki güncel aile dört modelden oluşur:

| Model | Ne için | Bağlam penceresi | Maks. çıktı | API fiyatı (girdi / çıktı, 1 milyon token) |
|---|---|---|---|---|
| **Claude Fable 5.2** | En güçlü genel model. Uzun süren, çok adımlı ajan işleri | 1M token | 128K | $8 / $40 (hızlı mod $16 / $80) |
| **Claude Opus 5.6** | Ağır ve zor işler: uzun süren ajan kodlama ve bilgi işi | 1M token | 128K | $4 / $20 |
| **Claude Sonnet 5.6** ⭐ | Günlük iş için hız ve zekâ dengesi. Free planın varsayılan modeli | 1M token | 128K | $2 / $10 |
| **Claude Haiku 5.5** | En hızlı, hafif ve yüksek hacimli işler | 1M token | 128K | $0,10 / $0,50'den (100K token'a kadar istem) |

![Claude model ailesinin göreli konumu: Haiku 5.5 en hızlı ve en ucuz, Sonnet 5.6 günlük iş, Opus 5.6 ağır işler, Fable 5.2 en güçlü ve en pahalı; yetenek arttıkça hız düşer](/images/wiki/temeller-modeller.svg)

API fiyatları abonelik kullanıcısını doğrudan ilgilendirmez; plan içinde kaldığınız sürece ek ödeme yoktur. Yine de modeller arasındaki maliyet oranını gösterdikleri için tabloda yer alır: Fable, Sonnet'in yaklaşık dört katı pahalıdır. Önceki sürüm Fable 5.1 hâlâ seçilebilir ($10 / $50).

Çıkış tarihleri: Fable 5.1 (1 Eylül 2026, artık legacy), Opus 5.5 (22 Eylül 2026, [haber](/haberler/2026-09-24-claude-opus-5-5/)), Sonnet 5.5 (28 Eylül 2026), Haiku 5.5 (7 Ekim 2026), Fable 5.2 ve Mythos 5.2 (9 Kasım 2026), Opus 5.6 ve Sonnet 5.6 (21 Aralık 2026). Opus 5.5 ve Sonnet 5.5 artık legacy sayılır. Eski Haiku 4.5 (Ekim 2025) artık legacy sayılır.

**Bilgi kesimi:** Opus 5.6 ve Sonnet 5.6'nın güvenilir bilgi kesimi **Ekim 2026**, Fable 5.2 ve Haiku 5.5'inki **Haziran 2026**'dır. Legacy Haiku 4.5'te güvenilir bilgi kesimi Şubat 2025'tir (eğitim verisi kesimi Temmuz 2025). Bu tarihten sonraki gelişmeleri Claude kendiliğinden bilmez; güncel bilgi için web aramasını açın veya belgeyi kendiniz verin.

**Mythos 5.2:** Sınırlı erişimli bir modeldir ($8 / $40, 1M bağlam, 128K çıktı). Yalnızca doğrulama programlarından geçen kuruluşlara açıktır: Cyber Verification Program (siber güvenlik uzmanları) ve Life Sciences Verification Program (yaşam bilimleri araştırmacıları). Enterprise müşterileri Claude Security içinde programsız da kullanabilir. Genel kullanıma açık değildir; bu sayfadaki hiçbir plan veya seçici onu içermez.

## Zamana'nın Çizgisi: Günlük İş İçin Sonnet

Dört modelin olması, her çalışanın dört model arasında seçim yapması gerektiği anlamına gelmez. Zamana'nın önerisi değişmedi:

> **Günlük iş için Sonnet. Ağır işler için Opus. Gerisi istisnadır.**

Gerekçe pratik: Sonnet 5.6 sözleşme taslağı, rapor özeti, e-posta, sunum metni ve tablo yorumu gibi işleri karşılar. Hızlıdır, kotanızı yavaş tüketir ve 1M token bağlam penceresi vardır. Anthropic'in kendi Academy rehberi de emin değilseniz Sonnet'i önerir.

**Pratik kural:** "Sonnet'le başla, sebep çıkana kadar geçme." Sonuç yetersiz kaldığında sebep çoğu zaman prompt zayıflığıdır, model değil. İyi prompt ile Sonnet, kötü prompt ile Opus'tan genellikle daha iyi sonuç verir.

## Her Model Ne Zaman?

### Claude Haiku 5.5: En Hızlı

Haiku, ailenin en küçüğü ve en hızlısıdır. Basit ama sık tekrar eden görevlerde en çok işe yarar:

- Kısa çeviriler
- Tek cümlelik özetler
- Sınıflandırma ("bu e-posta şikayet mi, soru mu?")
- Yüksek hacimli veri temizliği
- Otomasyon zincirlerinde aracı adımlar

**Sınırı:** Karmaşık yazım, uzun belge analizi ve stratejik akıl yürütme için seçilmez. Haiku 5.5'in bağlam penceresi 1M token'dır; eski Haiku 4.5'te 200K idi. Çalışanın günlük işinde doğrudan Haiku seçmesi nadiren doğru karardır; Haiku genellikle skill ve plugin içinde alt görevlerde çalışır.

**Legacy Haiku 4.5 model kimliği:** `claude-haiku-4-5-20251001`. Not: API'de en erken 15 Ekim 2026'da emekliye ayrılabileceği yazılıydı; bu tarih geçti ama model hâlâ aktif ve resmi bir emeklilik duyurusu yok (8 Kasım 2026). Anthropic emeklilikten en az 60 gün önce bildirim yapar; API üzerinden kullanıyorsanız duyuruyu izleyin, yeni işte Haiku 5.5'i seçin.

### Claude Sonnet 5.6: Günlük İş Modeli ⭐

Sonnet, bir iş profesyonelinin her gün kullanması gereken modeldir. İş açısından yapabilecekleri:

- Sözleşme taslağı yazmak (hukuki dil, tutarlı yapı)
- Uzun raporları okuyup yöneticiye uygun özet çıkarmak
- Finansal raporların anlatımını yazmak (rakamlar sizden, anlatım Claude'dan)
- Pazarlama içeriği üretmek, marka sesine göre kalibre edilmiş
- İş akışları yönetmek: belge oku, rapor yaz, Slack'te paylaş
- Wiki'deki tüm departmanlarda profesyonel kalitede çıktı

**Model kimliği:** `claude-sonnet-5-6`

### Claude Opus 5.6: Ağır İşler İçin

Opus 5.6, uzun süren ajan kodlama ve bilgi işi için tasarlandı. Sonnet'in yetersiz kaldığı işler için ayrılmıştır:

- **Uzun, otonom görevler.** Çok sayıda araç çağrısı ve karmaşık planlama gerektiren işler.
- **Çok büyük belge setleri.** Bir yasa paketi, dev bir due diligence dosyası, bir yıllık toplu rapor.
- **Çok katmanlı stratejik analiz.** Örneğin üç yıllık bir birleşme-satın alma senaryosu.
- **Kritik metinler.** Yatırımcı mektubu, kurul sunumunun açılışı; Sonnet'in çıktısının gerçekten yetmediği durumlarda.

Anthropic çoğu iş için Opus 5.6 ile başlamayı öneriyor. Zamana'nın önerisi ise maliyet ve hız dengesi nedeniyle günlük işte Sonnet, ağır işte Opus yönündedir. Opus yaklaşık iki kat pahalıdır ve kotanızı daha hızlı tüketir; bu yüzden "her işte Opus" yerine "Sonnet yetmediğinde Opus" demek daha doğrudur.

### Claude Fable 5.2: En Güçlü Model

Fable 5.2, ailenin en yetenekli genel modelidir ve uzun ufuklu ajan işleri için konumlandırılmıştır: çok adımlı, kendi başına ilerleyen görevler. Mythos sınıfı bir modeldir.

Çoğu iş kullanıcısı için gerekmez. Sonnet veya Opus ile başarısız olmuş, gerçekten zor ve uzun bir iş varsa değerlendirin. Fable'ın maliyeti de en yüksektir ($8 / $40) ve plana göre erişimi farklıdır (aşağıya bakın).

## Plana Göre Model Erişimi

claude.ai model seçicisinde:

- **Free:** Haiku ve Sonnet; varsayılan model Sonnet 5.6. Fable yok.
- **Pro ve üstü:** Opus ve Fable de seçicide görünür.

Fable'a erişim plana göre değişir:

| Plan | Fable erişimi |
|---|---|
| Free | Yok |
| Pro | Plana dahil değil. Yalnızca **kullanım kredisi** (usage credits) ile (API fiyatından) |
| Max / Ultra | Plana dahil. Haftalık limitin **en fazla %50'sine** kadar Fable kullanılabilir |
| Team Standard koltuk | Plana dahil değil. Yalnızca kullanım kredisi ile |
| Team Premium koltuk | Plana dahil. Haftalık limitin en fazla %50'sine kadar |
| Enterprise (kullanım bazlı) | Standart API fiyatıyla faturalanır |

Eski koltuk bazlı Enterprise sözleşmelerinde standart koltuk Pro gibi (yalnızca kullanım kredisi), premium koltuk Max gibi (plana dahil, %50 sınırıyla) davranır.

> **Zamana notu:** Yeni başlayanlara ilk ay Max (eski adı Max 5x) öneriyoruz (zorunlu değil, Pro ile başlayıp yükseltmek de olur). Fable'ın Max'te plana dahil, Pro'da ise yalnızca kullanım kredisiyle gelmesi, ilk ayda üst modelleri de denemek isteyenler için ayrıca bir artıdır.

**Varsayılan model:** Free'de Sonnet 5.6'dır. Ücretli planlarda sohbetin hangi modelle açıldığı resmi kaynaklarda net yazmaz; model seçicide neyin seçili olduğuna bakın. Claude Code'da varsayılan Pro, Max, Ultra ve Team'de Opus 5.6, Enterprise'ta Opus 5.5'tir (kuruluş izin verirse 5.6 seçilebilir).

Plan fiyatları ve kota ayrıntıları için [Claude Planları](/wiki/temeller/planlar/) sayfasına bakın.

## Bağlam Penceresi

Güncel modellerde (Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5) sohbet ve Claude Code bağlam penceresi **1 milyon token**'dır. Cowork'te Fable 5.2 ve Opus 5.6 yine 1M, Sonnet 5.6 ve Haiku 5.5 500K'dır; sohbet ile Cowork'ün birleşik olduğu hesapta Sonnet 5.6 sohbette de 500K ile çalışır. Pencere **plana değil modele ve kullandığınız yüzeye bağlıdır** (Free için resmi bir değer yayımlanmıyor). Legacy modellerden Fable 5.1, Opus 5.5, Sonnet 5.5, Opus 5 ve Sonnet 5 1M; Fable 5, Opus 4.7, Opus 4.6 ve Sonnet 4.6 500K; Haiku 4.5 ve daha eskiler 200K'dır.

Pratik anlamı: yüzlerce sayfalık bir belge setini tek oturumda yükleyip tartışabilirsiniz. Çok uzun oturumlarda yine de bağlam dolar; bunu yönetmek için [Context Compaction](/wiki/yetenekler/context-compaction/) sayfasına bakın.

## Eski (Legacy) Modeller

Önceki kuşaklar artık **legacy** sayılır. claude.ai'de seçilebilenler: Opus 5.5, Sonnet 5.5, Fable 5.1 ($10 / $50), Fable 5, Opus 5, Opus 4.8, 4.7, 4.6, Sonnet 5 ve Haiku 4.5. Sohbette özel bir nedeniniz yoksa güncel dört modeli kullanın.

### Emekli ve kaldırılan modeller

- **Sonnet 4.6:** 8 Aralık 2026'da claude.ai, Cowork ve Claude Code'da bireysel planlardan kalktı; Team, Enterprise ve API'de duruyor.
- **Sonnet 4.5:** 30 Kasım 2026'da API'de emekli oldu, istekler hata döner. Yerine Sonnet 5.5 gösterildi; yeni işte Sonnet 5.6'yı kullanın.
- **Opus 4.5:** kullanımdan kaldırıldı, API emekliliği 22 Ocak 2027. Yerine Opus 5.6, veri saklama şartını karşılayamayanlara Opus 5.5 önerilir.
- **Opus 4.8 hızlı modu:** 30 Kasım 2026'da kalktı. Hızlı mod artık Opus 5.5 ve Fable 5.2'de; abonelikte yalnızca usage credits ile kullanılır, plan limitinden düşmez.

Bu modellere bağlı bir otomasyonunuz varsa güncel bir modele geçirin.

Wiki'deki eski örneklerde "Sonnet 4.6" veya "Opus 4.8" gibi adlar görürseniz bunlar önceki kuşaktır; yönergeler güncel modeller için de büyük oranda geçerlidir, ayrıntılar değişmiş olabilir.

## İş Kullanıcısı Model Seçmek Zorunda mı?

**Çoğu zaman hayır.**

- Sonnet ile çalışıyorsanız ve sonuç iyiyse, devam edin.
- Bir görev sırasında sistem alt görevler için Haiku kullanıyorsa müdahale etmeyin; o alt görev için uygun seçimdir.
- "Opus'a mı geçsem?" diye düşünüyorsanız, önce promptunuzu netleştirin. Hâlâ yetersizse geçin.

Manuel Opus seçimini değerlendirmek için işaretler:

- Bir oturum 30 dakikadan uzun süredir karmaşık bir görevde ilerliyor ve Sonnet kararsız kalıyor
- Çok uzun bir belgeyle çalışıyorsunuz ve özet yüzeysel çıkıyor
- Çok katmanlı bir stratejik analiz yapıyorsunuz
- Claude'un kendisi "bu görev için daha güçlü bir model uygun olabilir" sinyali veriyor

Bu işaretler yoksa Sonnet'ten ayrılmayın.

Ekip düzeyinde asıl risk, herkesin kendi kafasına göre model seçmesi ve gereksiz yere pahalı olanı kullanıp kotayı erkenden bitirmesidir. Bu kuralları bir kez birlikte oturtmak istiyorsanız [ekibinize Claude eğitimi](/programlar/kurumsal/) vermenin işe yaradığı yerlerden biri tam burasıdır.

## Effort Nedir? (Çaba Seviyesi)

**Effort**, Claude'un bir cevaba ulaşmadan önce ne kadar derin düşüneceğini belirleyen ayardır. Yüksek effort daha uzun düşünür, daha çok ara adım atar ve daha çok kota tüketir; düşük effort hızlıdır ama karmaşık işte yüzeysel kalabilir. Model seçimi "hangi beyin", effort seçimi "o beyin ne kadar uğraşsın" sorusudur.

**Nerede ayarlanır:** claude.ai'de gönder düğmesinin yanındaki model adına tıklayın; açılan menüde model, **Effort** (Low, Medium, High, Extra high, Max) ve **Thinking** ayrı ayrı görünür. Thinking ile effort ayrı ayarlardır. Opus 5.6 ve Sonnet 5.6'da Thinking hep açıktır, anahtarı da yoktur; Fable 5.2 ve Haiku 5.5'te de kapatılamaz. Enterprise yöneticisi bazı modelleri veya kademeleri role göre gizleyebilir.

Çoğu iş profesyoneli için kural basit: **varsayılanı bırakın**. Yalnız basit ve çok sayıda işte hız için düşürün, kritik bir çıktıda ve süre önemli değilse yükseltin. Görev başına nasıl ayarlanacağı, ne zaman yüksek ne zaman düşük kullanılacağı: [Effort Control](/wiki/yetenekler/effort-control/).

Varsayılan modele ve yüzeye göre değişir: API'de Fable 5.2 (ve legacy Fable 5.1) `high`, Opus 5.6 ve Sonnet 5.6 `medium`; Claude Code'da Opus 5.6 ve Sonnet 5.6 `medium`, Fable 5.1 `high`. Legacy Haiku 4.5 effort ayarını desteklemez; Haiku 5.5 destekler (claude.ai'deki effort listesinde var, API varsayılanı `medium`).

## Yeni Model Çıkınca

Yeni bir Claude sürümü eski sürümün "yaması" değildir. Davranış inceden değişebilir: eskiden işe yarayan bir prompt yenide farklı sonuç verebilir. Kritik iş akışlarınızı yeni sürüm çıkınca **yeniden test edin**, "nasılsa daha iyisi" diye körü körüne güvenmeyin.

## Özet

1. **Günlük iş için Sonnet 5.6.** Varsayılan budur.
2. **Ağır işler için Opus 5.6.** Sonnet yetmediğinde.
3. **Fable 5.2** yalnızca gerçekten zor, uzun ufuklu işler için; Pro'da kullanım kredisi gerektirir.
4. **Haiku 5.5** hızlı ve hafif işler için, çoğunlukla arka planda.
5. Mythos 5.2 yalnızca doğrulama programlarıyla; genel kullanıcı için pratik karşılığı yok.
6. Modelden çok **prompt yazımına** yatırım yapın.

## İlgili Sayfalar

- [Claude Nedir?](/wiki/temeller/claude-nedir/): Modellerden önce temel kavram
- [Claude Modelleri (Claude bölümü)](/claude/modeller/): Modellerin ürün olarak kısa tanıtımı
- [Effort Control](/wiki/yetenekler/effort-control/): Çaba seviyesini görev başına ayarlamak
- [Claude Planları](/wiki/temeller/planlar/): Hangi modele hangi planla erişim var
- [Claude vs ChatGPT](/wiki/temeller/claude-vs-chatgpt/): Rakip modellerle karşılaştırma
- [Anthropic ve Tarihçe](/wiki/temeller/anthropic-ve-tarihce/): Model sürümlerinin zaman çizelgesi
- [Prompting Temel İlkeleri](/wiki/prompting/temel-ilkeler/): Modelden çok daha önemli, doğru prompt
