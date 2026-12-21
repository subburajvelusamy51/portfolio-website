// main.js : navigation, scroll effects, lightbox and interactions.
// Vanilla JavaScript only.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  // ---------- Mobile menu (hamburger) ----------
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('nav-links');

  function setMenu(open) {
    hamburger.classList.toggle('open', open);
    navLinks.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  }

  hamburger.addEventListener('click', function () {
    setMenu(!navLinks.classList.contains('open'));
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      setMenu(false);
    });
  });

  // ---------- Scroll-triggered reveal (IntersectionObserver) ----------
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealItems.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ---------- Active nav link while scrolling ----------
  var sections = document.querySelectorAll('main section[id]');
  var links = navLinks.querySelectorAll('a');
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (section) { spy.observe(section); });
  }

  // ---------- Journey: "Show more" toggle ----------
  document.querySelectorAll('.toggle-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var more = btn.parentElement.querySelector('.timeline-more');
      var open = more.classList.toggle('open');
      btn.textContent = open ? 'Show less' : 'Show more';
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // ---------- Family: flip cards (tap / keyboard support) ----------
  document.querySelectorAll('.flip-card').forEach(function (card) {
    function flip() { card.classList.toggle('flipped'); }
    card.addEventListener('click', flip);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flip();
      }
    });
  });

  // ---------- Hobbies: lightbox ----------
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbTitle = document.getElementById('lightbox-title');
  var lbText = document.getElementById('lightbox-text');
  var lbClose = document.getElementById('lightbox-close');
  var lastFocused = null;

  function openLightbox(card) {
    lastFocused = card;
    lbImg.src = card.dataset.img;
    lbImg.alt = card.dataset.title + ' illustration';
    lbTitle.textContent = card.dataset.title;
    lbText.textContent = card.dataset.full;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused) { lastFocused.focus(); }
  }

  document.querySelectorAll('.hobby-card').forEach(function (card) {
    card.addEventListener('click', function () { openLightbox(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) { closeLightbox(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lightbox.hidden) { closeLightbox(); }
  });

  // ---------- Footer: auto year + back to top ----------
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('to-top').addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
