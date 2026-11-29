(() => {
  const sidebar = document.getElementById('sidebar');
  const menuBtn = document.querySelector('.menu-toggle');
  const filter = document.getElementById('toc-filter');
  const toTop = document.getElementById('to-top');
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();

  // mobile sidebar
  if (menuBtn) {
    menuBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
    document.querySelectorAll('.toc a').forEach(a =>
      a.addEventListener('click', () => sidebar.classList.remove('open')));
    document.querySelector('.content').addEventListener('click', () => sidebar.classList.remove('open'));
  }

  // TOC filter (accent/case-insensitive)
  filter.addEventListener('input', () => {
    const q = norm(filter.value.trim());
    document.querySelectorAll('.toc li').forEach(li => {
      li.classList.toggle('hidden', q !== '' && !norm(li.textContent).includes(q));
    });
  });

  // scroll-spy: highlight the TOC entry for the heading currently in view
  const links = new Map();
  document.querySelectorAll('.toc a').forEach(a => links.set(a.getAttribute('href').slice(1), a));
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      document.querySelectorAll('.toc a.active').forEach(x => x.classList.remove('active'));
      const link = links.get(e.target.id);
      if (link) link.classList.add('active');
    });
  }, { rootMargin: '0px 0px -70% 0px', threshold: 0 });
  links.forEach((_, id) => { const h = document.getElementById(id); if (h) spy.observe(h); });

  // copy buttons for code blocks
  document.querySelectorAll('.copy').forEach(btn => btn.addEventListener('click', async () => {
    const code = btn.parentElement.querySelector('code').innerText;
    try {
      await navigator.clipboard.writeText(code);
      btn.textContent = 'Đã chép';
    } catch (err) {
      btn.textContent = 'Lỗi';
    }
    setTimeout(() => { btn.textContent = 'Sao chép'; }, 1500);
  }));

  // back-to-top
  window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 600), { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
