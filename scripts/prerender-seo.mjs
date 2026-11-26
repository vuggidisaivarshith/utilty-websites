import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://alltoolshub.com').replace(/\/$/, '');
const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Parse published categories & tools from src/registry/tools.ts
function parseRegistry() {
  const src = fs.readFileSync(path.join(ROOT_DIR, 'src/registry/tools.ts'), 'utf8');

  const categories = [];
  const catSection = src.split('export const ALL_TOOLS')[0];
  const catMatches = catSection.matchAll(/id:\s*'([^']+)'[\s\S]*?name:\s*'([^']+)'[\s\S]*?path:\s*'([^']+)'[\s\S]*?description:\s*'([^']+)'/g);
  for (const m of catMatches) {
    categories.push({ id: m[1], name: m[2], path: m[3], description: m[4] });
  }

  const tools = [];
  const toolSection = src.split('export const ALL_TOOLS')[1] || '';
  const blocks = toolSection.split(/\n  \{\s*\n\s*id:/g).slice(1);
  for (const rawBlock of blocks) {
    const block = 'id:' + rawBlock;
    const id = block.match(/id:\s*'([^']+)'/)?.[1];
    const name = block.match(/name:\s*'([^']+)'/)?.[1];
    const description = block.match(/description:\s*'([^']+)'/)?.[1];
    const toolPath = block.match(/path:\s*'([^']+)'/)?.[1];
    const status = block.match(/status:\s*'([^']+)'/)?.[1];
    if (id && name && description && toolPath && status === 'published') {
      tools.push({ id, name, description, path: toolPath });
    }
  }

  return { categories, tools };
}

function parseGuides() {
  const src = fs.readFileSync(path.join(ROOT_DIR, 'src/data/guides.ts'), 'utf8');
  const guides = [];
  const matches = src.matchAll(/slug:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?summary:\s*'([^']+)'/g);
  for (const m of matches) {
    guides.push({ slug: m[1], title: m[2], summary: m[3], path: `/guides/${m[1]}` });
  }
  return guides;
}

function buildPageHtml(templateHtml, { title, description, routePath, h1, bodyIntro, noindex = false }) {
  const canonicalUrl = `${SITE_URL}${routePath === '/' ? '/' : routePath}`;
  const fullTitle = title.includes('ALLTOOLS HUB') ? title : `${title} – ALLTOOLS HUB`;

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );

  const headInject = [
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
    `<meta property="og:title" content="${escapeHtml(fullTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="website" />`
  ].join('\n    ');

  html = html.replace('</head>', `    ${headInject}\n  </head>`);

  // Provide initial semantic HTML inside #root for non-JS crawlers (React replaces #root on mount)
  const fallbackMarkup = `<main style="max-width:960px;margin:2rem auto;padding:1rem;font-family:Inter,sans-serif;color:#172B3A;"><h1>${escapeHtml(h1)}</h1><p>${escapeHtml(bodyIntro)}</p></main>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${fallbackMarkup}</div>`);

  return html;
}

function writeRouteHtml(routePath, html) {
  if (routePath === '/') {
    fs.writeFileSync(path.join(DIST_DIR, 'index.html'), html);
    return;
  }
  const cleanRel = routePath.replace(/^\/+|\/+$/g, '');
  const targetDir = path.join(DIST_DIR, cleanRel);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html);
}

function run() {
  if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
    console.error('dist/index.html not found. Run vite build first.');
    process.exit(1);
  }

  const templateHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  const { categories, tools } = parseRegistry();
  const guides = parseGuides();

  const pages = [
    {
      path: '/',
      title: 'ALLTOOLS HUB – All Your Everyday Tools. In One Place.',
      description: 'Free online calculators, student utilities, business invoice generators, social media image resizers, and text writing tools.',
      h1: 'All Your Everyday Tools. In One Place.',
      bodyIntro: 'Free browser-based calculators, student utilities, invoice generators, social media resizers, and text & developer tools.',
      priority: '1.0',
      changefreq: 'daily'
    },
    {
      path: '/tools',
      title: 'Complete Tools Directory (A–Z) – ALLTOOLS HUB',
      description: `Browse all ${tools.length} free browser-based utilities across Calculators, Student Tools, Business, Social Media, and Text & Developer tools.`,
      h1: 'Complete Tools Directory',
      bodyIntro: `Explore ${tools.length} verified browser-based utilities across 5 departments.`,
      priority: '0.9',
      changefreq: 'weekly'
    },
    {
      path: '/guides',
      title: 'Practical Guides & Methodology – ALLTOOLS HUB',
      description: 'Original guides explaining financial formulas, CGPA calculations, attendance rules, business pricing, and web developer utilities.',
      h1: 'Practical Guides & Methodology',
      bodyIntro: 'Understand the formulas, assumptions, and best practices behind our calculators and digital utilities.',
      priority: '0.8',
      changefreq: 'weekly'
    },
    ...categories.map((c) => ({
      path: c.path,
      title: `${c.name} – ALLTOOLS HUB`,
      description: c.description,
      h1: c.name,
      bodyIntro: c.description,
      priority: '0.9',
      changefreq: 'weekly'
    })),
    ...tools.map((t) => ({
      path: t.path,
      title: `${t.name} – Free Online Tool | ALLTOOLS HUB`,
      description: t.description,
      h1: t.name,
      bodyIntro: t.description,
      priority: '0.85',
      changefreq: 'weekly'
    })),
    ...guides.map((g) => ({
      path: g.path,
      title: `${g.title} – ALLTOOLS HUB`,
      description: g.summary,
      h1: g.title,
      bodyIntro: g.summary,
      priority: '0.75',
      changefreq: 'monthly'
    })),
    { path: '/about', title: 'About Us – ALLTOOLS HUB', description: 'About ALLTOOLS HUB browser-based privacy-first utilities.', h1: 'About ALLTOOLS HUB', bodyIntro: 'Privacy-first browser-based utilities with zero mandatory accounts.', priority: '0.5', changefreq: 'monthly' },
    { path: '/privacy-policy', title: 'Privacy Policy – ALLTOOLS HUB', description: 'Privacy policy detailing zero personal data retention on ALLTOOLS HUB.', h1: 'Privacy Policy', bodyIntro: 'All calculations execute strictly in your local browser.', priority: '0.4', changefreq: 'monthly' },
    { path: '/terms-conditions', title: 'Terms and Conditions – ALLTOOLS HUB', description: 'Terms of service for using ALLTOOLS HUB utilities.', h1: 'Terms and Conditions', bodyIntro: 'Permitted personal, educational, and commercial usage terms.', priority: '0.4', changefreq: 'monthly' },
    { path: '/disclaimer', title: 'Legal & Financial Disclaimer – ALLTOOLS HUB', description: 'Informational disclaimer for financial, health, and academic tools.', h1: 'Legal, Financial & Medical Disclaimer', bodyIntro: 'Calculations are mathematical estimates for informational use.', priority: '0.4', changefreq: 'monthly' },
    { path: '/cookie-policy', title: 'Cookie Policy – ALLTOOLS HUB', description: 'Cookie and localStorage usage policy for ALLTOOLS HUB.', h1: 'Cookie Policy', bodyIntro: 'Minimal localStorage usage for theme and favorite tools.', priority: '0.4', changefreq: 'monthly' },
    { path: '/contact', title: 'Contact Support – ALLTOOLS HUB', description: 'Contact the ALLTOOLS HUB team with feedback or tool requests.', h1: 'Contact Support & Feedback', bodyIntro: 'Send suggestions or bug reports to our product team.', priority: '0.5', changefreq: 'monthly' }
  ];

  // Prerender each page HTML
  for (const p of pages) {
    const html = buildPageHtml(templateHtml, {
      title: p.title,
      description: p.description,
      routePath: p.path,
      h1: p.h1,
      bodyIntro: p.bodyIntro
    });
    writeRouteHtml(p.path, html);
  }

  // Write 404.html with noindex
  const html404 = buildPageHtml(templateHtml, {
    title: 'Page Not Found (404) – ALLTOOLS HUB',
    description: 'The requested page could not be found.',
    routePath: '/404',
    h1: '404 – Page Not Found',
    bodyIntro: 'The requested utility or page does not exist.',
    noindex: true
  });
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), html404);

  // Generate sitemap.xml from published pages only
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${escapeHtml(`${SITE_URL}${p.path}`)}</loc>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml);

  // Sync robots.txt
  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt);

  console.log(`SEO prerender complete: ${pages.length} static HTML pages, sitemap.xml (${pages.length} URLs), and robots.txt generated for ${SITE_URL}.`);
}

run();
