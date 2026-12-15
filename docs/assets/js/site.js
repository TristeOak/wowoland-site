(() => {
  // 移动端菜单
  const burger = document.querySelector('.gn-burger');
  if (burger) {
    const set = (open) => {
      document.body.classList.toggle('nav-open', open);
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', () => set(burger.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => e.key === 'Escape' && set(false));
    document.querySelectorAll('.gn-menu a').forEach((a) => a.addEventListener('click', () => set(false)));
    matchMedia('(min-width: 834px)').addEventListener('change', (m) => m.matches && set(false));
  }

  // 进场淡入
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-visible'));
  }

  // 画廊左右翻页
  document.querySelectorAll('.gallery-wrap').forEach((wrap) => {
    const list = wrap.querySelector('.gallery');
    const prev = wrap.querySelector('.paddle-prev');
    const next = wrap.querySelector('.paddle-next');
    const step = () => (list.querySelector('.gcard')?.getBoundingClientRect().width || 400) + 20;
    const update = () => {
      prev.disabled = list.scrollLeft <= 2;
      next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
    };
    prev.addEventListener('click', () => list.scrollBy({ left: -step() }));
    next.addEventListener('click', () => list.scrollBy({ left: step() }));
    list.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  });
})();
