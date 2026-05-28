/**
 * Maple City Painting - Main JavaScript
 * 
 * Implements:
 * 1. Mobile navigation drawer toggle
 * 2. Sticky header scroll shadow handler (Scroll transition update applied)
 * 3. Smooth scroll drawer closer
 * 4. FAQ accordion height animation
 * 5. Intersection Observer for scroll animations
 * 6. Contact form validation and success message
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. MOBILE DRAWER TOGGLE ---
  const menuTrigger = document.getElementById('menu-trigger');
  const navDrawer = document.getElementById('nav-drawer');
  const body = document.body;

  if (menuTrigger && navDrawer) {
    const toggleDrawer = (forceState = null) => {
      const isOpening = forceState !== null ? forceState : !navDrawer.classList.contains('open');
      
      menuTrigger.classList.toggle('active', isOpening);
      navDrawer.classList.toggle('open', isOpening);
      menuTrigger.setAttribute('aria-expanded', isOpening ? 'true' : 'false');
      
      // Prevent body scrolling when drawer is open
      body.style.overflow = isOpening ? 'hidden' : '';
    };

    menuTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleDrawer();
    });

    // Close drawer when clicking outside it
    document.addEventListener('click', (e) => {
      if (navDrawer.classList.contains('open') && !navDrawer.contains(e.target) && !menuTrigger.contains(e.target)) {
        toggleDrawer(false);
      }
    });

    // Handle escape key to close drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navDrawer.classList.contains('open')) {
        toggleDrawer(false);
      }
    });

    // Close drawer when drawer links are clicked
    const drawerLinks = navDrawer.querySelectorAll('.drawer-link, .btn');
    drawerLinks.forEach(link => {
      link.addEventListener('click', () => {
        toggleDrawer(false);
      });
    });
  }

  // --- 2. HEADER SCROLL SHADOW ---
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (nav) {
      if (window.scrollY > 80) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
  });

  // --- 3. FAQ ACCORDION HEIGHT ANIMATION ---
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const isExpanded = question.getAttribute('aria-expanded') === 'true';
      const wrapper = question.nextElementSibling;

      // Close all other open FAQ items first for clean accordion experience
      faqQuestions.forEach(otherQuestion => {
        if (otherQuestion !== question && otherQuestion.getAttribute('aria-expanded') === 'true') {
          otherQuestion.setAttribute('aria-expanded', 'false');
          otherQuestion.nextElementSibling.style.maxHeight = '0';
        }
      });

      // Toggle current item
      if (isExpanded) {
        question.setAttribute('aria-expanded', 'false');
        wrapper.style.maxHeight = '0';
      } else {
        question.setAttribute('aria-expanded', 'true');
        // Use scrollHeight to animate to the exact content height
        wrapper.style.maxHeight = `${wrapper.scrollHeight}px`;
      }
    });
  });

  // --- 4. INTERSECTION OBSERVER FOR SCROLL REVEALS ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Once animated, no need to observe again
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null, // Viewport
      threshold: 0.15, // Trigger when 15% of element is visible
      rootMargin: '0px 0px -50px 0px' // Slightly offset triggers for natural flow
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback: make everything visible if browser doesn't support observer
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // --- 5. CONTACT FORM & SUCCESS STATE ---
  const contactForm = document.getElementById('contact-form');
  const successScreen = document.getElementById('success-screen');

  if (contactForm && successScreen) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Form validation
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const email = document.getElementById('email').value.trim();
      const service = document.getElementById('service').value;
      const details = document.getElementById('details').value.trim();

      if (!name || !phone || !email || !service) {
        alert('Please fill out all required fields.');
        return;
      }

      // Simple Email Check
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      // Transition to success state
      contactForm.style.display = 'none';
      successScreen.style.display = 'block';
      
      // Scroll success screen into center view if needed
      successScreen.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
});
