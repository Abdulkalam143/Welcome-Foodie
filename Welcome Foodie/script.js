// ── CDN LINKS (add to <head>) ──
// <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
// <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
// <link  href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css" rel="stylesheet"/>
// <script src="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js"></script>

// ═══════════════════════════════
// 1. PAGE LOADER
// ═══════════════════════════════
window.addEventListener('load', () => {
  if (typeof gsap !== "undefined") {
    gsap.to('#loader', {
      opacity: 0,
      duration: 0.6,
      delay: 0.8,
      onComplete: () => {
        document.getElementById('loader').style.display = 'none';
      }
    });
  } else {
    document.getElementById('loader').style.display = 'none';
  }

  initHeroAnimations();
});

// ═══════════════════════════════
// 2. HERO GSAP ANIMATIONS
// ═══════════════════════════════
function initHeroAnimations() {
  const tl = gsap.timeline({ delay: 1.1 });

  // Section label fades in
  tl.to('#hero-label', {
    opacity: 1, y: 0, duration: 0.6, ease: 'power3.out',
    from: { y: 20 }
  });

  // Heading slides up
  tl.fromTo('#hero-heading',
    { opacity: 0, y: 60 },
    { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
    '-=0.3'
  );

  // Subheading fades in
  tl.fromTo('#hero-sub',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
    '-=0.5'
  );

  // Buttons bounce in
  tl.fromTo('#hero-btns',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.7)' },
    '-=0.4'
  );

  // Stats slide up
  tl.fromTo('#hero-stats',
    { opacity: 0, y: 30, scale: 0.96 },
    { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'power3.out' },
    '-=0.3'
  );

  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  // Floating emojis parallax on scroll
  gsap.to('.float-item', {
    y: -60,
    scrollTrigger: {
      trigger: 'body',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5
    },
    stagger: 0.1,
    ease: 'none'
  });
}

// ═══════════════════════════════
// 3. NAVBAR SCROLL EFFECT
// ═══════════════════════════════
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ═══════════════════════════════
// 4. AOS (ANIMATE ON SCROLL)
// ═══════════════════════════════
AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true,
  offset: 80
});

// ═══════════════════════════════
// 5. TESTIMONIAL CAROUSEL
// ═══════════════════════════════
let currentSlide = 0;
const slides = document.querySelectorAll('.review-slide');
const dots   = document.querySelectorAll('.dot');
const total  = slides.length;

function goToSlide(n) {
  currentSlide = (n + total) % total;
  document.getElementById('carousel').style.transform =
    `translateX(-${currentSlide * 100}%)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

// Auto-advance every 5 seconds
setInterval(nextSlide, 5000);