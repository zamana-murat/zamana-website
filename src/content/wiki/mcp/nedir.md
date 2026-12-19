---
title: "MCP Nedir?: Claude'u Şirket Araçlarınıza Bağlayan Standart"
seoTitle: "MCP (Model Context Protocol) Nedir? Claude İçin"
description: "MCP (Model Context Protocol) nedir? Claude'un şirket araçlarına bağlanma standardı, connector ve plugin farkı, iç sistemleri bağlama yolu sade dille."
tags:
  - mcp
  - plugins
  - connector
  - standart
lastUpdated: "2026-12-19"
---

**MCP (Model Context Protocol), Claude'un dış servislere bağlanmasını sağlayan açık bir standarttır.**

Basit çeviriyle: bir **MCP sunucusu**, Claude ile üçüncü taraf bir uygulama arasındaki köprüdür. Claude'un arayüzünde gördüğünüz **connector** (bağlayıcı) bu köprünün kendisidir: **connector, bir MCP sunucusudur.** Kurulup kimlik doğrulaması yapıldığında Claude o servis üzerinde sizin adınıza işlem yapabilir.

Böylece Claude yalnız sohbet etmekle kalmaz, şirketinizin kullandığı araçlarda okuma ve işlem yapabilir. Aradaki farkın günlük işte nasıl göründüğünü [MCP bölümünün girişindeki](/wiki/mcp/) örnekte bulabilirsiniz.

## MCP Mimarisi

Claude tek protokolle (MCP) konuşur, her servis kendi MCP sunucusu üzerinden bağlanır. Yeni bir araç eklemek yeni connector eklemek demektir, Claude'un kendisi değişmez.

![MCP mimarisi: istemci olarak Claude, ortada izin katmanlı MCP connector katmanı, sağda Google Drive, Microsoft 365, Slack, CRM ve özel MCP server ile şirket veritabanı; Logo ve Mikro için resmi connector yok](/images/wiki/mcp-mimari.svg)

## Üç Tür Bağlantı

"Connector" kelimesi gündelik dilde üç farklı şeyi karşılar. Üçü de MCP sunucusudur, farkları sunucunun nerede durduğu ve kimin hazırladığıdır:

| Tür | Nedir | Sunucu nerede | Kim kurar |
|---|---|---|---|
| **Dizin connector'ı** | Resmi dizinde hazır bekleyen bağlantı (Slack, Microsoft 365, Salesforce gibi) | Sağlayıcının internetteki sunucusu | Siz tıklarsınız. Team ve Enterprise'ta bazılarını önce yönetici açar |
| **Özel connector** | Dizinde olmayan bir sistem için, sunucunun internet adresini (URL) verip eklediğiniz bağlantı | İnternetten erişilebilen bir sunucu | Bireysel planlarda kullanıcı. Team ve Enterprise'ta yalnız kuruluş sahibi (Owner) ekler, üyeler kendi hesaplarıyla bağlanır |
| **Masaüstü uzantısı** | Claude Desktop'a tek tıkla kurulan paket (`.mcpb`, eski adıyla `.dxt`) | Sizin bilgisayarınızda | Kullanıcı kurar. Team ve Enterprise'ta yönetici onaylı liste zorunlu kılabilir |

Dizindeki bağlantılar Anthropic incelemesinden geçer, özel connector geçmez. Dizinde olmayan bir sunucu için Claude güvenlik uyarısı verir. Ama "incelemeden geçti" demek sizin verinizin güvende olduğunu garanti etmez; hangi veriyi açacağınıza yine siz karar verirsiniz ([MCP Güvenliği](/wiki/mcp/guvenlik/)).

Dizin connector'ını eklemek için Claude'da **Customize > Connectors** bölümünü açın, listeden servisi seçip **Connect** deyin ve o servisin giriş ekranında kendi hesabınızla onay verin. Özel connector Free dahil tüm planlarda vardır (Free'de en çok 1 tane). Ürün çerçevesi için [Claude Connectors](/claude/connectors/) sayfasına, adım adım kurulum için [Kurulum Rehberi](/wiki/mcp/kurulum-rehberi/) sayfasına bakın.

## Plugin ve Connector: İlişkisi Ne?

İki terim sık birbirine karışır:

- **Connector** = Claude ile tek bir servis arasındaki bağlantı (örn. Slack, Google Drive)
- **Plugin** = İlgili [skill](/wiki/sozluk/#skill)'leri, connector'ları ve subagent'ları tek kurulumda bir araya getiren paket

**Örnek:** Sales plugin kurduğunuzda şunlar birlikte gelir:

- call-prep skill
- account-research skill
- draft-outreach skill
- CRM connector (mevcutsa)

Tek tıkla hepsi kurulur, ayrı ayrı uğraşmazsınız.

**Aynı isim, farklı şey:** Google Workspace için hem dizinde Docs, Sheets, Slides ve Gmail connector'ları hem de ayrı bir [Claude for Google Workspace](/claude/google-workspace/) eklentisi vardır. Connector'lar Claude'un sohbetinden Google dosyalarınıza ulaşmasını sağlar; eklenti ise Google Docs, Sheets ve Slides'ın içinde yan panel olarak açılır ve açık dosya üzerinde çalışır. İkisi ayrı kurulur, birbirinin yerine geçmez. Plugin'lerin ürün tanıtımı için [Claude Plugins](/claude/plugins/) sayfasına bakın.

## Connector'lar Nereden Çağrılır?

**Uzak connector'lar (dizin ve özel), Claude'un kendi bulut altyapısından çağrılır, sizin bilgisayarınızdan ya da ofis ağınızdan değil.** Bu ayrıntı BT ekibinizin ve sizin kararınızı değiştirir.

- **Standart iş araçları** (Slack, Google Workspace, Microsoft 365, Notion, Salesforce, HubSpot gibi herkese açık servisler) için ek bir ağ ayarı gerekmez, kimlik doğrulaması yeterlidir. Team ve Enterprise'ta bazılarını önce yönetici açar.
- **Şirket içi özel sistemler** (yalnız ofis ağında duran ERP, iç CRM) sohbet ve Cowork içinde ancak iki yolla bağlanır:
  1. Sistemin MCP sunucusu internetten erişilebilir hale getirilir (güvenlik duvarında Anthropic'in yayımladığı adres aralığına izin verilir), ya da
  2. Sunucu, kullanıcının bilgisayarında çalışan bir **masaüstü uzantısı** olur.
- Yalnızca iç ağdaki ya da VPN arkasındaki bir sunucuya, doğrudan uzak connector olarak ulaşılamaz. Ağ içindeki özel MCP sunucusuna tünelle bağlanma yolu (MCP tunnels) Enterprise'ta genel kullanımdadır; ayrıntı aşağıdaki "MCP'de Yeni" bölümünde.

> **BT ekibi / Geliştiriciler için.** Anthropic'in giden (outbound) IPv4 aralığı `160.79.104.0/21`'dir; bu aralık güvenlik duvarında izin listesine alınır, eski `34.162.x.x` adresleri kaldırılır. Güncel aralık için Anthropic'in IP adresleri sayfasına bakın. Yerel (Desktop) MCP sunucusu bu kuralın dışındadır, çünkü kullanıcının bilgisayarında çalışır. Özel connector'ın sunucusu herkese açık internetten erişilebilir olmalıdır.

Kendi sisteminizi bağlamak istiyorsanız karar akışı [Şirket Sistemini Claude'a Bağlamak](/wiki/mcp/sirket-sistemini-baglamak/) sayfasında.

Resmi dizinde 1.000'den fazla connector bulunur; [Claude Marketplace](/haberler/2026-09-23-claude-marketplace/) ise connector'ları ve eklentileri tek yerde toplar. Kurumsal değerlendirme için [Claude Marketplace (Kurumsal)](/kurumsal/marketplace/) sayfası var.

API'si olmayan dahili programlar için [Computer Use](/wiki/yetenekler/computer-use/) bir alternatif olabilir. Pro, Max ve Ultra planlarında, masaüstü uygulamasında (Cowork ve Claude Code içinde) çalışır ve beta aşamasındadır; Team ve Enterprise'ta yalnız Claude Code içinde, kademeli olarak açılıyor.

## MCP Açık Bir Standart: Ne Demek?

MCP açık bir standart (open standard) olduğu için:

- Anthropic'e özel değildir: başka AI sistemleri de MCP kullanabilir. Anthropic MCP'yi Aralık 2025'te, Agent Skills standardını da 22 Ekim 2026'da Linux Foundation bünyesindeki Agentic AI Foundation'a (AAIF) devretti; iki standardın yönetimi artık tek bir şirkette değil
- Özelleştirilebilir: şirketler kendi MCP sunucularını yazabilir
- Uzun ömürlüdür: protokol standart kaldığı sürece bir connector'un çalışmaya devam etmesi beklenir (bakımı yine sağlayıcıya bağlıdır)
- **Yetkilendirme için ortak yol var**: MCP spesifikasyonu, HTTP üzerinden çalışan sunucular için OAuth 2.1 taslağına dayanan bir yetkilendirme tarif eder. Yetkilendirme isteğe bağlıdır, her sunucu uygulamak zorunda değildir; güvenlik bu yüzden sunucuya göre değişir

Yani Claude'u seçen şirket kendini Anthropic'e kilitlemiş olmaz. Claude için hazırlattığınız bir MCP sunucusu, MCP'yi destekleyen başka sistemlerde de kullanılabilir.

## Plugin Nasıl Kurulur?

1. Claude'da (Cowork dahil) sol paneldeki **"Customize"** (Özelleştir) bölümüne girin
2. Plugin kataloğunu gözden geçirin
3. İstediğiniz plugin'in üzerinde **"Install"** (Kur) deyin
4. İçindeki connector'ların giriş gerektirenleri varsa tek seferlik kimlik doğrulaması yapın (OAuth)
5. Plugin skill'leri hemen oturumlarınızda `/` ile erişilebilir

İç şirket araçlarınız varsa **özel plugin** yükleyebilirsiniz, manuel yükleme bu amaç içindir.

## Team ve Enterprise: Özel Plugin Marketplace

Team ve Enterprise planlarında kuruluş sahibi, çalışanların kuracağı plugin'leri kendi kataloğunda toplayabilir:

- Şirkete özgü plugin'lerle zenginleştirilmiş, yönetici kontrollü katalog (plugin dosyalarını elle yükleyerek ya da özel bir GitHub deposundan senkronla; GitLab senkronu beta)
- Çalışanlar **şirket kataloğundan** kurar
- Bazı plugin'ler otomatik kurulabilir ya da zorunlu tutulabilir
- Enterprise'ta ek olarak departman gruplarına göre farklı kurallar tanımlanabilir (örn. Hukuk'ta isteğe bağlı, Mühendislik'te otomatik)

Cowork ve Skills'in kuruluşta açık olması gerekir. Bu, büyük şirketler için KVKK açısından denetlenebilir bir dağıtım modeli kurmayı kolaylaştırır; ama tek başına KVKK uyumu sağlamaz.

## MCP'de Yeni: Skills, Tasks, Elicitation ve Tunnels

MCP sunucuları araçların yanında **skill** de taşıyabilir (Skills over MCP, public beta; Pro, Max ve Ultra'da varsayılan açık, Team'de yönetici açınca). Uzun süren işler için **Tasks** ve Claude'un işin ortasında size soru sorabilmesi için **Elicitation** genel kullanımda (Pro, Max, Ultra; Team ve Enterprise'ta kademeli). Özel ağdaki sunuculara giden **MCP tunnels** 16 Aralık 2026'da Enterprise'ta genel kullanıma açıldı.

> **Geliştiriciler için:** Tasks, aracın hemen yanıt vermek yerine bir görev kimliği döndürüp sonucu sonra bildirmesini sağlar; Elicitation, sunucunun kullanıcıdan yapılandırılmış girdi istemesine izin verir. MCP tunnels, kurum ağından tek bir giden bağlantı kuran hafif bir ağ geçidiyle çalışır; gelen güvenlik duvarı kuralı ya da genel uç nokta gerekmez.

## Pratik Yaklaşım

Her çalışan için 1-2 connector belirleyip önce onları kurun. Hangi rolün hangisine ihtiyaç duyduğunu [Bağlantı Listesi](/wiki/mcp/baglanti-listesi/) sayfasında bulabilirsiniz.

Dizin connector'ının kurulumu tipik olarak birkaç dakika sürer (OAuth girişi ve izin ekranları); bu süre bir tahmindir, Team ve Enterprise'ta yöneticinin connector'ı önce açması gerekebilir. Özel bir sistem söz konusuysa süre sistemin hazır olup olmamasına bağlıdır.

## Güvenlik ve İzinler

- Her connector ayrı izin ister. Slack'e izin verdiniz diye Drive'a erişim kazanılmaz.
- Dizin ve özel connector'ların çoğu giriş için OAuth kullanır: şifrenizi Claude görmez. Bazı özel sunucular bunun yerine sabit bir anahtar kullanabilir ya da girişsiz çalışabilir.
- **Araç onayını Claude uygulaması yönetir**, sunucu değil. Claude bir aracı ilk kullanacağında sohbette sorar: "Allow once" (bir kez), "Always allow" (hep izin ver) ya da "Deny" (reddet).
- Team ve Enterprise'ta kuruluş sahibi, araç kategorileri için **Always allow / Needs approval / Blocked** kuralı koyabilir (örneğin e-postayı okusun ama göndermesin). Kullanıcı bu kuralı değiştiremez.
- İstediğiniz zaman bir connector'u devre dışı bırakabilirsiniz.
- Claude'a "izin ver" demek, kaynak sistemde sahip olmadığınız yetkiyi size vermez; kısıtlar yalnız daraltır.

Ayrıntı için [MCP Güvenliği](/wiki/mcp/guvenlik/) ve [Gizlilik ve KVKK](/wiki/temeller/gizlilik-kvkk/) sayfalarına bakın.

## İlgili Sayfalar

- [Şirket Sistemini Claude'a Bağlamak](/wiki/mcp/sirket-sistemini-baglamak/): ERP, CRM ve iç araçlar için karar akışı
- [MCP Bağlantı Listesi](/wiki/mcp/baglanti-listesi/): Mevcut connector'ların rol bazlı listesi
- [Skills](/wiki/yetenekler/skills/): Plugin'lerin içinde gelen uzmanlık paketleri
- [Cowork Modu](/wiki/araclar/cowork-modu/): Connector'ların yaşadığı ortam
- [Claude Marketplace haberi](/haberler/2026-09-23-claude-marketplace/): Connector ve eklenti pazar yeri
- [Gizlilik ve KVKK](/wiki/temeller/gizlilik-kvkk/): Connector güvenlik mimarisi
