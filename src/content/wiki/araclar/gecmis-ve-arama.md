---
title: Sohbet Geçmişi, Arama ve Dışa Aktarma
seoTitle: "Claude Sohbet Geçmişi: Arama, Silme ve Dışa Aktarma"
description: "Claude'da sohbet geçmişi nasıl aranır, silinir, dışa aktarılır? Projects ile düzen, hafıza, Team'e geçişte neler taşınır, günlük disiplin."
tags:
  - araclar
  - gecmis
  - arama
  - export
lastUpdated: "2026-12-19"
---

Claude'u haftalarca kullanan birinin sohbet geçmişi çabucak bir bilgi arşivine dönüşür. Düzenlemezseniz değerli üretimleri bulamaz hale gelirsiniz.

## Sohbet Geçmişi Nasıl Saklanır?

Claude'da yaptığınız her sohbet otomatik olarak hesabınıza bağlı kalır. Sol panelde tarihe göre sıralı görürsünüz. Bir sohbete tıklayınca tam metniyle açılır, oradan devam edebilirsiniz.

Saklama yeri: Anthropic'in sunucularında, hesabınızla ilişkili olarak. KVKK boyutu için [Gizlilik ve KVKK](/wiki/temeller/gizlilik-kvkk/) sayfasına bakın.

Saklama süresi: Hesabınızda görünen geçmiş siz silmedikçe kalır. Anthropic tarafındaki saklama ise plana göre değişir. Bireysel hesaplarda (Free, Pro, Max ve Ultra) "Help improve Claude" ayarına bağlıdır: Anthropic'in duyurusuna göre modelin eğitimine izin verirseniz 5 yıl, vermezseniz 30 gün. Ayarın varsayılan durumu birincil kaynakta net yazmıyor, bu yüzden Privacy Settings'ten kendiniz kontrol edin. Team ve Enterprise'ta girdi ve çıktılar varsayılan olarak eğitimde kullanılmaz; yöneticinin tanımladığı saklama politikası geçerli olabilir.

## Arama Yapma

claude.ai'de sohbet listesinde arama yaparsınız (yeri arayüz sürümüne göre değişir, genelde sol kenar çubuğundadır). Arama sohbet başlıklarınızda ve içeriklerinde çalışır.

Arama özellikleri:

- Anahtar kelime (Türkçe ve İngilizce)
- [Projects](/wiki/araclar/projects/) içinde sınırlama (proje seçtiğinizde sadece o proje sohbetlerinde arama)
- Bulutta çalışan Cowork görevleri yalnız başlıkla aranır; yerel Cowork oturumlarında tam metin arama vardır

Pratik tavsiyeler:

- Sohbete açıklayıcı isim verin. Claude varsayılan başlık verir ama elle yeniden adlandırabilirsiniz; "İK politika revizyonu, Mart 2026" gibi bir isim sonradan aramayı çok kolaylaştırır.
- İlk mesajda anahtar kelime bırakın. Başlangıçta "konu: ihracat sözleşme şablonu" gibi bir cümle yazarsanız sohbeti sonradan bulmak kolaylaşır.
- Tarih içeren projelerde "2026-Q2" gibi etiketleri konuşmanın bir yerine yazın.

## Klasörleme: Projects ile

Claude'da geleneksel klasör sistemi yok; sohbetleri [Projects](/wiki/araclar/projects/) ile düzenlersiniz. Bir proje açarsınız (örn. "Ege Tekstil Müşterisi"), o projeyle ilgili tüm sohbetleri o projenin içinde tutarsınız.

Projects şunları sağlar:

- Proje içi sohbetler ayrı arşivde
- Projeye özel talimatlar (proje talimatları)
- Projeye yüklediğiniz dosyalar tüm sohbetlerde erişilebilir
- Arama proje bazlı daraltılabilir

Ayrıntı için [Projects](/wiki/araclar/projects/) sayfasına bakın.

## Library ve Explore

Library (14 Aralık 2026, Free, Pro, Max ve Ultra; web ve masaüstü) sohbetlerinizi ve artifact'lerinizi tek yerde listeler; eski bir tablo ya da belgeyi sohbetlerin arasında aramak zorunda kalmazsınız. Pro, Max ve Ultra'da sohbetleri özel bir projeye taşımak da mümkün (beta). Team ve Enterprise'ta Explore (beta), iş arkadaşlarınızın paylaştığı artifact'leri bulabileceğiniz sayfadır. Artifact'ler için bkz. [Artifacts](/wiki/yetenekler/artifacts/).

## Silme

Bir sohbeti silmek isterseniz: sohbetin yan menüsündeki Delete seçeneğini kullanın. Geçmişinizden anında kalkar, geri dönüş yok; Anthropic'in sistemlerinden 30 gün içinde temizlenir.

Toplu silme: Web'de sol kenar çubuğundaki sohbet listesinde ("Chats and tasks") bir sohbetin "⋮" menüsünden Select deyin, silinecekleri işaretleyin ya da "Select all" seçin, sonra Delete. Android'de listedeki işaret simgesiyle çoklu seçim var; iOS'ta sohbetler tek tek silinir. Tek tuşla "tüm sohbetleri sil" seçeneği yok; hesaptaki her şeyi silmenin yolu hesabı kalıcı olarak silmektir (öncesinde dışa aktarın).

Hafıza ayrı silinir. Bir sohbeti silmek, o sohbetten oluşan hafıza kayıtlarını silmez; onları Settings → Memory'den ayrıca kaldırın ([Memory](/wiki/yetenekler/memory/)).

Neyi saklayıp neyi sileceğiniz:

- Hassas içerik (kişisel veri, müşteri sırrı): iş biter bitmez silin ya da baştan geçici sohbette yapın (aşağıda)
- Değerli üretim (kaliteli prompt, faydalı çıktı): silmeyin, [Projects](/wiki/araclar/projects/)'e taşıyın

### Geçici sohbet: geçmişe hiç girmesin

Free dahil tüm planlarda geçici sohbet (Incognito chat) vardır: yeni sohbette sağ üstteki hayalet simgesiyle açılır. Konuşma sohbet geçmişine ve hafızaya kaydedilmez, aramada çıkmaz, eğitimde kullanılmaz. "Hiç saklanmaz" demek doğru değildir: Anthropic tarafında 30 gün tutulur (Enterprise'ta kuruluş süresi daha uzun olabilir), Team ve Enterprise'ta kuruluş sahibinin veri dışa aktarımına girer. Dosya oluşturma ve kod çalıştırma yoktur, proje içinde açılamaz. Ayrıntı: [Memory](/wiki/yetenekler/memory/).

[Şirket İçi Politika](/wiki/temeller/sirket-ici-politika/) sayfasında saklama politikası şablonu var.

## Dışa Aktarma (Export)

Claude verilerinizin tamamını indirmenize izin verir. Hukuki tarafta, kişisel verilerinize ilişkin bilgi talep hakkı KVKK m.11 kapsamındadır; ayrıntı için [Gizlilik ve KVKK](/wiki/temeller/gizlilik-kvkk/).

Nasıl yapılır:

1. Settings → Privacy menüsüne girin
2. "Export your data" seçeneğini bulun
3. Talep edin; birkaç dakika ile birkaç saat arasında e-posta ile indirme linki gelir
4. Dosya genelde JSON formatındadır ve sohbet metinleriyle meta verileri içerir

Pratik kullanımlar:

- Yıllık arşiv yedeği
- Şirketten ayrılırken (eğer sohbetler kişisel hesaptaysa) kişisel arşiv
- Şirkete sözleşme/denetim için sunulacak bir veri raporu

### Hafızayı içe ve dışa aktarma

Sohbet geçmişinden ayrı olarak Claude'un hafızası da vardır. Hafıza içe ve dışa aktarma 2 Mart 2026'dan beri Free dahil tüm planlarda sunuluyor; ayar Settings → Memory altında ("Generate memory from chats"). Başka bir yapay zekâ aracındaki tercihlerinizi Claude'a taşımak ya da Claude'daki hafızanızı yedeklemek için bu yolu kullanın. Team ve Enterprise'ta hafıza yönetici kontrolündedir. Hafızanın işleyişi için [Memory](/wiki/yetenekler/memory/).

## Sık Sorulan Sorular

Claude geçmiş sohbetlerimi arayıp kullanabilir mi? Evet, Claude'un sohbet arama özelliği geçmiş konuşmalarınıza başvurup önceki bağlamdan yararlanabilir; Anthropic bunu hafıza özelliğiyle birlikte anlatıyor. Kapsamı planınıza ve ayarlarınıza göre değişebilir, kendi hesabınızda "geçen ay X için ne konuşmuştuk?" diye sorup deneyin. Bu, yukarıdaki arama kutusundan ayrıdır: arama kutusunda siz ararsınız, sohbet aramada Claude arar.

Kişisel hesabımı Team'e geçirirsem sohbetlerim taşınır mı? Hesabı yerinde yükseltirseniz sohbetler, artifact'ler, projeler (Cowork dahil), dosyalar, hafıza (kuruluş kapatmadıysa) ve tercihler taşınır. Taşınmayanlar: özel [skill](/wiki/sozluk/#skill)'ler, uygulama yetkilendirmeleri, özel [connector](/wiki/sozluk/#connector)'lar, yayınlanmış artifact'ler, halka açık paylaşım linkleri ve yerel Cowork/Claude Code oturumları. "Kişisel hesabımı ayrı tut" seçeneğini seçerseniz eski sohbetler kişisel hesapta kalır. Ekip tarafı için [Takım ve Admin](/wiki/temeller/takim-ve-admin/).

## Paylaşım

Bir sohbete Share butonuyla public link üretebilirsiniz. Linke ulaşan herkes konuşmayı okur (ama devam ettiremez, kendi hesabına kopyalar).

Risk: Paylaşmadan önce sohbette müşteri verisi, fiyat bilgisi ya da hassas iç tartışma olmadığından emin olun. Bir kez link oluşturulduktan sonra Anthropic dışında biri o linki kaydetmiş olabilir.

İyi kullanım: eğitim örneği, basın için demo, kamuya açık bir analiz paylaşımı.

## Günlük Disiplin

İki haftada bir 5 dakika ayırın:

1. Son iki haftanın sohbet listesini gözden geçirin
2. Değerli olanları [Projects](/wiki/araclar/projects/) altına taşıyın ya da iyi bir başlıkla yeniden adlandırın
3. Bir daha bakmayacaklarınızı silin
4. Hassas veri içerenleri mutlaka silin

Böylece arama sonuçlarınız temiz kalır ve hassas veri birikmez.

## Birden Çok Cihazda Senkron

Claude geçmişiniz hesaba bağlıdır. Web, [Claude Desktop](/wiki/araclar/claude-desktop/) veya [Claude Mobil](/wiki/araclar/claude-mobil/), hepsinde aynı sohbet listesini görürsünüz ve liste anında senkronize olur. Bir cihazda silseniz diğerinden de gider.

## İlgili Sayfalar

- [Projects](/wiki/araclar/projects/): Sohbetleri organize etmenin doğru yolu
- [Claude Chat](/wiki/araclar/claude-chat/): Geçmiş bu arayüzde tutulur
- [Gizlilik ve KVKK](/wiki/temeller/gizlilik-kvkk/): Veri saklama hakları
- [Şirket İçi Politika](/wiki/temeller/sirket-ici-politika/): Saklama politikası şablonu
- [Talimat ve Hafıza Yerleri](/wiki/claude-md/memory-yonetimi/): Geçmişten ayrı, kalıcı bellek
- [Memory](/wiki/yetenekler/memory/): Hafıza 25 Ağustos 2026'dan beri sohbet ve Cowork arasında ortak (Free, Pro, Max ve Ultra'da varsayılan açık; Team ve Enterprise'ta varsayılan kapalı)

