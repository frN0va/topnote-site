// TopNote site: shared script for the launch pages.
// At launch, fill in SITE below. Nothing else in the pages needs to change for the App Store link.
const SITE = {
  // The app's App Store address, e.g. https://apps.apple.com/us/app/topnote/id0000000000. Empty until the listing exists.
  appStoreUrl: '',
  // Reviews you have permission to quote, e.g. { text: '…', who: 'Name, App Store review' }.
  // The Reviews section stays hidden while this is empty, so nothing made-up can show.
  reviews: [],
};

{
  // Store buttons: swap the "Coming soon" note for Apple's own badge once there's a link.
  // Put Apple's badge file at images/app-store-badge.svg (from Apple's App Store Marketing Tools).
  if (SITE.appStoreUrl) {
    for (const el of document.querySelectorAll('[data-get]')) {
      const a = document.createElement('a');
      a.className = 'badge';
      a.href = SITE.appStoreUrl;
      const img = document.createElement('img');
      img.src = 'images/app-store-badge.svg';
      img.alt = 'Download on the App Store';
      img.height = 48;
      a.append(img);
      el.replaceWith(a);
    }
    for (const a of document.querySelectorAll('a[data-store]')) a.href = SITE.appStoreUrl;
  }

  // Reviews: only real ones, only when there are some.
  const rv = document.getElementById('reviews');
  if (rv && SITE.reviews.length) {
    const list = rv.querySelector('.quotes');
    for (const r of SITE.reviews) {
      const fig = document.createElement('figure');
      const q = document.createElement('blockquote');
      q.textContent = r.text;
      const c = document.createElement('figcaption');
      c.textContent = r.who;
      fig.append(q, c);
      list.append(fig);
    }
    rv.hidden = false;
  }

  // Header gets a hairline once the page scrolls.
  const top = document.querySelector('.top');
  if (top) {
    const on = () => top.classList.toggle('scrolled', scrollY > 8);
    on(); addEventListener('scroll', on, { passive: true });
  }

  // Preview helper: outlines placeholders and lists what's left before launch.
  const live = /^(www\.)?gettopnote\.app$/.test(location.hostname) && !new URLSearchParams(location.search).has('preview');
  if (!live) {
    document.documentElement.classList.add('preview');
    const items = [...new Set([...document.querySelectorAll('[data-tbd]')].map((e) => e.dataset.tbd))];
    if (!SITE.appStoreUrl) items.unshift('App Store link and Apple’s badge (set appStoreUrl in site.js)');
    if (!SITE.reviews.length && rv) items.push('Reviews: none yet, so that section stays hidden');
    const uniq = [...new Set(items)];
    if (uniq.length) {
      const bar = document.createElement('div');
      bar.id = 'tbdbar';
      bar.setAttribute('role', 'note');
      const head = document.createElement('div');
      head.innerHTML = '<b>Preview.</b> ';
      head.append(`${uniq.length} placeholder${uniq.length > 1 ? 's' : ''} still need real values before launch (dashed outlines). `);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = 'Show list';
      const ul = document.createElement('ul');
      ul.hidden = true;
      for (const t of uniq) { const li = document.createElement('li'); li.textContent = t; ul.append(li); }
      btn.addEventListener('click', () => { ul.hidden = !ul.hidden; btn.textContent = ul.hidden ? 'Show list' : 'Hide list'; setH(); });
      head.append(btn);
      bar.append(head, ul);
      document.body.prepend(bar);
      const setH = () => document.documentElement.style.setProperty('--barh', bar.offsetHeight + 'px');
      setH(); addEventListener('resize', setH);
    }
  }

  // Demo video: respect Reduce Motion.
  const v = document.getElementById('demo');
  if (v) {
    const rm = matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => { if (rm.matches) { v.removeAttribute('autoplay'); v.pause(); v.currentTime = 0; } else { v.play().catch(() => {}); } };
    apply(); rm.addEventListener('change', apply);
  }
}
