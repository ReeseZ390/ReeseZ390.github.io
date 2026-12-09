// Add your final PDF at assets/cv.pdf. No code or configuration change needed.
async function enableCV() {
  const link = document.getElementById('cv-download');
  try {
    const response = await fetch(link.href, { method: 'HEAD', cache: 'no-store' });
    // Check the type as some static hosts return an HTML fallback for missing files.
    if (!response.ok || !response.headers.get('content-type')?.includes('application/pdf')) return;
    link.hidden = false;
    document.getElementById('cv-pending').hidden = true;
    document.getElementById('cv-note').textContent = 'Curriculum vitae · PDF';
  } catch {
    // Keep the honest “coming soon” state when offline or without a PDF.
  }
}
enableCV();
document.getElementById('year').textContent = new Date().getFullYear();

// Keep the research toolbar below the header as its height changes.
const siteHeader = document.querySelector('.site-header');
function updateHeaderOffset() {
  document.documentElement.style.setProperty('--site-header-height', `${siteHeader.getBoundingClientRect().height}px`);
}
updateHeaderOffset();
if ('ResizeObserver' in window) new ResizeObserver(updateHeaderOffset).observe(siteHeader);
else window.addEventListener('resize', updateHeaderOffset);

// Only the research region changes; all projects remain readable without JS.
function initializeResearchCarousel() {
  const carousel = document.querySelector('.research-carousel');
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll('.research-item')];
  const navigation = carousel.querySelector('.research-navigation');
  const position = document.getElementById('research-position');
  const label = document.getElementById('research-label');
  if (slides.length < 2) return;
  let current = 0;

  function showProject(index, direction = 0) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.classList.remove('enter-from-left', 'enter-from-right');
      slide.hidden = slideIndex !== current;
    });
    const active = slides[current];
    // Restart a short directional entrance even when changing projects quickly.
    if (direction) {
      void active.offsetWidth;
      active.classList.add(direction > 0 ? 'enter-from-right' : 'enter-from-left');
    }
    position.textContent = `${current + 1} / ${slides.length}`;
    label.textContent = active.dataset.projectLabel;
    // A project switched midway through reading should start below its controls.
    if (direction) {
      const toolbar = carousel.querySelector('.research-toolbar');
      const offset = siteHeader.getBoundingClientRect().height + toolbar.offsetHeight + 12;
      if (active.getBoundingClientRect().top < offset) {
        window.scrollTo({ top: window.scrollY + active.getBoundingClientRect().top - offset, behavior: 'instant' });
      }
    }
  }

  document.getElementById('research-previous').addEventListener('click', () => showProject(current - 1, -1));
  document.getElementById('research-next').addEventListener('click', () => showProject(current + 1, 1));
  // Limit shortcuts to the controls so diagram scrolling keeps its arrow keys.
  navigation.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft') showProject(current - 1, -1);
    else if (event.key === 'ArrowRight') showProject(current + 1, 1);
    else if (event.key === 'Home') showProject(0, -1);
    else if (event.key === 'End') showProject(slides.length - 1, 1);
    else return;
    event.preventDefault();
  });

  carousel.classList.add('is-enhanced');
  showProject(0);
  navigation.hidden = false;
}
initializeResearchCarousel();

if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('nav a')];
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    if (!visible.length) return;
    const current = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0].target.id;
    links.forEach(link => {
      if (link.hash === `#${current}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
}
