/**
 * Build-time OG image generator for Zamana.
 * Generates 1200x630 PNG images per page using satori + resvg.
 *
 * Output: Website/public/og/<slug>.png
 *
 * Run: node scripts/generate-og.mjs
 * Triggered automatically as `prebuild` script.
 */

import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const OUT_DIR = join(ROOT, 'public', 'og');
const FONTS_DIR = join(__dirname, 'fonts');

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

const fontRegular = readFileSync(join(FONTS_DIR, 'PlusJakartaSans-Regular.ttf'));
const fontSemiBold = readFileSync(join(FONTS_DIR, 'PlusJakartaSans-SemiBold.ttf'));
const fontBold = readFileSync(join(FONTS_DIR, 'PlusJakartaSans-Bold.ttf'));
const fontExtraBold = readFileSync(join(FONTS_DIR, 'PlusJakartaSans-ExtraBold.ttf'));

const logoBuffer = readFileSync(join(__dirname, 'assets', 'zamana-logo-horizontal.png'));
const logoDataUrl = `data:image/png;base64,${logoBuffer.toString('base64')}`;

// Brand colors (matching global.css)
const NAVY = '#0f2855';
const NAVY_DEEP = '#071a3e';
const GOLD = '#c9a84c';
const GOLD_LIGHT = '#e4c97a';
const WHITE = '#ffffff';
const TEXT_LIGHT_MUTED = 'rgba(255, 255, 255, 0.72)';

// Pages to generate OG images for.
// Each entry: { slug, eyebrow, title, subtitle? }
// `slug` becomes the output filename (default → 'default').
const pages = [
  {
    slug: 'default',
    eyebrow: 'Kurumsal Claude Eğitimi · Türkiye',
    title: "Türkiye'nin Kurumsal Claude Eğitim Platformu",
    subtitle: 'Yönetici AI Hazırlık · Bireysel · Kurumsal',
  },
  {
    slug: 'index',
    eyebrow: 'Kurumsal Claude Eğitimi · Türkiye',
    title: 'Claude eğitimiyle şirketinizi 3 ayda dönüştürün.',
  },
  {
    slug: 'claude-egitimi',
    eyebrow: 'Claude Eğitimi ve Kursu',
    title: 'İş için, Türkçe, kendi işinizle.',
    subtitle: 'Bireysel · Firma Dönüşümü · Kurumsal · Yönetici · Uzman programlar',
  },
  {
    slug: 'hazirlik-degerlendirmesi',
    eyebrow: 'Hazırlık Değerlendirmesi',
    title: 'Ekibiniz Claude\'a hazır mı?',
    subtitle: '10 soru · 3 dakika · Cevaplar saklanmaz',
  },
  {
    slug: 'programlar',
    eyebrow: 'Eğitim',
    title: 'Dört ana yol, yedi uzman program.',
    subtitle: 'Bireysel · Firma Dönüşümü · Kurumsal · Yönetici · Uzman programlar',
  },
  {
    slug: 'programlar-bireysel',
    eyebrow: 'Bireysel Program',
    title: '3 hafta. Birebir. Kendi işinizle.',
    subtitle: '40.000 TL + KDV · 6 saat eğitim · 3 ay destek',
  },
  {
    slug: 'programlar-firma-donusumu',
    eyebrow: 'Firma Dönüşümü Programı',
    title: '3 haftada firmanızın işini Claude ile kurun.',
    subtitle: '50.000 TL + KDV · 2 kişi · 3 ay destek',
  },
  {
    slug: 'programlar-muhasebe-burolari',
    eyebrow: 'Muhasebe Büroları için Claude',
    title: 'Kontrol listesi Claude\'dan. İmza sizden.',
    subtitle: '50.000 TL + KDV · 2 kişi · 3 ay destek',
  },
  {
    slug: 'programlar-kurumsal',
    eyebrow: 'Kurumsal Program',
    title: '6 çalışan. 3 ay. Şirket içi dönüşüm.',
    subtitle: '100.000 TL + KDV / ay · Min. 3 ay · 36 saat eğitim',
  },
  {
    slug: 'programlar-ceo-brifing',
    eyebrow: 'Yönetici AI Hazırlık',
    title: '3 saat. AI\'ı anlamak. Karar vermek.',
    subtitle: '15.000 TL + KDV · Hafta sonu · Sizin seçtiğiniz adreste',
  },
  {
    slug: 'programlar-ai-sampiyonu',
    eyebrow: 'AI Şampiyonu ve Eğitmen Programı',
    title: "Claude'u kurumunuzda siz öğretin.",
    subtitle: '80.000 TL + KDV · Eğitmen yolu 45.000 TL + KDV',
  },
  {
    slug: 'programlar-ihracatcilar',
    eyebrow: 'İhracatçılar için Claude',
    title: 'Teklif, yazışma, pazar araştırması. Daha hızlı.',
    subtitle: '45.000 TL + KDV · Ekip seçeneği · 3 ay destek',
  },
  {
    slug: 'programlar-hukuk-burolari',
    eyebrow: 'Hukuk Büroları için Claude',
    title: 'Avukatın yerine değil, avukatın yanında.',
    subtitle: '45.000 TL + KDV · Büro paketi · 3 ay destek',
  },
  {
    slug: 'programlar-kamu-kurumlari',
    eyebrow: 'Kamu Kurumları için Güvenli Kullanım',
    title: 'Yapay zekayı kurumda güvenle kullanmak.',
    subtitle: '45.000 TL + KDV · Yarım gün seminer · 30 kişiye kadar',
  },
  {
    slug: 'programlar-akademisyenler',
    eyebrow: 'Akademisyenler için Araştırma ve Yazım',
    title: 'Daha hızlı araştırma, doğrulanmış kaynak.',
    subtitle: '30.000 TL + KDV · Araştırma grubu seçeneği',
  },
  {
    slug: 'programlar-yeni-mezun',
    eyebrow: 'Yeni Mezun ve Kariyer Programı',
    title: 'İş hayatına Claude ile hazır başlayın.',
    subtitle: '7.500 TL + KDV · 4 hafta · Çevrim içi kohort',
  },
  {
    slug: 'programlar-karsilastirma',
    eyebrow: 'Yapay Zeka Eğitimi Fiyatları',
    title: 'Hangi program size uygun?',
    subtitle: 'Fiyatlar, süreler ve seçerken sorulacak 7 soru',
  },
  {
    slug: 'hakkinda',
    eyebrow: 'Hakkında',
    title: 'Murat Özsaygılı ve Zamana',
    subtitle: '25+ yıl teknoloji ve iş danışmanlığı',
  },
  {
    slug: 'iletisim',
    eyebrow: 'İletişim',
    title: '15 dakikalık keşif görüşmesi',
    subtitle: 'Önce dinlemek istiyoruz',
  },
  {
    slug: 'sss',
    eyebrow: 'Sık Sorulan Sorular',
    title: 'Karar vermeden önce sorulan sorular',
  },
  {
    slug: 'gizlilik',
    eyebrow: 'Yasal',
    title: 'Gizlilik ve KVKK Aydınlatma Metni',
  },
  {
    slug: 'cerezler',
    eyebrow: 'Yasal',
    title: 'Çerez Politikası',
  },
  {
    slug: 'yapay-zeka-egitimi',
    eyebrow: 'Yapay Zeka Eğitimi',
    title: 'Kurumsal Ekipler İçin Yapay Zeka Eğitimi',
    subtitle: 'İş odaklı · Türkçe · Claude odaklı',
  },
  {
    slug: 'claude-ucretsiz',
    eyebrow: 'Claude Ücretsiz Kullanım',
    title: "Claude'u ücretsiz kullanmak: adım adım rehber",
    subtitle: 'Free planda neler var · Limiti uzatmanın yolları',
  },
  {
    slug: 'claude-indir',
    eyebrow: 'Claude İndir',
    title: 'Windows, Mac, iOS ve Android',
    subtitle: 'Yalnız resmi kaynaklar · Kurulum adımları',
  },
  {
    slug: 'claude-masaustu',
    eyebrow: 'Claude Masaüstü',
    title: 'Claude masaüstü uygulaması: ne yapar, kime yarar?',
    subtitle: 'Sohbet · Cowork · Connector · Plan farkları',
  },
  {
    slug: 'claude-status',
    eyebrow: 'Claude Status',
    title: 'Claude sunucu durumu, canlı ve Türkçe',
    subtitle: '60 saniyede bir yenilenir · 90 günlük erişilebilirlik',
  },
  {
    slug: 'claude-coktu-mu',
    eyebrow: 'Claude Çöktü mü?',
    title: 'Claude çalışmıyorsa: canlı kontrol ve çözüm',
    subtitle: 'Sorun Claude’da mı, sizde mi? · Adım adım çözüm',
  },
];

// ── Wiki pages: discover from src/content/wiki/, derive eyebrow from section,
// title from frontmatter. Output filename: wiki-<slug-with-dashes>.png ────────
const WIKI_DIR = join(ROOT, 'src', 'content', 'wiki');
const SECTION_LABELS = {
  '': 'Wiki',
  'temeller': 'Temeller',
  'araclar': 'Araçlar',
  'claude-md': 'CLAUDE.md',
  'prompting': 'Prompting',
  'yetenekler': 'Yetenekler',
  'mcp': 'MCP ve Eklentiler',
  'departmanlar': 'Departmanlar',
  'gorevler': 'Görev Rehberleri',
  'sozluk': 'Sözlük',
};

function walkMdx(dir, files = []) {
  if (!existsSync(dir)) return files;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walkMdx(full, files);
    else if (entry.endsWith('.mdx') || entry.endsWith('.md')) files.push(full);
  }
  return files;
}

function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const out = {};
  for (const line of m[1].split('\n')) {
    const km = line.match(/^([a-zA-Z_][\w-]*)\s*:\s*(.*)$/);
    if (km) {
      let v = km[2].trim();
      // Strip surrounding quotes
      v = v.replace(/^["'](.*)["']$/, '$1');
      out[km[1]] = v;
    }
  }
  return out;
}

const wikiFiles = walkMdx(WIKI_DIR);
for (const file of wikiFiles) {
  const rel = relative(WIKI_DIR, file).replace(/\\/g, '/').replace(/\.mdx?$/, '');
  // rel: 'index' | 'sozluk' | 'temeller/index' | 'temeller/claude-nedir'
  let urlSlug;
  if (rel === 'index') urlSlug = '';
  else urlSlug = rel.replace(/\/index$/, '');

  const fm = parseFrontmatter(readFileSync(file, 'utf8'));
  const title = fm.title || urlSlug;

  // Eyebrow: section label, or 'Wiki' for the homepage
  const sectionKey = urlSlug.split('/')[0] || '';
  const eyebrow = SECTION_LABELS[sectionKey] || 'Wiki';

  pages.push({
    slug: urlSlug ? `wiki-${urlSlug.replace(/\//g, '-')}` : 'wiki-index',
    eyebrow,
    title: title.length > 90 ? title.slice(0, 87) + '…' : title,
  });
}

/**
 * Build the satori JSX-like tree for a single OG image.
 */
// Satori uppercases without a locale (i -> I). Program eyebrows are Turkish, so uppercase them here (i -> İ).
const isTurkishEyebrow = (slug) => slug.startsWith('programlar') || slug === 'claude-egitimi';

function template({ slug, eyebrow, title, subtitle }) {
  return {
    type: 'div',
    props: {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
        background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY_DEEP} 100%)`,
        color: WHITE,
        fontFamily: 'Plus Jakarta Sans',
        position: 'relative',
      },
      children: [
        // Top: brand logo (white card, matching Footer pattern)
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              background: WHITE,
              padding: '14px 20px',
              borderRadius: '12px',
              alignSelf: 'flex-start',
            },
            children: [
              {
                type: 'img',
                props: {
                  src: logoDataUrl,
                  width: 220,
                  height: 73,
                  style: { display: 'block' },
                },
              },
            ],
          },
        },
        // Center: eyebrow + title + subtitle
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              maxWidth: '1056px',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: '20px',
                    fontWeight: 700,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: GOLD_LIGHT,
                  },
                  children: isTurkishEyebrow(slug) ? eyebrow.toLocaleUpperCase('tr-TR') : eyebrow,
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: title.length > 50 ? '60px' : '72px',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1,
                    color: WHITE,
                  },
                  children: title,
                },
              },
              ...(subtitle
                ? [
                    {
                      type: 'div',
                      props: {
                        style: {
                          fontSize: '26px',
                          fontWeight: 500,
                          color: TEXT_LIGHT_MUTED,
                          marginTop: '8px',
                        },
                        children: subtitle,
                      },
                    },
                  ]
                : []),
            ],
          },
        },
        // Bottom: domain
        {
          type: 'div',
          props: {
            style: {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: `1px solid rgba(255, 255, 255, 0.12)`,
              paddingTop: '24px',
            },
            children: [
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: '22px',
                    fontWeight: 600,
                    color: GOLD_LIGHT,
                    letterSpacing: '0.02em',
                  },
                  children: 'zamana.com.tr',
                },
              },
              {
                type: 'div',
                props: {
                  style: {
                    fontSize: '18px',
                    fontWeight: 500,
                    color: TEXT_LIGHT_MUTED,
                  },
                  children: 'Anthropic Partner · Türkçe-First',
                },
              },
            ],
          },
        },
      ],
    },
  };
}

async function generateOne(page) {
  const svg = await satori(template(page), {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Plus Jakarta Sans', data: fontRegular,   weight: 400, style: 'normal' },
      { name: 'Plus Jakarta Sans', data: fontRegular,   weight: 500, style: 'normal' },
      { name: 'Plus Jakarta Sans', data: fontSemiBold,  weight: 600, style: 'normal' },
      { name: 'Plus Jakarta Sans', data: fontBold,      weight: 700, style: 'normal' },
      { name: 'Plus Jakarta Sans', data: fontExtraBold, weight: 800, style: 'normal' },
    ],
  });

  const png = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1200 },
  })
    .render()
    .asPng();

  const outPath = join(OUT_DIR, `${page.slug}.png`);
  writeFileSync(outPath, png);
  return outPath;
}

console.log(`[og] Generating ${pages.length} OG images...`);
const start = Date.now();
for (const page of pages) {
  const path = await generateOne(page);
  console.log(`[og] ✓ ${path.replace(ROOT, '.')}`);
}
console.log(`[og] Done in ${Date.now() - start}ms`);
