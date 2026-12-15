#!/usr/bin/env node
/**
 * Pré-rendu statique : après `vite build` (client) et `vite build --ssr` (serveur),
 * génère un fichier HTML complet par route (contenu + balises <head>), un 404.html,
 * le sitemap.xml et llms.txt. Google et les crawlers IA reçoivent ainsi le contenu
 * sans exécuter de JavaScript.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const dist = path.join(root, 'dist');
const SITE = 'https://kairoskine.fr';

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const serverEntry = path.join(root, 'dist-server', 'entry-server.js');
const { render } = await import(pathToFileURL(serverEntry).href);

// Slugs du blog (fichier de données pur, sans alias)
const blogSrc = fs.readFileSync(path.join(root, 'src', 'data', 'blogArticles.js'), 'utf8');
const slugs = [...blogSrc.matchAll(/^\s*slug:\s*'([^']+)'/gm)].map((m) => m[1]);

const routes = [
  { url: '/', priority: '1.0', freq: 'weekly' },
  { url: '/dry-needling-saint-genis-laval', priority: '0.9', freq: 'monthly' },
  { url: '/dry-needling-lyon', priority: '0.9', freq: 'monthly' },
  { url: '/therapie-manuelle-saint-genis-laval', priority: '0.8', freq: 'monthly' },
  { url: '/therapie-manuelle-lyon', priority: '0.8', freq: 'monthly' },
  { url: '/pathologies-traitees', priority: '0.8', freq: 'monthly' },
  { url: '/blog', priority: '0.8', freq: 'weekly' },
  ...slugs.map((s) => ({ url: `/blog/${s}`, priority: '0.7', freq: 'monthly' })),
  { url: '/entreprises', priority: '0.6', freq: 'monthly' },
  { url: '/mentions-legales', priority: '0.2', freq: 'yearly' },
  { url: '/confidentialite', priority: '0.2', freq: 'yearly' },
];

function inject({ html, head }) {
  let out = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  out = out.replace('</head>', `${head}\n</head>`);
  return out;
}

function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, 'utf8');
}

for (const r of routes) {
  const page = inject(render(r.url));
  const file = r.url === '/' ? path.join(dist, 'index.html') : path.join(dist, r.url, 'index.html');
  write(file, page);
  console.log(`prerender ${r.url}`);
}

// 404 : route inexistante → rendu de la page « introuvable » (noindex)
write(path.join(dist, '404.html'), inject(render('/__404__')));

// Sitemap
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${SITE}${r.url === '/' ? '/' : r.url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.freq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
write(path.join(dist, 'sitemap.xml'), sitemap);

// llms.txt : description lisible par les assistants IA
const llms = `# KAIROS KINÉ

> Cabinet de kinésithérapie de Fabrice Ponsoda (kinésithérapeute D.E., Master en Thérapie Manuelle Orthopédique, UCLouvain), spécialisé en thérapie manuelle et dry needling (puncture sèche). Deux lieux de consultation : Saint-Genis-Laval (50 avenue Chanoine Cartellier, 69230) et Lyon 7 (Chevreul Santé, 84 rue Chevreul, 69007). Séances individuelles de 30 minutes, conventionné avec dépassement HN. Rendez-vous sur Doctolib.

## Pages
- [Accueil](${SITE}/): présentation, pathologies traitées, tarifs, FAQ
- [Dry needling à Saint-Genis-Laval](${SITE}/dry-needling-saint-genis-laval): indications, déroulé, tarifs, accès
- [Dry needling à Lyon 7](${SITE}/dry-needling-lyon): indications, déroulé, tarifs, accès
- [Thérapie manuelle à Saint-Genis-Laval](${SITE}/therapie-manuelle-saint-genis-laval): techniques, indications, tarifs, accès
- [Thérapie manuelle à Lyon 7](${SITE}/therapie-manuelle-lyon): techniques, indications, tarifs, accès
- [Douleurs prises en charge](${SITE}/pathologies-traitees): dos, nuque, épaule, sciatique
- [Blog](${SITE}/blog): articles sur les douleurs musculo-squelettiques
${slugs.map((s) => `- [${s}](${SITE}/blog/${s})`).join('\n')}
`;
write(path.join(dist, 'llms.txt'), llms);

console.log(`Done: ${routes.length} routes + 404.html + sitemap.xml + llms.txt`);
