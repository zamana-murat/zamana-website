---
title: "Claude Gizlilik, Veri ve KVKK Uyumu"
seoTitle: "Claude KVKK Uyumlu mu? Gizlilik ve Veri Güvenliği"
description: "Claude ile çalışırken veri gizliliği, eğitim verisi politikaları, KVKK uyumluluğu, DPA ve Türkiye'deki kurumsal kullanım kuralları."
tags:
  - temeller
  - gizlilik
  - kvkk
  - veri-guvenligi
  - dpa
lastUpdated: "2026-12-23"
---

Her kurumsal Claude konuşmasının bir yerinde aynı soru çıkar: **"Verilerimize ne olur?"**

Sayfa bu soruyu Türkiye açısından üç başlıkta yanıtlıyor:

1. Anthropic'in veri politikaları: plana göre ne değişir
2. Hassas veri kuralları: çalışana ne öğretmeli
3. KVKK ile uyum: Türkiye'de hukuki açıdan nasıl pozisyonlanmalı

## Anthropic Verilerinizi Ne Yapar? (Plana Göre)

Team ve Enterprise planlarında konuşmalarınız varsayılan olarak model eğitiminde kullanılmaz. Free, Pro, Max ve Ultra'da bu durum tüketici ayarına bağlıdır, yani hesabınızdaki gizlilik ayarı belirler. Hesap ayarınızı bir kez kontrol edin.

| Plan | Model eğitimi için kullanılır mı? | Konuşma saklama | Notlar |
|---|---|---|---|
| **Free** | **Tüketici ayarına bağlı** (Settings → Privacy) | Standart süre | "Claude'u geliştirmeye yardım et" ayarı açıksa konuşmalar eğitimde kullanılabilir; kendi hesabınızda kontrol edin |
| **Pro / Max / Ultra** | **Tüketici ayarına bağlı** (Settings → Privacy) | Standart süre | Kurumsal kullanımda kapalı kalmasını öneriyoruz; şirket politika belirlemeli |
| **Team** | Varsayılan: **Hayır** | Standart süre | Ticari şartlar kapsamında; eğitim kullanımı varsayılan olarak kapalıdır |
| **Enterprise** | Varsayılan: **Hayır** | Özel veri saklama süresi tanımlanabilir; Zero Data Retention plana dahil değildir, API için ayrıca talep edilir (aşağıya bakın) | En sıkı veri kontrolü; DPA ticari şartlara dahil |
| **API** | Hayır, varsayılan olarak asla | Standart 30 gün (sözleşmeyle farklı olabilir) | Zero Data Retention: satış ekibiyle talep edilen, kuruluş başına etkinleştirilen sözleşme düzenlemesi |

![Claude veri akışı: çalışandan Claude uygulamasına, oradan ABD merkezli Anthropic sunucularına; ticari planda eğitim yok, tüketici planında ayara bağlı; şirketin kontrol noktaları iç politika, plan seçimi, KVKK m.9 aktarım dayanağı ve gizlilik ayarı](/images/wiki/temeller-kvkk-veri-akisi.svg)

### Saklama Süreleri Ayrıntısı

Tablodaki "standart süre" şu anlama gelir:

- **Ticari planlar (Team, Enterprise) ve API:** standart saklama 30 gündür, sözleşmeyle farklı olabilir. Eski "7 gün" bilgisi geçersizdir.
- **Silinen sohbetler:** sildiğinizde 30 gün içinde arka uçtan temizlenir.
- **Politika ihlali işaretli veri:** otomatik sistemler ihlal olarak işaretlediyse 2 yıla kadar saklanabilir.
- **Geri bildirim verisi:** Anthropic'e gönderdiğiniz geri bildirim 5 yıl saklanır.
- **Tüketici planları (Free, Pro, Max, Ultra):** "Claude'u geliştirmeye yardım et" izni verilmişse 5 yıl, verilmemişse 30 gün.

### Tüketici Planlarında Eğitim Ayarı

Tüketici kullanıcıları (Free, Pro, Max, Ultra) için **"Claude'u geliştirmeye yardım et"** (İngilizce adı "Help improve Claude") adlı bir ayar var; Anthropic 2025 Ağustos sonunda duyurdu. Bu açıksa, konuşmalarınız model eğitiminde kullanılabilir ve saklama süresi 5 yıla uzar; kapalıysa saklama 30 gündür. Ayarı istediğiniz zaman değiştirebilirsiniz. Varsayılan konumun açık mı kapalı mı olduğunu resmi kaynaklarda net bulamadık, o yüzden varsayılana güvenmeyin, her hesapta kendiniz kontrol edin.

**Pratik öneri:** Free, Pro, Max ve Ultra planındaki çalışanlar ayarlarını kontrol etmeli. Şirket net bir politika belirlemeli. **Kurumsal kullanımda varsayılan: kapatın.**

Bunu nasıl yaparsınız:

1. Claude Desktop veya claude.ai'da profil ikonuna tıklayın
2. **Settings → Privacy** menüsüne gidin
3. **"Claude'u geliştirmeye yardım et"** (Help improve Claude) seçeneğini kapatın

### Geçici Sohbet (Incognito chat): Ne Sağlar, Ne Sağlamaz?

Tüm planlarda yeni sohbette sağ üstteki **hayalet simgesiyle** geçici sohbet açılır (siyah çerçeve, "Incognito chat" etiketi). Çalışanlar bunu sık sık "iz bırakmayan mod" sanar. KVKK açısından doğrusu şu:

- **Sağlar:** sohbet geçmişe ve hafızaya kaydedilmez, mevcut hafızayı kullanmaz, aramada çıkmaz ve **eğitimde kullanılmaz**. Tüketici hesabında "Claude'u geliştirmeye yardım et" açık olsa bile tek seferlik hassas bir soru için güvenli bir alışkanlıktır.
- **Sağlamaz:** veri "hiç saklanmaz" değildir; 30 gün saklanır (Enterprise'ta kuruluşun belirlediği süre daha uzun olabilir). Team ve Enterprise'ta owner'ın veri dışa aktarımına, Enterprise'ta Compliance API'ye girer. Dolayısıyla kişisel veriyi Claude'a girmek için gereken KVKK dayanağının yerini tutmaz.
- **Kısıtlar:** geçici sohbette dosya oluşturma ve kod çalıştırma yok; normal sohbete çevrilemez, kapatılınca yeniden açılamaz, proje içinde başlatılamaz. Profil talimatınız uygulanmaya devam eder.

Ayrıntı: [Memory](/wiki/yetenekler/memory/) ve [Talimat ve Hafıza Yerleri](/wiki/claude-md/memory-yonetimi/).

### Şifreleme ve Erişim Kontrolleri

- Tüm veri iletimde (HTTPS/TLS) ve depolamada şifrelenir
- Anthropic çalışanları varsayılan olarak konuşmalarınıza erişemez, sadece açık izin veya Kullanım Politikası ihlali incelemesi durumunda
- Erişim katı dahili kontrollerle korunur
- **Compliance API (yalnız Enterprise):** sohbet, dosya, proje ve etkinlik akışına programatik erişim verir; Cowork ve Claude Code (CLI, masaüstü) oturum içeriği ile Google Workspace eklentisi de kapsamdadır; Claude Docs etkinliği ise Compliance API'ye girmez. Team'de yoktur, Public Sector Enterprise hariçtir, yalnız Primary Owner açabilir. Denetim izi gerekiyorsa plan seçiminde bu fark belirleyicidir
- **Zero Data Retention (API sözleşme düzenlemesi):** Anthropic istem ve yanıtları, yanıt döndükten sonra depolamaz. Bir plan değildir: satış ekibiyle talep edilir, kuruluş başına etkinleştirilir (başka bir organizasyona otomatik yayılmaz) ve tüm API özellikleri bu düzenlemeye uygun değildir. Enterprise planı otomatik olarak Zero Data Retention içermez
- **Model bazlı saklama şartı (API, 21 Aralık 2026):** Opus 5.6'yı API'den kullanan kuruluş Zero Data Retention'a uygun değilse 30 günlük saklama zorunludur. Fable 5.2 için de model bazlı bir şart var. API'yi Zero Data Retention ile ya da AWS, Google Cloud gibi bir bulut platformu üzerinden kullanıyorsanız modeli değiştirmeden önce bu şartı kontrol edin. Tüketici planlarında (Free, Pro, Max, Ultra) bir değişiklik yok.

### Claude'un Yapmadığı Şeyler

- **Model oturumlar arasında kendiliğinden bilgi taşımaz.** Ama hafıza (memory) özelliği Free, Pro, Max ve Ultra'da varsayılan olarak açıktır (Team ve Enterprise'da varsayılan kapalı). Açıksa Claude önceki konuşmalardan özet bilgi saklar; kurumsal kullanımda bu ayarı da politikanıza ekleyin
- **Bir kullanıcının konuşmasını başka bir kullanıcıyla paylaşmaz**
- **Açık kimlik doğrulamalı bir MCP connector kurulmadıkça hiçbir sisteme erişmez**
- Connector'lar dış servislere **Anthropic'in bulutu üzerinden** ulaşır, yerel kurumsal ağınızdan değil (IT firewall planlaması için önemli)

## Çalışana Ne Öğretmeli: Hassas Veri Kuralları

Tüketici planlarında (Free, Pro, Max, Ultra) çalışanlar şunları **kesinlikle Claude'a girmemeli:**

- **Şifreler, API anahtarları, erişim bilgileri**
- **Müşterilerin tam adı + iletişim + finansal verisi** (KVKK kapsamında PII, kişisel veri)
- **Gizli M&A bilgisi, açıklanmamış mali veri, insider bilgiler**
- **Ticari sırlar veya özel formüller** (özellikle Free/Pro hesaplarında)
- **Ayrıcalıklı hukuki iletişim** (avukat-müvekkil gizliliği: ticari plan ve DPA dışında; Avukatlık Kanunu'ndaki sır saklama yükümlülüğü Claude'a girilen bilgi için de geçerlidir. Anthropic'in hukuk çalışması destek makalesi Team ya da Enterprise önerir; ABD'de *United States v. Heppner* kararı (Şubat 2026) tüketici hesabında avukatsız kullanımı korumasız saydı. Bu bir hukuki görüş değildir)
- **Hasta sağlık verisi** (HIPAA bağlamı: Türk hukukunda doğrudan karşılığı yok ama sağlık sektörü müşterileri için önemli. Enterprise planında HIPAA yapılandırması, yani BAA, 14 Temmuz 2026'dan beri self-serve olarak açılabiliyor; kapsam sınırları aşağıdaki sağlık sektörü bölümünde)

### Pratik Test Sorusu

Çalışanlara şunu öğretin:

> **"Bu metin yarın bir gazetede çıksa rahat mıyım?"**

Cevap "hayır"sa, o metni plan korumaları olmadan Claude'a vermeyin.

### Veri Hijyeni Teknikleri

Hassas veriyi Claude'la çalıştırmanız gerekiyorsa:

- **Anonimleştirin:** "Müşteri A", "çalışan B" gibi. İsim, TC kimlik no, tam adres yerine kod kullanın.
- **Örnek veri kullanın:** Gerçek finansal rakamlar yerine orantılı hayali rakamlar. Sonucu kendiniz gerçek veriye uygularsınız.
- **Parçalayın:** Sözleşmenin sadece analiz edilecek maddelerini paylaşın, tüm sözleşmeyi değil.

## KVKK: Kişisel Verilerin Korunması Kanunu

KVKK, Türkiye'nin temel kişisel veri koruma yasasıdır (Kanun No. 6698). Claude kullanırken KVKK yükümlülükleriniz hâlâ geçerlidir.

### KVKK Kapsamında "Kişisel Veri" Nedir?

Gerçek bir kişiyi tanımlayan ya da tanımlanabilir kılan her bilgi:

- İsim + iletişim bilgisi
- TC Kimlik numarası
- Finansal veri
- Sağlık bilgisi
- Konum verisi
- Çalışan performans verisi
- İK kayıtları

Bunların **Claude'a girişi, KVKK kapsamında bir veri işleme faaliyetidir** ve şirketiniz bu faaliyetin sorumlusudur.

### Risk Kategorileri: Claude Kullanımına Göre

| Risk seviyesi | Veri tipi | Claude ile nasıl kullanılır |
|---|---|---|
| **Düşük** | Şirket bilgileri, pazar araştırması, sektör bilgisi, ürün dokümantasyonu | Serbest kullanılır, kişisel veri yok |
| **Orta** | Çalışan isimlerine değinen iç raporlar, ticari bağlamda müşteri adları | DPO / KVKK sorumlusu ile gözden geçirilmeli |
| **Yüksek** | Kimlik bilgisi içeren İK belgeleri, kişisel tanımlı müşteri verisi, sağlık bilgisi, bireysel finansal kayıtlar | Dikkatli tutum gerekir, Enterprise + DPA önerilir; API kullanıyorsanız uygunsa Zero Data Retention da düşünülür |

### Önerilen Adımlar

1. **Veri haritası çıkarın.** Çalışanlar Claude'la çalışırken hangi veri kategorilerini Claude'a girecek? Önceden belirleyin.
2. **DPA'yı edinin, inceleyin, dosyalayın (Team / Enterprise müşterileri için).** Anthropic'in Veri İşleme Sözleşmesi (DPA), işleyen ilişkisini sözleşmeyle düzenlemenize yarar. Ticari şartlara otomatik dahildir, ayrıca imza gerekmez; metni KVKK dosyanızda tutun. KVKK m.9 yurt dışı aktarım güvencesi ayrı bir konudur, aşağıdaki "Yurt Dışına Aktarım" bölümüne ve [ayrıntılı sayfaya](/wiki/temeller/yurt-disi-aktarim/) bakın.
3. **Şirket politikası oluşturun.** Yazılı, imzalı ve eğitime dahil edilmiş olmalı: hangi veri kategorileri Claude'a girilebilir, hangileri giremez.
4. **En hassas kullanımlarda Enterprise + DPA; API kullanıyorsanız Zero Data Retention'ı ayrıca talep edin.** İK, hukuk, sağlık gibi alanlarda standart Pro/Team yetersiz kalabilir.
5. **DPO ile önceden görüşün.** Şirketinizde Veri Koruma Sorumlusu varsa, yaygın dağıtımdan önce danışın.

### Yurt Dışına Aktarım (KVKK m.9): Claude'a Kişisel Veri Yüklemeden Önce

> **Bu bölüm hukuki görüş değildir.** Mevzuat 5 Ekim 2026 itibarıyla resmî kaynaklardan derlendi; hukuk danışmanınızla doğrulayın.

Anthropic ABD merkezli bir şirket; Claude'a kişisel veri yüklediğinizde bu veri yurt dışına aktarılmış olur. Kişisel veri girmiyorsanız (anonim iş metni, genel araştırma, kod) bu başlık sizi ilgilendirmez. Girecekseniz sıra şudur:

1. **Yeterlilik kararı** (bulabildiğimiz kaynaklarda ABD için yok),
2. yoksa **uygun güvence**: pratikte Kurul'un standart sözleşmesi, imzadan sonra 5 iş günü içinde Kurum'a bildirilir,
3. ikisi de yoksa yalnız **arızi aktarım**; ekibin günlük Claude kullanımı arızi sayılmaz, bu yüzden açık rıza tek başına güvenli dayanak değildir.

Anthropic'in DPA'sı bu güvencenin yerini tutmaz, Anthropic'in Türk standart sözleşmesini imzalayıp imzalamadığı da belirsizdir. Kanun maddeleri, standart sözleşmenin işleyişi ve şirketin atacağı altı adım ayrı sayfada: [KVKK m.9 Yurt Dışı Aktarım](/wiki/temeller/yurt-disi-aktarim/).

### VERBİS Kaydı

Belirli eşiklerin üzerinde kişisel veri işleyen şirketler faaliyetlerini **VERBİS**'e (Veri Sorumluları Sicili) kaydetmek zorundadır. Yapay zekâ aracıyla kişisel veri işliyorsanız, bu faaliyetin VERBİS kaydınıza yansıması gerekebilir. Kesin yükümlülüğü şirketin KVKK sorumlusu ya da hukuk müşaviri belirler.

### DPA: Veri İşleme Sözleşmesi

Anthropic, ticari müşterilere **Data Processing Agreement (DPA)** sunar. Bu sözleşme:

- "Veri işleyen" (processor) ilişkisini yazılı hâle getirir; KVKK m.12/2 gereği işleyenle birlikte sorumlu olduğunuz güvenlik tedbirleri için dayanak sağlar
- Verinin nasıl işleneceğini ve saklama koşullarını belgeler
- Alt-işleyicileri ve güvenlik standartlarını tanımlar
- Bir KVKK denetiminde elinizdeki temel belgelerden biridir

**Sınırı:** DPA tek başına KVKK m.9 yurt dışı aktarım güvencesi sayılmaz (ayrıntı: [KVKK m.9 Yurt Dışı Aktarım](/wiki/temeller/yurt-disi-aktarim/)).

**Ticari ürünler (Team, Enterprise, API) için standarttır.** Free, Pro, Max ve Ultra tüketici ürünleri DPA kapsamı dışındadır, bu KVKK kapsamında sınırlayıcıdır.

## GDPR (Uluslararası Müşteriler İçin)

Anthropic'in DPA'sı AB standart sözleşme hükümlerini (AB SCC) içerir ve ticari müşterilerin şartlarına otomatik dahildir; GDPR için ayrıca bir belge imzalamanız gerekmez. Bu hükümler yalnız GDPR içindir, KVKK m.9 için geçerli değildir.

İhracat işiniz varsa ve AB kaynaklı müşteri verisi işliyorsanız GDPR yükümlülüğünüz vardır. Bu durumda DPA'nın geçerli olduğu bir ticari plan (Team veya Enterprise) kullanın; hassas veride Enterprise güçlü öneridir.

## IT ve Ağ Gereksinimleri

Kurumsal dağıtım için IT ekibinizin yapması gerekenler:

- **Whitelist edilmesi gereken Anthropic domain'leri:**
  - `claude.ai`
  - `anthropic.com`
  - Claude Desktop backend endpoint'leri
- **Connector trafiği:** Dış servislere (Slack, Drive vb.) Anthropic'in bulutu üzerinden ulaşır, yerel kurumsal ağ üzerinden değil. Firewall planlamasında buna dikkat edin: kendi sunucunuza gelen connector çağrısına izin vermek için Anthropic'in giden IP aralığı (`160.79.104.0/21`) izin listesine eklenir. Ayrıntı: [Bilgi Teknolojileri](/wiki/departmanlar/bilgi-teknolojileri/).
- **Kişisel hesap engeli (Enterprise):** Kasım 2026'dan beri Enterprise kuruluşları kişisel Claude hesaplarını şirket ağında engelleyebilir (güvenlik merkezi ile birlikte gelen kontroller, kısmen beta). Güvenlik merkezi ve prompt hook'ları (mevcut DLP kurallarınızı Claude'a da uygulatır) claude.ai'da Organization settings altında yönetilir; araçların tam listesi ve durumu: [Takım ve Admin](/wiki/temeller/takim-ve-admin/#enterprise-güvenlik-araçları-kasım-2026).
- **VPN uyumluluğu:** Kurumsal VPN bazen Claude Desktop ile çakışır. Eğitim öncesi test edin.
- **Kurulum yetkisi:** Claude Desktop kurulumu için yönetici hakkı veya IT onayı gerekir.
- **Cowork görevleri bulutta çalışabilir:** Pro, Max ve Ultra'da 6 Ekim 2026'dan beri yeni Cowork görevleri bulutta çalışır; "yalnızca bilgisayarınızda" seçeneği kaldırıldı. Bulut oturumu bilgisayardaki dosyaya doğrudan erişmez, yerel klasör için masaüstü uygulaması açık ve bağlı olmalıdır. Yerel dosya hassasiyeti olan ekipler bunu politikalarına işlemeli.
- **Özel dahili connector'lar:** Şirket içi sistemlere bağlanan uzak MCP sunucusu herkese açık internetten erişilebilir olmalıdır (erişim Anthropic'in IP aralığıyla sınırlanabilir); VPN arkasındaki bir sunucuya bu yolla ulaşılmaz. Yalnız iç ağda kalması gereken sistem için çalışanın bilgisayarında çalışan yerel (Desktop) MCP sunucusu kullanılır. Ayrıntı: [Şirket Sistemini Bağlamak](/wiki/mcp/sirket-sistemini-baglamak/).

## KVKK Müfettişinin Sorabileceği 10 Soru

Bir KVKK denetimi veya iç denetim Claude kullanımını incelediğinde bu sorular gelebilir. Her birine cevabınız hazır olmalı.

### 1. Claude'a hangi kişisel veri kategorileri girildi?

Şirket politikanızda net tanımlı olmalı. "Her şey yasak" ya da "her şey serbest" değil; hangi kategori hangi plan altında işlenebilir, yazılı olmalı.

### 2. Claude kullanımı VERBİS kaydınızda bir işleme faaliyeti olarak yer alıyor mu?

Kişisel veri işleyen bir AI aracı kullanımı, işleme faaliyetlerinize eklenmiş olmalı. Şirketin KVKK sorumlusu (DPO benzeri rol) bunu kontrol eder.

### 3. Çalışanların hangi plan altında Claude kullandığını nasıl biliyorsunuz?

Team veya Enterprise plan + SSO ile bu izlenebilir. Enterprise'ta Kasım 2026'dan beri çalışanların kişisel Claude hesaplarına şirket ağından girişi ağ düzeyinde engellenebilir; böylece şirket verisi bireysel hesaplara kaymaz. Bireysel Pro hesaplarda çalışanın plan seviyesini ve opt-in ayarını görmek güçtür, dolayısıyla kurumsal kullanım için Team önerilir.

### 4. Anthropic ile imzalı DPA'nız var mı?

Team, Enterprise ve API gibi ticari ürünlerde DPA ticari şartlara otomatik dahildir. Free, Pro, Max ve Ultra'da DPA yoktur; bu planlarda kurumsal veri işliyorsanız "veri işleyen" ilişkisi belgesizdir, denetimde risk.

### 5. Veri yurt dışına aktarılıyor mu? Hangi yetkili çerçevede?

Claude ABD kaynaklı (Anthropic San Francisco'da). Kişisel veri girerseniz bu veri yurt dışına aktarılmış olur ve KVKK m.9 (2024 değişikliğinden sonraki hâliyle) devreye girer. Sıra şöyledir: yeterlilik kararı (bulabildiğimiz kaynaklarda ABD için yok), yoksa uygun güvence (pratikte Kurul'un standart sözleşmesi), ikisi de yoksa yalnız arızi aktarım. Düzenli Claude kullanımı arızi sayılmaz, bu yüzden açık rıza tek başına güvenli bir cevap değildir. DPA bu güvencenin yerini tutmaz. Adım adım yol için [KVKK m.9 Yurt Dışı Aktarım](/wiki/temeller/yurt-disi-aktarim/) sayfasına bakın; hukuk müşavirinizle teyit edin.

### 6. Verilerin saklama süreleri nedir?

Plana göre değişir (yukarıdaki tabloya bakın). DPA'da bu süreler netleştirilir. Zero Data Retention (API için ayrıca talep edilen sözleşme düzenlemesi) en sıkısıdır, yanıt sonrası depolama yok.

### 7. Bir veri sahibi talebi geldiğinde (erişim, silme) Claude'daki veriye nasıl ulaşırsınız?

Bu sorunun cevabı kolay değil. Claude tarafında "kullanıcı X hakkında ne var" diye spesifik sorgulama zordur. Pratik cevap: **hassas kişisel veri zaten Claude'a girmemeli**, böylece sorun doğmaz.

### 8. Bir güvenlik ihlali durumunda Anthropic sizi nasıl bilgilendirir?

Anthropic'in DPA'sı (Team, Enterprise ve API'yi kapsar) ihlal bildirimi yükümlülüğünü tanımlar; süre ve kapsam için DPA metnine bakın. Free, Pro, Max ve Ultra tüketici şartlarında DPA kapsamı yoktur, kurumsal ihlal bildirimi beklemeyin.

### 9. Çalışanların Claude kullanımı nasıl eğitiliyor?

Yapılandırılmış bir iç eğitim programı bu soruyu karşılar. Gayri resmi öğrenme KVKK denetiminde yetersiz kalır.

### 10. Claude kullanımının iç kontrol / denetim izi nerede?

Team yönetici paneli kullanım metriklerini gösterir (OpenTelemetry desteği kısmi vardır). Audit log ve Compliance API yalnız Enterprise'tadır; Enterprise'ta ayrıca güvenlik merkezi raporu denetçiye verilebilir ([Takım ve Admin](/wiki/temeller/takim-ve-admin/#enterprise-güvenlik-araçları-kasım-2026)). CLAUDE.md dosyaları, workspace klasörleri ve prompt kütüphaneleri de şirket dokümantasyonudur ve denetimde kanıt olarak sunulabilir.

## Adım Adım DPA Süreci

DPA, ticari şartlara (Commercial Terms) otomatik dahildir ve ayrıca imza gerektirmez. Yine de kurumsal olarak yapmanız gereken adımlar var:

### 1. Plan Seviyesini Belirleyin

DPA **ticari ürünlerde (Team, Enterprise, API)** geçerli. Free, Pro, Max ve Ultra tüketici ürünlerinde yok. Önce plan seçilmeli.

### 2. DPA Metnini Edinin

- **Team müşterileri:** DPA'yı Anthropic'in gizlilik merkezindeki yardım makalesinden görüntüleyin ve kopyasını alın
- **Enterprise müşterileri:** Satış temsilciniz DPA'yı ve varsa özel hükümleri sunar

### 3. Standart DPA'yı İnceleyin

Anthropic'in **standart DPA şablonu** GDPR odaklıdır (AB, Birleşik Krallık ve İsviçre mekanizmaları). KVKK m.9 boşluğunu ayrıca ele almanız gerekir. Aktarım dışındaki başlıklarda standart sürüm çoğu şirket için kabul edilebilir.

### 4. Şirket İçi Hukuki İnceleme

Şirketinizin hukuk departmanı veya dış hukuk büronuz DPA'yı incelemeli. Dikkat edilecek noktalar:

- Alt-işleyiciler listesi (Anthropic hangi üçüncü taraf hizmet sağlayıcıları kullanıyor?)
- Veri saklama süreleri
- İhlal bildirim süreleri ve yolları
- Yurt dışı aktarım dayanağı (Türk standart sözleşmesi imzalanabilir mi?)
- Denetim hakkı (audit rights)

### 5. Müzakere (Enterprise İçin)

Enterprise müşterileri standart dışı hükümler müzakere edebilir. Örneğin:

- API kullanılıyorsa, uygun iş akışlarında Zero Data Retention talep edilsin
- Belirli veri tiplerinin hiç işlenmemesi
- Özel denetim hakkı
- Saklama süresinin kısaltılması

Team müşterilerinde genelde standart DPA değişmez, ama her zaman sorabilirsiniz.

### 6. Kayıt

- DPA metninin hangi tarihte geçerli olduğunu not edin
- Bir kopyasını **KVKK dosyanıza** kaydedin
- VERBİS kaydınızda Claude'un kullanımını "işleme faaliyeti" olarak güncelleyin

### 7. İç Duyuru

DPA incelenip dosyalandıktan sonra ekibe bildirin; çalışanlar Claude'u kullanırken hukuki çerçeveyi artık bilir.

### Süreç Ne Kadar Sürer?

Standart DPA için Anthropic'ten beklenen bir adım yok, süreyi sizin hukuki incelemeniz belirler. Enterprise'ta özel hüküm müzakere ederseniz süre hukuk ekiplerinin hızına bağlıdır.

Yapılandırılmış bir kurulumda bu adımları eğitimle paralel yürütebilirsiniz.

## Sektörel Ek: Düzenlenmiş Sektörler İçin KVKK Üstü Yükümlülükler

KVKK tüm sektörler için geçerlidir. Ama bazı sektörlerde **ek düzenleyici yükümlülükler** vardır. Bu sektörlerde Claude kullanımı ek özen gerektirir.

### Finans Sektörü (BDDK, SPK, MASAK)

- **BDDK**: Bilgi Sistemleri ve Elektronik Bankacılık Hizmetleri Hakkında Yönetmelik (bulut hizmeti kullanımı, bazı sistem ve verilerin yurt içinde tutulması) ile Bankaların Destek Hizmeti Almalarına İlişkin Yönetmelik (dış hizmet alımı) bankalar için ek yükümlülük getirir. Bankacılık Kanunu'ndaki sır saklama yükümlülüğü de müşteri bilgisinin üçüncü taraflarla paylaşımını sınırlar. Anthropic'in Türkiye'ye özgü bir BDDK onayı yoktur, değerlendirme kurumun kendisine aittir. Güncel madde metnini BDDK mevzuatından teyit edin
- **SPK (Sermaye Piyasası Kurulu)**: halka açık şirket veya aracı kurum çalışanlarında insider bilgi koruması ön plandadır. Mali tablolar açıklanana kadar Claude'a verilmemeli.
- **MASAK (Mali Suçları Araştırma Kurulu)**: müşteri tanıma, şüpheli işlem kayıtları hassas. MASAK bildirilmesi gerekli bilgiyi Claude'a vermeyin.

**Pratik öneri:** Finans sektörü müşterileri için Enterprise plan + DPA (API kullanılıyorsa Zero Data Retention) + sıkı iç politika. Bireysel Pro yeterli değil. Sektör ayrıntısı: [Kurumsal: Finansal Hizmetler](/kurumsal/finansal-hizmetler/).

### Sağlık Sektörü (KVKK özel nitelikli veri, Sağlık Bakanlığı yönetmeliği)

- **KVKK madde 6**: sağlık verisi **özel nitelikli kişisel veri**dir. İşlenmesi için açık rıza veya diğer hukuki sebep gerekir.
- **Kişisel Sağlık Verilerinin İşlenmesi ve Mahremiyetinin Sağlanması Hakkında Yönetmelik** (Sağlık Bakanlığı): sağlık verisini işleyen kurumların yükümlülüklerini düzenler. Güncel metni teyit edin.
- **Sağlık mevzuatı**: hasta verisinin Bakanlıkça belirlenen ortamlar dışında, özellikle yurt dışı bulutlarda işlenmesi kısıtlıdır. Güncel kuralı sektörünüzün mevzuatından teyit edin.

**Pratik öneri:** Hasta verisi **asla** Claude'a girilmemeli. Claude hastane iç iletişimi, eğitim materyali, literatür özetleme gibi **hasta verisi içermeyen** işler için kullanılabilir. Enterprise + DPA + sıkı veri hijyeni zorunludur. Sektör ayrıntısı: [Kurumsal: Sağlık](/kurumsal/saglik/).

**BAA (HIPAA) neyi kapsar, neyi kapsamaz?** HIPAA ABD mevzuatıdır ve KVKK m.6 ile m.9 yükümlülüklerinin yerini tutmaz, ama ABD ile çalışan sağlık kuruluşları BAA ister:

- HIPAA yapılandırması yalnız Enterprise'tadır: yönetici açar, BAA tıkla-kabul yapılır. Team ve bireysel planlar HIPAA'yı açamaz.
- **BAA kapsamı dışında kalanlar:** MCP ve connector'lar, Enterprise Search, Claude in Chrome, skills, Claude Design/Slides/Docs. Claude Code ve Cowork yalnız yerel modda ve ek yapılandırmayla kapsamdadır.
- API için ayrı bir BAA yolu vardır: belirli Messages API özellikleri kapsamdadır; "Covered Models" 30 gün saklama gerektirir, yani Zero Data Retention ile birlikte olmaz.

### Eğitim Sektörü (MEB, YÖK)

- **MEB (Milli Eğitim Bakanlığı)**: öğrenci verisi özel koruma altında. Özel okullarda öğrenci dosyaları Claude'a verilmemeli.
- **YÖK (Yükseköğretim Kurulu)**: öğrenci ve akademisyen verileri için benzer ilkeler.

**Pratik öneri:** Eğitim kurumlarında Claude akademik materyal üretimi, ders planı ve araştırma desteği için uygundur. Öğrenci kişisel verisinden uzak durun.

### Hukuk Sektörü (Barolar Birliği, avukat-müvekkil gizliliği)

- **Avukatlık Kanunu**: avukat-müvekkil iletişim gizliliği yasal olarak korunur.
- **Barolar Birliği mesleki kuralları**: müvekkil bilgilerinin dış sistemlerde işlenmesi etik açıdan kısıtlı.

**Pratik öneri:** Müvekkil adı, dava detayı Claude'a verilmemeli. Claude sözleşme taslağı, hukuki araştırma, iç memo için kullanılabilir, ama müvekkil kimlik bilgisi olmadan. Enterprise + DPA düşünülmeli (API kullanılıyorsa Zero Data Retention de). Sektör ayrıntısı: [Kurumsal: Hukuk](/kurumsal/hukuk/).

### Savunma ve Kritik Altyapı

- **Savunma Sanayii Başkanlığı (SSB)**: savunma projelerine dair bilgi kısıtlı.
- **Kritik altyapı (enerji, telekomünikasyon, su)**: siber güvenlik düzenlemeleri kapsamında.

**Pratik öneri:** Savunma ve kritik altyapı şirketlerinde Claude sadece **yönetsel işler** (raporlar, iletişim, eğitim materyali) için. Operasyonel hassas bilgi asla değil. Bu sektörlerde **yerel / on-premises LLM'ler** daha uygun olabilir.

### Kamuya Açık Şirketler (BIST)

- **Özel Durum Açıklamaları (KAP)**: halka açıklanmamış maddi bilgi **içeriden bilgi** tanımındadır.
- **Finansal açıklama süreçleri**: bilgi asimetrisi oluşturacak her kullanım kısıtlı.

**Pratik öneri:** Çeyreklik finansal sonuçlar açıklanmadan önce mali veri Claude'a verilmemeli. Açıklama sonrası Claude finansal anlatı üretiminde güçlü olur.

## Kurumsal Kontrol Listesi

Claude'u kurumsal kullanıma açmadan önce tamamlanması gerekenler:

- [ ] Yeni başlayan kullanıcılar için ilk ay **Max** (eski adı Max 5x) önerisi değerlendirildi (zorunlu değil; Pro limiti yeni kullanıcıya çabuk dolar, ay 2+ Pro'ya inilebilir)
- [ ] "Claude'u geliştirmeye yardım et" ayarı her çalışanda **kapalı** olarak ayarlandı
- [ ] Hangi veri kategorilerinin Claude'a girilebileceği yazılı politikada belirlendi
- [ ] Şirket verisi işleyen ekipler için Team veya Enterprise değerlendirildi (zorunlu değil; merkezi yönetim, faturalama, DPA ve veri kontrolü için önerilir; Team en az 2 koltuk)
- [ ] Hassas departmanlar (İK, hukuk, finans) için Enterprise değerlendirildi
- [ ] DPA metni incelendi ve KVKK dosyasına eklendi (Team / Enterprise müşterileri için)
- [ ] Kişisel veri girilecekse KVKK m.9 yurt dışı aktarım dayanağı belirlendi (standart sözleşme imzalandı ve 5 iş günü içinde bildirildi, ya da kişisel veri girişi yasaklandı)
- [ ] Şirketin DPO / KVKK sorumlusu bilgilendirildi
- [ ] IT Anthropic domain'lerini whitelist etti
- [ ] VPN Claude Desktop ile test edildi

## Özet

Claude, doğru planla ve doğru uygulamayla Türkiye'de kurumsal olarak KVKK'ya uygun biçimde kullanılabilir. Bu kendiliğinden olmaz; şirketin plan seçmesi ve prosedür oluşturması gerekir. Özellikle kişisel veri girecekseniz yurt dışı aktarım güvencesi (m.9) açık bir adımdır; bu sayfa onu çözülmüş saymaz.

Dört adım:

1. **Şirket verisi işleyen ekipler için Team veya Enterprise önerilir.** Zorunlu değildir; ama merkezi yönetim, faturalama, DPA ve veri kontrolü yalnız ticari planlarda vardır. Free, Pro, Max ve Ultra bireysel kullanım içindir, DPA kapsamı dışındadır.
2. **DPA'yı inceleyip dosyalayın.** İşleyen ilişkisinin ve GDPR'ın sözleşme omurgası budur; KVKK yurt dışı aktarım güvencesi yerine geçmez.
3. **Veri politikası belirleyin.** "Nerede Claude'a ne veririm" sorusu yazılı cevaplanmalı.
4. **Kişisel veri yükleyecekseniz KVKK m.9 dayanağını kurun.** Standart sözleşme yolunu hukuk danışmanınızla ve Anthropic ile netleştirmeden kişisel veri yüklemeyin.

## İlgili Sayfalar

- [Claude Planları](/wiki/temeller/planlar/): Hangi plan hangi veri korumalarını sağlar
- [Claude'un Sınırları](/wiki/temeller/sinirlamalar/): Veri sınırlarının uygulama tarafı
- [Cowork Modu](/wiki/araclar/cowork-modu/): Connector'ların güvenlik mimarisi
- [4D Çerçevesi](/wiki/prompting/4d-cercevesi/): Diligence (Sorumluluk) boyutu

