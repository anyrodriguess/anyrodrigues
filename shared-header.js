// Shared compact Windows-style portfolio header.
(() => {
  const script = document.currentScript;
  script.insertAdjacentHTML('beforebegin', `<div id="global-site-header" class="compact-portfolio-header">
    <div class="portfolio-titlebar"><span>Any Rodrigues — Scientific Portfolio</span><span class="portfolio-chrome" aria-hidden="true"><span>_</span><span>□</span><span>×</span></span></div>
    <nav class="portfolio-menu" aria-label="Main navigation">
      <a href="index.html">Home</a><a href="research.html">Research</a><a href="projects.html">Projects</a><a href="mailto:anycgrodrigues@gmail.com">Contact</a>
    </nav>
  </div>`);
  const page = location.pathname.split('/').pop() || 'index.html';
  const section = ['crtd.html','dzne.html','neurodegenerative-disease-models.html'].includes(page) ? 'research.html' : page === 'neurodose.html' ? 'projects.html' : page;
  document.querySelectorAll('#global-site-header .portfolio-menu a').forEach(a => {
    if (a.getAttribute('href') === section) a.setAttribute('aria-current', page === section ? 'page' : 'location');
  });
})();
