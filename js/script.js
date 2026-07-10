/* ============================================
   Main JavaScript - Vanilla JS
   ============================================ */

// ============================================
// Document Ready - Wait for DOM to load
// ============================================
document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ============================================
  // Preloader
  // ============================================
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', function() {
      preloader.classList.add('fade-out');
      setTimeout(function() {
        preloader.style.display = 'none';
      }, 500);
    });
  }

  // ============================================
  // Sticky Navbar
  // ============================================
  const navbar = document.getElementById('navbar');
  let lastScrollY = window.scrollY;

  function handleStickyNav() {
    if (window.scrollY > 80) {
      navbar.classList.add('sticky');
    } else {
      navbar.classList.remove('sticky');
    }
    lastScrollY = window.scrollY;
  }

  window.addEventListener('scroll', handleStickyNav, { passive: true });

  // ============================================
  // Mobile Hamburger Menu
  // ============================================
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navList = document.querySelector('.nav-list');

  if (hamburger && navMenu) {
    // Toggle menu on hamburger click
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      navList.classList.toggle('open');
      hamburger.classList.toggle('active');
      document.body.classList.toggle('menu-open');
    });

    // Close menu on link click (mobile)
    if (navList) {
      navList.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
          if (window.innerWidth <= 768) {
            navList.classList.remove('open');
            hamburger.classList.remove('active');
            document.body.classList.remove('menu-open');
          }
        });
      });
    }

    // Close menu on outside click
    document.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
          navMenu.classList.remove('open');
          hamburger.classList.remove('active');
          document.body.classList.remove('menu-open');
        }
      }
    });

    // Close menu on resize to desktop
    window.addEventListener('resize', function() {
      if (window.innerWidth > 768) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        document.body.classList.remove('menu-open');
      }
    });
  }

  // ============================================
  // Mobile Dropdown Toggle
  // ============================================
  document.querySelectorAll('.dropdown > a').forEach(function(dropdownLink) {
    dropdownLink.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        const parent = this.closest('.dropdown');
        if (parent) {
          parent.classList.toggle('open');
        }
      }
    });
  });

  // ============================================
  // Active Menu Highlight (Scroll Spy)
  // ============================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-list a:not(.dropdown-menu a)');

  function updateActiveMenu() {
    let current = '';
    const scrollPos = window.scrollY + 150;

    sections.forEach(function(section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function(link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  // Only run on pages with sections
  if (sections.length > 0) {
    window.addEventListener('scroll', updateActiveMenu, { passive: true });
  }

  // ============================================
  // Back to Top Button
  // ============================================
  const backToTopBtn = document.getElementById('backToTop');

  if (backToTopBtn) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ============================================
  // Scroll Reveal Animations
  // ============================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          // If stagger-children, trigger children animation
          if (entry.target.classList.contains('stagger-children')) {
            entry.target.classList.add('visible');
          }
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(function(el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback for older browsers
    revealElements.forEach(function(el) {
      el.classList.add('visible');
    });
  }

  // ============================================
  // Smooth Scroll for Anchor Links
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navbarHeight = navbar ? navbar.offsetHeight : 70;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ============================================
  // Newsletter Form Submission
  // ============================================
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const emailInput = this.querySelector('input[type="email"]');
      if (emailInput && emailInput.value.trim() !== '') {
        alert('Thank you for subscribing to our newsletter!');
        emailInput.value = '';
      } else {
        alert('Please enter a valid email address.');
      }
    });
  }

  // ============================================
  // Keyboard Accessibility - Escape key closes mobile menu
  // ============================================
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      if (navMenu && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        hamburger.classList.remove('active');
        document.body.classList.remove('menu-open');
      }
    }
  });

  // ============================================
  // Prevent body scroll when mobile menu is open
  // ============================================
  const menuOpenClass = 'menu-open';
  document.addEventListener('click', function(e) {
    if (window.innerWidth <= 768) {
      if (navMenu && navMenu.classList.contains('open')) {
        // Check if click is inside menu or hamburger
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
          navMenu.classList.remove('open');
          hamburger.classList.remove('active');
          document.body.classList.remove(menuOpenClass);
        }
      }
    }
  });

  // ============================================
  // Console message for developers
  // ============================================
  console.log('🏫 Mamta Saraswati Balika Vidya Mandir');
  console.log('📚 Built with ❤️ using HTML, CSS, and Vanilla JS');
  console.log('🔗 https://mamtaschool.edu');

}); // End DOMContentLoaded