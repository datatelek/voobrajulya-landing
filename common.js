// ===== THEME TOGGLE =====
(function () {
  const html = document.documentElement;
  let theme = html.getAttribute('data-theme') ||
    (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light');
  html.setAttribute('data-theme', theme);

  const toggles = document.querySelectorAll('[data-theme-toggle]');
  function updateIcon() {
    toggles.forEach(t => {
      t.innerHTML = theme === 'dark'
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    });
  }
  updateIcon();
  toggles.forEach(t => t.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', theme);
    updateIcon();
  }));
})();

// ===== STICKY HEADER =====
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

// ===== STICKY MOBILE CTA =====
const stickyCta = document.querySelector('.sticky-cta');
if (stickyCta) {
  const hero = document.querySelector('.hero');
  if (hero) {
    const obs = new IntersectionObserver(([e]) => {
      stickyCta.classList.toggle('visible', !e.isIntersecting);
    }, { threshold: 0.1 });
    obs.observe(hero);
  }
}

// ===== MOBILE NAV =====
const btnMenu = document.querySelector('.btn-menu');
const mobileNav = document.querySelector('.mobile-nav');
if (btnMenu && mobileNav) {
  btnMenu.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    btnMenu.setAttribute('aria-expanded', isOpen);
  });
  // Close on nav link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileNav.classList.remove('open'));
  });
}

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => revealObs.observe(el));
}

// ===== FAQ ACCORDION =====
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const answer = btn.nextElementSibling;
    const isOpen = btn.classList.toggle('open');
    answer.style.maxHeight = isOpen ? answer.scrollHeight + 'px' : '0';
  });
});

// ===== UTM tracking helper =====
function getUtmParams() {
  const params = new URLSearchParams(window.location.search);
  const utmKeys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
  const result = {};
  utmKeys.forEach(k => { if (params.get(k)) result[k] = params.get(k); });
  return result;
}

// ===== LIGHTBOX =====
(function () {
  const overlay = document.getElementById('lightbox');
  if (!overlay) return;
  const img = document.getElementById('lbImg');
  const closeBtn = document.getElementById('lbClose');
  const prevBtn = document.getElementById('lbPrev');
  const nextBtn = document.getElementById('lbNext');
  const items = Array.from(document.querySelectorAll('.gallery-item[data-img]'));
  let current = 0;

  function open(idx) {
    current = idx;
    img.src = items[idx].dataset.img;
    img.alt = items[idx].querySelector('img')?.alt || '';
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    img.src = '';
  }
  function prev() { open((current - 1 + items.length) % items.length); }
  function next() { open((current + 1) % items.length); }

  items.forEach((el, i) => el.addEventListener('click', () => open(i)));
  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', prev);
  nextBtn?.addEventListener('click', next);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => {
    if (!overlay.classList.contains('active')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  });
})();

// Append UTM to all yclients links
document.querySelectorAll('a[href*="yclients.com"]').forEach(link => {
  const utms = getUtmParams();
  if (Object.keys(utms).length) {
    const url = new URL(link.href);
    Object.entries(utms).forEach(([k,v]) => url.searchParams.set(k, v));
    link.href = url.toString();
  }
});
