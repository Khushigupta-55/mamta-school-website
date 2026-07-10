/* ============================================
   Navigation Bar Controller - Vanilla JS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ============================================
  // DOM Elements
  // ============================================
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navList = document.querySelector('.nav-list');
  const dropdowns = document.querySelectorAll('.dropdown');

  // ============================================
  // Early exit if no navbar exists
  // ============================================
  if (!navbar) {
    return;
  }

  // ============================================
  // Sticky Navbar on Scroll
  // ============================================
  let lastScrollY = window.scrollY;
  let ticking = false;

  function handleStickyNav() {
    if (!ticking) {
      window.requestAnimationFrame(function() {
        if (window.scrollY > 80) {
          navbar.classList.add('sticky');
        } else {
          navbar.classList.remove('sticky');
        }
        lastScrollY = window.scrollY;
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', handleStickyNav, { passive: true });

  // ============================================
  // Mobile Hamburger Menu Toggle
  // ============================================
  if (hamburger && navMenu) {
    // Toggle menu on hamburger click
    hamburger.addEventListener('click', function(e) {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('active');
      document.body.classList.toggle('menu-open');
      
      // Update aria-expanded for accessibility
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close menu on link click (mobile)
    if (navList) {
      navList.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
          if (window.innerWidth <= 768) {
            closeMobileMenu();
          }
        });
      });
    }

    // Close menu on outside click
    document.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        const isClickInside = navMenu.contains(e.target) || hamburger.contains(e.target);
        if (!isClickInside && navMenu.classList.contains('open')) {
          closeMobileMenu();
        }
      }
    });

    // Close menu on Escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMobileMenu();
      }
    });

    // Close menu on resize to desktop
    window.addEventListener('resize', function() {
      if (window.innerWidth > 768 && navMenu.classList.contains('open')) {
        closeMobileMenu();
      }
    });
  }

  // ============================================
  // Helper: Close Mobile Menu
  // ============================================
  function closeMobileMenu() {
    if (navMenu) {
      navMenu.classList.remove('open');
    }
    if (hamburger) {
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
    document.body.classList.remove('menu-open');
  }

  // ============================================
  // Mobile Dropdown Toggle
  // ============================================
  dropdowns.forEach(function(dropdown) {
    const dropdownLink = dropdown.querySelector('a');
    if (dropdownLink) {
      dropdownLink.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          const isOpen = dropdown.classList.toggle('open');
          // Toggle aria-expanded
          dropdownLink.setAttribute('aria-expanded', isOpen);
        }
      });
    }
  });

  // ============================================
  // Active Menu Highlight (Scroll Spy)
  // ============================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-list > li > a:not(.dropdown-menu a)');

  function updateActiveMenu() {
    if (sections.length === 0) return;
    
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

  // Only run scroll spy if there are sections with IDs
  if (sections.length > 0) {
    window.addEventListener('scroll', updateActiveMenu, { passive: true });
    // Run once on load
    updateActiveMenu();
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
        
        // Close mobile menu if open
        if (window.innerWidth <= 768) {
          closeMobileMenu();
        }
      }
    });
  });

  // ============================================
  // Keyboard Accessibility - Dropdown
  // ============================================
  dropdowns.forEach(function(dropdown) {
    const link = dropdown.querySelector('a');
    const menu = dropdown.querySelector('.dropdown-menu');
    
    if (link && menu) {
      // Open dropdown on Enter/Space
      link.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (window.innerWidth > 768) {
            // For desktop: simulate hover
            dropdown.classList.toggle('open');
          } else {
            // For mobile: toggle
            dropdown.classList.toggle('open');
          }
        }
      });

      // Close dropdown on Escape
      dropdown.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
          dropdown.classList.remove('open');
          if (link) link.focus();
        }
      });

      // Trap focus within dropdown on desktop
      if (window.innerWidth > 768) {
        const menuItems = menu.querySelectorAll('a');
        menuItems.forEach(function(item, index) {
          item.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
              if (e.shiftKey && index === 0) {
                e.preventDefault();
                dropdown.classList.remove('open');
                if (link) link.focus();
              } else if (!e.shiftKey && index === menuItems.length - 1) {
                e.preventDefault();
                dropdown.classList.remove('open');
                // Move to next focusable element
                const nextFocusable = getNextFocusable(menu);
                if (nextFocusable) nextFocusable.focus();
              }
            }
          });
        });
      }
    }
  });

  // ============================================
  // Helper: Get next focusable element
  // ============================================
  function getNextFocusable(element) {
    const focusable = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])';
    const allFocusable = Array.from(document.querySelectorAll(focusable));
    const currentIndex = allFocusable.indexOf(element);
    return allFocusable[currentIndex + 1] || null;
  }

  // ============================================
  // Console info
  // ============================================
  console.log('🧭 Navigation initialized');
  console.log(`📱 ${window.innerWidth <= 768 ? 'Mobile' : 'Desktop'} mode`);
  console.log(`📂 ${dropdowns.length} dropdown(s) found`);

}); // End DOMContentLoaded