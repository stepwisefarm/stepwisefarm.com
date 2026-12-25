// Once the header has scrolled up behind the links, the links get a frame and the small logo (.floating in styles.css).
// Without this script they still follow the page, just unframed.
(() => {
  const nav = document.querySelector('nav');
  new IntersectionObserver((entries) => {
    nav.classList.toggle('floating', !entries.at(-1).isIntersecting);
  }, { rootMargin: '-58px 0px 0px' }).observe(document.querySelector('.top'));
})();
