import { site } from './site.mjs';

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// 页面路径（不含语言前缀），如 '' / 'about/'
// absolute=true 用于 404 页（可能出现在任意路径下）
export function ctx(lang, path, absolute = false) {
  const full = (lang === 'en' ? 'en/' : '') + path;
  const depth = full.split('/').filter(Boolean).length;
  const root = absolute ? '/' : depth ? '../'.repeat(depth) : './';
  const t = (zh, en) => (lang === 'zh' ? zh : en);
  const href = (p, l = lang) => {
    const target = (l === 'en' ? 'en/' : '') + p;
    return root === './' ? (target ? target : './') : root + target;
  };
  const asset = (p) => (root === './' ? '' : root) + 'assets/' + p;
  return { lang, path, root, t, href, asset };
}

const logo = `<svg class="logo-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5c.9 6.3 3.2 8.6 9.5 10.5-6.3 1.9-8.6 4.2-10.5 10.5C10.1 16.2 7.8 13.9 1.5 12 7.8 10.1 10.1 7.8 12 1.5z"/><circle cx="19.2" cy="4.8" r="1.6"/></svg>`;

function nav(c) {
  const { t, href } = c;
  const items = [
    ['about/', t('关于我们', 'About')],
    ['business/', t('业务', 'Business')],
    ['business/#wowoland', site.product],
    ['contact/', t('联系我们', 'Contact')],
    ['support/', t('技术支持', 'Support')],
  ];
  const current = (p) => (p === c.path ? ' aria-current="page"' : '');
  const other = c.lang === 'zh' ? 'en' : 'zh';
  return `
<nav class="gn" aria-label="${t('全局导航', 'Global')}">
  <div class="gn-content">
    <ul class="gn-list">
      <li class="gn-item gn-item-logo"><a class="gn-link gn-logo" href="${href('')}" aria-label="${esc(site.short[c.lang])} ${t('首页', 'Home')}">${logo}<span>${esc(site.short[c.lang])}</span></a></li>
      ${items.map(([p, label]) => `<li class="gn-item gn-item-menu"><a class="gn-link" href="${href(p)}"${current(p)}>${esc(label)}</a></li>`).join('\n      ')}
      <li class="gn-item gn-item-lang"><a class="gn-link" href="${href(c.path, other)}" hreflang="${other === 'zh' ? 'zh-CN' : 'en'}" lang="${other === 'zh' ? 'zh-CN' : 'en'}">${other === 'zh' ? '中文' : 'EN'}</a></li>
      <li class="gn-item gn-item-burger"><button class="gn-burger" type="button" aria-expanded="false" aria-controls="gn-menu" aria-label="${t('菜单', 'Menu')}"><span></span><span></span></button></li>
    </ul>
  </div>
  <div class="gn-menu" id="gn-menu">
    <ul>
      ${items.map(([p, label]) => `<li><a href="${href(p)}">${esc(label)}</a></li>`).join('\n      ')}
      <li><a href="${href('privacy/')}">${t('隐私政策', 'Privacy Policy')}</a></li>
    </ul>
  </div>
</nav>`;
}

function footer(c, notes) {
  const { t, href } = c;
  const col = (title, links) => `
      <div class="gf-col">
        <h3>${title}</h3>
        <ul>${links.map(([p, l, ext]) => `<li><a href="${ext ? p : href(p)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${l}</a></li>`).join('')}</ul>
      </div>`;
  const phone = site.phone
    ? t(`，或致电 <a href="tel:${esc(site.phone.replace(/[^\d+]/g, ''))}">${esc(site.phone)}</a>`, `, or call <a href="tel:${esc(site.phone.replace(/[^\d+]/g, ''))}">${esc(site.phone)}</a>`)
    : '';
  const other = c.lang === 'zh' ? 'en' : 'zh';
  return `
<footer class="gf">
  <div class="gf-content">
    ${notes ? `<div class="gf-notes">${notes}</div>` : ''}
    <nav class="gf-dir" aria-label="${t('网站目录', 'Directory')}">
      ${col(t('公司', 'Company'), [['about/', t('关于我们', 'About Us')], ['contact/', t('联系我们', 'Contact Us')]])}
      ${col(t('业务', 'Business'), [['business/#apps', t('休闲互动类手机应用研发', 'Casual Interactive Mobile Apps')], ['business/#content', t('数字文创内容开发', 'Digital Cultural & Creative Content')], ['business/#services', t('软件技术服务与技术咨询', 'Software Services & Consulting')]])}
      ${col(t('产品', 'Products'), [['business/#wowoland', site.product], [site.demoUrl, t('网页试玩版', 'Web Demo'), true]])}
      ${col(t('支持', 'Support'), [['support/', t('技术支持', 'Support')], ['privacy/', t('隐私政策', 'Privacy Policy')]])}
    </nav>
    <div class="gf-more">${t('更多联系方式：发送邮件至', 'More ways to reach us: email')} <a href="mailto:${site.email}">${site.email}</a>${phone}${t('。', '.')}</div>
    <div class="gf-legal">
      <div class="gf-copy">Copyright © ${site.year} ${esc(site.name[c.lang])} ${t('保留所有权利。', 'All rights reserved.')}</div>
      <ul class="gf-links">
        <li><a href="${href('privacy/')}">${t('隐私政策', 'Privacy Policy')}</a></li>
        <li><a href="${href('support/')}">${t('技术支持', 'Support')}</a></li>
        <li><a href="${href('contact/')}">${t('联系我们', 'Contact Us')}</a></li>
      </ul>
      <div class="gf-locale"><a href="${href(c.path, other)}" hreflang="${other === 'zh' ? 'zh-CN' : 'en'}">${other === 'zh' ? '中国大陆（简体中文）' : 'English'}</a></div>
    </div>
    <div class="gf-reg">
      <span>${esc(site.name[c.lang])}</span>
      ${site.creditCode ? `<span>${t('统一社会信用代码：', 'Unified Social Credit Code: ')}${esc(site.creditCode)}</span>` : ''}
      <span>${t('地址：', 'Address: ')}${esc(site.address[c.lang])}</span>
    </div>
  </div>
</footer>`;
}

export function page(c, { title, description, body, notes = '', bodyClass = '' }) {
  const { t, href, asset, lang } = c;
  const fullTitle = title ? `${title} - ${site.short[lang]}` : `${site.name[lang]}`;
  const canonical = `https://${site.domain}/${(lang === 'en' ? 'en/' : '') + c.path}`;
  const alt = (l) => `https://${site.domain}/${(l === 'en' ? 'en/' : '') + c.path}`;
  return `<!DOCTYPE html>
<html lang="${t('zh-CN', 'en')}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="zh-CN" href="${alt('zh')}">
<link rel="alternate" hreflang="en" href="${alt('en')}">
<link rel="alternate" hreflang="x-default" href="${alt('zh')}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="https://${site.domain}/assets/img/storefront.jpg">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="${asset('img/favicon.svg')}" type="image/svg+xml">
<link rel="stylesheet" href="${asset('css/site.css')}">
<script>document.documentElement.classList.add('js')</script>
<script src="${asset('js/site.js')}" defer></script>
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">${t('跳至主内容', 'Skip to main content')}</a>
${nav(c)}
<main id="main">
${body}
</main>
${footer(c, notes)}
</body>
</html>
`;
}
