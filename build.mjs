// 生成静态站点到 docs/（GitHub Pages 从 main 分支的 /docs 发布）
// 用法：node build.mjs
import { mkdirSync, writeFileSync, rmSync, cpSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from './src/site.mjs';
import { ctx, page } from './src/layout.mjs';
import { pages, notFound } from './src/pages.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'docs');

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'assets'), join(out, 'assets'), { recursive: true });

const write = (rel, html) => {
  const file = join(out, rel, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};

const urls = [];
for (const lang of ['zh', 'en']) {
  for (const [path, fn] of pages) {
    const c = ctx(lang, path);
    write((lang === 'en' ? 'en/' : '') + path, page(c, fn(c)));
    urls.push(`https://${site.domain}/${(lang === 'en' ? 'en/' : '') + path}`);
  }
}

const c404 = ctx('zh', '', true);
writeFileSync(join(out, '404.html'), page(c404, notFound(c404)));
writeFileSync(join(out, 'CNAME'), site.domain + '\n');
writeFileSync(join(out, '.nojekyll'), '');
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: https://${site.domain}/sitemap.xml\n`);
writeFileSync(
  join(out, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`
);
console.log(`built ${urls.length} pages + 404 into docs/`);
