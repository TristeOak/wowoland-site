import { site } from './site.mjs';
import { esc } from './layout.mjs';

const P = site.product;
const ext = 'target="_blank" rel="noopener"';

const img = (c, file, alt, cls = '') =>
  `<img class="${cls}" src="${c.asset('img/' + file)}" alt="${esc(alt)}" width="1156" height="980" loading="lazy" decoding="async">`;

const shotNote = (c) =>
  c.t(
    `<p>${P} 画面均为网页试玩版实机截图，正式版本可能有所不同。</p>`,
    `<p>${P} images are captured from the web demo. The released version may differ.</p>`
  );

/* ---------- 首页 ---------- */
function home(c) {
  const { t, href } = c;
  return {
    title: '',
    description: t(
      `${site.name.zh}：休闲互动类手机应用研发、数字文创内容开发、软件技术服务与技术咨询。代表产品 ${P}。`,
      `${site.name.en} builds casual interactive mobile apps and digital creative content, and provides software services and consulting. Our product: ${P}.`
    ),
    notes: shotNote(c),
    body: `
<section class="hero-stack">
  <div class="tile tile-hero reveal">
    <div class="tile-copy">
      <h2 class="typo-hero-headline">${P}</h2>
      <p class="typo-hero-sub tile-sub">${t('走进小世界，用英语过日子。', 'Step into a tiny world. Live it in English.')}</p>
      <div class="ctas">
        <a class="btn" href="${href('business/#wowoland')}">${t('进一步了解', 'Learn more')}</a>
        <a class="btn btn-secondary" href="${site.demoUrl}" ${ext}>${t('网页试玩', 'Try the demo')}</a>
      </div>
    </div>
    <div class="tile-media tile-media-hero">${img(c, 'storefront.jpg', t(`${P} 游戏画面：Little Lantern Café 咖啡馆门前`, `${P} gameplay: outside the Little Lantern Café`))}</div>
  </div>
  <div class="tile tile-hero theme-dark reveal">
    <div class="tile-copy">
      <h2 class="typo-hero-headline">${t('曜启星图', 'Yaoqi Xingtu')}</h2>
      <p class="typo-hero-sub tile-sub">${t('做让人每天都想打开的数字小世界。', 'Tiny digital worlds people want to open every day.')}</p>
      <div class="ctas">
        <a class="btn" href="${href('about/')}">${t('关于我们', 'About us')}</a>
        <a class="btn btn-secondary" href="${href('contact/')}">${t('联系我们', 'Contact us')}</a>
      </div>
    </div>
    <div class="tile-media tile-media-hero">${img(c, 'title.jpg', t(`${P} 标题画面`, `${P} title screen`))}</div>
  </div>
</section>

<section class="tile-grid">
  <div class="tile reveal">
    <div class="tile-copy">
      <h3 class="typo-tile-headline">${t('休闲互动应用', 'Casual Interactive Apps')}</h3>
      <p class="typo-tile-sub tile-sub">${t('轻松上手，越玩越有滋味。', 'Easy to pick up. Hard to put down.')}</p>
      <div class="ctas"><a class="btn" href="${href('business/#apps')}">${t('进一步了解', 'Learn more')}</a></div>
    </div>
    <div class="tile-media">${img(c, 'gameplay.jpg', t(`${P} 游戏画面：角色与咖啡馆`, `${P} gameplay: the player outside the café`))}</div>
  </div>
  <div class="tile reveal">
    <div class="tile-copy">
      <h3 class="typo-tile-headline">${t('数字文创内容', 'Digital Creative Content')}</h3>
      <p class="typo-tile-sub tile-sub">${t('故事、角色与城市记忆，都值得被收藏。', 'Stories, characters and places worth collecting.')}</p>
      <div class="ctas"><a class="btn" href="${href('business/#content')}">${t('进一步了解', 'Learn more')}</a></div>
    </div>
    <div class="tile-media">${img(c, 'passport.jpg', t(`${P} 旅行护照与印章收集`, `${P} travel passport and stamp collection`))}</div>
  </div>
  <div class="tile theme-dark reveal">
    <div class="tile-copy">
      <h3 class="typo-tile-headline">${t('技术服务与咨询', 'Software Services')}</h3>
      <p class="typo-tile-sub tile-sub">${t('从一个想法，到稳定上线。', 'From a first idea to a stable launch.')}</p>
      <div class="ctas"><a class="btn" href="${href('business/#services')}">${t('进一步了解', 'Learn more')}</a></div>
    </div>
    <div class="tile-media tile-media-glyph"><div class="glyph" aria-hidden="true"><span>&lt;/&gt;</span></div></div>
  </div>
  <div class="tile reveal">
    <div class="tile-copy">
      <h3 class="typo-tile-headline">${t('联系我们', 'Contact Us')}</h3>
      <p class="typo-tile-sub tile-sub">${t('合作、咨询与反馈，随时欢迎。', 'Partnerships, questions and feedback welcome.')}</p>
      <div class="ctas"><a class="btn" href="${href('contact/')}">${t('联系方式', 'Get in touch')}</a></div>
    </div>
    <div class="tile-media tile-media-contact">
      <a class="contact-mail" href="mailto:${site.email}">${site.email}</a>
      <p class="contact-addr">${esc(site.address[c.lang])}</p>
    </div>
  </div>
</section>`,
  };
}

/* ---------- 关于我们 ---------- */
function about(c) {
  const { t, href } = c;
  return {
    title: t('关于我们', 'About Us'),
    description: t(`关于${site.name.zh}`, `About ${site.name.en}`),
    body: `
<header class="page-header wrap-wide">
  <h1 class="typo-page-title">${t('关于我们', 'About Us')}</h1>
</header>

<section class="section wrap-wide">
  <h2 class="typo-section-headline statement reveal">${t('我们相信，<br>学习与快乐可以发生在<br>同一个小世界里。', 'We believe learning<br>and joy can live in<br>the same tiny world.')}</h2>
  <p class="typo-intro lede reveal">${t(
    `${site.name.zh}是一家位于山西太原的数字内容与软件技术公司。我们研发休闲互动类手机应用，开发数字文创内容，并为合作伙伴提供软件技术服务与技术咨询。`,
    `${site.name.en} is a digital content and software company based in Taiyuan, Shanxi, China. We develop casual interactive mobile apps, create digital cultural and creative content, and provide software services and technical consulting to our partners.`
  )}</p>
</section>

<section class="section-tight wrap-wide">
  <div class="cards-3">
    <article class="card reveal">
      <p class="card-eyebrow">${t('我们是谁', 'Who we are')}</p>
      <h3 class="typo-card-headline">${t('一支做内容，也写代码的团队。', 'A team that writes stories and code.')}</h3>
      <p>${t('策划、美术与工程在同一张桌子上工作。每一个功能都从玩家的感受出发，再用扎实的技术把它做出来。', 'Design, art and engineering share one table. Every feature starts from how it feels to play, then gets built on solid engineering.')}</p>
    </article>
    <article class="card reveal">
      <p class="card-eyebrow">${t('我们做什么', 'What we do')}</p>
      <h3 class="typo-card-headline">${t('三条业务线，相互支撑。', 'Three lines of business.')}</h3>
      <p>${t('休闲互动类手机应用研发、数字文创内容开发、软件技术服务与技术咨询。自研产品沉淀的能力，也服务于我们的客户。', 'Casual interactive mobile apps, digital cultural and creative content, and software services and consulting. What we learn building our own products serves our clients too.')}</p>
    </article>
    <article class="card reveal">
      <p class="card-eyebrow">${t('我们怎么做', 'How we work')}</p>
      <h3 class="typo-card-headline">${t('小步快跑，认真打磨。', 'Ship small. Polish hard.')}</h3>
      <p>${t('先做出可以玩、可以试的版本，再在真实反馈里一点点打磨。我们重视细节、隐私与长期的用户信任。', 'We ship something playable early, then refine it with real feedback. We care about detail, privacy and long-term trust.')}</p>
    </article>
  </div>
</section>

<section class="section wrap-wide">
  <div class="stats">
    <div class="stat reveal"><p class="stat-num">3</p><p class="stat-label">${t('条业务线', 'lines of business')}</p></div>
    <div class="stat reveal"><p class="stat-num">${P}</p><p class="stat-label">${t('自研产品，研发中', 'our in-house product, in development')}</p></div>
    <div class="stat reveal"><p class="stat-num">${t('太原', 'Taiyuan')}</p><p class="stat-label">${t('公司注册地 · 山西', 'registered office · Shanxi, China')}</p></div>
  </div>
</section>

<section class="section bg-alt">
  <div class="wrap">
    <h2 class="typo-section-headline center reveal">${t('公司信息', 'Company Information')}</h2>
    <dl class="facts reveal">
      <div><dt>${t('公司名称', 'Company name')}</dt><dd>${esc(site.name[c.lang])}</dd></div>
      ${site.creditCode ? `<div><dt>${t('统一社会信用代码', 'Unified Social Credit Code')}</dt><dd>${esc(site.creditCode)}</dd></div>` : ''}
      <div><dt>${t('注册地址', 'Registered address')}</dt><dd>${esc(site.address[c.lang])}</dd></div>
      <div><dt>${t('联系邮箱', 'Email')}</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
    </dl>
    <div class="ctas reveal"><a class="btn" href="${href('contact/')}">${t('联系我们', 'Contact us')}</a></div>
  </div>
</section>`,
  };
}

/* ---------- 业务 / 产品 ---------- */
function business(c) {
  const { t, href } = c;
  const gallery = [
    ['storefront.jpg', t('街角的 Little Lantern Café', 'The Little Lantern Café'), t('一间开了十年的咖啡馆，就是第一关的全部世界。', 'A ten-year-old corner café is the whole first world.')],
    ['gameplay.jpg', t('能跑能跳能爬', 'Run, jump, climb'), t('室内、露台、广场、屋顶，每个角落都可以探索。', 'Indoors, terrace, square and rooftop are all yours to explore.')],
    ['passport.jpg', t('旅行护照', 'Travel passport'), t('收集印章与词汇贴纸，进度一目了然。', 'Collect stamps and vocabulary stickers as you go.')],
    ['title.jpg', t('听得懂，就能玩', 'Listen, read, play'), t('全部任务只需听与读，不用开口、不用打字。', 'Every task needs only listening and reading.')],
  ];
  return {
    title: t('业务', 'Business'),
    description: t(
      `${site.short.zh}的业务：休闲互动类手机应用研发、数字文创内容开发、软件技术服务与技术咨询；自研产品 ${P}。`,
      `What we do: casual interactive mobile apps, digital creative content, software services and consulting. Our product: ${P}.`
    ),
    notes: shotNote(c),
    body: `
<header class="page-header wrap-wide">
  <h1 class="typo-page-title">${t('业务', 'Business')}</h1>
</header>

<section class="wrap-wide rcards">
  <article class="rcard reveal" id="apps">
    <div class="rcard-head">
      <div>
        <h2 class="typo-rcard-headline">${t('休闲互动类<br>手机应用研发', 'Casual interactive<br>mobile apps')}</h2>
        <p class="typo-tile-sub">${t('轻量、好上手、值得天天打开。', 'Light, friendly and worth opening every day.')}</p>
      </div>
      <div class="ctas ctas-start"><a class="btn" href="#wowoland">${t(`了解 ${P}`, `Meet ${P}`)}</a></div>
    </div>
    <p class="rcard-body">${t(
      '我们研发面向大众的休闲互动类手机应用：短时长、低门槛、有温度。从玩法原型、三维场景、角色与交互，到上架与运营，全流程自研。',
      'We build casual interactive apps for everyone: short sessions, low barriers, real warmth. Prototype, 3D worlds, characters, interaction, release and live operations are all done in-house.'
    )}</p>
    <div class="rcard-media">${img(c, 'gameplay.jpg', t(`${P} 游戏画面`, `${P} gameplay`))}</div>
  </article>

  <article class="rcard reveal" id="content">
    <div class="rcard-head">
      <div>
        <h2 class="typo-rcard-headline">${t('数字文创<br>内容开发', 'Digital cultural &amp;<br>creative content')}</h2>
        <p class="typo-tile-sub">${t('把故事与城市记忆，做成可以收藏的内容。', 'Stories and places, made collectible.')}</p>
      </div>
      <div class="ctas ctas-start"><a class="btn btn-secondary" href="${href('contact/')}">${t('洽谈合作', 'Work with us')}</a></div>
    </div>
    <p class="rcard-body">${t(
      '原创角色、插画与三维场景，互动叙事与数字藏品式的收集体验。我们为品牌、文旅与教育场景开发数字文创内容。',
      'Original characters, illustration and 3D scenes, interactive storytelling and collectible experiences, for brands, culture and tourism, and education.'
    )}</p>
    <div class="rcard-media">${img(c, 'passport.jpg', t(`${P} 旅行护照与印章`, `${P} passport and stamps`))}</div>
  </article>

  <article class="rcard rcard-dark reveal" id="services">
    <div class="rcard-head">
      <div>
        <h2 class="typo-rcard-headline">${t('软件技术服务<br>与技术咨询', 'Software services<br>&amp; consulting')}</h2>
        <p class="typo-tile-sub">${t('从一个想法，到稳定上线。', 'From a first idea to a stable launch.')}</p>
      </div>
      <div class="ctas ctas-start"><a class="btn" href="${href('contact/')}">${t('联系我们', 'Contact us')}</a></div>
    </div>
    <div class="rcard-glyph" aria-hidden="true"><div class="glyph"><span>&lt;/&gt;</span></div></div>
    <div class="svc-grid">
      <div class="svc"><h3>${t('应用与小程序开发', 'Apps &amp; mini programs')}</h3><p>${t('iOS、Android、Web 与小程序，按需求定制开发。', 'Custom development for iOS, Android, the web and mini programs.')}</p></div>
      <div class="svc"><h3>${t('三维与交互技术', '3D &amp; interactive tech')}</h3><p>${t('实时三维、游戏引擎与 WebGL 互动体验。', 'Real-time 3D, game engines and WebGL experiences.')}</p></div>
      <div class="svc"><h3>${t('技术咨询与方案评估', 'Consulting &amp; assessment')}</h3><p>${t('技术选型、架构设计、上线与运维建议。', 'Technology choices, architecture, launch and operations advice.')}</p></div>
    </div>
  </article>
</section>

<section class="section bg-alt" id="wowoland">
  <div class="wrap-wide section-header">
    <h2 class="typo-section-headline reveal">${t(`认识 ${P}。`, `Meet ${P}.`)}</h2>
    <a class="more-link" href="${site.demoUrl}" ${ext}>${t('网页试玩', 'Try the web demo')}</a>
  </div>
  <div class="wrap-wide"><p class="typo-intro lede reveal">${t(
    `${P} 是我们自研的箱庭式三维场景英语探索游戏。在街角咖啡馆里逛一逛、收集词汇贴纸、和常客聊聊天、用英语点一杯拿铁——每天几分钟，在玩里把英语用起来。目前为桌面浏览器技术验证版，移动端版本研发中。`,
    `${P} is our own diorama-style 3D English exploration game. Wander a corner café, collect vocabulary stickers, chat with regulars and order a latte in English: a few minutes a day, learning by playing. Today it is a desktop-browser tech demo; the mobile version is in development.`
  )}</p></div>
  <div class="gallery-wrap">
    <ul class="gallery" aria-label="${t(`${P} 画面`, `${P} screenshots`)}">
      ${gallery.map(([f, h, p]) => `<li class="gcard">${img(c, f, h)}<div class="gcard-copy"><h3>${h}</h3><p>${p}</p></div></li>`).join('\n      ')}
    </ul>
    <div class="paddles wrap-wide">
      <button class="paddle paddle-prev" type="button" aria-label="${t('上一张', 'Previous')}"><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M21.5 11 14 18l7.5 7"/></svg></button>
      <button class="paddle paddle-next" type="button" aria-label="${t('下一张', 'Next')}"><svg viewBox="0 0 36 36" aria-hidden="true"><path d="m14.5 11 7.5 7-7.5 7"/></svg></button>
    </div>
  </div>
</section>`,
  };
}

/* ---------- 联系我们 ---------- */
function contact(c) {
  const { t, href } = c;
  return {
    title: t('联系我们', 'Contact Us'),
    description: t(`${site.name.zh}的联系方式：地址、邮箱。`, `How to contact ${site.name.en}.`),
    bodyClass: 'page-contact',
    body: `
<div class="wrap contact">
  <h1 class="typo-contact-title">${t('联系我们', 'Contact Us')}</h1>
  <section class="contact-section">
    <h2 class="typo-contact-h2">${t('联系方式', 'Get in Touch')}</h2>
    <div class="contact-grid">
      <div>
        <h3 class="typo-contact-h3">${t('电子邮件', 'Email')}</h3>
        <p><a href="mailto:${site.email}">${site.email}</a></p>
        <p class="gap">${t('商务合作、媒体与一般咨询，请发送邮件，我们会尽快回复。', 'For partnerships, press and general enquiries, email us and we will get back to you soon.')}</p>
        ${site.phone ? `<h3 class="typo-contact-h3">${t('电话', 'Phone')}</h3><p><a href="tel:${esc(site.phone.replace(/[^\d+]/g, ''))}">${esc(site.phone)}</a></p>` : ''}
      </div>
      <div>
        <h3 class="typo-contact-h3">${t('公司地址', 'Address')}</h3>
        <p>${esc(site.name[c.lang])}</p>
        <p>${esc(site.address[c.lang])}</p>
        ${site.creditCode ? `<p class="gap">${t('统一社会信用代码：', 'Unified Social Credit Code: ')}${esc(site.creditCode)}</p>` : ''}
      </div>
    </div>
  </section>
  <section class="contact-section">
    <h2 class="typo-contact-h2">${t('产品与服务支持', 'Product &amp; Service Support')}</h2>
    <div class="contact-grid">
      <div>
        <h3 class="typo-contact-h3">${t(`${P} 支持`, `${P} Support`)}</h3>
        <p>${t('使用中遇到问题？先看看常见问题，或直接写信给我们。', 'Need help? Check the FAQ or write to us.')}</p>
        <p class="gap"><a class="more-link" href="${href('support/')}">${t('前往技术支持', 'Visit Support')}</a></p>
      </div>
      <div>
        <h3 class="typo-contact-h3">${t('隐私问题', 'Privacy')}</h3>
        <p>${t('了解我们如何收集、使用与保护你的信息。', 'Learn how we collect, use and protect your information.')}</p>
        <p class="gap"><a class="more-link" href="${href('privacy/')}">${t('阅读隐私政策', 'Read the Privacy Policy')}</a></p>
      </div>
    </div>
  </section>
</div>`,
  };
}

/* ---------- 隐私政策 ---------- */
function privacy(c) {
  const { t } = c;
  const S = (title, html) => `<details class="acc"><summary><h2 class="typo-acc">${title}</h2></summary><div class="acc-body">${html}</div></details>`;
  const zh = [
    ['我们收集哪些信息', `<p>我们只在提供服务所必需的范围内收集信息：</p><ul><li><strong>你主动提供的信息：</strong>当你通过邮件联系我们时，你提供的邮箱地址与邮件内容。</li><li><strong>使用服务时产生的信息：</strong>为保证应用正常运行，我们可能收集设备型号、操作系统版本、应用版本、崩溃日志等技术信息，这些信息不用于识别你的身份。</li><li><strong>本地存储的数据：</strong>游戏进度、设置等数据默认保存在你的设备本地。</li></ul><p>我们不会收集与服务无关的个人信息，也不会在你不知情的情况下收集精确位置、通讯录、照片等敏感信息。</p>`],
    ['我们如何使用信息', `<ul><li>提供、维护和改进我们的产品与服务；</li><li>排查故障、保障安全与稳定运行；</li><li>回复你的咨询与反馈；</li><li>遵守法律法规的要求。</li></ul><p>如需将信息用于本政策未载明的其他用途，我们会事先征得你的同意。</p>`],
    ['信息的共享、转让与公开披露', `<p>我们不会出售你的个人信息。除以下情形外，我们不会与第三方共享、转让或公开披露你的个人信息：</p><ul><li>事先获得你的明确同意；</li><li>根据法律法规、司法或行政机关的要求；</li><li>为提供服务所必需、且已在本政策或产品内告知的服务提供商（如应用商店、云服务商），我们会要求其按照不低于本政策的标准保护信息。</li></ul>`],
    ['信息的存储与保护', `<p>我们在中华人民共和国境内收集和产生的个人信息，原则上存储在中华人民共和国境内。我们仅在实现目的所必需的最短期限内保留信息，期满后删除或匿名化处理。</p><p>我们采取符合业界标准的安全措施保护信息，防止未经授权的访问、使用、修改或泄露。</p>`],
    ['你的权利', `<p>你有权查阅、复制、更正、删除你的个人信息，有权撤回同意、注销账号（如适用），并有权要求我们解释个人信息处理规则。你可以通过本政策末尾的联系方式行使上述权利，我们将在 15 个工作日内答复。</p>`],
    ['儿童个人信息保护', `<p>我们的部分产品可能被未成年人使用。若你是未满 14 周岁的儿童，请在监护人的陪同和同意下使用我们的产品。我们不会在未获得监护人同意的情况下主动收集儿童的个人信息；如发现误收集，我们会尽快删除。监护人可通过下方联系方式与我们联系。</p>`],
    ['第三方服务', `<p>我们的产品中可能包含指向第三方网站或服务的链接。第三方的信息处理行为适用其各自的隐私政策，我们建议你在使用前仔细阅读。</p>`],
    ['本政策的更新', `<p>我们可能适时更新本政策。更新后的政策将在本页面发布并注明更新日期；如有重大变更，我们会通过适当方式通知你。</p>`],
    ['联系我们', `<p>如对本政策或你的个人信息有任何疑问、意见或投诉，请联系：</p><p>${esc(site.name.zh)}<br>地址：${esc(site.address.zh)}<br>邮箱：<a href="mailto:${site.email}">${site.email}</a></p>`],
  ];
  const en = [
    ['Information we collect', `<p>We collect only what we need to provide our services:</p><ul><li><strong>Information you give us:</strong> your email address and message when you contact us by email.</li><li><strong>Information created when you use our services:</strong> to keep our apps working we may collect technical data such as device model, OS version, app version and crash logs. This data is not used to identify you.</li><li><strong>Data stored on your device:</strong> game progress and settings are stored locally on your device by default.</li></ul><p>We do not collect personal information unrelated to our services, and we never collect sensitive data such as precise location, contacts or photos without your knowledge.</p>`],
    ['How we use information', `<ul><li>To provide, maintain and improve our products and services;</li><li>To troubleshoot and keep our services secure and stable;</li><li>To respond to your questions and feedback;</li><li>To comply with applicable laws.</li></ul><p>We will ask for your consent before using information for any purpose not described here.</p>`],
    ['Sharing and disclosure', `<p>We do not sell your personal information. We do not share, transfer or disclose it except:</p><ul><li>With your explicit consent;</li><li>When required by law or by judicial or government authorities;</li><li>With service providers necessary to deliver our services (such as app stores and cloud providers), who must protect the information to a standard no lower than this policy.</li></ul>`],
    ['Storage and security', `<p>Personal information collected and generated in the People's Republic of China is stored in China. We keep it only as long as necessary for the purposes described, then delete or anonymize it.</p><p>We use industry-standard safeguards to protect information against unauthorized access, use, modification or disclosure.</p>`],
    ['Your rights', `<p>You may access, copy, correct or delete your personal information, withdraw consent, close your account where applicable, and ask us to explain how we process your information. Contact us using the details below and we will respond within 15 business days.</p>`],
    ["Children's privacy", `<p>Some of our products may be used by minors. If you are under 14, please use our products with the guidance and consent of a parent or guardian. We do not knowingly collect children's personal information without guardian consent, and we will delete any such information we learn we have collected. Guardians can contact us using the details below.</p>`],
    ['Third-party services', `<p>Our products may link to third-party websites or services. Their handling of information is governed by their own privacy policies, which we encourage you to read.</p>`],
    ['Changes to this policy', `<p>We may update this policy from time to time. The updated policy will be posted on this page with a new effective date, and we will notify you of material changes in an appropriate way.</p>`],
    ['Contact us', `<p>If you have questions, comments or complaints about this policy or your personal information, contact:</p><p>${esc(site.name.en)}<br>Address: ${esc(site.address.en)}<br>Email: <a href="mailto:${site.email}">${site.email}</a></p>`],
  ];
  const list = c.lang === 'zh' ? zh : en;
  return {
    title: t('隐私政策', 'Privacy Policy'),
    description: t(`${site.name.zh}隐私政策`, `${site.name.en} Privacy Policy`),
    body: `
<div class="wrap legal">
  <h1 class="typo-legal-title">${t('隐私政策', 'Privacy Policy')}</h1>
  <p class="legal-date">${t('更新日期：', 'Updated: ')}${site.privacyUpdated[c.lang]}</p>
  <div class="legal-intro">
    <p>${t(
      `${site.name.zh}（以下简称“我们”）深知个人信息对你的重要性。本政策说明我们在你使用我们的网站、应用（包括 ${P}）及相关服务时，如何收集、使用、存储和保护你的信息，以及你享有的权利。`,
      `${site.name.en} ("we") understands how important your personal information is. This policy explains how we collect, use, store and protect information when you use our website, apps (including ${P}) and related services, and the rights you have.`
    )}</p>
    <p>${t('如有任何疑问，请', 'If you have any questions, please ')}<a href="mailto:${site.email}">${t('联系我们', 'contact us')}</a>${t('。', '.')}</p>
  </div>
  <div class="accs">
    ${list.map(([h, b]) => S(h, b)).join('\n    ')}
  </div>
</div>`,
  };
}

/* ---------- 技术支持 ---------- */
function support(c) {
  const { t, href } = c;
  const Q = (q, a) => `<details class="acc"><summary><h3 class="typo-acc typo-acc-sm">${q}</h3></summary><div class="acc-body"><p>${a}</p></div></details>`;
  const faqs = c.lang === 'zh'
    ? [
        [`如何开始体验 ${P}？`, `目前 ${P} 提供桌面浏览器试玩版，使用电脑上的 Chrome、Edge 或 Safari 打开<a href="${site.demoUrl}" ${ext}>试玩页面</a>，点击“开始”即可。移动端版本正在研发中。`],
        ['游戏怎么操作？', 'WASD 移动、Shift 冲刺、Space 跳跃，鼠标转动镜头；F 互动，Tab 打开旅行护照，C 进入拍照模式，R 让鹦鹉 Kiwi 复读上一句英文。'],
        ['游戏进度保存在哪里？', '进度与设置保存在你当前浏览器（设备）本地，不会上传到服务器。清除浏览器数据或更换设备后，进度将无法保留。'],
        ['字幕可以切换吗？', '可以。在旅行护照中可切换“双语 / 仅英 / 关闭”三档字幕。'],
        ['画面卡顿或无法加载怎么办？', '请确认浏览器已更新到最新版本并开启硬件加速；关闭其他占用显卡的页面后刷新重试。如仍有问题，请把设备型号、系统与浏览器版本发送给我们。'],
        ['如何反馈问题或建议？', `发送邮件至 <a href="mailto:${site.email}">${site.email}</a>，最好附上截图与问题出现的步骤，我们会尽快回复。`],
      ]
    : [
        [`How do I try ${P}?`, `${P} is currently available as a desktop-browser demo. Open the <a href="${site.demoUrl}" ${ext}>demo page</a> in Chrome, Edge or Safari on a computer and click Start. A mobile version is in development.`],
        ['What are the controls?', 'WASD to move, Shift to sprint, Space to jump, mouse to look around. F to interact, Tab for the travel passport, C for photo mode, and R to have Kiwi the parrot repeat the last English line.'],
        ['Where is my progress saved?', 'Progress and settings are stored locally in your browser on this device and are not uploaded. Clearing browser data or switching devices will reset your progress.'],
        ['Can I change subtitles?', 'Yes. In the travel passport, choose bilingual, English only or off.'],
        ['The game stutters or will not load.', 'Update your browser and make sure hardware acceleration is on, close other graphics-heavy tabs and reload. If it still fails, send us your device model, OS and browser version.'],
        ['How do I send feedback?', `Email <a href="mailto:${site.email}">${site.email}</a>, ideally with screenshots and the steps that led to the problem. We will reply as soon as we can.`],
      ];
  return {
    title: t('技术支持', 'Support'),
    description: t(`${P} 与${site.short.zh}产品的技术支持与常见问题。`, `Support and FAQ for ${P} and other ${site.short.en} products.`),
    body: `
<div class="wrap support">
  <h1 class="typo-legal-title">${t('技术支持', 'Support')}</h1>
  <p class="legal-intro-one">${t(`${P} 与公司产品的使用帮助。`, `Help for ${P} and our other products.`)}</p>
  <div class="support-product reveal">
    <img src="${c.asset('img/title.jpg')}" alt="" width="1156" height="980" loading="lazy">
    <div>
      <h2 class="typo-card-headline">${P}</h2>
      <p>${t('桌面浏览器试玩版 · 移动端研发中', 'Desktop browser demo · mobile in development')}</p>
      <p class="gap"><a class="more-link" href="${site.demoUrl}" ${ext}>${t('打开试玩', 'Open the demo')}</a></p>
    </div>
  </div>
  <h2 class="typo-contact-h2 faq-title">${t('常见问题', 'Frequently Asked Questions')}</h2>
  <div class="accs">
    ${faqs.map(([q, a]) => Q(q, a)).join('\n    ')}
  </div>
  <section class="support-contact reveal">
    <h2 class="typo-card-headline">${t('仍需帮助？', 'Still need help?')}</h2>
    <p>${t('写信给我们，我们会尽快回复。', 'Write to us and we will get back to you soon.')}</p>
    <div class="ctas"><a class="btn" href="mailto:${site.email}">${t('发送邮件', 'Email us')}</a><a class="btn btn-secondary" href="${href('contact/')}">${t('其他联系方式', 'More contact options')}</a></div>
  </section>
</div>`,
  };
}

function notFound(c) {
  const { t, href } = c;
  return {
    title: t('页面未找到', 'Page Not Found'),
    description: '404',
    body: `
<div class="wrap legal notfound">
  <h1 class="typo-legal-title">${t('找不到这个页面。', 'The page you’re looking for can’t be found.')}</h1>
  <div class="ctas"><a class="btn" href="${href('')}">${t('返回首页', 'Go to home')}</a></div>
</div>`,
  };
}

export const pages = [
  ['', home],
  ['about/', about],
  ['business/', business],
  ['contact/', contact],
  ['privacy/', privacy],
  ['support/', support],
];
export { notFound };
