const navigation = document.querySelector('#main-nav');
const menuToggle = document.querySelector('.menu-toggle');
const mobileLayout = window.matchMedia('(max-width: 850px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
}

function syncMenu() {
  if (!mobileLayout.matches && document.activeElement === menuToggle) {
    navigation.querySelector('a').focus();
  }
  menuToggle.hidden = !mobileLayout.matches;
  if (mobileLayout.matches && navigation.contains(document.activeElement)) {
    menuToggle.focus();
  }
  setMenu(false);
}

document.documentElement.classList.add('has-js');
syncMenu();
mobileLayout.addEventListener('change', syncMenu);

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') === 'false');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    setMenu(false);
    menuToggle.focus();
  }
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !navigation.classList.contains('is-open')) return;
  const section = document.querySelector(link.hash);
  section.setAttribute('tabindex', '-1');
  section.focus({ preventScroll: true });
  setMenu(false);
});

const sectionLinks = [...navigation.querySelectorAll('a')];
const sections = sectionLinks.map((link) => document.querySelector(link.hash));
const header = document.querySelector('.site-header');
let scrollFrame = 0;

function updateCurrentSection() {
  scrollFrame = 0;
  const threshold = header.offsetHeight + 36;
  const section = sections.findLast((item) => item.getBoundingClientRect().top <= threshold);
  const root = document.documentElement;
  const atBottom = window.scrollY > 0 && root.scrollHeight - window.innerHeight - window.scrollY < 3;
  const anchoredSection = sections.find((item) => '#' + item.id === window.location.hash);
  const anchorVisible = anchoredSection && anchoredSection.getBoundingClientRect().top >= header.offsetHeight &&
    anchoredSection.getBoundingClientRect().top < window.innerHeight;
  const bottomSection = anchorVisible ? anchoredSection : sections.at(-1);
  const current = atBottom ? bottomSection : section ?? sections[0];
  sectionLinks.forEach((link) => {
    if (link.hash === '#' + current.id) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function queueSectionUpdate() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateCurrentSection);
}

window.addEventListener('scroll', queueSectionUpdate, { passive: true });
window.addEventListener('resize', queueSectionUpdate);
window.addEventListener('hashchange', queueSectionUpdate);
updateCurrentSection();

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-entering');
      revealObserver.unobserve(entry.target);
    }
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
}
