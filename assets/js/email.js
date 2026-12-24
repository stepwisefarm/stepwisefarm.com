// Spam robots never see the whole email address: the page holds the first half and styles.css holds the rest.
// When a person points at, touches, tabs to or starts selecting the address, this joins it and makes it a real email link.
(() => {
  const link = document.querySelector('.email');
  const rest = link.querySelector('.rest');

  link.setAttribute('role', 'link');
  link.tabIndex = 0;

  const join = () => {
    if (link.href) return;
    const ending = getComputedStyle(rest, '::before').content.replace(/["'\s]/g, '');
    if (!ending.startsWith('@')) return; // the stylesheet didn't load
    rest.textContent = ending;
    rest.className = '';
    link.href = 'mailto:' + link.textContent.trim();
  };

  for (const type of ['pointerover', 'pointerdown', 'touchstart', 'focus']) {
    link.addEventListener(type, join, { passive: true });
  }
  document.addEventListener('selectstart', join);
  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey) join();
  });

  // Screen readers can click without pointing or focusing first.
  link.addEventListener('click', (event) => {
    if (link.href) return;
    event.preventDefault();
    join();
    if (link.href) location.href = link.href;
  });
})();
