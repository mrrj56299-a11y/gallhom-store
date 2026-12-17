/* Injects the shared header, footer and floating WhatsApp button on every page. */
(function () {
  const WA_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.76.46 3.47 1.32 5L2 22l5.25-1.38a10.9 10.9 0 0 0 5.79 1.7h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.16c-.25.7-1.45 1.35-2.01 1.42-.41.05-.95.09-1.54-.1-.35-.12-.8-.29-1.37-.56-2.4-1.07-3.98-3.52-4.11-3.69-.13-.16-1.06-1.4-1.06-2.66 0-.81.33-1.52.73-1.91.13-.13.29-.31.49-.3.25.01.55.05.79.08.26.03.48.06.69.32.21.28.85 1.21.93 1.3.08.1.14.22.03.36-.11.15-.16.23-.33.36-.16.12-.21.22-.33.36-.12.14-.25.29-.11.56.14.28.61 1.08 1.3 1.74.89.85 1.66 1.11 1.94 1.24.28.13.44.11.6-.06.17-.17.68-.79.87-1.06.19-.27.38-.24.64-.14.26.1 1.65.78 1.93.93.28.14.46.21.54.33.07.12.07.68-.18 1.39Z"/></svg>`;

  const header = `
  <header class="site-header">
    <div class="container nav">
      <a href="index.html" class="logo">GALL<span class="l-dot">HOM</span>
        <span class="l-sub">STORE</span>
      </a>
      <button class="menu-btn" aria-label="menu">☰</button>
      <nav class="nav-links">
        <a href="index.html" data-nav="home" data-i18n="nav.home"></a>
        <a href="products.html" data-nav="products" data-i18n="nav.products"></a>
        <a href="about.html" data-nav="about" data-i18n="nav.about"></a>
        <a href="blog.html" data-nav="blog" data-i18n="nav.blog"></a>
        <a href="contact.html" data-nav="contact" data-i18n="nav.contact"></a>
        <a href="policies.html" data-nav="policies" data-i18n="policies.title"></a>
      </nav>
      <div class="controls">
        <div class="cur-switch" id="curSwitch"></div>
        <button class="chip" id="langToggle" aria-label="switch language"></button>
      </div>
    </div>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="logo" style="font-size:1.6rem">GALL<span class="l-dot">HOM</span></div>
          <p data-i18n="footer.tagline" style="margin-top:14px"></p>
          <div class="socials">
            <a class="js-social-instagram" href="#" aria-label="Instagram" target="_blank" rel="noopener">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
            </a>
            <a class="js-social-facebook" href="#" aria-label="Facebook" target="_blank" rel="noopener">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 9h4l-.5 4H14v12M4 10h4v4h4V4h4"/></svg>
            </a>
          </div>
        </div>
        <div>
          <h4 data-i18n="footer.links"></h4>
          <ul class="footer-links">
            <li><a href="products.html" data-i18n="nav.products"></a></li>
            <li><a href="about.html" data-i18n="nav.about"></a></li>
            <li><a href="blog.html" data-i18n="nav.blog"></a></li>
            <li><a href="policies.html" data-i18n="policies.title"></a></li>
          </ul>
        </div>
        <div>
          <h4 data-i18n="footer.contact"></h4>
          <ul class="footer-links">
            <li><a class="js-wa-float" href="#" style="color:inherit">WhatsApp</a></li>
            <li style="color:var(--muted);font-size:.92rem"><span class="js-email"></span></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span data-i18n="footer.rights"></span>
        <span data-i18n="footer.note"></span>
      </div>
    </div>
  </footer>`;

  const wa = `<a class="wa-float js-wa-float" aria-label="WhatsApp">${WA_SVG}</a>`;

  const bgFlow = `<div class="bg-flow" aria-hidden="true">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="blob blob-3"></div>
  </div>`;

  document.body.insertAdjacentHTML('afterbegin', bgFlow + header);
  document.body.insertAdjacentHTML('beforeend', footer + wa);
})();
