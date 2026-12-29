// Replace this address with the inbox that should receive portfolio inquiries.
const contactEmail = 'kiranms880@gmail.com';

const header = document.getElementById('header');
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const scrollUp = document.getElementById('scroll-up');

function setMenuOpen(open) {
  navMenu.classList.toggle('show-menu', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

navToggle.addEventListener('click', () => setMenuOpen(!navMenu.classList.contains('show-menu')));
navClose.addEventListener('click', () => setMenuOpen(false));
navMenu.querySelectorAll('.nav__link').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenuOpen(false);
});
document.addEventListener('click', (event) => {
  if (navMenu.classList.contains('show-menu') && !navMenu.contains(event.target) && !navToggle.contains(event.target)) {
    setMenuOpen(false);
  }
});

function updateScrollUI() {
  const pageY = window.scrollY;
  header.classList.toggle('header--shadow', pageY >= 50);
  scrollUp.classList.toggle('show-scroll', pageY >= 400);
}

window.addEventListener('scroll', updateScrollUI, { passive: true });
updateScrollUI();

const sections = [...document.querySelectorAll('main section[id]')];
const navLinks = [...document.querySelectorAll('.nav__link')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle('active-link', link.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((section) => sectionObserver.observe(section));
}

document.getElementById('copyright-year').textContent = new Date().getFullYear();
document.querySelectorAll('.contact__email, .footer__social a[aria-label="Email"]').forEach((link) => {
  link.href = `mailto:${contactEmail}`;
  if (link.classList.contains('contact__email')) link.innerHTML = `<i class="ri-mail-line"></i> ${contactEmail}`;
});

const contactForm = document.getElementById('contact-form');
const contactStatus = document.getElementById('contact-status');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const name = String(formData.get('name')).trim();
  const email = String(formData.get('email')).trim();
  const message = String(formData.get('message')).trim();
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  contactStatus.textContent = `Opening your email app to send this message to ${contactEmail}.`;
  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
});

// Lightweight reveal animation; the page remains visible if observers are unavailable.
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealItems = document.querySelectorAll('.about__data, .about__image-wrap, .skills__data, .skills__content, .service-card, .project-card, .contact__content, .contact__form');
  revealItems.forEach((item) => item.classList.add('reveal'));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
}
