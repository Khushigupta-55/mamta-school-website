/* ============================================
   Animation Controller - Vanilla JS
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // ============================================
   // Counter Animation
   // ============================================
   const counters = document.querySelectorAll('.counter');
   let countersAnimated = false;

   function animateCounters() {
     if (countersAnimated) return;
     if (counters.length === 0) return;

     let animatedCount = 0;
     const totalCounters = counters.length;

     counters.forEach(function(counter) {
       const target = parseInt(counter.getAttribute('data-target'));
       if (isNaN(target) || target <= 0) {
         animatedCount++;
         return;
       }

       const duration = 2000; // 2 seconds
       const startTime = performance.now();
       const startValue = 0;

       function updateCounter(currentTime) {
         const elapsed = currentTime - startTime;
         const progress = Math.min(elapsed / duration, 1);
         
         // Ease out cubic
         const eased = 1 - Math.pow(1 - progress, 3);
         const currentValue = Math.floor(eased * target);
         
         counter.textContent = currentValue.toLocaleString();
         
         if (progress < 1) {
           requestAnimationFrame(updateCounter);
         } else {
           counter.textContent = target.toLocaleString();
           animatedCount++;
           if (animatedCount === totalCounters) {
             countersAnimated = true;
           }
         }
       }

       requestAnimationFrame(updateCounter);
     });

     // If no valid counters, mark as done
     if (totalCounters === 0) {
       countersAnimated = true;
     }
   }

   // ============================================
   // Intersection Observer for Counters
   // ============================================
   if ('IntersectionObserver' in window && counters.length > 0) {
     const counterSection = counters[0].closest('.stats');
     if (counterSection) {
       const observer = new IntersectionObserver(function(entries) {
         entries.forEach(function(entry) {
           if (entry.isIntersecting && !countersAnimated) {
             animateCounters();
           }
         });
       }, {
         threshold: 0.3
       });
       observer.observe(counterSection);
     } else {
       // Fallback: animate on load if section not found
       setTimeout(animateCounters, 500);
     }
   } else {
     // Fallback for older browsers or no intersection observer
     setTimeout(animateCounters, 500);
   }

  // ============================================
  // Stagger Children Animation
  // ============================================
  const staggerElements = document.querySelectorAll('.stagger-children');
  
  if ('IntersectionObserver' in window && staggerElements.length > 0) {
    const staggerObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    });

    staggerElements.forEach(function(el) {
      staggerObserver.observe(el);
    });
  }

  // ============================================
  // Parallax Effect on Hero (Optional)
  // ============================================
  const heroSection = document.querySelector('.hero-slider');
  
  if (heroSection && window.innerWidth > 768) {
    let ticking = false;
    
    window.addEventListener('scroll', function() {
      if (!ticking) {
        window.requestAnimationFrame(function() {
          const scrollPos = window.pageYOffset;
          const heroHeight = heroSection.offsetHeight;
          
          if (scrollPos < heroHeight) {
            const translateY = scrollPos * 0.15;
            const slides = heroSection.querySelectorAll('.slide');
            slides.forEach(function(slide) {
              slide.style.transform = 'translateY(' + translateY + 'px)';
            });
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ============================================
  // Animate Elements on Scroll with Delay
  // ============================================
  const animatedElements = document.querySelectorAll('.fade-in, .slide-up, .zoom-in, .bounce-in');
  
  if ('IntersectionObserver' in window && animatedElements.length > 0) {
    const animationObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          // Add a small delay if specified
          const delay = parseInt(el.getAttribute('data-delay')) || 0;
          setTimeout(function() {
            el.classList.add('visible');
          }, delay);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -30px 0px'
    });

    animatedElements.forEach(function(el) {
      animationObserver.observe(el);
    });
  } else {
    // Fallback: show all elements
    animatedElements.forEach(function(el) {
      el.classList.add('visible');
    });
  }

  // ============================================
  // Smooth Hover Animation for Cards (JS enhancement)
  // ============================================
  const cards = document.querySelectorAll('.card');
  
  cards.forEach(function(card) {
    card.addEventListener('mouseenter', function() {
      this.style.transition = 'transform 0.3s ease, box-shadow 0.3s ease';
    });
  });

  // ============================================
  // Lazy Load Images with Animation
  // ============================================
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.style.opacity = '0';
          img.style.transition = 'opacity 0.6s ease';
          
          // When image is loaded, fade it in
          img.addEventListener('load', function() {
            this.style.opacity = '1';
          });
          
          // If image already loaded
          if (img.complete) {
            img.style.opacity = '1';
          }
          
          imageObserver.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px 0px'
    });

    lazyImages.forEach(function(img) {
      imageObserver.observe(img);
    });
  }

  // ============================================
  // Number Animation for Stats (Alternative)
  // ============================================
  function animateNumber(element, target, duration) {
    const start = 0;
    const startTime = performance.now();
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      
      element.textContent = current.toLocaleString();
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target.toLocaleString();
      }
    }
    
    requestAnimationFrame(update);
  }

  // ============================================
  // Console info
  // ============================================
  console.log('🎬 Animation Controller initialized');
  console.log(`📊 ${counters.length} counters found`);
  console.log(`🎴 ${animatedElements.length} animated elements found`);
  console.log(`🖼️ ${document.querySelectorAll('img[loading="lazy"]').length} lazy images found`);

}); // End DOMContentLoaded