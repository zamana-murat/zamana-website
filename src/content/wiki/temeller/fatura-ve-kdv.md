---
title: "Fatura, KDV ve Türkiye'de Muhasebeleştirme"
seoTitle: "Claude Fatura ve KDV: Türkiye'de Muhasebe"
description: "Claude aboneliğinin Türkiye'de KDV, stopaj ve muhasebe yansıması: 2 No'lu beyanname, fatura formatı, gider gösterimi ve mali müşavire sorulacaklar."
tags:
  - temeller
  - fatura
  - kdv
  - muhasebe
lastUpdated: "2026-12-21"
---

**Claude aboneliği yurt dışından alınan dijital bir hizmettir.** Türkiye'de muhasebeleştirilmesi, KDV uygulanması ve gider olarak gösterilmesi için net bir prosedür var; bunu doğru bilmek de finans direktörünün ilk sorusudur.

Claude'un ne olduğunu henüz bilmiyorsanız önce [Claude nedir](/wiki/temeller/claude-nedir/) sayfasına, plan fiyatları için [Claude Planları](/wiki/temeller/planlar/) sayfasına bakın.

Sayfa genel rehberlik amaçlıdır; nihai uygulamayı mali müşaviriniz ile birlikte netleştirin. Vergi mevzuatı değişebilir.

## Temel Bilgi: Anthropic Türkiye'de Vergi Mükellefi mi?

Bildiğimiz kadarıyla hayır. **Anthropic ABD merkezli bir şirkettir; Türkiye'de bilinen bir şirketi, işyeri veya daimi temsilcisi yoktur.** Hizmet yurt dışından satın alınır. Bu, Türk firmasının **yurt dışı kaynaklı dijital hizmet alımı** olarak işlem yapmasını gerektirir. Anthropic'in Türkiye'de ayrıca KDV kaydı olup olmadığını resmi bir kaynaktan doğrulayamadık (bkz. KDV bölümündeki not).

İki temel uygulama:

1. **KDV: 2 No'lu Beyanname (Sorumlu Sıfatıyla KDV)**
2. **Stopaj: ödemenin niteliğine bağlı; hazır abonelikte genellikle kesinti yapılmaz, ama kesin hüküm yok (aşağıya bakın)**

## KDV: Sorumlu Sıfatıyla Beyan

Türk firma yurt dışından dijital hizmet aldığında, KDV'yi **kendi hesabına alıp kendi öder.** Buna **2 No'lu KDV Beyannamesi (Sorumlu Sıfatıyla KDV)** denir. Dayanak KDV Kanunu m.6 (hizmetten Türkiye'de faydalanılması) ve m.9 (alıcının sorumlu tutulması): Türkiye'de işyeri veya temsilcisi olmayan yabancıdan alınan hizmette KDV'yi alıcı beyan eder.

**Pratik akış:**

1. Anthropic'e ödeme yaparsınız (kredi kartı veya banka transferi)
2. Anthropic size bir **invoice** (fatura) gönderir, ABD formatındadır. KDV'siz mi, KDV'li mi geldiğine her seferinde bakın (aşağıdaki nota bakın)
3. Türk firma bu tutar üzerinden **%20 KDV hesaplar** ve 2 No'lu Beyanname ile ertesi ayın 25'ine kadar beyan eder (son günü mali müşavirinizle teyit edin)
4. Aynı KDV, eğer firma KDV mükellefiyse, **1 No'lu Beyannamede indirim** olarak gösterilebilir → net KDV yükü genelde sıfır

**Sonuç:** Çoğu KDV mükellefi firma için **net KDV yükü yoktur**, sorumlu sıfatıyla ödediği KDV'yi indirim olarak alır. Ama beyan zorunluluğu var, atlamayın. Invoice'ta KDV satırı bulunmaması beyanı ortadan kaldırmaz.

**Invoice'ta KDV satırı var mı, bakın.** Zamana'nın kendi Anthropic faturasında KDV satırı yok; yani KDV'yi 2 No'lu Beyanname ile alıcı beyan eder ve yukarıdaki akış uygulanır. Bu tek bir örnektir: bazı ikincil kaynaklar Türkiye adresiyle ödemede %20 KDV eklendiğini yazıyor (aylık Pro için 24 dolar). Anthropic'in yardım sayfaları da verginin fatura adresine göre hesaplandığını söylüyor, Türkiye'yi ayrıca anmıyor.

Sizin invoice'ınızda KDV görünüyorsa aynı vergiyi iki kez ödememek için 2 No'lu beyanı mali müşavirinizle **invoice'a bakarak** netleştirin.

## Stopaj (Tevkifat)

Stopaj, yurt dışına ödeme yaparken **sizin** kesip vergi dairesine yatırdığınız vergidir. Kesinti gerekiyorsa, ödemenin bir kısmı Anthropic'e değil Türkiye'deki vergi dairesine gider. Gerekip gerekmediği **ödemenin niteliğine** bağlıdır. Kısa cevap: hazır bir yazılımı ya da bulut hizmetini kullanmak için ödediğiniz abonelikte genellikle kesinti yapılmaz; ama bu konuda Claude'a özel bir resmi görüş bulamadık ve uygulamada farklı yorumlar var.

**Dayanak:** Kurumlar Vergisi Kanunu m.30 (Türkiye'de işyeri olmayan yabancı kurumlara yapılan bazı ödemelerde vergi kesintisi) ve oranlar için 12.01.2009 tarihli, 2009/14593 sayılı Bakanlar Kurulu Kararı (Resmi Gazete 03.02.2009, sayı 27130). Karar sonradan değişti; gayrimaddi hak bedeli oranı 2023 tarihli özelgelerde hâlâ %20 olarak uygulanıyor.

| Ödemenin niteliği | Stopaj |
|---|---|
| Hazır yazılımı veya standart bulut hizmetini olduğu gibi kullanmak (çoğaltma, değiştirme, dağıtma hakkı yok) | Kesinti yok. Yabancı firmanın kazancı "ticari kazanç" sayılır; Türkiye'de işyeri veya daimi temsilcisi yoksa vergi kesilmez |
| Yazılımın telif ve lisans haklarını (çoğaltma, değiştirme, dağıtma), marka veya know-how gibi gayrimaddi hakları almak | %20; ABD ile yapılan anlaşma uygulanırsa en çok %10 |
| Size özel yazılım yaptırmak (serbest meslek niteliği) | %20 |

**Claude için ne anlama geliyor?** Claude.ai, Team, Enterprise veya API aboneliği hazır bir hizmetin kullanımıdır; yazılımı çoğaltma, değiştirme, dağıtma hakkı satın almıyorsunuz. Bu yüzden birçok mali müşavir bunu ticari kazanç sayıp stopaj yapmıyor. Dayanak olarak Gelir İdaresi özelgeleri gösteriliyor, örneğin 28.02.2023 tarihli ve 62030549-125[30-2020/174]-258330 sayılı özelge (hazır yazılımda kesinti yok, telif/lisans devrinde %20).

**Neden kesin değil?**
- Claude veya Anthropic için yazılmış bir özelge bulamadık.
- Özelgeler bulut hizmetlerinde aynı sonuca varmıyor. İkincil kaynaklara göre İstanbul Vergi Dairesi Başkanlığı'nın 23.03.2023 tarihli bir özelgesi, yurt dışından alınan bulut depolama hizmetini gayrimaddi hak bedeli sayıp %20 stopajı (anlaşmalı ülkede en çok %10) uygun görmüştür.
- Kesmeniz gerekirken kesmezseniz, vergi sorumlu sıfatıyla sizden istenebilir. Bu yüzden yaklaşımı ödeme başlamadan önce mali müşavirinizle belirleyin ve gerekçesini yazılı tutun.

**ABD anlaşması (çifte vergilendirmeyi önleme):** Türkiye-ABD anlaşması 1998'den beri yürürlüktedir. Madde 12'ye göre gayrimaddi hak bedellerinde kaynak ülke (Türkiye) en çok **%10** vergi alabilir. **%5** oranı yalnızca sınai, ticari veya bilimsel **teçhizatın** kullanım bedeli içindir; yazılım aboneliği bu gruba genellikle girmez. İndirimli orandan yararlanmak için Anthropic'in ABD mukimi olduğunu gösteren **mukimlik belgesine** (ABD'de genellikle IRS'in verdiği belge) ve Türkçe tercümesine ödemeden önce sahip olmanız gerekir; belge yoksa iç hukuktaki %20 uygulanır. Anthropic'in bu belgeyi müşterilere verdiğini doğrulayamadık.

**Not:** Stopaj ve KDV iki ayrı konudur. Stopaj yapılsa da yapılmasa da KDV için 2 No'lu beyan ayrıca değerlendirilir. Bu bölüm genel bilgidir; kendi durumunuz için **mali müşavirinizle doğrulayın**.

**Dijital Hizmet Vergisi (7194 sayılı Kanun) ile karıştırmayın:** o vergi hizmeti sunan şirketin vergisidir. Oranının 2026'da %5'e, 1 Ocak 2027'de %2,5'e inmesi sizin stopaj ya da KDV yükümlülüğünüzü değiştirmez.

## Anthropic Faturası (Invoice) Nasıl Görünür?

Anthropic her ödemeden sonra invoice'ı fatura e-postanıza gönderir; e-postanın konusu "Your receipt from Anthropic"tır. Geçmiş invoice'lar **Settings → Billing** sayfasının **Invoices** bölümünde, "View" ile açılır. Muhasebeye iletmeden önce şunlara bakın:

- Fatura edilen ad ve adres şirketinizin mi? Varsayılan olarak ikisi de ödeme yönteminden (karttan) gelir
- Vergi numaranız yazıyor mu?
- Vergi satırı var mı, KDV eklenmiş mi?
- Plan değişikliği ya da kullanım kredisi için ayrı bir belge kesilmiş mi? Kredi alımlarının makbuzu abonelik faturasından ayrıdır

**Kesilmiş invoice düzeltilmez ve yeniden kesilmez.** Bilgi değişikliği yalnız sonraki faturalara yansır. Bu yüzden şirket adını ve vergi numarasını ilk ödemeden önce girin.

Aboneliği iPhone ya da Android uygulamasından aldıysanız faturayı Anthropic değil Apple ya da Google keser. Şirket alımında web üzerinden abone olmak belge tarafını kolaylaştırır.

## Gider Olarak Muhasebeleştirme

Claude aboneliği şirketin operasyonel gideri olarak kayda alınır. Genel kabul gören uygulamalar:

- **Hesap kategorisi:** "Yazılım giderleri", "Bilgi teknolojisi giderleri" veya "Dijital hizmet giderleri"
- **Belgelendirme:** Anthropic invoice'ı + ödeme makbuzu (kredi kartı ekstresi veya transfer dekontu)
- **TL'ye çeviri:** KDV matrahında esas alınan kur, vergiyi doğuran olayın gerçekleştiği günün TCMB döviz alış kurudur (KDV Kanunu m.26); fatura daha önce kesildiyse fatura tarihine bakılır. Kartınızdan çekilen TL tutar bankanın kendi kuruyla oluşur ve farklı çıkar. Gider kaydında hangisinin kullanılacağını mali müşavirinizle netleştirin

## Fatura İsteme: Anthropic Hesap Ayarları

Fatura bilgileri ayrı bir formda değil, ödeme yönteminin içinde durur. **Settings → Billing** sayfasında ödeme yönteminin yanındaki **Update** düğmesine basın:

1. **Fatura adresi:** ödeme yönteminin adresidir ve vergi buna göre hesaplanır. Şirket kartı kullanıyorsanız kartın adresi şirket adresi olmalı
2. **Şirket ünvanı:** "Use a different name on invoices" kutusunu işaretleyin, ünvanı "Bill to" alanına yazın
3. **Tax ID / VAT:** alan, adresiniz uygunsa görünür. Çıkıyorsa vergi numaranızı girin; çıkmıyorsa Anthropic destek ekibine sorun

Faturada kart adresinden farklı, sabit bir adres istiyorsanız Anthropic destek ekibine yazmanız gerekir. ABD dışındaki müşterilerden bu adresi gösteren KDV mükellefiyet belgesi istenir. Satış ekibiyle yapılan Team ve Enterprise sözleşmelerinde adresi hesap yöneticiniz değiştirir.

## Bireysel Kullanım: Şahıs İse?

Eğer Claude aboneliği bir **gerçek kişi (şahıs)** olarak alındıysa ve şirketle ilişkilendirilmiyorsa:

- Şahıs kredi kartından ödenir
- KDV ve stopaj sorumluluğu değişir: gelir vergisi mükellefi serbest meslek erbabı için farklı kurallar geçerlidir
- Şirkete sonradan masraf olarak yansıtılması istenirse invoice ve dekont eksiksiz saklanmalı; bu kaydın şirket giderine nasıl işleneceğini mali müşavirinizle netleştirin

Bireysel kullanıcıların çoğu Claude aboneliğini kendi adlarına alıyor. Sonradan şirketleştirmek için yukarıdaki "Fatura İsteme" bölümünde anlatılan Billing bilgilerini güncelleyin; geçmiş dönem faturalarının nasıl işleneceğini mali müşavirinize sorun.

## Plan Maliyeti: Bütçe Tahmini

[Planlar](/wiki/temeller/planlar/) sayfası fiyat detayını verir. Tipik kurumsal senaryolarda yıllık bütçe:

| Plan | Aylık (USD) | Yıllık (USD) |
|---|---|---|
| Pro × 1 kişi | $20 (yıllık ödemede $17) | $240 (yıllık peşin ödemede $200) |
| Max (eski adı Max 5x) × 1 kişi | $100 (yalnız aylık) | $1.200 |
| Ultra (eski adı Max 20x) × 1 kişi | $200 (yalnız aylık) | $2.400 |
| Pro × 6 kişi | $120 (yıllık ödemede $102) | $1.440 (yıllık peşin ödemede $1.200) |
| Max × 6 kişi (12 ay boyunca Max'ta kalırsa) | $600 | $7.200 |
| Karma (1. ay Max, sonra Pro) × 6 kişi | ~$27/kişi/ay ortalama | ~$1.920 |
| Team Standard × 5 koltuk | $125 (yıllık ödemede $100) | $1.500 (yıllık ödemede $1.200) |
| Enterprise (koltuk başı $20/ay + kullanım API fiyatıyla) | Sabit değil, kullanıma göre değişir | Sabit değil |

Tablodaki rakamlar vergi hariçtir. Max ve Ultra yalnız aylık ödenir, yıllık indirim yoktur. Karma senaryo aylık Pro fiyatıyla hesaplanmıştır. İki kalemi bütçede ayrıca düşünün: Pro, Max, Ultra ve Team'de kota bitince açabileceğiniz **kullanım kredisi** (kullandıkça öde) ve Enterprise'ın kullanıma bağlı faturası. İkisi de önceden kesin tahmin edilemeyen değişken kalemdir; Team ve Enterprise'ta yönetici panelinden harcama tavanı koyabilirsiniz. Ayrıntı: [Kullanım Limitleri](/wiki/temeller/kullanim-limitleri/).

**Pratik öneri:** Claude'a yeni başlayanlara **ilk ay Max ($100/ay)** öneriyoruz (zorunlu değil, Pro ile başlamak da olur). Pro plan ($20/ay) limitine yeni kullanıcı hızlı çarpar ve "çalışmıyor" hissi yaratır. İkinci aydan itibaren gerçek kullanıma göre Pro'ya inilebilir. Detay [Planlar](/wiki/temeller/planlar/).

## Mali Müşavirinizle Konuşacaklarınız

Aboneliği başlatmadan önce mali müşavirinize sormanız gereken sorular:

1. *"Yurt dışı dijital hizmet alımı için 2 No'lu KDV Beyannamesi prosedürünü kurumumuzda nasıl uyguluyoruz?"*
2. *"Claude aboneliği için stopaj yapıyor muyuz? Yapıyorsak oran ve mukimlik belgesi gerekir mi, yapmıyorsak gerekçemizi nasıl belgeliyoruz?"*
3. *"Bu kalem hangi hesap koduna gidecek?"*
4. *"USD ödemenin TL'ye çeviri kuralı (TCMB alış mı, satış mı, ödeme tarihinde mi)?"*
5. *"Yıl sonu beyan ve revizede özel bir not düşmemiz gereken bir şey var mı?"*

[Finans departmanı](/wiki/departmanlar/finans/) sayfası finans birimi açısından geniş resmi verir.

## Şirket Politikası Tavsiyesi

Claude aboneliği başlattıysanız, ödeme ve muhasebe akışını [Şirket İçi Politika](/wiki/temeller/sirket-ici-politika/) belgenizin bir parçası yapın:

- Hangi çalışana hangi plan veriliyor?
- Faturalar nereden alınır, kime iletilir?
- Aylık ödeme onayı kimde?
- Plan değişikliği (Max'tan Pro'ya geçiş gibi) hangi prosedürle yapılır?

Küçük kararlar gibi görünür, ama yıl sonu denetiminde sorun çıkmasını önler.

Satın alma ve muhasebe tarafı düzene girdikten sonra bütçenin karşılığını almak, çalışanların aboneliği gerçekten kullanmasına bağlıdır. Koltukları dağıtıp bırakmak yerine [kurumsal yapay zeka eğitimi](/yapay-zeka-egitimi/) ile kullanımı baştan yönlendirmek, ilk aylardaki boşa giden lisansı azaltır.

## Yaygın İtiraz: "Yurt Dışına Para Çıkarmak Gibi mi?"

Hayır. Claude aboneliği **resmi bir hizmet alımıdır**, Anthropic invoice'ı ile belgelenir, KDV beyanı yapılır, gider olarak muhasebeleştirilir. Vergi açısından şüpheli bir akış değil.

Sadece kayıt disiplinini doğru tutmak gerekir. [Yaygın İtirazlar](/wiki/temeller/itirazlar/) sayfasında bu ve benzeri finans-muhasebe itirazlarına daha geniş cevaplar var.

## İlgili Sayfalar

- [Planlar](/wiki/temeller/planlar/): Hangi plan ne kadar
- [Takım ve Admin](/wiki/temeller/takim-ve-admin/): Team / Enterprise plan faturalandırma farkı
- [Yaygın İtirazlar](/wiki/temeller/itirazlar/): Finans direktörü itirazlarına detay
- [Şirket İçi Politika](/wiki/temeller/sirket-ici-politika/): Ödeme prosedürü
- [Finans Departmanı](/wiki/departmanlar/finans/): Finans birimi için Claude kullanımı
- [Gizlilik ve KVKK](/wiki/temeller/gizlilik-kvkk/): Veri tarafı (vergi tarafı değil)

