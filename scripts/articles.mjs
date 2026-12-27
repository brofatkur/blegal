import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const ROOT = path.resolve(import.meta.dirname, "..");
const CONTENT_DIR = path.join(ROOT, "content/artikel");

export function showArticles() {
  const source = fs.readFileSync(path.join(ROOT, "src/config/features.ts"), "utf8");
  return /export const SHOW_ARTICLES = true/.test(source);
}
const SITE_URL = "https://www.blegal.co.id";
const PAGE_SIZE = 6;
const PHONE = "0816-570-755";
const WA = "https://wa.me/62816570755";

marked.setOptions({ gfm: true, breaks: false });

export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-");
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sanitizeHtml(html) {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "");
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function isoDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString();
}

export function loadArticles() {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const slug = slugify(data.slug || file.replace(/\.md$/, ""));
      return {
        title: data.title || slug,
        slug,
        description: data.description || "",
        cover: data.cover || "/images/og-cover.jpg",
        date: data.date || "",
        author: data.author || "Tim B-Legal",
        category: data.category || "Legalitas Usaha",
        tags: Array.isArray(data.tags) ? data.tags : [],
        sample: Boolean(data.sample),
        draft: Boolean(data.draft),
        body: content.trim(),
        html: sanitizeHtml(marked.parse(content.trim())),
      };
    })
    .filter((article) => article.slug && !article.draft)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}

function waLink(message) {
  return `${WA}?text=${encodeURIComponent(message)}`;
}

function layout({ title, description, canonical, image, jsonLd, body }) {
  const ogImage = image?.startsWith("http") ? image : `${SITE_URL}${image || "/images/og-cover.jpg"}`;
  const publicArticles = showArticles();
  const robots = publicArticles ? "" : `<meta name="robots" content="noindex, nofollow" />`;
  const articleNav = publicArticles ? `<a href="/artikel/">Artikel</a>` : "";
  const articleFooter = publicArticles ? ` · <a href="/artikel/">Artikel</a>` : "";
  return `<!doctype html>
<html lang="id">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${robots}
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${escapeHtml(canonical)}" />
    <link rel="icon" href="/favicon.png" type="image/png" />
    <link rel="stylesheet" href="/artikel/artikel.css" />
    <meta property="og:type" content="${jsonLd?.["@type"] === "Article" ? "article" : "website"}" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:site_name" content="B-Legal" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(canonical)}" />
    <meta property="og:image" content="${escapeHtml(ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImage)}" />
    ${jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>` : ""}
  </head>
  <body>
    <header class="site-header">
      <div class="wrap header-row">
        <a href="/" class="logo-link" aria-label="B-Legal">
          <img src="/images/logo-on-dark.png" alt="B-Legal" width="160" height="51" />
        </a>
        <nav class="nav" aria-label="Utama">
          <a href="/#services">Layanan</a>
          <a href="/#pricing">Harga</a>
          ${articleNav}
          <a href="/#faq">FAQ</a>
          <a href="/pma">PMA</a>
        </nav>
        <a class="btn-gold" href="${waLink("Halo B-Legal, saya ingin konsultasi legalitas bisnis.")}" target="_blank" rel="noopener noreferrer">
          <span aria-hidden="true">◉</span> ${PHONE}
        </a>
      </div>
    </header>
    <main class="wrap main">${body}</main>
    <footer class="site-footer">
      <div class="wrap footer-row">
        <img src="/images/logo-on-dark.png" alt="B-Legal" width="160" height="51" />
        <p>PT BOFFICE GLOBAL VENTURA · Jl. Dewi Sartika No. 2, Tuban, Kuta, Badung, Bali 80361</p>
        <p><a href="/">Beranda</a>${articleFooter} · <a href="${SITE_URL}">blegal.co.id</a></p>
      </div>
    </footer>
    <a class="fab" href="${waLink("Halo B-Legal, saya ingin konsultasi legalitas bisnis.")}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp ${PHONE}">WA</a>
  </body>
</html>`;
}

function articleCard(article) {
  return `<article class="card">
    <a href="/artikel/${escapeHtml(article.slug)}/">
      <img src="${escapeHtml(article.cover)}" alt="" width="640" height="336" loading="lazy" />
    </a>
    <div class="card-body">
      ${article.sample ? `<p class="badge">Artikel contoh</p>` : ""}
      <p class="meta">${escapeHtml(article.category)} · ${escapeHtml(formatDate(article.date))}</p>
      <h2><a href="/artikel/${escapeHtml(article.slug)}/">${escapeHtml(article.title)}</a></h2>
      <p>${escapeHtml(article.description)}</p>
    </div>
  </article>`;
}

function pagination(page, totalPages, basePath) {
  if (totalPages <= 1) return "";
  const links = [];
  for (let i = 1; i <= totalPages; i += 1) {
    const href = i === 1 ? `${basePath}/` : `${basePath}/halaman/${i}/`;
    links.push(i === page ? `<span aria-current="page">${i}</span>` : `<a href="${href}">${i}</a>`);
  }
  return `<nav class="pager" aria-label="Halaman artikel">${links.join("")}</nav>`;
}

export function renderListing({ articles, page = 1, category = "" }) {
  const filtered = category
    ? articles.filter((article) => slugify(article.category) === category)
    : articles;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(Math.max(page, 1), totalPages);
  const slice = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const categories = [...new Set(articles.map((article) => article.category))];
  const categoryLabel = category
    ? articles.find((article) => slugify(article.category) === category)?.category || category
    : "";
  const title = categoryLabel
    ? `${categoryLabel} | Artikel B-Legal`
    : "Artikel Legalitas Usaha di Bali | B-Legal";
  const description = categoryLabel
    ? `Kumpulan artikel B-Legal tentang ${categoryLabel}.`
    : "Artikel B-Legal tentang pendirian PT, CV, NIB, dan legalitas usaha di Bali.";
  const canonical = category
    ? `${SITE_URL}/artikel/kategori/${category}${current > 1 ? `/halaman/${current}` : ""}`
    : `${SITE_URL}/artikel${current > 1 ? `/halaman/${current}` : ""}`;
  const basePath = category ? `/artikel/kategori/${category}` : "/artikel";

  const body = `
    <p class="eyebrow">Artikel</p>
    <h1>${categoryLabel ? escapeHtml(categoryLabel) : "Artikel legalitas usaha"}</h1>
    <p class="lede">${escapeHtml(description)}</p>
    <div class="filters">
      <a href="/artikel/"${category ? "" : ' aria-current="page"'}>Semua</a>
      ${categories
        .map((name) => {
          const id = slugify(name);
          return `<a href="/artikel/kategori/${id}/"${id === category ? ' aria-current="page"' : ""}>${escapeHtml(name)}</a>`;
        })
        .join("")}
    </div>
    ${
      slice.length
        ? `<div class="grid">${slice.map(articleCard).join("")}</div>`
        : `<p>Belum ada artikel pada kategori ini.</p>`
    }
    ${pagination(current, totalPages, basePath)}
  `;

  return layout({
    title,
    description,
    canonical,
    image: "/images/og-cover.jpg",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: canonical,
    },
    body,
  });
}

export function renderArticle(article, articles) {
  const related = articles
    .filter((item) => item.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 3);
  const canonical = `${SITE_URL}/artikel/${article.slug}`;
  const title = `${article.title} | B-Legal`;
  const body = `
    <article class="article">
      ${article.sample ? `<p class="badge">Artikel contoh</p>` : ""}
      <p class="meta"><a href="/artikel/kategori/${slugify(article.category)}/">${escapeHtml(article.category)}</a> · ${escapeHtml(formatDate(article.date))} · ${escapeHtml(article.author)}</p>
      <h1>${escapeHtml(article.title)}</h1>
      <p class="lede">${escapeHtml(article.description)}</p>
      <img class="cover" src="${escapeHtml(article.cover)}" alt="" width="1200" height="630" />
      <div class="prose">${article.html}</div>
      ${
        article.tags.length
          ? `<p class="tags">${article.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</p>`
          : ""
      }
      <aside class="cta">
        <h2>Butuh bantuan legalitas usaha?</h2>
        <p>Konsultasikan pendirian PT, CV, NIB, atau perizinan lain dengan tim B-Legal.</p>
        <a class="btn-gold" href="${waLink(`Halo B-Legal, saya membaca artikel ${article.title} dan ingin konsultasi.`)}" target="_blank" rel="noopener noreferrer">${PHONE}</a>
      </aside>
    </article>
    ${
      related.length
        ? `<section class="related"><h2>Artikel terkait</h2><div class="grid">${related.map(articleCard).join("")}</div></section>`
        : ""
    }
  `;

  return layout({
    title,
    description: article.description,
    canonical,
    image: article.cover,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      image: article.cover.startsWith("http") ? article.cover : `${SITE_URL}${article.cover}`,
      datePublished: isoDate(article.date),
      author: { "@type": "Person", name: article.author },
      publisher: {
        "@type": "Organization",
        name: "B-Legal",
        logo: { "@type": "ImageObject", url: `${SITE_URL}/images/logo.webp` },
      },
      mainEntityOfPage: canonical,
    },
    body,
  });
}

export function renderSitemap(articles) {
  const staticPaths = ["/", "/en", "/pma", "/cek-nama-pt", "/cek-kbli", "/cek-kbli-terbaru"];
  if (showArticles()) staticPaths.push("/artikel");
  const urls = [
    ...staticPaths.map((pathname) => `${SITE_URL}${pathname === "/" ? "/" : pathname}`),
    ...(showArticles() ? articles.map((article) => `${SITE_URL}/artikel/${article.slug}`) : []),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (loc) => `  <url>
    <loc>${loc}</loc>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
}

function writeFile(filePath, contents) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, contents);
}

export function buildArticles(outDir = path.join(ROOT, "dist")) {
  const articles = loadArticles();
  const css = fs.readFileSync(path.join(ROOT, "scripts/artikel.css"), "utf8");
  writeFile(path.join(outDir, "artikel/artikel.css"), css);
  writeFile(path.join(outDir, "artikel/index.html"), renderListing({ articles, page: 1 }));

  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  for (let page = 2; page <= totalPages; page += 1) {
    writeFile(path.join(outDir, `artikel/halaman/${page}/index.html`), renderListing({ articles, page }));
  }

  const categories = [...new Set(articles.map((article) => slugify(article.category)))];
  for (const category of categories) {
    const filtered = articles.filter((article) => slugify(article.category) === category);
    const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    writeFile(
      path.join(outDir, `artikel/kategori/${category}/index.html`),
      renderListing({ articles, page: 1, category }),
    );
    for (let page = 2; page <= pages; page += 1) {
      writeFile(
        path.join(outDir, `artikel/kategori/${category}/halaman/${page}/index.html`),
        renderListing({ articles, page, category }),
      );
    }
  }

  for (const article of articles) {
    writeFile(path.join(outDir, `artikel/${article.slug}/index.html`), renderArticle(article, articles));
  }

  writeFile(path.join(outDir, "sitemap.xml"), renderSitemap(articles));
  const robots = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /api/",
    ...(showArticles() ? [] : ["Disallow: /artikel"]),
    "",
    "Sitemap: https://www.blegal.co.id/sitemap.xml",
    "",
  ].join("\n");
  writeFile(path.join(outDir, "robots.txt"), robots);
  return articles.length;
}

export function matchArticleRoute(urlPath) {
  const clean = urlPath.split("?")[0].replace(/\/$/, "") || "/";
  if (clean === "/artikel") return { type: "list", page: 1, category: "" };
  let match = clean.match(/^\/artikel\/halaman\/(\d+)$/);
  if (match) return { type: "list", page: Number(match[1]), category: "" };
  match = clean.match(/^\/artikel\/kategori\/([^/]+)$/);
  if (match) return { type: "list", page: 1, category: match[1] };
  match = clean.match(/^\/artikel\/kategori\/([^/]+)\/halaman\/(\d+)$/);
  if (match) return { type: "list", page: Number(match[2]), category: match[1] };
  match = clean.match(/^\/artikel\/([^/]+)$/);
  if (match && match[1] !== "halaman" && match[1] !== "kategori" && match[1] !== "artikel.css") {
    return { type: "article", slug: match[1] };
  }
  return null;
}

export function renderRoute(urlPath) {
  const route = matchArticleRoute(urlPath);
  if (!route) return null;
  const articles = loadArticles();
  if (route.type === "list") return renderListing({ articles, page: route.page, category: route.category });
  const article = articles.find((item) => item.slug === route.slug);
  return article ? renderArticle(article, articles) : null;
}
