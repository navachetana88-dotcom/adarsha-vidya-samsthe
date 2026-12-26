(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  if (nav) {
    const currentUrl = new URL(location.href);
    const normalizePath = pathname => {
      const path = pathname.replace(/\/+$/, '') || '/';
      return path.endsWith('/index.html') ? path.slice(0, -'/index.html'.length) || '/' : path;
    };
    const matchingLinks = [...nav.querySelectorAll('a[href]')].filter(link => {
      const linkUrl = new URL(link.href, currentUrl);
      return linkUrl.origin === currentUrl.origin &&
        normalizePath(linkUrl.pathname) === normalizePath(currentUrl.pathname);
    });
    const currentLink = matchingLinks.find(link => !link.closest('.dropdown')) || matchingLinks[0];
    if (currentLink) {
      currentLink.setAttribute('aria-current', 'page');
      currentLink.closest('details')?.classList.add('current-page');
    }
  }

  const tickerTrack = document.querySelector('.ticker-track');
  if (tickerTrack) {
    const tickerGroup = document.createElement('div');
    tickerGroup.className = 'ticker-group';
    [...tickerTrack.children].forEach(item => tickerGroup.append(item));
    const repeatedGroup = tickerGroup.cloneNode(true);
    repeatedGroup.setAttribute('aria-hidden', 'true');
    tickerTrack.replaceChildren(tickerGroup, repeatedGroup);
  }

  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });
})();
