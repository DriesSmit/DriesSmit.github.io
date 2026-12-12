(() => {
  const nav = document.getElementById('sideNav');
  const button = nav.querySelector('.navbar-toggler');
  const menu = document.getElementById(button.getAttribute('aria-controls'));
  const links = [...menu.querySelectorAll('.nav-link')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('show', open);
  }

  button.addEventListener('click', () => setOpen(!menu.classList.contains('show')));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('show')) {
      setOpen(false);
      button.focus();
    }
  });
  nav.addEventListener('focusout', event => {
    if (event.relatedTarget && !nav.contains(event.relatedTarget)) setOpen(false);
  });

  // Keep native fragment navigation, including browser history and deep links.
  let current;
  function highlightSection() {
    const threshold = button.offsetWidth ? 80 : 10;
    const active = sections.reduce((index, section, i) =>
      section.getBoundingClientRect().top <= threshold ? i : index, 0);
    if (current === links[active]) return;
    if (current) {
      current.classList.remove('active');
      current.removeAttribute('aria-current');
    }
    current = links[active];
    current.classList.add('active');
    current.setAttribute('aria-current', 'location');
  }

  window.addEventListener('scroll', highlightSection, { passive: true });
  window.addEventListener('resize', highlightSection);
  window.addEventListener('load', highlightSection);
  highlightSection();
})();
