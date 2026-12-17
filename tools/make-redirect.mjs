// 生成一个 GitHub Pages 跳转站：把 <from> 的任意路径跳到 https://<to> 的同一路径。
// 用法：node tools/make-redirect.mjs <from-domain> <to-domain> <out-dir>
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [from, to, out] = process.argv.slice(2);
if (!from || !to || !out) {
  console.error('usage: node tools/make-redirect.mjs <from-domain> <to-domain> <out-dir>');
  process.exit(1);
}

const target = `https://${to}`;
// 404.html 也用同一页面：GitHub Pages 对不存在的路径返回 404.html，这样任意深层链接都能带路径跳转
const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>正在跳转到 ${to}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${target}/">
<script>
  // 保留路径、查询参数和锚点
  location.replace(${JSON.stringify(target)} + location.pathname + location.search + location.hash);
</script>
<meta http-equiv="refresh" content="0; url=${target}/">
<style>body{font:17px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;color:#1d1d1f;display:grid;place-items:center;min-height:100vh;margin:0}a{color:#0066cc}</style>
</head>
<body>
<p>本网站已迁移至 <a href="${target}/">${to}</a>，正在为你跳转…</p>
</body>
</html>
`;

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'index.html'), html);
writeFileSync(join(out, '404.html'), html);
writeFileSync(join(out, 'CNAME'), from + '\n');
writeFileSync(join(out, '.nojekyll'), '');
writeFileSync(
  join(out, 'README.md'),
  `# ${from} → ${to}\n\n${from} 的跳转站：任意路径都会跳到 ${target} 的同一路径。由 TristeOak/wowoland-site 的 \`tools/make-redirect.mjs\` 生成，请勿手改。\n`
);
console.log(`redirect site for ${from} -> ${to} written to ${out}`);
