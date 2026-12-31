import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const outputDirectory = join(root, 'dist');
const template = (await readFile(join(outputDirectory, 'index.html'), 'utf8'))
  .replace(/<title>[\s\S]*?<\/title>/i, '')
  .replace(/<meta\s+name=["']description["'][^>]*>/i, '')
  .replace(/<link\s+rel=["']preload["'][^>]*images\/profile\.jpeg[^>]*>/i, '');
const serverEntry = await import(pathToFileURL(join(root, 'dist-server', 'entry-server.js')).href);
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
    ? '<link rel="preload" as="image" href="/images/profile.jpeg" fetchpriority="high" />'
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
