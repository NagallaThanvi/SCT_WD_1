// ===========================
// NAVIGATION & SCROLL BEHAVIOR
// ===========================

const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

/**
 * Update navbar style based on scroll position
 * Adds 'scrolled' class when user scrolls down
 */
function handleScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Update active nav link based on current section
  updateActiveNavLink();

  // Reveal elements on scroll
  revealOnScroll();
}

/**
 * Toggle mobile menu visibility
 */
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

/**
 * Close mobile menu when a link is clicked
 */
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

/**
 * Update active navigation link based on scroll position
 * Highlights the nav item corresponding to the current visible section
 */
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section');
  let currentSection = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    // Check if section is in viewport
    if (window.scrollY >= sectionTop - 200) {
      currentSection = section.getAttribute('id');
    }
  });

  // Update active class for nav links
  navLinks.forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

/**
 * Reveal elements when they come into viewport
 * Uses Intersection Observer for better performance
 */
function revealOnScroll() {
  const elements = document.querySelectorAll('.reveal-on-scroll');

  elements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementHeight = element.getBoundingClientRect().height;

    if (elementTop < window.innerHeight - elementHeight / 2) {
      element.classList.add('visible');
    }
  });
}

// ===========================
// FORM HANDLING
// ===========================

/**
 * Handle contact form submission
 */
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Simple validation
    if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
      alert('Please fill in all fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    // Success message
    alert(
      `Thank you, ${name}! Your message has been sent. We'll get back to you soon.`
    );

    // Reset form
    contactForm.reset();
  });
}

// ===========================
// SMOOTH SCROLLING
// ===========================

/**
 * Smooth scrolling for anchor links (already handled by CSS scroll-behavior)
 * This enhances it with additional tracking
 */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');

    // Only prevent default for valid section links
    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }
  });
});

// ===========================
// SCROLL EVENT LISTENER
// ===========================

/**
 * Attach scroll event listener with throttling for better performance
 */
let scrollTimeout;
window.addEventListener('scroll', () => {
  if (scrollTimeout) {
    window.cancelAnimationFrame(scrollTimeout);
  }

  scrollTimeout = window.requestAnimationFrame(() => {
    handleScroll();
  });
});

// ===========================
// INITIALIZATION
// ===========================

/**
 * Initialize on page load
 */
window.addEventListener('DOMContentLoaded', () => {
  // Initial check for active link
  updateActiveNavLink();

  // Initial reveal check
  revealOnScroll();

  // Log initialization
  console.log('Landing page initialized successfully');
});

// ===========================
// UTILITY: INTERSECTION OBSERVER
// ===========================

/**
 * Alternative approach using Intersection Observer API
 * More efficient for large number of elements
 */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px',
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && entry.target.classList.contains('reveal-on-scroll')) {
      entry.target.classList.add('visible');
      // Optionally unobserve after revealing
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all reveal elements
document.querySelectorAll('.reveal-on-scroll').forEach((element) => {
  observer.observe(element);
});

// ===========================
// ACCESSIBILITY ENHANCEMENTS
// ===========================

/**
 * Keyboard navigation support
 * Close menu on Escape key
 */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
  }
});

/**
 * Focus management for accessibility
 */
menuToggle.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    menuToggle.click();
  }
});

// ===========================
// PERFORMANCE OPTIMIZATION
// ===========================

/**
 * Debounce function to prevent excessive function calls
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Use debounced resize handler for responsive behavior
 */
const debouncedResize = debounce(() => {
  updateActiveNavLink();
  revealOnScroll();
}, 250);

window.addEventListener('resize', debouncedResize);

// ===========================
// ADDITIONAL FEATURES
// ===========================

/**
 * Highlight active navigation item based on viewport
 * Enhanced version with better section detection
 */
function highlightNavItem() {
  const sections = document.querySelectorAll('section');

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const sectionId = section.getAttribute('id');

    // Check if section is roughly in the middle of viewport
    if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// Optional: Use the enhanced highlight function instead
// Uncomment to use alternative highlighting logic
// window.addEventListener('scroll', debounce(highlightNavItem, 100), { passive: true });
