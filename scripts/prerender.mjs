import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const outputDirectory = join(root, process.env.PORTFOLIO_OUT_DIR || 'dist');
const serverOutputDirectory = join(root, process.env.PORTFOLIO_SERVER_OUT_DIR || 'dist-server');
const template = (await readFile(join(outputDirectory, 'index.html'), 'utf8'))
  .replace(/<title>[\s\S]*?<\/title>/i, '')
  .replace(/<meta\s+name=["']description["'][^>]*>/i, '')
  .replace(/<link\s+rel=["']preload["'][^>]*images\/profile(?:-\d+)?\.(?:jpg|jpeg|webp)[^>]*>/i, '');
const serverEntry = await import(pathToFileURL(join(serverOutputDirectory, 'entry-server.js')).href);
const routes = ['/', '/about/', '/education/', '/skills/', '/projects/', '/contact/', '/404/'];

for (const route of routes) {
  const { appHtml, helmet } = serverEntry.render(route);
  const headTags = [
    helmet.title.toString(),
    helmet.priority.toString(),
    helmet.meta.toString(),
    helmet.link.toString(),
    helmet.script.toString(),
  ].filter(Boolean).join('\n    ');
  const heroImagePreload = route === '/'
    ? '<link rel="preload" as="image" type="image/webp" href="/images/profile-360.webp" imagesrcset="/images/profile-360.webp 360w, /images/profile-720.webp 720w" imagesizes="(max-width: 700px) 260px, 355px" fetchpriority="high" />'
    : '';
  const html = template
    .replace('<!--app-html-->', appHtml)
    .replace('</head>', `    ${heroImagePreload}\n    ${headTags}\n  </head>`);
  const destination = route === '/' ? join(outputDirectory, 'index.html') : join(outputDirectory, route.slice(1), 'index.html');
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, html);
  console.log(`Prerendered ${route}`);
}

await cp(join(outputDirectory, '404', 'index.html'), join(outputDirectory, '404.html'));
