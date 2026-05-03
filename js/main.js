// Scroll fade-in
const fadeEls = document.querySelectorAll('section');
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => observer.observe(el));

// Sticky nav shadow
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  nav.style.boxShadow = window.scrollY > 10 ? '0 2px 20px rgba(0,0,0,0.5)' : 'none';
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Certificate lightbox
const lightbox = document.getElementById('lightbox');
const lightboxContent = document.getElementById('lightbox-content');

document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('click', () => {
    const src = card.getAttribute('data-cert');
    const type = card.getAttribute('data-type');

    if (type === 'image') {
      lightboxContent.innerHTML = `<img src="${src}" alt="Certificate" />`;
    } else if (type === 'pdf') {
      const isMobile = window.innerWidth <= 768;
      if (isMobile) {
        lightboxContent.innerHTML = `
          <div style="text-align:center; padding: 2rem;">
            <p style="color:#999; font-family:'IBM Plex Mono',monospace; font-size:0.85rem; margin-bottom:1.5rem;">
              PDF preview not available on mobile.
            </p>
            <a href="${src}" target="_blank" style="color:#00ffe7; font-family:'IBM Plex Mono',monospace; font-size:0.85rem; border:1px solid #00ffe7; padding:0.6rem 1.5rem;">
              Open PDF ↗
            </a>
          </div>`;
      } else {
        lightboxContent.innerHTML = `<iframe src="${src}"></iframe>`;
      }
    }

    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('lightbox-open');
  });
});

// Close lightbox
document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
document.querySelector('.lightbox-overlay').addEventListener('click', closeLightbox);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

function closeLightbox() {
  lightbox.classList.remove('active');
  lightboxContent.innerHTML = '';
  document.body.style.overflow = '';
  document.body.classList.remove('lightbox-open');
}



// Cursor tooltip for cert cards
const cursorTooltip = document.getElementById('cursor-tooltip');

document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    cursorTooltip.classList.add('visible');
  });

  card.addEventListener('mousemove', (e) => {
    cursorTooltip.style.left = e.clientX + 'px';
    cursorTooltip.style.top = e.clientY + 'px';
  });

  card.addEventListener('mouseleave', () => {
    cursorTooltip.classList.remove('visible');
  });
});