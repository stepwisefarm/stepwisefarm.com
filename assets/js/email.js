// The page shows the email address split around "at", so spam robots never see it whole.
// When a person points at, touches, tabs to or starts selecting the address, this joins it and makes it a real email link.
(() => {
  const link = document.querySelector('.email');
  const at = link.querySelector('.at');

  link.setAttribute('role', 'link');
  link.setAttribute('aria-label', 'Email ' + link.textContent.trim());
  link.tabIndex = 0;

  const join = () => {
    if (link.href) return;
    at.textContent = '@';
    at.className = '';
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
    location.href = link.href;
  });
})();
